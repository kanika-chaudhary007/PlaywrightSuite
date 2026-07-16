// utils/testUserMatrix.js
const { readUserCredentials } = require('./csvReader.js');

/**
 * Creates a test matrix where each test runs for each user
 * @param {Function} testFn - The test function to wrap
 * @param {string} testName - Base test name
 * @param {Object} options - Options for test execution
 * @param {boolean} options.parallel - Run tests in parallel (default: true)
 * @param {string} options.csvFilePath - Optional custom CSV file path
 * @returns {Array} Array of test configurations
 */
function createUserTestMatrix(testFn, testName, options = {}) {
  const users = readUserCredentials(options.csvFilePath);
  const tests = [];

  users.forEach((user, index) => {
    const userTestName = `${testName} - ${user.userName || `User${index + 1}`}`;
    tests.push({
      name: userTestName,
      user: user,
      userIndex: index,
      testFn: testFn
    });
  });

  return tests;
}

/**
 * Wraps a test to run for each user sequentially
 * @param {Object} test - Playwright test object
 * @param {Function} testFn - Test function that receives (page, user, testInfo)
 * @param {string} testName - Base test name
 * @param {Object} options - Options
 */
function testForEachUser(test, testFn, testName, options = {}) {
  const users = readUserCredentials(options.csvFilePath);

  users.forEach((user, index) => {
    const userTestName = `${testName} - ${user.userName || `User${index + 1}`}`;
    
    test(userTestName, async ({}, testInfo) => {
      const pageWithLogin = require('./setupHelper');
      const page = await pageWithLogin({ userIndex: index, csvFilePath: options.csvFilePath });
      
      try {
        await testFn(page, user, testInfo);
      } finally {
        if (page && !page.isClosed()) {
          await page.close();
        }
      }
    });
  });
}

/**
 * Wraps a test suite to run for each user
 * @param {Object} test - Playwright test object
 * @param {Function} suiteFn - Suite function that receives (user, userIndex)
 * @param {string} suiteName - Base suite name
 * @param {Object} options - Options
 */
function describeForEachUser(test, suiteFn, suiteName, options = {}) {
  const users = readUserCredentials(options.csvFilePath);

  users.forEach((user, index) => {
    const userSuiteName = `${suiteName} - ${user.userName || `User${index + 1}`}`;
    
    test.describe(userSuiteName, () => {
      suiteFn(user, index);
    });
  });
}

module.exports = {
  createUserTestMatrix,
  testForEachUser,
  describeForEachUser,
  readUserCredentials
};


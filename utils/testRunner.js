// utils/testRunner.js
const { readUserCredentials } = require('./csvReader.js');
const pageWithLogin = require('./setupHelper');
const path = require('path');
const fs = require('fs');

/**
 * Sanitizes a test name to be used in a filename
 * @param {string} testName - Test name (e.g., 'Validate Modify Profile Page')
 * @returns {string} Sanitized name (e.g., 'ValidateModifyProfilePage')
 */
function sanitizeTestName(testName) {
  return testName
    .replace(/[^a-zA-Z0-9\s]/g, '') // Remove special characters
    .replace(/\s+/g, '') // Remove spaces
    .trim();
}

/**
 * Gets the CSV file path for a specific test
 * Priority: 1) Test-file-specific CSV, 2) Default CSV
 * The CSV file can contain multiple tests using the testName column
 * @param {string} testFileName - Name of the test file (e.g., 'ModifyProfileTest')
 * @param {string} customCsvPath - Optional custom CSV path from options
 * @returns {string} Path to CSV file
 */
function getTestCsvPath(testFileName, customCsvPath = null) {
  // If custom path is provided, use it
  if (customCsvPath) {
    return customCsvPath;
  }
  
  // Remove .spec.js or .test.js extension if present
  const cleanTestFileName = testFileName.replace(/\.(spec|test)\.js$/, '');
  const testsDir = path.join(__dirname, '../testData/tests');
  
  // Priority 1: Test-file-specific CSV (e.g., ModifyProfileTest.csv)
  const testFileSpecificCsv = path.join(testsDir, `${cleanTestFileName}.csv`);
  if (fs.existsSync(testFileSpecificCsv)) {
    console.log(`📄 Using test-file CSV: ${testFileSpecificCsv}`);
    return testFileSpecificCsv;
  }
  
  // Priority 2: Fall back to default CSV
  const defaultCsv = path.join(__dirname, '../testData/userCredentials.csv');
  console.log(`📄 Using default CSV: ${defaultCsv}`);
  return defaultCsv;
}

/**
 * Helper function to check if a user should be skipped
 * @param {Object} user - User object
 * @param {Array} skipForUsers - Array of user names to skip
 * @param {Array} onlyForUsers - Array of user names to run only for
 * @returns {boolean} True if user should be skipped
 */
function shouldSkipUser(user, skipForUsers = [], onlyForUsers = []) {
  const userName = user.userName || `User${user.index + 1}`;
  
  // If onlyForUsers is specified, skip if user is not in the list
  if (onlyForUsers.length > 0) {
    return !onlyForUsers.includes(userName);
  }
  
  // If skipForUsers is specified, skip if user is in the list
  if (skipForUsers.length > 0) {
    return skipForUsers.includes(userName);
  }
  
  return false;
}

/**
 * Runs a test function for each user from CSV
 * This ensures all tests run for each user sequentially or in parallel
 * 
 * @param {Object} test - Playwright test object
 * @param {string} testName - Base test name
 * @param {Function} testFunction - Test function (page, user, testInfo) => Promise
 * @param {Object} options - Options
 * @param {boolean} options.parallel - Run tests in parallel (default: false for sequential)
 * @param {string} options.csvFilePath - Optional CSV file path (overrides test-specific CSV)
 * @param {string} options.testFileName - Test file name for auto-detecting test-specific CSV (e.g., 'ModifyProfileTest')
 * @param {Array<string>} options.skipForUsers - Array of user names to skip (e.g., ['Owner', 'Builder'])
 * @param {Array<string>} options.onlyForUsers - Array of user names to run only for (e.g., ['Dealer'])
 */
function runTestForAllUsers(test, testName, testFunction, options = {}) {
  // Get CSV path - prefer test-file-specific CSV, then default
  const csvFilePath = getTestCsvPath(
    options.testFileName || '', 
    options.csvFilePath
  );
  // Read users from CSV, filtering by testName if CSV has testName column
  const users = readUserCredentials(csvFilePath, testName);
  const parallel = options.parallel || false;
  const skipForUsers = options.skipForUsers || [];
  const onlyForUsers = options.onlyForUsers || [];

  users.forEach((user, index) => {
    const fullTestName = `${testName} [${user.userName || `User${index + 1}`}]`;
    
    // Check if this user should be skipped
    if (shouldSkipUser({ ...user, index }, skipForUsers, onlyForUsers)) {
      console.log(`⏭️  Skipping test "${testName}" for user: ${user.userName || user.phoneNumber}`);
      test.skip(fullTestName, () => {});
      return;
    }
    
    // Use test.serial() if sequential execution is requested
    const testMethod = options.sequential ? test.serial : test;
    
    testMethod(fullTestName, async ({}, testInfo) => {
      testInfo.setTimeout(options.timeout || 120000);
      
      console.log(`\n🔐 Running test for user: ${user.userName || user.phoneNumber}`);
      const page = await pageWithLogin({ userIndex: index, csvFilePath: csvFilePath });
      
      try {
        await testFunction(page, user, testInfo);
      } catch (error) {
        console.error(`❌ Test failed for user ${user.userName || user.phoneNumber}:`, error.message);
        if (page && !page.isClosed()) {
          await page.screenshot({ 
            path: `errors/${testName.replace(/\s+/g, '_')}_${user.userName || `User${index + 1}`}_${Date.now()}.png`, 
            fullPage: true 
          });
        }
        throw error;
      } finally {
        if (page && !page.isClosed()) {
          await page.close();
        }
      }
    });
  });
}

/**
 * Creates a test suite that runs for each user
 * @param {Object} test - Playwright test object
 * @param {string} suiteName - Base suite name
 * @param {Function} suiteFunction - Function that defines tests, receives (user, userIndex)
 * @param {Object} options - Options
 */
function describeForAllUsers(test, suiteName, suiteFunction, options = {}) {
  const users = readUserCredentials(options.csvFilePath);

  users.forEach((user, index) => {
    const fullSuiteName = `${suiteName} [${user.userName || `User${index + 1}`}]`;
    
    test.describe(fullSuiteName, () => {
      suiteFunction(user, index);
    });
  });
}

/**
 * Wraps a test suite with beforeEach to run for all users
 * Use this when you have multiple tests that share a beforeEach
 * @param {Object} test - Playwright test object
 * @param {string} suiteName - Suite name
 * @param {Function} beforeEachFn - beforeEach function that receives (page, user, testInfo)
 * @param {Function} suiteFn - Function that defines tests, receives (user, userIndex)
 * @param {Object} options - Options
 * @param {string} options.csvFilePath - Optional CSV file path (overrides test-specific CSV)
 * @param {string} options.testFileName - Test file name for auto-detecting test-specific CSV
 * @param {Array<string>} options.skipForUsers - Array of user names to skip (e.g., ['Owner', 'Builder'])
 * @param {Array<string>} options.onlyForUsers - Array of user names to run only for (e.g., ['Dealer'])
 */
function describeSuiteForAllUsers(test, suiteName, beforeEachFn, suiteFn, options = {}) {
  // Get CSV path - prefer test-file-specific CSV, then default
  const csvFilePath = getTestCsvPath(
    options.testFileName || '', 
    options.csvFilePath
  );
  // Read users from CSV, filtering by suiteName if CSV has testName column
  const users = readUserCredentials(csvFilePath, suiteName);
  const skipForUsers = options.skipForUsers || [];
  const onlyForUsers = options.onlyForUsers || [];

  users.forEach((user, index) => {
    const fullSuiteName = `${suiteName} [${user.userName || `User${index + 1}`}]`;
    
    // Check if this user should be skipped
    if (shouldSkipUser({ ...user, index }, skipForUsers, onlyForUsers)) {
      console.log(`⏭️  Skipping suite "${suiteName}" for user: ${user.userName || user.phoneNumber}`);
      test.describe.skip(fullSuiteName, () => {
        suiteFn(() => null, user, index);
      });
      return;
    }
    
    test.describe(fullSuiteName, () => {
      let page;

      test.beforeEach(async ({}, testInfo) => {
        testInfo.setTimeout(options.beforeEachTimeout || 120000);
        try {
          page = await pageWithLogin({ userIndex: index, csvFilePath: csvFilePath });
          if (page && !page.isClosed()) {
            await page.waitForTimeout(2000);
          }
          if (beforeEachFn) {
            await beforeEachFn(page, user, testInfo);
          }
        } catch (error) {
          console.error(`Error in beforeEach for ${user.userName}: ` + error.message);
          throw error;
        }
      });

      // Call suiteFn - tests can access page through closure
      suiteFn(() => page, user, index);
    });
  });
}

module.exports = {
  runTestForAllUsers,
  describeForAllUsers,
  describeSuiteForAllUsers
};


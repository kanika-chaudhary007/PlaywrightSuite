// testHelper.js
// Helper functions for BOS tests

/**
 * Find test data from an array of test data objects by test case name
 * @param {Array} testData - Array of test data objects
 * @param {string} testCaseName - Test case name to find
 * @returns {Object|null} Matching test data object or null if not found
 */
function findTestData(testData, testCaseName) {
  if (!testData || !Array.isArray(testData) || testData.length === 0) {
    return null;
  }
  
  if (!testCaseName) {
    return null;
  }
  
  // Find the first matching test data object
  const match = testData.find(data => {
    const dataTestCaseName = data.TEST_CASE_NAME || data.METHOD_NAME || '';
    return dataTestCaseName && dataTestCaseName.trim() === testCaseName.trim();
  });
  
  return match || null;
}

/**
 * Setup cookie helper (re-exported from baseTest for convenience)
 * This is a wrapper that can be used if needed, but setupCookie is also available from baseTest
 */
async function setupCookie(page, url, cookie) {
  // This function is already exported from baseTest.js
  // Keeping it here for backward compatibility
  const { setupCookie: baseSetupCookie } = require('./BOS/baseTest');
  return await baseSetupCookie(page, url, cookie);
}

module.exports = {
  findTestData,
  setupCookie
};


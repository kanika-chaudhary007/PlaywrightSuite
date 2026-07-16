// utils/csvReader.js
const fs = require('fs');
const path = require('path');

/**
 * Reads user credentials from CSV file
 * @param {string} csvFilePath - Path to CSV file (default: testData/userCredentials.csv)
 * @param {string} testName - Optional test name to filter users (if CSV has testName column)
 * @returns {Array} Array of user objects with phoneNumber, otp, and userName
 */
function readUserCredentials(csvFilePath = null, testName = null) {
  try {
    const filePath = csvFilePath || path.join(__dirname, '../testData/userCredentials.csv');
    
    if (!fs.existsSync(filePath)) {
      console.error(`CSV file not found: ${filePath}`);
      throw new Error(`CSV file not found: ${filePath}`);
    }

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const lines = fileContent.trim().split('\n');
    
    if (lines.length < 2) {
      throw new Error('CSV file must have at least a header row and one data row');
    }

    // Parse header
    const headers = lines[0].split(',').map(h => h.trim());
    const hasTestNameColumn = headers.includes('testName');
    
    // Parse data rows
    const users = [];
    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim() === '') continue; // Skip empty lines
      
      const values = lines[i].split(',').map(v => v.trim());
      const user = {};
      
      headers.forEach((header, index) => {
        user[header] = values[index] || '';
      });
      
      // If testName is provided and CSV has testName column, filter by testName
      if (hasTestNameColumn && testName) {
        const rowTestName = user.testName || '';
        // Match if testName matches exactly, or if row has empty testName (applies to all tests)
        if (rowTestName === testName || rowTestName === '') {
          // Remove testName from user object before returning
          delete user.testName;
          users.push(user);
        }
      } else if (!hasTestNameColumn || !testName) {
        // No testName column, or no testName filter requested - include all users
        if (hasTestNameColumn) {
          delete user.testName; // Remove testName from user object
        }
        users.push(user);
      }
    }

    return users;
  } catch (error) {
    console.error('Error reading CSV file: ' + error.message);
    throw error;
  }
}

/**
 * Gets a user by index (0-based)
 * @param {number} index - User index (default: 0)
 * @param {string} csvFilePath - Optional CSV file path
 * @returns {Object} User object with phoneNumber, otp, and userName
 */
function getUserByIndex(index = 0, csvFilePath = null) {
  const users = readUserCredentials(csvFilePath);
  
  if (index < 0 || index >= users.length) {
    console.warn(`User index ${index} out of range. Using first user (index 0).`);
    return users[0];
  }
  
  return users[index];
}

/**
 * Gets a user by worker index (for parallel execution)
 * Uses modulo to cycle through users
 * @param {number} workerIndex - Worker index (from testInfo.parallelIndex or process.env)
 * @param {string} csvFilePath - Optional CSV file path
 * @returns {Object} User object with phoneNumber, otp, and userName
 */
function getUserByWorkerIndex(workerIndex = 0, csvFilePath = null) {
  const users = readUserCredentials(csvFilePath);
  
  if (users.length === 0) {
    throw new Error('No users found in CSV file');
  }
  
  const userIndex = workerIndex % users.length;
  return users[userIndex];
}

/**
 * Gets a random user from the CSV
 * @param {string} csvFilePath - Optional CSV file path
 * @returns {Object} User object with phoneNumber, otp, and userName
 */
function getRandomUser(csvFilePath = null) {
  const users = readUserCredentials(csvFilePath);
  
  if (users.length === 0) {
    throw new Error('No users found in CSV file');
  }
  
  const randomIndex = Math.floor(Math.random() * users.length);
  return users[randomIndex];
}

module.exports = {
  readUserCredentials,
  getUserByIndex,
  getUserByWorkerIndex,
  getRandomUser
};


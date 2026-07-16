const playwright = require('@playwright/test');
const base = playwright.test;
const expect = playwright.expect;
const { devices } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const configLoader = require('../../utils/configLoader');
const ExcelFileReader = require('../../utils/excelReader');
const CommonUtils = require('../../utils/commonUtils');
const TestLogger = require('../../utils/testLogger');

// Constants (matching Java BaseTest)
const OPERATING_SYSTEM = 'Windows';
const PLATFORM = 'Desktop';
const BROWSER_INFO = ' Browser launched successfully';
const EXCEPTION_INFO = 'Exception Occurred : ';
const FIREFOX_BROWSER = 'FIREFOX';
const CHROME_BROWSER = 'CHROME';
const CHROME_HEADLESS_BROWSER = 'CHROMEHEADLESS';
const IE_BROWSER = 'IE';
const WINDOWS_PLATFORM = 'Windows';
const UNSUPPORTED_BROWSER_INFO = ' Browser type unsupported';
const DEVICE_NAME = process.env.machineName || '10.10.17.143';
const PORT_NO = process.env.port || '4444';
const SUITE_NAME = '';
const CONFIG_FILE_NAME = process.env.CONFIG_FILE_NAME || 'live';

// Date/Time utilities
function getCurrentTimeStamp() {
  const date = new Date();
  const dateFormat = {
    year: date.getFullYear(),
    month: String(date.getMonth() + 1).padStart(2, '0'),
    day: String(date.getDate()).padStart(2, '0'),
    hours: String(date.getHours()).padStart(2, '0'),
    minutes: String(date.getMinutes()).padStart(2, '0')
  };
  return `${dateFormat.year}-${dateFormat.month}-${dateFormat.day} ${dateFormat.hours}.${dateFormat.minutes}`;
}

function getCurrentDay() {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[new Date().getDay()];
}

// Report path generation (matching Java BaseTest)
function getReportPath() {
  const currentTimeStamp = getCurrentTimeStamp();
  const buildId = process.env.BUILD_ID || '';
  const jobName = process.env.JOB_NAME || '';
  const reportDir = path.join(process.cwd(), 'resources', 'reports');
  
  // Create reports directory if it doesn't exist
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
  }
  
  const reportName = buildId 
    ? `${jobName}_${buildId}.html`
    : `[Desktop and Msite]BOS_${currentTimeStamp}.html`;
  
  return path.join(reportDir, reportName);
}

// Platform confirmation (matching Java BaseTest)
function platformConfirmation(platform = PLATFORM) {
  console.log(`Platform is = ${platform}`);
  if (platform && platform.toLowerCase() === 'desktop') {
    return 'Desktop';
  } else {
    return 'Mobile';
  }
}

// Browser notification cookie (matching Java BaseTest)
async function addBrowserNotificationCookie(page) {
  try {
    // Set cookie to prevent browser notification popup
    const url = await page.url();
    const urlObj = new URL(url);
    
    await page.context().addCookies([{
      name: 'alreayPopupShown',
      value: 'true',
      domain: urlObj.hostname,
      path: '/'
    }]);
    
    await page.reload();
    
    // Verify cookie was set
    const cookies = await page.context().cookies();
    const cookie = cookies.find(c => c.name === 'alreayPopupShown');
    const ret = cookie && cookie.value === 'true';
    
    console.log(`Browser Notification popup cookie added successfully: ${ret}`);
    return ret;
  } catch (error) {
    console.error('Error adding browser notification cookie:', error.message);
    return false;
  }
}

// Day-based browser selection (matching Java BaseTest - Tuesday/Thursday = Chrome)
function getBrowserByDay() {
  const today = getCurrentDay();
  if (today === 'Tuesday' || today === 'Thursday') {
    return 'Chrome';
  }
  return process.env.BROWSER || 'Chrome';
}

// Extend base test with custom fixtures
const test = base.extend({
  page: async ({ page, baseURL, browser }, use, testInfo) => {
    const url = configLoader.getSystemUrl();
    const cookie = configLoader.getNewCookieVal();
    const platform = testInfo.project.name || PLATFORM;
    
    // Check if test file name contains 'Msite' or 'msite'
    const testFilePath = testInfo.file || '';
    const isMsiteTest = testFilePath.toLowerCase().includes('msite') || testFilePath.toLowerCase().includes('mobile');
    
    // For msite tests, we need to set mobile user agent and viewport BEFORE navigation
    if (isMsiteTest) {
      // Use iPhone 12 Pro device emulation for proper mobile detection
      const mobileDevice = devices['iPhone 12 Pro'];
      await page.setViewportSize(mobileDevice.viewport);
      
      // Set user agent via route interception
      await page.route('**/*', (route) => {
        const headers = {
          ...route.request().headers(),
          'User-Agent': mobileDevice.userAgent
        };
        route.continue({ headers });
      });
      
      // Set device properties via JavaScript
      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'platform', {
          get: () => 'iPhone'
        });
        Object.defineProperty(navigator, 'maxTouchPoints', {
          get: () => 5
        });
        // Override user agent
        Object.defineProperty(navigator, 'userAgent', {
          get: () => 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1'
        });
      });
      console.log('📱 Mobile device emulation set for msite test (iPhone 12 Pro)');
    }
    
    // Log platform information
    console.log(`Machine Information:- operatingSystem: ${OPERATING_SYSTEM}, deviceName: ${DEVICE_NAME}`);
    console.log(`Platform: ${platform}${isMsiteTest ? ' (Mobile/Msite)' : ''}`);
    
    // Navigate to URL first
    if (url) {
      await page.goto(url, { waitUntil: 'domcontentloaded' });
    }
    
    // Set A/B test cookie if provided
    if (cookie && !cookie.includes('not')) {
      try {
        const urlObj = new URL(url);
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: urlObj.hostname,
          path: '/'
        }]);
        await page.reload();
      } catch (e) {
        console.log('Cookie setting skipped:', e.message);
      }
    }
    
    // Add browser notification cookie (optional, can be enabled if needed)
    // await addBrowserNotificationCookie(page);
    
    // Maximize window for desktop in headed mode
    if (platform.toLowerCase() === 'desktop') {
      try {
        const browser = page.context().browser();
        if (browser && browser.browserType().name() === 'chromium') {
          const client = await page.context().newCDPSession(page);
          try {
            const targets = await client.send('Target.getTargets');
            const pageTarget = targets.targetInfos.find(t => t.type === 'page') || targets.targetInfos[0];
            
            if (pageTarget) {
              const windowInfo = await client.send('Browser.getWindowForTarget', { 
                targetId: pageTarget.targetId 
              });
              
              if (windowInfo && windowInfo.windowId) {
                await client.send('Browser.setWindowBounds', {
                  windowId: windowInfo.windowId,
                  bounds: { windowState: 'maximized' }
                });
              }
            }
          } finally {
            await client.detach();
          }
        }
      } catch (e) {
        // Silently continue if maximize fails
      }
    }
    
    // Reset zoom level to 100% to prevent zoomed display
    try {
      // Only try CDP if browser supports it (Chromium-based browsers)
      const browser = page.context().browser();
      if (browser) {
        const browserName = browser.browserType().name();
        if (browserName === 'chromium' || browserName === 'chrome') {
          try {
            const client = await page.context().newCDPSession(page);
            await client.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 });
          } catch (cdpError) {
            // CDP might not be available, continue with CSS reset
            // Silently continue
          }

        }
      }
      // Reset CSS zoom as fallback or additional measure
      await page.evaluate(() => {
        if (document.body) {
          document.body.style.zoom = '1';
          document.body.style.transform = 'scale(1)';
        }
      });
    } catch (e) {
      // Silently continue if zoom reset fails - not critical
    }
    
    await use(page);
  },

  utils: async ({ page }, use) => {
    const utils = new CommonUtils(page);
    await use(utils);
  },

  config: async ({}, use) => {
    await use(configLoader);
  },

  data: async ({}, use) => {
    await use(configLoader);
  },

  excel: async ({}, use) => {
    await use(ExcelFileReader);
  },

  logger: async ({}, use, testInfo) => {
    const logger = new TestLogger(testInfo);
    await use(logger);
  },

  testInfo: async ({}, use, testInfo) => {
    await use(testInfo);
  },
});

// Automatically check for verification failures at the end of every test
// Using a synchronous approach to ensure test status is set before test completes
test.afterEach(({}, testInfo) => {
  // Check for verification failures tracked in testInfo
  // Also check if testInfo has a _verificationFailures array directly
  let failures = [];
  
  if (testInfo && testInfo._verificationFailures && Array.isArray(testInfo._verificationFailures)) {
    failures = testInfo._verificationFailures;
  }
  
  if (failures.length > 0) {
    const failureCount = failures.length;
    const failureSummary = failures.join('\n');
    const errorMessage = `Test failed with ${failureCount} verification failure(s):\n${failureSummary}`;
    
    // CRITICAL: Mark test as failed BEFORE throwing
    // This ensures Playwright records the failure status correctly
    if (typeof testInfo.fail === 'function') {
      // Call fail() synchronously to mark test as failed
      testInfo.fail(errorMessage);
    }
    
    // Create and throw error to ensure test is marked as failed
    // The error must be thrown synchronously (not awaited) for Playwright to recognize it
    const error = new Error(errorMessage);
    // Set error details for better reporting
    error.name = 'VerificationFailure';
    throw error;
  }
});

// Helper function to check for verification failures and fail the test if any exist
// Call this at the end of your test function, right before it completes
// Usage: checkVerificationFailures(testInfo) at the end of test
function checkVerificationFailures(testInfo) {
  if (testInfo && testInfo._verificationFailures && Array.isArray(testInfo._verificationFailures) && testInfo._verificationFailures.length > 0) {
    const failureCount = testInfo._verificationFailures.length;
    const failureSummary = testInfo._verificationFailures.join('\n');
    const errorMessage = `Test failed with ${failureCount} verification failure(s):\n${failureSummary}`;
    
    // Mark test as failed
    if (typeof testInfo.fail === 'function') {
      testInfo.fail(errorMessage);
    }
    
    // Throw error to ensure test is marked as failed
    throw new Error(errorMessage);
  }
}

// Helper function to get test data from Excel (similar to @DataProvider)
async function getTestData(testFilePath, sheetName, methodName) {
  // Get data file path from config
  const dataFolder = configLoader.getData('DataFolder') || 'data/';
  const dataFile = configLoader.getData(testFilePath) || '';
  
  if (!dataFile) {
    console.warn(`No data file configured for ${testFilePath}`);
    return [];
  }
  
  const fullPath = path.join(process.cwd(), dataFolder, dataFile);
  
  try {
    const data = await ExcelFileReader.getDataForDataProvider(fullPath, sheetName, methodName);
    return data;
  } catch (error) {
    console.error(`Error reading test data: ${error.message}`);
    return [];
  }
}

// Setup cookie helper (for use in tests)
async function setupCookie(page, url, cookie) {
  if (cookie && !cookie.includes('not')) {
    try {
      const urlObj = new URL(url);
      await page.context().addCookies([{
        name: '99_ab',
        value: cookie,
        domain: urlObj.hostname,
        path: '/'
      }]);
      await page.reload();
      return true;
    } catch (e) {
      console.log('Cookie setting skipped:', e.message);
      return false;
    }
  }
  return false;
}

// Export test and expect
module.exports = { 
  test, 
  expect, 
  getTestData,
  setupCookie,
  addBrowserNotificationCookie,
  platformConfirmation,
  getCurrentTimeStamp,
  getCurrentDay,
  getReportPath,
  getBrowserByDay,
  checkVerificationFailures
};

// Export utilities for use in tests
module.exports.configLoader = configLoader;
module.exports.ExcelFileReader = ExcelFileReader;
module.exports.CommonUtils = CommonUtils;
module.exports.TestLogger = TestLogger;

// Export constants
module.exports.CONSTANTS = {
  OPERATING_SYSTEM,
  PLATFORM,
  BROWSER_INFO,
  EXCEPTION_INFO,
  FIREFOX_BROWSER,
  CHROME_BROWSER,
  CHROME_HEADLESS_BROWSER,
  IE_BROWSER,
  WINDOWS_PLATFORM,
  UNSUPPORTED_BROWSER_INFO,
  DEVICE_NAME,
  PORT_NO,
  SUITE_NAME,
  CONFIG_FILE_NAME
};
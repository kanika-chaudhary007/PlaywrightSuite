// PD Base Test - shared test data loading (same pattern as PPF baseTest)
const path = require('path');
const playwright = require('@playwright/test');
const base = playwright.test;
const expect = playwright.expect;
const { devices } = require('@playwright/test');
const configLoader = require('../../utils/configLoader');
const ExcelFileReader = require('../../utils/excelReader');
const { config } = require('../../utils/config.js');
const { generateReportNow } = require('../../utils/allureReportGenerator.js');

/**
 * Extends the base `page` fixture: if the running spec file's name contains "Msite" or "mobile"
 * (e.g. pdComponentsVerificationMsite.spec.js), apply iPhone 12 Pro viewport + user-agent emulation
 * before the test body runs. Desktop PD specs (no "Msite"/"mobile" in filename) are untouched —
 * this check is false for them, so `page` behaves exactly as the plain Playwright fixture.
 */
const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    const testFilePath = testInfo.file || '';
    const isMsiteTest = testFilePath.toLowerCase().includes('msite') || testFilePath.toLowerCase().includes('mobile');

    if (isMsiteTest) {
      const mobileDevice = devices['iPhone 12 Pro'];
      await page.setViewportSize(mobileDevice.viewport);

      await page.route('**/*', (route) => {
        const headers = {
          ...route.request().headers(),
          'User-Agent': mobileDevice.userAgent
        };
        route.continue({ headers });
      });

      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'platform', { get: () => 'iPhone' });
        Object.defineProperty(navigator, 'maxTouchPoints', { get: () => 5 });
        Object.defineProperty(navigator, 'userAgent', {
          get: () => 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1'
        });
      });

      console.log('📱 Mobile device emulation set for PD msite test (iPhone 12 Pro)');
    }

    await use(page);
  }
});

/**
 * Get test data from Excel (same as PPF/BOS getTestData).
 * Uses config: DataFolder + configLoader.getData(testFilePath) for file path.
 * @param {string} testFilePath - Config key for Excel file (e.g. 'PDRegression')
 * @param {string} sheetName - Sheet name (e.g. 'pdRegression')
 * @param {string} methodName - Filter by TEST_CASE_NAME ('' = all rows)
 * @returns {Promise<Array<Object>>}
 */
async function getTestData(testFilePath, sheetName, methodName) {
  const dataFolder = configLoader.getData('DataFolder') || 'testData/';
  const dataFile = configLoader.getData(testFilePath) || '';

  if (!dataFile) {
    console.warn(`No data file configured for ${testFilePath}`);
    return [];
  }

  const fullPath = path.join(process.cwd(), dataFolder, dataFile);

  try {
    // maxCol override: pdRegressionMsite's used range has grown to column CH (86) after the
    // Commercial section-id columns were added — the default maxCol=60 was silently dropping every
    // column beyond it (reading back as '' regardless of what's actually in the cell). Bumped with
    // headroom for future columns.
    const data = await ExcelFileReader.getDataForDataProviderBounded(fullPath, sheetName, methodName, { maxCol: 120 });
    return data;
  } catch (error) {
    console.error(`Error reading test data: ${error.message}`);
    return [];
  }
}

// Regenerate Allure report after all tests in this file complete (so report updates per test file)
test.afterAll(async () => {
  await generateReportNow();
});

module.exports = {
  test,
  expect,
  getTestData,
  config,
  configLoader
};

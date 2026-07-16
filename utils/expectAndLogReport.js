// utils/expectAndLogReport.js
// Common method: assert actual text equals expected and attach verification to Allure report.
// Use wherever you verify text with expect(actual.trim()).toBe(expected).

const { expect } = require('@playwright/test');

/**
 * Asserts that actual (trimmed) equals expected, and attaches the verification to the Allure report when testInfo is provided.
 * Use for any text verification so the report automatically shows actual vs expected and match result.
 *
 * @param {string} actual - Actual text (will be trimmed before comparison).
 * @param {string} expected - Expected text.
 * @param {import('@playwright/test').TestInfo} [testInfo] - If provided, actual/expected and match result are attached to the report.
 * @param {string} [attachmentName] - Optional name for the attachment (default: 'Text verification').
 * @param {boolean} [useSoft] - If true, use expect.soft() so failure is recorded but the test continues to next steps.
 * @param {import('@playwright/test').Locator | import('@playwright/test').Page} [screenshotTarget] - Optional locator/page to screenshot when text does not match.
 */
async function expectTextEqualsAndLog(actual, expected, testInfo, attachmentName = 'Text verification', useSoft = false, screenshotTarget) {
  const actualTrimmed = actual != null ? String(actual).trim() : '';
  const expectedStr = expected != null ? String(expected).trim() : '';
  const match = actualTrimmed === expectedStr;

  if (!match && screenshotTarget && typeof screenshotTarget.screenshot === 'function' && testInfo && typeof testInfo.attach === 'function') {
    try {
      // Explicit timeout: without one, a screenshot on an element that never stabilizes (e.g. a
      // large widget with lazy-loaded/animating content) can hang for the entire remaining test
      // budget instead of just failing this one attachment — seen hanging 700+s on a mismatch
      // screenshot of the PG SEO_FAT_FOOTER section, timing out the whole test.
      const screenshotBuffer = await screenshotTarget.screenshot({ timeout: 10000 });
      await testInfo.attach(`${attachmentName} - mismatch screenshot`, {
        body: screenshotBuffer,
        contentType: 'image/png'
      });
    } catch (error) {
      await testInfo.attach(`${attachmentName} - mismatch screenshot error`, {
        body: `Unable to capture mismatch screenshot: ${error?.message || String(error)}`,
        contentType: 'text/plain'
      });
    }
  }

  const assertFn = useSoft ? expect.soft : expect;
  assertFn(actualTrimmed).toBe(expectedStr);

  if (testInfo && typeof testInfo.attach === 'function') {
    await testInfo.attach(attachmentName, {
      body: `Actual: ${actualTrimmed}\nExpected: ${expectedStr}\nMatch: ${match ? 'Yes' : 'No'}`,
      contentType: 'text/plain'
    });
  }
}

module.exports = { expectTextEqualsAndLog };

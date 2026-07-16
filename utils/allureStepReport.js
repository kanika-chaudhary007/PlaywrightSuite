/**
 * Allure step reporting: every visibility/clickability check appears as a step in the report
 * with PASS/FAIL, data values, and screenshot on failure.
 * Use so senior leads get clear insight: which step passed, which failed, and why.
 */

const { allure } = require('allure-playwright');

/** Return this prefix from a step callback to mark the step failed without stopping the test run. */
const STEP_FAIL_PREFIX = '[STEP_FAIL]';

/**
 * Attach a step result to the Allure report (does not create a failing step).
 * Use for optional checks or when you want to record outcome without throwing.
 * @param {import('@playwright/test').TestInfo} [testInfo]
 * @param {string} stepName - Label for the step in the report
 * @param {'PASS'|'FAIL'|'INFO'} status
 * @param {string} details - e.g. "Visible on screen: Yes | Clickable: Yes | Data: value"
 */
async function attachStepResult(testInfo, stepName, status, details = '') {
  if (!testInfo || typeof testInfo.attach !== 'function') return;
  const body = [
    `Status: ${status}`,
    details ? `Details: ${details}` : '',
    `Timestamp: ${new Date().toISOString()}`
  ].filter(Boolean).join('\n');
  await testInfo.attach(stepName, { body, contentType: 'text/plain' });
}

/**
 * Run an async action as an Allure step. On success: attach PASS + optional return value.
 * On failure: attach FAIL + error message, attach screenshot, then rethrow.
 * Use for required checks so the report shows step as failed and includes screenshot.
 * @param {import('@playwright/test').TestInfo} [testInfo]
 * @param {import('@playwright/test').Page} page
 * @param {string} stepName - Step title in report (e.g. "Visibility: OWNER_DETAILS tab")
 * @param {() => Promise<string|void>} stepFn - Async function; return value is attached as details. Throw on failure.
 *   Return a string starting with STEP_FAIL_PREFIX to record FAIL and continue (no throw).
 * @returns {Promise<string|void>}
 */
async function runReportedStep(testInfo, page, stepName, stepFn) {
  const stepBody = async () => {
    try {
      const result = await stepFn();
      if (testInfo && typeof testInfo.attach === 'function') {
        if (typeof result === 'string' && result.startsWith(STEP_FAIL_PREFIX)) {
          const details = result.slice(STEP_FAIL_PREFIX.length).trim() || 'Step failed.';
          await testInfo.attach(stepName + ' - Result', {
            body: `Status: FAIL\nDetails: ${details}\nTimestamp: ${new Date().toISOString()}`,
            contentType: 'text/plain'
          });
        } else {
          const details = typeof result === 'string' ? result : 'Step completed.';
          await testInfo.attach(stepName + ' - Result', {
            body: `Status: PASS\nDetails: ${details}\nTimestamp: ${new Date().toISOString()}`,
            contentType: 'text/plain'
          });
        }
      }
      return result;
    } catch (err) {
      if (testInfo && typeof testInfo.attach === 'function') {
        await testInfo.attach(stepName + ' - FAILED', {
          body: `Status: FAIL\nError: ${err.message}\nTimestamp: ${new Date().toISOString()}`,
          contentType: 'text/plain'
        });
        try {
          const screenshot = await page.screenshot();
          await testInfo.attach(stepName + ' - Screenshot on failure', {
            body: screenshot,
            contentType: 'image/png'
          });
        } catch (e) {
          await testInfo.attach(stepName + ' - Screenshot error', {
            body: `Could not capture screenshot: ${e.message}`,
            contentType: 'text/plain'
          });
        }
      }
      throw err;
    }
  };

  if (allure && typeof allure.step === 'function') {
    return await allure.step(stepName, stepBody);
  }
  return await stepBody();
}

module.exports = { attachStepResult, runReportedStep, STEP_FAIL_PREFIX };

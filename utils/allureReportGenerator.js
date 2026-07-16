// utils/allureReportGenerator.js
// Shared Allure report generation. Use generateReportNow() in test.afterAll() so the report
// is updated after each test file completes (not only at the end of the full run).

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const projectRoot = process.cwd();
const resultsDir = path.join(projectRoot, 'allure-results');
const reportsDir = path.join(projectRoot, 'allure-reports');
const latestReportDir = path.join(projectRoot, 'allure-report');

/**
 * Update the "latest" Allure report from current allure-results.
 * Safe to call from test.afterAll() so the report is generated as each test file completes.
 * Does not throw; logs errors only.
 */
async function generateReportNow() {
  try {
    if (!fs.existsSync(resultsDir) || fs.readdirSync(resultsDir).length === 0) {
      return;
    }
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }
    execSync(`npx allure generate "${resultsDir}" --clean -o "${latestReportDir}"`, {
      stdio: 'pipe',
      cwd: projectRoot
    });
  } catch (err) {
    console.warn('⚠️  Allure report update (after file):', err.message || err);
  }
}

/**
 * Full report generation: timestamped report + preserve history + update latest.
 * Used by global-teardown at the end of the entire run.
 */
async function generateFullReport() {
  if (!fs.existsSync(resultsDir) || fs.readdirSync(resultsDir).length === 0) {
    return;
  }
  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').replace('T', '_').split('.')[0];
  const timestampedReportDir = path.join(reportsDir, `report-${timestamp}`);
  console.log(`   Report: ${timestampedReportDir}`);

  try {
    execSync(`npx allure generate "${resultsDir}" -o "${timestampedReportDir}"`, {
      stdio: 'pipe',
      cwd: projectRoot
    });
  } catch (e) {
    console.error('⚠️  Error generating timestamped report:', e.message);
    return;
  }

  const historyFrom = path.join(timestampedReportDir, 'history');
  const historyTo = path.join(resultsDir, 'history');
  if (fs.existsSync(historyFrom)) {
    fs.cpSync(historyFrom, historyTo, { recursive: true });
  }

  console.log('   Updating latest report...');
  try {
    execSync(`npx allure generate "${resultsDir}" --clean -o "${latestReportDir}"`, {
      stdio: 'pipe',
      cwd: projectRoot
    });
  } catch (e) {
    console.error('⚠️  Error updating latest report:', e.message);
  }
}

module.exports = { generateReportNow, generateFullReport };

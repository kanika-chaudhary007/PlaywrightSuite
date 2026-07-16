const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const projectRoot = process.cwd();
const resultsDir = path.join(projectRoot, 'allure-results');
const reportsDir = path.join(projectRoot, 'allure-reports');
const latestReportDir = path.join(projectRoot, 'allure-report');

// Create reports directory if it doesn't exist
if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir, { recursive: true });
}

// Generate timestamp for this report
const timestamp = new Date().toISOString().replace(/[:.]/g, '-').replace('T', '_').split('.')[0];
const timestampedReportDir = path.join(reportsDir, `report-${timestamp}`);

console.log('📊 Generating Allure report...');
console.log(`   Results: ${resultsDir}`);
console.log(`   Report: ${timestampedReportDir}`);

try {
  // Generate report with timestamp (don't clean results, preserve them for history)
  execSync(`npx allure generate "${resultsDir}" -o "${timestampedReportDir}"`, {
    stdio: 'inherit',
    cwd: projectRoot
  });

  // Create/update latest symlink (or copy on Windows)
  if (fs.existsSync(latestReportDir)) {
    // Remove old latest report
    fs.rmSync(latestReportDir, { recursive: true, force: true });
  }
  
  // Copy to latest (Windows doesn't support symlinks well)
  fs.cpSync(timestampedReportDir, latestReportDir, { recursive: true });

  console.log(`\n✅ Report generated successfully!`);
  console.log(`   Timestamped: ${timestampedReportDir}`);
  console.log(`   Latest: ${latestReportDir}`);
  console.log(`\n📁 All historical reports are saved in: ${reportsDir}`);

  // Open the latest report
  console.log(`\n🌐 Opening latest report in browser...\n`);
  execSync(`npx allure open "${latestReportDir}"`, {
    stdio: 'inherit',
    cwd: projectRoot
  });

} catch (error) {
  console.error('❌ Error generating report:', error.message);
  process.exit(1);
}


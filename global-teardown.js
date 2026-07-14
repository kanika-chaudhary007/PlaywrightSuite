const fs = require('fs');
const path = require('path');
const { ErrorHandler } = require('./utils/errorHandler.js');
const { generateFullReport } = require('./utils/allureReportGenerator.js');

async function globalTeardown() {
  try {
    const projectRoot = process.cwd();
    const resultsDir = path.join(projectRoot, 'allure-results');
    const reportsDir = path.join(projectRoot, 'allure-reports');

    if (fs.existsSync(resultsDir) && fs.readdirSync(resultsDir).length > 0) {
      console.log('\n📊 Auto-generating Allure report...');
      console.log(`   Results: ${resultsDir}`);
      await generateFullReport();
      console.log('📊 Allure trend history preserved for next run');
      console.log(`   Latest: ${path.join(projectRoot, 'allure-report')}`);
      console.log(`📁 All historical reports are saved in: ${reportsDir}`);
      console.log('✅ Report generated successfully!');
    } else {
      console.log('ℹ️  No test results found, skipping report generation');
    }

    // Cleanup old error screenshots (older than 7 days)
    const errorDir = path.join(process.cwd(), 'errors');
    if (fs.existsSync(errorDir)) {
      const errorHandler = new ErrorHandler(null, null);
      const deletedCount = await errorHandler.cleanupOldErrors(7);
      if (deletedCount > 0) {
        console.log(`🧹 Cleaned up ${deletedCount} old error screenshots`);
      }
    }

    console.log('✅ Global teardown completed successfully');
  } catch (error) {
    console.error('❌ Error in global teardown:', error.message);
    // Don't throw - teardown errors shouldn't fail the test run
  }
}

module.exports = globalTeardown;

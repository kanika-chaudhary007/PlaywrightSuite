// utils/config.js
const path = require('path');
const fs = require('fs');

/**
 * Environment Configuration Manager
 * Loads environment-specific configuration from .env files
 */

// Load environment variables from .env file
function loadEnvFile(env = null) {
  const envName = env || process.env.ENV || 'dev';
  const envFile = path.join(__dirname, '..', `.env.${envName}`);
  const defaultEnvFile = path.join(__dirname, '..', '.env');

  // Try to load environment-specific file first, then default
  if (fs.existsSync(envFile)) {
    require('dotenv').config({ path: envFile });
    console.log(`✅ Loaded environment config from .env.${envName}`);
  } else if (fs.existsSync(defaultEnvFile)) {
    require('dotenv').config({ path: defaultEnvFile });
    console.log(`✅ Loaded environment config from .env`);
  } else {
    console.warn(`⚠️  No .env file found. Using default values.`);
  }
}

// Load environment on module load
loadEnvFile();

/**
 * Configuration object with defaults
 */
const config = {
  // Environment
  env: process.env.ENV || 'dev',
  
  // Application URLs
  baseUrl: process.env.BASE_URL || 'https://www.99acres.com/',
  
  // Browser Configuration
  browser: process.env.BROWSER || 'chromium', // chromium, firefox, webkit
  headless: process.env.HEADLESS === 'true' || false,
  slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO, 10) : 0,
  
  // Viewport
  viewportWidth: process.env.VIEWPORT_WIDTH ? parseInt(process.env.VIEWPORT_WIDTH, 10) : 1920,
  viewportHeight: process.env.VIEWPORT_HEIGHT ? parseInt(process.env.VIEWPORT_HEIGHT, 10) : 1080,
  
  // Timeouts
  navigationTimeout: process.env.NAVIGATION_TIMEOUT ? parseInt(process.env.NAVIGATION_TIMEOUT, 10) : 90000,
  actionTimeout: process.env.ACTION_TIMEOUT ? parseInt(process.env.ACTION_TIMEOUT, 10) : 10000,
  testTimeout: process.env.TEST_TIMEOUT ? parseInt(process.env.TEST_TIMEOUT, 10) : 120000,
  
  // Element interaction timeouts
  elementVisibilityTimeout: process.env.ELEMENT_VISIBILITY_TIMEOUT ? parseInt(process.env.ELEMENT_VISIBILITY_TIMEOUT, 10) : 10000,
  elementClickTimeout: process.env.ELEMENT_CLICK_TIMEOUT ? parseInt(process.env.ELEMENT_CLICK_TIMEOUT, 10) : 10000,
  elementFillTimeout: process.env.ELEMENT_FILL_TIMEOUT ? parseInt(process.env.ELEMENT_FILL_TIMEOUT, 10) : 5000,
  elementSelectTimeout: process.env.ELEMENT_SELECT_TIMEOUT ? parseInt(process.env.ELEMENT_SELECT_TIMEOUT, 10) : 10000,
  
  // Wait timeouts
  networkIdleTimeout: process.env.NETWORK_IDLE_TIMEOUT ? parseInt(process.env.NETWORK_IDLE_TIMEOUT, 10) : 30000,
  domReadyTimeout: process.env.DOM_READY_TIMEOUT ? parseInt(process.env.DOM_READY_TIMEOUT, 10) : 10000,
  pageStableTimeout: process.env.PAGE_STABLE_TIMEOUT ? parseInt(process.env.PAGE_STABLE_TIMEOUT, 10) : 5000,
  
  // Retry and delay timeouts
  retryDelay: process.env.RETRY_DELAY ? parseInt(process.env.RETRY_DELAY, 10) : 1000,
  elementStabilityCheckDelay: process.env.ELEMENT_STABILITY_DELAY ? parseInt(process.env.ELEMENT_STABILITY_DELAY, 10) : 50,
  actionDelay: process.env.ACTION_DELAY ? parseInt(process.env.ACTION_DELAY, 10) : 1000,
  loginDelay: process.env.LOGIN_DELAY ? parseInt(process.env.LOGIN_DELAY, 10) : 1000,
  loginCompleteDelay: process.env.LOGIN_COMPLETE_DELAY ? parseInt(process.env.LOGIN_COMPLETE_DELAY, 10) : 2000,
  
  // Overlay and interaction timeouts
  overlayDismissTimeout: process.env.OVERLAY_DISMISS_TIMEOUT ? parseInt(process.env.OVERLAY_DISMISS_TIMEOUT, 10) : 500,
  overlayClickTimeout: process.env.OVERLAY_CLICK_TIMEOUT ? parseInt(process.env.OVERLAY_CLICK_TIMEOUT, 10) : 1000,
  
  // Test Execution
  workers: process.env.WORKERS ? parseInt(process.env.WORKERS, 10) : undefined,
  retries: process.env.RETRIES ? parseInt(process.env.RETRIES, 10) : 0,
  fullyParallel: process.env.FULLY_PARALLEL !== 'false',
  
  
  // Reporting
  allureResultsDir: process.env.ALLURE_RESULTS_DIR || './allure-results',
  screenshotOnFailure: process.env.SCREENSHOT_ON_FAILURE !== 'false',
  videoOnFailure: process.env.VIDEO_ON_FAILURE !== 'false',
  
  // Debug
  debug: process.env.DEBUG === 'true' || false,
  trace: process.env.TRACE || 'on-first-retry', // on, off, on-first-retry, retain-on-failure
};

/**
 * Get browser-specific configuration
 */
function getBrowserConfig(browserName) {
  const browserConfigs = {
    chromium: {
      name: 'chromium',
      use: { 
        ...require('@playwright/test').devices['Desktop Chrome'],
        headless: config.headless,
        slowMo: config.slowMo,
      },
    },
    firefox: {
      name: 'firefox',
      use: { 
        ...require('@playwright/test').devices['Desktop Firefox'],
        headless: config.headless,
        slowMo: config.slowMo,
      },
    },
    webkit: {
      name: 'webkit',
      use: { 
        ...require('@playwright/test').devices['Desktop Safari'],
        headless: config.headless,
        slowMo: config.slowMo,
      },
    },
  };
  
  return browserConfigs[browserName] || browserConfigs.chromium;
}

/**
 * Get all enabled browsers from environment
 */
function getEnabledBrowsers() {
  const browsersEnv = process.env.BROWSERS || 'chromium';
  return browsersEnv.split(',').map(b => b.trim());
}

/**
 * Print current configuration
 */
function printConfig() {
  console.log('\n📋 Current Configuration:');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`Environment: ${config.env}`);
  console.log(`Base URL: ${config.baseUrl}`);
  console.log(`Browser: ${config.browser}`);
  console.log(`Headless: ${config.headless}`);
  console.log(`Workers: ${config.workers || 'auto'}`);
  console.log(`Retries: ${config.retries}`);
  console.log(`Test Timeout: ${config.testTimeout}ms`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

module.exports = {
  config,
  getBrowserConfig,
  getEnabledBrowsers,
  loadEnvFile,
  printConfig,
};


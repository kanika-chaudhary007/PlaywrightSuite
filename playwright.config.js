// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

/**
 * Load environment variables from file.
 * Priority: .env.{ENV} > .env > defaults
 */
const env = process.env.ENV || 'dev';
const envFile = path.resolve(__dirname, `.env.${env}`);
const defaultEnvFile = path.resolve(__dirname, '.env');

// Try to load environment-specific file first, then default
if (fs.existsSync(envFile)) {
  dotenv.config({ path: envFile });
  console.log(`✅ Loaded environment config from .env.${env}`);
} else if (fs.existsSync(defaultEnvFile)) {
  dotenv.config({ path: defaultEnvFile });
  console.log(`✅ Loaded environment config from .env`);
} else {
  console.warn(`⚠️  No .env file found. Using default values.`);
}

// Get configuration from environment variables
const config = {
  env: env,
  baseURL: process.env.BASE_URL || 'https://www.99acres.com/',
  headless: process.env.HEADLESS === 'true' || false,
  slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO, 10) : 0,
  workers: process.env.WORKERS ? parseInt(process.env.WORKERS, 10) : undefined,
  retries: process.env.RETRIES ? parseInt(process.env.RETRIES, 10) : 1,
  fullyParallel: process.env.FULLY_PARALLEL !== 'false',
  testTimeout: process.env.TEST_TIMEOUT ? parseInt(process.env.TEST_TIMEOUT, 10) : 600000,
  screenshotOnFailure: process.env.SCREENSHOT_ON_FAILURE !== 'false',
  videoOnFailure: process.env.VIDEO_ON_FAILURE !== 'false',
  trace: process.env.TRACE || 'on-first-retry',
};

// Force single worker whenever worker count is configured as 2
const normalizeWorkers = (workers) => (workers === 2 ? 1 : workers);

// Get enabled browsers
const enabledBrowsers = (process.env.BROWSERS || 'chromium').split(',').map(b => b.trim());

// Build projects array based on enabled browsers
const browserProjects = [];

if (enabledBrowsers.includes('chromium')) {
  browserProjects.push({
    name: 'chromium',
    use: { 
      ...devices['Desktop Chrome'],
      headless: config.headless,
      ...(config.slowMo > 0 && { launchOptions: { slowMo: config.slowMo } }),
    },
  });
}

if (enabledBrowsers.includes('firefox')) {
  browserProjects.push({
    name: 'firefox',
    use: { 
      ...devices['Desktop Firefox'],
      headless: config.headless,
      ...(config.slowMo > 0 && { launchOptions: { slowMo: config.slowMo } }),
    },
  });
}

if (enabledBrowsers.includes('webkit')) {
  browserProjects.push({
    name: 'webkit',
    use: { 
      ...devices['Desktop Safari'],
      headless: config.headless,
      ...(config.slowMo > 0 && { launchOptions: { slowMo: config.slowMo } }),
    },
  });
}

// If no browsers enabled, default to chromium
if (browserProjects.length === 0) {
  browserProjects.push({
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  });
}

// Create separate projects for Desktop and Msite tests
// Each project will run in its own worker
const projects = [];

browserProjects.forEach(browserProject => {
  // Desktop project
  projects.push({
    ...browserProject,
    name: `${browserProject.name}-desktop`,
    testMatch: /.*BOSDesktopNewRevampTest\.spec\.js$/,
    workers: 1,          // 👈 force 1 worker
    fullyParallel: false
  });

  // Msite project
  projects.push({
    ...browserProject,
    name: `${browserProject.name}-msite`,
    testMatch: /.*BOSOwnerMsite\.spec\.js$/,
    workers: 1,          // 👈 force 1 worker
    fullyParallel: false
  });

  // PPF project
  projects.push({
    ...browserProject,
    name: `${browserProject.name}-ppf`,
    testMatch: /.*PPF.*\.spec\.js$/,
    workers: 1,          // 👈 force 1 worker
    fullyParallel: false
  });

  // PD project (Components Verification etc.) — desktop only; Msite specs run under the -pd-msite project below
  projects.push({
    ...browserProject,
    name: `${browserProject.name}-pd`,
    testMatch: /.*\/PD\/(?!.*Msite).*\.spec\.js$/,
    workers: normalizeWorkers(2),
    fullyParallel: false
  });

  // PD Msite project — mobile emulation is applied in tests/PD/baseTest.js based on the spec filename
  projects.push({
    ...browserProject,
    name: `${browserProject.name}-pd-msite`,
    testMatch: /.*\/PD\/.*Msite\.spec\.js$/,
    workers: 1,
    fullyParallel: false,
    // TEMPORARY: retries forced to 0 for Msite while iterating on RES_* placeholder methods —
    // failures are expected/frequent right now and a retry just doubles debugging time for no
    // benefit. Scoped to this project only, desktop's retries are untouched. Revert (remove this
    // line) once Msite is out of the exploratory phase.
    retries: 0
  });
});


/**
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  globalSetup: path.resolve(__dirname, './global-setup.js'),
  globalTeardown: path.resolve(__dirname, './global-teardown.js'),
  testDir: './tests',
  
  /* Run tests in files in parallel */
  fullyParallel: config.fullyParallel,
  
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  
  /* Retry on CI only */
  retries: config.retries,
  
  /* Opt out of parallel tests on CI. */
  workers: normalizeWorkers(config.workers ?? 2),
  
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['list'],                           // default console logs
    ['allure-playwright']               // Allure reporting
  ],
  
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: config.baseURL,
    screenshot: config.screenshotOnFailure ? 'only-on-failure' : 'off',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    video: config.videoOnFailure ? 'retain-on-failure' : 'off',
    trace: config.trace === 'on' || config.trace === 'off' || config.trace === 'retain-on-failure' || config.trace === 'retry-with-trace'
      ? config.trace
      : undefined,
    /* Timeout for each action (from config) */
    actionTimeout: config.actionTimeout,
    navigationTimeout: config.navigationTimeout,
  },

  /* Configure projects for major browsers */
  projects: projects,

  /* Global timeout for each test */
  timeout: config.testTimeout,
});












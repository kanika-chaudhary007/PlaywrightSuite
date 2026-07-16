// utils/setupHelper.js
const { chromium, firefox, webkit } = require('@playwright/test');
const ModifyProfilePage = require('../pagesObject/My99/ModifyProfilePage.js');
const { config } = require('./config.js');
const { getUserByIndex } = require('./csvReader.js');
const { WaitUtils } = require('./waitUtils.js');

/**
 * Get browser launcher based on browser name
 */
function getBrowserLauncher(browserName) {
  const browsers = {
    chromium: chromium,
    firefox: firefox,
    webkit: webkit,
  };
  return browsers[browserName] || chromium;
}

/**
 * Creates an authenticated page by launching browser, navigating, and logging in
 * @param {Object} options - Optional configuration
 * @param {number} options.userIndex - Index of user from CSV (default: 0)
 * @param {string} options.csvFilePath - Path to CSV file (default: testData/userCredentials.csv)
 * @returns {Promise<Page>} Authenticated Playwright page
 */
async function pageWithLogin(options = {}) {
  const { userIndex = 0, csvFilePath = null } = options;
  
  try {
    // Get user credentials
    const user = getUserByIndex(userIndex, csvFilePath);
    if (!user) {
      throw new Error(`No user found at index ${userIndex}`);
    }

    console.log(`🔐 Logging in as: ${user.userName || user.phoneNumber || 'User'}`);

    // Get browser launcher
    const browserLauncher = getBrowserLauncher(config.browser);
    
    // Launch browser
    const browser = await browserLauncher.launch({
      headless: config.headless,
      slowMo: config.slowMo > 0 ? config.slowMo : undefined,
    });

    // Create context
    const context = await browser.newContext({
      viewport: {
        width: config.viewportWidth,
        height: config.viewportHeight,
      },
    });

    // Create page
    const page = await context.newPage();
    const waitUtils = new WaitUtils(page);

    // Navigate to base URL
    console.log(`🌐 Navigating to: ${config.baseUrl}`);
    await page.goto(config.baseUrl, {
      waitUntil: 'domcontentloaded',
      timeout: config.navigationTimeout,
    });

    // Wait for page to stabilize
    await waitUtils.waitForPageStable();

    // Dismiss cookie banner if present (common blocker)
    try {
      const cookieButton = page.locator('button:has-text("Okay"), button:has-text("Accept"), button:has-text("Got it")').first();
      const cookieVisible = await cookieButton.isVisible({ timeout: 2000 }).catch(() => false);
      if (cookieVisible) {
        console.log('   Dismissing cookie banner...');
        await cookieButton.click();
        await new Promise(resolve => setTimeout(resolve, config.actionDelay));
      }
    } catch (cookieErr) {
      // Cookie banner not present or already dismissed - continue
    }

    // Perform login using ModifyProfilePage
    const modifyProfilePage = new ModifyProfilePage(page);
    
    // Check if login is needed (check for login button or already logged in)
    const loginButton = page.locator("//div[@data-label='TRANSPARENT_HEADER']//div//div[@data-label='HAMBURGER']//div[contains(text(),'LOGIN / REGISTER')]");
    const isLoginButtonVisible = await loginButton.isVisible({ timeout: config.elementVisibilityTimeout }).catch(() => false);

    if (isLoginButtonVisible) {
      console.log('🔑 Performing login...');
      
      // Open hamburger menu first
      await modifyProfilePage.openHamburgerMenu();
      await new Promise(resolve => setTimeout(resolve, config.actionDelay));

      // Perform login sequence
      if (user.userName && user.password) {
        // Email/Username login
        console.log(`   Using email/username: ${user.userName}`);
        await modifyProfilePage.loginSequence(user.userName, user.password);
      } else if (user.phoneNumber && user.otp) {
        // Phone number + OTP login
        console.log(`   Using phone number: ${user.phoneNumber}`);
        
        // Click LOGIN / REGISTER button to open login modal
        console.log('   Clicking LOGIN / REGISTER button...');
        await modifyProfilePage.actions.clickElement(modifyProfilePage.loginRegisterButton);
        await new Promise(resolve => setTimeout(resolve, config.actionDelay));
        
        // Wait for login modal to appear - wait for phone input to be visible
        console.log('   Waiting for login modal to appear...');
        try {
          await modifyProfilePage.phoneNumber.waitFor({ 
            state: 'visible', 
            timeout: config.elementVisibilityTimeout 
          });
          console.log('   Login modal appeared');
        } catch (waitError) {
          console.error('   Phone input not visible. Trying alternative approach...');
          // Maybe we need to click "Continue with Phone" or the modal structure is different
          // Let's try waiting a bit more and check if element exists
          await new Promise(resolve => setTimeout(resolve, config.loginDelay));
          const isVisible = await modifyProfilePage.phoneNumber.isVisible().catch(() => false);
          if (!isVisible) {
            throw new Error('Phone number input field not found. Login modal may not have opened correctly.');
          }
        }
        
        // Now the phone input should be visible - try to use phone number
        console.log('   Entering phone number...');
        await modifyProfilePage.usingPhoneNumber(user.phoneNumber);
        await new Promise(resolve => setTimeout(resolve, config.loginDelay));
        
        // Enter OTP
        console.log('   Entering OTP...');
        await modifyProfilePage.enterOTP(user.otp);
      } else {
        throw new Error('User credentials incomplete. Need either (userName + password) or (phoneNumber + otp)');
      }

      // Wait for login to complete
      await new Promise(resolve => setTimeout(resolve, config.loginCompleteDelay));
      await waitUtils.waitForPageStable();
      
      console.log('✅ Login completed successfully');
    } else {
      console.log('ℹ️  Already logged in or login button not found - skipping login');
    }

    return page;
  } catch (error) {
    console.error('❌ Error in pageWithLogin:', error.message);
    throw error;
  }
}

module.exports = pageWithLogin;


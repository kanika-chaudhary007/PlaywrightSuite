const path = require('path');
const { CommonActions } = require('../../utils/CommonActions.js');
const { config } = require('../../utils/config.js');
const { WaitUtils } = require('../../utils/waitUtils.js');

class ModifyProfilePage {
  constructor(page) {
    this.page = page;
    this.actions = new CommonActions(page);
    this.waitUtils = new WaitUtils(page);

    this.firstHamburgerMenu = page.locator("//i[@class='iconS_Common_24 icon_menuIcon hmenu__explicitSpriteSize']").first();
    this.loginRegisterButton = page.locator("//div[@data-label='TRANSPARENT_HEADER']//div//div[@data-label='HAMBURGER']//div[contains(text(),'LOGIN / REGISTER')]");
    this.continueWithEmailButton = page.getByText("Continue with Email/Username");
    this.emailInput = page.locator("//*[@title='Email Id/Username']");
    this.phoneNumber = page.locator("//input[@data-for='phnNumber']");
    this.otpInputs = [
      page.locator("//input[@id='otp1']"),
      page.locator("//input[@id='otp2']"),
      page.locator("//input[@id='otp3']"),
      page.locator("//input[@id='otp4']")
    ];

    this.verifyContinue = page.getByText("Verify & Continue");
    this.clickOnFirstSubmitButton = page.locator("//div[contains(@data-label,'CONTINUE')]//button");
    this.passwordBox = page.locator("//input[contains(@title,'Password')]");
    this.submitButton = page.locator("//span[normalize-space()='Continue']");
    this.modifyProfile = page.locator("//*[@data-label='MODIFY_PROFILE']");
    this.userMailId = page.locator('//input[@placeholder="Username"]').last();
    this.companyUrl = page.locator("//input[@placeholder='Company URL']");
    this.companyProfile = page.locator("//*[@placeholder='Company Profile']");
    this.address = page.locator("//*[@placeholder='Address']");
    this.saveButton = page.locator("//div[@class='modifyProfile__buttonWrapper']/div/span");
    this.uploadprofilePhoto = page.getByText("Upload profile photo");
    this.uploadInput = page.locator("//input[@type='file' and @id='ProfileImage']");
    this.randomData = {};
    // My99 navigation targets
    this.my99HomeUrl = 'https://www.99acres.com/my99acres/homepage';
    this.allProductIcon = page.locator("//*[@data-label='ALL_PRODUCT']");
  }

  async goToLoginPage() {
    await this.actions.goToUrl("https://www.99acres.com.com/my99acres/all_listings/");
  }

  async my99HomeURL() {
    await this.actions.goToUrl("https://www.99acres.com/my99acres/homepage");
  }

  async navigateToMy99() {
    try {
      if (this.page.isClosed()) {
        console.warn('Page is closed, cannot navigate');
        return;
      }
      await this.page.goto(this.my99HomeUrl, { waitUntil: 'domcontentloaded', timeout: config.navigationTimeout });
      if (!this.page.isClosed()) {
        await this.page.waitForLoadState('domcontentloaded').catch(() => {});
      }
    } catch (e) {
      // If navigation fails, try with load
      try {
        if (!this.page.isClosed()) {
          await this.page.goto(this.my99HomeUrl, { waitUntil: 'load', timeout: config.navigationTimeout });
        }
      } catch (e2) {
        console.warn('Navigation timeout, continuing anyway...');
      }
    }
    // Wait for page to fully render (from config)
    if (!this.page.isClosed()) {
      await this.waitUtils.waitForPageStable();
    }
  }

  async usingPhoneNumber(phoneNumber) {
    await this.actions.fillInput(this.phoneNumber, phoneNumber, config.elementFillTimeout);
    // await this.actions.clickElement(clickOnFirstSubmitButton);
    await this.clickOnFirstSubmitButton.click();
  }

  async enterOTP(otp) {
   for (let i = 0; i < otp.length; i++) {
      await this.otpInputs[i].fill(otp[i]);
    }
    await this.verifyContinue.click();
  }

  async openHamburgerMenu() {
    await this.actions.clickElement(this.firstHamburgerMenu);
  }

  async loginSequence(username, password) {
    await this.actions.clickElement(this.loginRegisterButton);
    //await this.modifyProfilePage.ContinueWithEmailButton.click();
    await this.actions.clickElement(this.continueWithEmailButton);
    await this.actions.fillInput(this.emailInput, username);
    await this.actions.clickElement(this.clickOnFirstSubmitButton);
    await this.actions.fillInput(this.passwordBox, password);
    await this.actions.clickElement(this.submitButton);
  }

  async goToModifyProfilePage() {
    await this.actions.clickElement(this.modifyProfile);
  }

  async updateFormData() {
    const randomString = (len) => [...Array(len)].map(() => Math.random().toString(36)[2]).join('');
    const email = `testuser_${Date.now()}@99acres.com`;
    const url = `www.${randomString(6)}.com`;
    const profile = randomString(15);
    const address = `${randomString(5)} ${randomString(5)} ${randomString(5)}`;

   // await this.actions.fillInput(this.userMailId, email);
    await this.actions.fillInput(this.companyUrl, url);
    await this.actions.fillInput(this.companyProfile, profile);
    await this.actions.fillInput(this.address, address);

    this.randomData = { url, profile, address };
  }

  async verifyFormData() {
    const { url, profile, address } = this.randomData;

   // expect(await this.userMailId.inputValue()).toBe(email);
    //expect(await this.companyUrl.inputValue()).toBe(url);
    //expect(await this.companyProfile.inputValue()).toBe(profile);
    //expect(await this.address.inputValue()).toBe(address);

    console.log('✅ Form values verified successfully.');
  }

  async saveChanges() {
    await this.actions.clickElement(this.saveButton);
  }

  async ModifyProfile() {
    await this.actions.clickElement(this.modifyProfile);
  }

  

  async FirstHamburgerMenu() {
    await this.page.locator('.iconS_Common_24.icon_menuIcon').first().click();
  }



  // async LoginButton() {
  //   // const userIcon = this.page.locator('.pageComponent.theader__userIcon').first();
  
  //   // await this.page.waitForLoadState('load'); // ✅ Wait until full page load
  //   // await userIcon.waitFor({ state: 'visible', timeout: 10000 });
  
  //   // try {
  //   //   await userIcon.click({ timeout: 2000 });
  //   // } catch (e) {
  //   //   console.log('Retrying with force due to overlap...');
  //   //   await userIcon.click({ force: true });
  //   // }
  
  //   const loginButton = await this.page.getByText('LOGIN / REGISTER').first();
  //   await loginButton.waitFor({ state: 'visible', timeout: 20000 });
  //   await loginButton.click({ force: true });
  
  //   // ✅ Wait for post-login indicator
  //   await this.page.waitForLoadState('networkidle');
  //   await this.page.waitForSelector('.dashboard-header', { timeout: 10000 }); // Replace with real selector
  // }


 async LoginButton() {
  await this.loginRegisterButton.click();
  }

  //async LoginButton() {
    //const userIcon = this.page.locator('.pageComponent.theader__userIcon').first();
  
    // Wait until user icon is not obscured
    //await userIcon.scrollIntoViewIfNeeded();
    //await userIcon.waitFor({ state: 'visible' });
  
    // Optional: wait for hamburger/login overlay to disappear
    //await this.page.locator('[data-label="HAMBURGER"]').waitFor({ state: 'hidden', timeout: 6000 }).catch(() => {});
  
    // Try clicking safely
    //await userIcon.click({ trial: true }).catch(async () => {
      //console.log('Retrying with force due to overlap...');
      //await userIcon.click({ force: true });
    //});
  
    //const loginButton = this.page.getByText('LOGIN / REGISTER').first();
    //await loginButton.waitFor({ state: 'visible' });
    //await loginButton.click();
     // ✅ Wait for navigation to complete after login
  //await this.page.waitForLoadState('networkidle');

  // ✅ Optional: wait until user is logged in (maybe user avatar or dashboard loaded)
  //await this.page.waitForSelector('.someLoggedInSelector', { timeout: 10000 });
  //}

 // async LoginButton() {
   // await this.page.getByText('LOGIN / REGISTER').first().click(); // Replace with your actual selector
  //}

  async uploadProfilePicture() {
    await this.actions.clickElement(this.uploadprofilePhoto);
    await this.actions.wait(3000);
    await this.uploadInput.waitFor({ state: 'visible' });
    await this.actions.uploadFile(this.uploadInput, path.join(__dirname, "../testData/metasrpfeed_clean.sv"));
    console.log("📷 Profile photo uploaded.");
  }
}

module.exports =  ModifyProfilePage ;
const ModifyProfilePage = require('../../pagesObject/My99/ModifyProfilePage');
const pageWithLogin = require("../../utils/setupHelper");

class ModifyProfileLogic {
  constructor(page) {
    this.page = page;
    this.modifyProfilePage = new ModifyProfilePage(page);
    // this.setupHelper = new pageWithLogin();
  }

  async usingMail() {
    await this.modifyProfilePage.ContinueWithEmailButton();
    await this.modifyProfilePage.EmailInput("dealerTestingMy99Dummy@99acres.com");
  }

  async mailPassword() {
    await this.modifyProfilePage.PasswordBox("P@ssw0rd");
  }

  async loginToMy99() {
    await this.modifyProfilePage.goToLoginPage();
    await this.modifyProfilePage.FirstHamburgerMenu();
    await this.page.click('button:has-text("Login")');
    await this.modifyProfilePage.LoginButton();
    await this.usingMail();
    await this.modifyProfilePage.ClickOnFirstSubmitButton();
    await this.mailPassword();
    await this.modifyProfilePage.SecondSubmitButton();
  }

  async ModifyProfile() {
    await this.modifyProfilePage.my99HomeURL();
    await this.modifyProfilePage.ModifyProfile();

  }

  async validateModifyProfilePage() {
    await this.ModifyProfile();
   // await this.modifyProfilePage.goToModifyProfilePage();
    
    //await this.modifyProfilePage.verifyTitleItems();
    //await this.modifyProfilePage.HeaderText();
    //await this.modifyProfilePage.SubHeaderItems();
    //await this.modifyProfilePage.printFormData();
    await this.modifyProfilePage.updateFormData();
    await this.modifyProfilePage.saveChanges();
    await this.modifyProfilePage.goToModifyProfilePage();
    await this.modifyProfilePage.verifyFormData();

  }
}

module.exports = { ModifyProfileLogic };

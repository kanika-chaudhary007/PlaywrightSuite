const { My99DashboardPage } = require('../../pagesObject/My99/My99DashboardPage');
const { ModifyProfileLogic } = require('./ModifyProfileLogic');
const ModifyProfilePage = require('../../pagesObject/My99/ModifyProfilePage');
const { AllProductPage } = require('../../pagesObject/My99/AllProductPage');
const { AllProductsLogic } = require('./AllProductsLogic');

class My99DashboardLogic {
  constructor(page) {
    this.page = page;
    this.my99DashboardPage = new My99DashboardPage(page);
    this.modifyProfileLogic = new ModifyProfileLogic(page);
    this.modifyProfilePage = new ModifyProfilePage(page);
    this.allProductPage = new AllProductPage(page);
    this.allProductLogic = new AllProductsLogic(page);
  }

  async goToMy99Dashboard() {
    await this.modifyProfilePage.navigateToMy99();
    await this.my99DashboardPage.selectNinetyDays();
    await this.my99DashboardPage.goToListings();
    await this.my99DashboardPage.handleAlert();
    await this.my99DashboardPage.goToAllResponses();
    await this.my99DashboardPage.openResponsesFirstUserDropdownAndVerify();
    await this.my99DashboardPage.goToAllRespondents();
    await this.my99DashboardPage.openRespondentsFirstUserDropdownAndVerify();
  }
}

module.exports = { My99DashboardLogic };

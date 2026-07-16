const ListingTupleValidation = require('../../pagesObject/My99/ListingTupleValidationPage');
const { ModifyProfileLogic } = require('./ModifyProfileLogic');
const ModifyProfilePage = require('../../pagesObject/My99/ModifyProfilePage');
const { AllProductPage } = require('../../pagesObject/My99/AllProductPage');
const { AllProductsLogic } = require('./AllProductsLogic');

class ListingTupleValidationLogic {
    constructor(page) {
        this.page = page;
        this.listingTupleValidationPage = new ListingTupleValidation(page);
        this.modifyProfileLogic = new ModifyProfileLogic(page);
        this.modifyProfilePage = new ModifyProfilePage(page);
        this.allProductPage = new AllProductPage(page);
        this.allProductsLogic = new AllProductsLogic(page);
    }

    async listingTupleValidation() {
        await this.modifyProfilePage.navigateToMy99();
        await this.allProductPage.AllProductIcon();
        await this.allProductPage.verifyActivationStatusTabs();
        await this.listingTupleValidationPage.verifyFirstListing();
        await this.allProductPage.clickAndVerifyActivationStatusTabs();
        await this.allProductPage.verifySortDropdownFunctionality();
        await this.allProductPage.verifyListingProjectsDropdownFunctionality();
    }
}

module.exports = { ListingTupleValidationLogic };

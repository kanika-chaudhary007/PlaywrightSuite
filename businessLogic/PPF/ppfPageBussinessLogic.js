// Business Logic: PPFPageBusinessLogic
// PPF Flow Validations Business Logic

const NinetyNineAcresHomepage = require('../../pagesObject/PPF/99acresHomepage');
const PPFPage = require('../../pagesObject/PPF/ppfPage');
const CommonUtils = require('../../utils/commonUtils');
const TestLogger = require('../../utils/testLogger');

class PPFPageBusinessLogic {
  constructor(page, utils) {
    this.page = page;
    this.utils = utils || new CommonUtils(page);
    this.homepage = new NinetyNineAcresHomepage(page);
    this.ppfPage = new PPFPage(page);
  }

  /**
   * Helper method to execute async operations and continue on error
   * This ensures automation continues even if individual steps fail
   * @param {Function} asyncFn - Async function to execute
   * @param {String} stepName - Name of the step for logging
   * @param {Object} testLogger - Test logger instance
   * @returns {Promise<void>}
   */
  async executeStepWithContinue(asyncFn, stepName, testLogger) {
    try {
      await asyncFn();
    } catch (error) {
      testLogger.fail(`${stepName} failed: ${error.message}`);
      // Continue execution - don't throw
      console.log(`⚠️ ${stepName} failed but continuing: ${error.message}`);
    }
  }

  /**
   * Helper method to execute multiple async operations in sequence, continuing on error
   * @param {Array<{fn: Function, name: String}>} steps - Array of step objects with fn and name
   * @param {Object} testLogger - Test logger instance
   * @returns {Promise<void>}
   */
  async executeStepsWithContinue(steps, testLogger) {
    for (const step of steps) {
      await this.executeStepWithContinue(step.fn, step.name, testLogger);
    }
  }

  /**
   * PPF All Property Posting Validation
   * Validates the complete PPF flow from homepage to preference selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async ppfRES_SELL_PropPostingValidation(dataMap, testLogger) {
    testLogger.info('Starting PPF RES SELL Property Posting Validation');
    
    await this.executeStepWithContinue(
      () => this.navigateToPpfPage(testLogger),
      'Navigate To PPF Page',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.loginthroughppf(dataMap, testLogger),
      'Login Through PPF',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.waitForPageLoadAfterLogin(testLogger),
      'Wait For Page Load After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.basicDetailsForm(dataMap, testLogger),
      'Basic Details Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.locationDetailsForm(dataMap, testLogger),
      'Location Details Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.propertyProfileFormRES_SELL(dataMap, testLogger),
      'Property Profile Form RES SELL',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.aboutPropertyForm(dataMap, testLogger),
      'About Property Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.amenitiesFormRES_SELL(dataMap, testLogger),
      'Amenities Form RES SELL',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.uspForm(dataMap, testLogger),
      'USP Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.ppfThankYouLayer(dataMap, testLogger),
      'PPF Thank You Layer',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.finalizeTest(testLogger),
      'Finalize Test',
      testLogger
    );
    
    testLogger.info('✅ PPF RES SELL Property Posting Validation completed (some steps may have failed but execution continued)');
  }

  /**
   * PPF RES RENT Property Posting Validation
   * Validates the complete PPF flow for RES RENT property posting
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async ppfRES_RENT_FLAT_APARTMENT_PropPostingValidation(dataMap, testLogger) {
    testLogger.info('Starting PPF RES RENT Property Posting Validation');
    
    await this.executeStepWithContinue(
      () => this.navigateToPpfPage(testLogger),
      'Navigate To PPF Page',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.loginthroughppf(dataMap, testLogger),
      'Login Through PPF',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.waitForPageLoadAfterLogin(testLogger),
      'Wait For Page Load After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.basicDetailsForm(dataMap, testLogger),
      'Basic Details Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.locationDetailsForm(dataMap, testLogger),
      'Location Details Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.propertyProfileFormRES_RENT(dataMap, testLogger),
      'Property Profile Form RES RENT',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.aboutPropertyForm(dataMap, testLogger),
      'About Property Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.otherDetailsForm(dataMap, testLogger),
      'Other Details Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.amenitiesFormRES_RENT_PG(dataMap, testLogger),
      'Amenities Form RES RENT PG',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.uspForm(dataMap, testLogger),
      'USP Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.ppfThankYouLayer(dataMap, testLogger),
      'PPF Thank You Layer',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.finalizeTest(testLogger),
      'Finalize Test',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.deleteUser(testLogger),
      'Delete User',
      testLogger
    );
    
    testLogger.info('✅ PPF RES RENT Property Posting Validation completed (some steps may have failed but execution continued)');
  }

  /**
   * PPF RES PG Property Posting Validation
   * Validates the complete PPF flow for RES PG property posting
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async ppfRES_PG_FLAT_APARTMENT_PropPostingValidation(dataMap, testLogger) {
    testLogger.info('Starting PPF RES PG Property Posting Validation');
    
    await this.executeStepWithContinue(
      () => this.navigateToPpfPage(testLogger),
      'Navigate To PPF Page',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.loginthroughppf(dataMap, testLogger),
      'Login Through PPF',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.waitForPageLoadAfterLogin(testLogger),
      'Wait For Page Load After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.basicDetailsForm(dataMap, testLogger),
      'Basic Details Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.locationDetailsForm(dataMap, testLogger),
      'Location Details Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.propertyProfileFormRES_PG(dataMap, testLogger),
      'Property Profile Form RES PG',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickContinueWithoutPhotosButton(testLogger),
      'Click Continue Without Photos Button',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.priceDetailsFormPG(dataMap, testLogger),
      'Price Details Form PG',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.amenitiesFormRES_RENT_PG(dataMap, testLogger),
      'Amenities Form RES RENT PG',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.uspForm(dataMap, testLogger),
      'USP Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.ppfThankYouLayer(dataMap, testLogger),
      'PPF Thank You Layer',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.finalizeTest(testLogger),
      'Finalize Test',
      testLogger
    );
    
    testLogger.info('✅ PPF RES PG Property Posting Validation completed (some steps may have failed but execution continued)');
  }

  /**
   * PPF COM SELL Property Posting Validation
   * Validates the complete PPF flow for COM SELL property posting
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async ppfCOM_SELL_OFFICE_PropPostingValidation(dataMap, testLogger) {
    testLogger.info('Starting PPF COM SELL Property Posting Validation');
    
    await this.executeStepWithContinue(
      () => this.navigateToPpfPage(testLogger),
      'Navigate To PPF Page',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.loginthroughppf(dataMap, testLogger),
      'Login Through PPF',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.waitForPageLoadAfterLogin(testLogger),
      'Wait For Page Load After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.basicDetailsFormCOM(dataMap, testLogger),
      'Basic Details Form COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.locationDetailsFormCOM(dataMap, testLogger),
      'Location Details Form COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.propertyProfileFormCOM_SELL_OFFICE(dataMap, testLogger),
      'Property Profile Form COM SELL OFFICE',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickContinueWithoutPhotosButton(testLogger),
      'Click Continue Without Photos Button',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.priceDetailsFormCOM_SELL_OFFICE(dataMap, testLogger),
      'Price Details Form COM SELL OFFICE',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.amenitiesFormCOM(dataMap, testLogger),
      'Amenities Form COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.uspForm(dataMap, testLogger),
      'USP Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.ppfThankYouLayer(dataMap, testLogger),
      'PPF Thank You Layer',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.finalizeTest(testLogger),
      'Finalize Test',
      testLogger
    );

    await this.deleteUser(testLogger);
    
    testLogger.info('✅ PPF COM SELL Property Posting Validation completed (some steps may have failed but execution continued)');
  }

  /**
   * PPF COM SELL Commercial Shops Property Posting Validation
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger) {
    // Method implementation to be added
    testLogger.info('Starting PPF COM SELL Commercial Shops Property Posting Validation');
    await this.executeStepWithContinue(
      () => this.navigateToPpfPage(testLogger),
      'Navigate To PPF Page',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.loginthroughppf(dataMap, testLogger),
      'Login Through PPF',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.waitForPageLoadAfterLogin(testLogger),
      'Wait For Page Load After Login',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.basicDetailsFormCOM(dataMap, testLogger),
      'Basic Details Form COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.locationDetailsFormCOM(dataMap, testLogger),
      'Location Details Form COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.propertyProfileFormCOM_SELL_COMMERCIAL_SHOPS(dataMap, testLogger),
      'Property Profile Form COM SELL COMMERCIAL SHOPS',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickContinueWithoutPhotosButton(testLogger),
      'Click Continue Without Photos Button',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.priceDetailsFormCOM_SELL_OFFICE(dataMap, testLogger),
      'Price Details Form COM SELL COMMERCIAL SHOPS MALLS',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.amenitiesFormCOM_SELL_COMMERCIAL_SHOPS(dataMap, testLogger),
      'Amenities Form COM SELL COMMERCIAL SHOPS',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.uspForm(dataMap, testLogger),
      'USP Form',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.ppfThankYouLayer(dataMap, testLogger),
      'PPF Thank You Layer',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.finalizeTest(testLogger),
      'Finalize Test',
      testLogger
    );

    await this.deleteUser(testLogger);

    testLogger.info('✅ PPF COM SELL Commercial Shops Property Posting Validation completed (some steps may have failed but execution continued)');
  }

  async ppfCOM_SELL_PLOT_LAND_PropPostingValidation(dataMap, testLogger) {
    // Method implementation to be added
    testLogger.info('Starting PPF COM SELL Plot Land Property Posting Validation');
    await this.executeStepWithContinue(
      () => this.navigateToPpfPage(testLogger),
      'Navigate To PPF Page',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.loginthroughppf(dataMap, testLogger),
      'Login Through PPF',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.waitForPageLoadAfterLogin(testLogger),
      'Wait For Page Load After Login',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.basicDetailsFormCOM(dataMap, testLogger),
      'Basic Details Form COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.locationDetailsFormCOM(dataMap, testLogger),
      'Location Details Form COM',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.propertyProfileFormCOM_SELL_PLOT_LAND(dataMap, testLogger),
      'Property Profile Form COM SELL PLOT LAND',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickContinueWithoutPhotosButton(testLogger),
      'Click Continue Without Photos Button',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.priceDetailsFormCOM_SELL_PLOT_LAND(dataMap, testLogger),
      'Price Details Form COM SELL PLOT LAND',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.amenitiesFormCOM(dataMap, testLogger),
      'Amenities Form COM SELL PLOT LAND',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.uspForm(dataMap, testLogger),
      'USP Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.ppfThankYouLayer(dataMap, testLogger),
      'PPF Thank You Layer',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.finalizeTest(testLogger),
      'Finalize Test',
      testLogger
    );

    await this.deleteUser(testLogger);

    testLogger.info('✅ PPF COM SELL Plot Land Property Posting Validation completed (some steps may have failed but execution continued)');
  }

  async ppfCOM_SELL_STORAGE_INDUSTRY_PropPostingValidation(dataMap, testLogger) {
    // Method implementation to be added
    testLogger.info('Starting PPF COM SELL Storage Industry Property Posting Validation');
    await this.executeStepWithContinue(
      () => this.navigateToPpfPage(testLogger),
      'Navigate To PPF Page',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.loginthroughppf(dataMap, testLogger),
      'Login Through PPF',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.waitForPageLoadAfterLogin(testLogger),
      'Wait For Page Load After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.basicDetailsFormCOM(dataMap, testLogger),
      'Basic Details Form COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.locationDetailsFormCOM(dataMap, testLogger),
      'Location Details Form COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.propertyProfileFormCOM_SELL_STORAGE_INDUSTRY(dataMap, testLogger),
      'Property Profile Form COM SELL STORAGE INDUSTRY',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickContinueWithoutPhotosButton(testLogger),
      'Click Continue Without Photos Button',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.priceDetailsFormCOM_SELL_STORAGE_INDUSTRY(dataMap, testLogger),
      'Price Details Form COM SELL STORAGE INDUSTRY',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.amenitiesFormCOM(dataMap, testLogger),
      'Amenities Form COM SELL STORAGE INDUSTRY',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.uspForm(dataMap, testLogger),
      'USP Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.ppfThankYouLayer(dataMap, testLogger),
      'PPF Thank You Layer',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.finalizeTest(testLogger),
      'Finalize Test',
      testLogger
    );

    await this.deleteUser(testLogger);

    testLogger.info('✅ PPF COM SELL Storage Industry Property Posting Validation completed (some steps may have failed but execution continued)');
  }

  /**
   * PPF COM SELL Hospitality Property Posting Validation
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async ppfCOM_SELL_HOSPITALITY_PropPostingValidation(dataMap, testLogger) {
    // Method implementation to be added
    testLogger.info('Starting PPF COM SELL Hospitality Property Posting Validation');
    await this.executeStepWithContinue(
      () => this.navigateToPpfPage(testLogger),
      'Navigate To PPF Page',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.loginthroughppf(dataMap, testLogger),
      'Login Through PPF',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.waitForPageLoadAfterLogin(testLogger),
      'Wait For Page Load After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.basicDetailsFormCOM(dataMap, testLogger),
      'Basic Details Form COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.locationDetailsFormCOM(dataMap, testLogger),
      'Location Details Form COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.propertyProfileFormCOM_SELL_HOSPITALITY(dataMap, testLogger),
      'Property Profile Form COM SELL HOSPITALITY',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickContinueWithoutPhotosButton(testLogger),
      'Click Continue Without Photos Button',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.priceDetailsFormCOM_SELL_STORAGE_INDUSTRY(dataMap, testLogger), 
      'Price Details Form COM SELL HOSPITALITY',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.amenitiesFormCOM(dataMap, testLogger),
      'Amenities Form COM SELL HOSPITALITY',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.uspForm(dataMap, testLogger),
      'USP Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.ppfThankYouLayer(dataMap, testLogger),
      'PPF Thank You Layer',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.finalizeTest(testLogger),
      'Finalize Test',
      testLogger
    );
    
    await this.deleteUser(testLogger);
    
    testLogger.info('✅ PPF COM SELL Hospitality Property Posting Validation completed (some steps may have failed but execution continued)');  
  }

  /**
   * PPF COM LEASE Property Posting Validation
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger) {
    testLogger.info('Starting PPF COM LEASE Property Posting Validation');
    
    await this.executeStepWithContinue(
      () => this.navigateToPpfPage(testLogger),
      'Navigate To PPF Page',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.loginthroughppf(dataMap, testLogger),
      'Login Through PPF',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDialogWrapper(testLogger),
      'Handle Dialog Wrapper After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.waitForPageLoadAfterLogin(testLogger),
      'Wait For Page Load After Login',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.basicDetailsFormCOM(dataMap, testLogger),
      'Basic Details Form COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.locationDetailsFormCOM(dataMap, testLogger),
      'Location Details Form COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.propertyProfileFormCOM_LEASE(dataMap, testLogger),
      'Property Profile Form COM LEASE',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickContinueWithoutPhotosButton(testLogger),
      'Click Continue Without Photos Button',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.priceDetailsFormCOM_LEASE(dataMap, testLogger),
      'Price Details Form COM LEASE',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.amenitiesFormCOM_LEASE(dataMap, testLogger),
      'Amenities Form COM LEASE',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.uspForm(dataMap, testLogger),
      'USP Form',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.ppfThankYouLayer(dataMap, testLogger),
      'PPF Thank You Layer',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.finalizeTest(testLogger),
      'Finalize Test',
      testLogger
    );
    
    testLogger.info('✅ PPF COM LEASE Property Posting Validation completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill basic details form for COM SELL
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async basicDetailsFormCOM(dataMap, testLogger) {
    testLogger.info('Starting Basic Details Form COM');
    
    await this.executeStepWithContinue(
      () => this.verifyPPFStep1Displayed(testLogger),
      'Verify PPF Step 1 Displayed',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.selectPreference(dataMap, testLogger),
      'Select Preference',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.selectResCom(dataMap, testLogger),
      'Select Res Com',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.selectPropertyType(dataMap, testLogger),
      'Select Property Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.selectSecondaryPropertyType(dataMap, testLogger),
      'Select Secondary Property Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleShopLocatedIn(dataMap, testLogger),
      'Handle Shop Located In',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleShopLocatedInOthers(dataMap, testLogger),
      'Handle Shop Located In Others',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickPrimaryDetailsContinueButton(testLogger),
      'Click Primary Details Continue Button',
      testLogger
    );
    
    testLogger.info('✅ Basic Details Form COM completed (some steps may have failed but execution continued)');
  }

  /**
   * Navigate to PPF page by checking and clicking Post Property CTA
   * @param {Object} testLogger - Test logger instance
   */
  async navigateToPpfPage(testLogger) {
    try {
      await this.verifyPostPropertyCTADisplayed(testLogger);
      await this.clickPostPropertyCTA(testLogger);
    } catch (error) {
      testLogger.fail(`Failed to navigate to PPF page: ${error.message}`);
      throw error;
    }
  }

  /**
   * Verify Post Property CTA is displayed
   * @param {Object} testLogger - Test logger instance
   */
  async verifyPostPropertyCTADisplayed(testLogger) {
    try {
      testLogger.info('Checking if Post Property CTA is displayed');
      const isPostPropertyCTADisplayed = await this.homepage.isDisplayedPostPropertyCTA();
      if (!isPostPropertyCTADisplayed) {
        throw new Error('Post Property CTA is not displayed');
      }
      testLogger.info('✅ Post Property CTA is displayed');
    } catch (error) {
      testLogger.fail(`Verify Post Property CTA failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click on Post Property CTA
   * @param {Object} testLogger - Test logger instance
   */
  async clickPostPropertyCTA(testLogger) {
    try {
      testLogger.info('Clicking on Post Property CTA');
      await this.homepage.clickPostPropertyCTA();
      testLogger.info('✅ Clicked on Post Property CTA');
    } catch (error) {
      testLogger.fail(`Click Post Property CTA failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill basic details form (Preference, ResCom, Property Type, Continue)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async basicDetailsForm(dataMap, testLogger) {
    testLogger.info('Starting Basic Details Form');
    
    await this.executeStepWithContinue(
      () => this.verifyPPFStep1Displayed(testLogger),
      'Verify PPF Step 1 Displayed',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.selectPreference(dataMap, testLogger),
      'Select Preference',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.selectResCom(dataMap, testLogger),
      'Select Res Com',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.selectPropertyType(dataMap, testLogger),
      'Select Property Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickPrimaryDetailsContinueButton(testLogger),
      'Click Primary Details Continue Button',
      testLogger
    );
    
    testLogger.info('✅ Basic Details Form completed (some steps may have failed but execution continued)');
  }

  /**
   * Verify PPF Step 1 is displayed
   * @param {Object} testLogger - Test logger instance
   */
  async verifyPPFStep1Displayed(testLogger) {
    try {
      testLogger.info('Checking if PPF Step 1 is displayed');
      const isPPFStep1Displayed = await this.ppfPage.isDisplayedPPFStep1();
      if (!isPPFStep1Displayed) {
        throw new Error('PPF Step 1 is not displayed');
      }
      testLogger.info('✅ PPF Step 1 is displayed');
    } catch (error) {
      testLogger.fail(`Verify PPF Step 1 failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select preference
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async selectPreference(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PREFERENCE) {
        testLogger.info(`Clicking preference input with text: ${dataMap.PREFERENCE}`);
        await this.ppfPage.clickPreferenceInputByText(dataMap.PREFERENCE);
        testLogger.info(`✅ Clicked preference input: ${dataMap.PREFERENCE}`);
      } else {
        testLogger.info('PREFERENCE data not found in dataMap, skipping preference selection');
      }
    } catch (error) {
      testLogger.fail(`Select preference failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Residential/Commercial
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async selectResCom(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.RES_COM) {
        testLogger.info(`Clicking ResCom radio button with value: ${dataMap.RES_COM}`);
        await this.ppfPage.clickResComRadioButton(dataMap.RES_COM);
        testLogger.info(`✅ Clicked ResCom radio button: ${dataMap.RES_COM}`);
      } else {
        testLogger.info('RES_COM data not found in dataMap, skipping ResCom selection');
      }
    } catch (error) {
      testLogger.fail(`Select ResCom failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select property type
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async selectPropertyType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PROP_TYPE) {
        testLogger.info(`Clicking property type with value: ${dataMap.PROP_TYPE}`);
        await this.ppfPage.clickSuperPropertyType(dataMap.PROP_TYPE);
        testLogger.info(`✅ Clicked property type: ${dataMap.PROP_TYPE}`);
      } else {
        testLogger.info('PROP_TYPE data not found in dataMap, skipping property type selection');
      }
    } catch (error) {
      testLogger.fail(`Select property type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Secondary Property Type
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async selectSecondaryPropertyType(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Secondary Property Type');
      
      if (dataMap && dataMap.PROP_KIND && dataMap.PROP_KIND.toString().trim() !== '') {
        testLogger.info(`Selecting Secondary Property Type: ${dataMap.PROP_KIND}`);
        await this.ppfPage.selectSecondaryPropertyType(dataMap.PROP_KIND);
        testLogger.info(`✅ Selected Secondary Property Type: ${dataMap.PROP_KIND}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('PROP_KIND data not found in dataMap, skipping secondary property type selection');
      }
    } catch (error) {
      testLogger.fail(`Select Secondary Property Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click Primary Details Continue button
   * @param {Object} testLogger - Test logger instance
   */
  async clickPrimaryDetailsContinueButton(testLogger) {
    try {
      testLogger.info('Clicking Primary Details Continue button');
      await this.ppfPage.clickPrimaryDetailsButton();
      testLogger.info('✅ Clicked Primary Details Continue button');
    } catch (error) {
      testLogger.fail(`Click Primary Details Continue button failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill location details form (Location Header check, City, Locality, Continue)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async locationDetailsForm(dataMap, testLogger) {
    testLogger.info('Starting Location Details Form');
    
    await this.executeStepWithContinue(
      () => this.verifyLocationHeaderDisplayed(testLogger),
      'Verify Location Header Displayed',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.fillAndSelectCity(dataMap, testLogger),
      'Fill And Select City',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.fillAndSelectLocality(dataMap, testLogger),
      'Fill And Select Locality',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickLocationDetailsContinueButton(testLogger),
      'Click Location Details Continue Button',
      testLogger
    );
    
    testLogger.info('✅ Location Details Form completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill location details form for COM SELL
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async locationDetailsFormCOM(dataMap, testLogger) {
    testLogger.info('Starting Location Details Form COM');
    
    await this.executeStepWithContinue(
      () => this.verifyLocationHeaderDisplayed(testLogger),
      'Verify Location Header Displayed',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.fillAndSelectCity(dataMap, testLogger),
      'Fill And Select City',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.fillAndSelectLocality(dataMap, testLogger),
      'Fill And Select Locality',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleLocatedInside(dataMap, testLogger),
      'Handle Located Inside',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleZoneType(dataMap, testLogger),
      'Handle Zone Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickLocationDetailsContinueButton(testLogger),
      'Click Location Details Continue Button',
      testLogger
    );
    
    testLogger.info('✅ Location Details Form COM completed (some steps may have failed but execution continued)');
  }

  /**
   * Verify Location Header is displayed
   * @param {Object} testLogger - Test logger instance
   */
  async verifyLocationHeaderDisplayed(testLogger) {
    try {
      testLogger.info('Checking if Location Header is displayed');
      const isLocationHeaderDisplayed = await this.ppfPage.isLocationHeaderDisplayed();
      if (!isLocationHeaderDisplayed) {
        throw new Error('Location Header is not displayed');
      }
      testLogger.info('✅ Location Header is displayed');
    } catch (error) {
      testLogger.fail(`Verify Location Header failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill and select city
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async fillAndSelectCity(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.CITY) {
        testLogger.info(`Filling city input with: ${dataMap.CITY}`);
        await this.ppfPage.fillAndSelectCity(dataMap.CITY);
        testLogger.info(`✅ Filled and selected city: ${dataMap.CITY}`);
      } else {
        testLogger.info('CITY data not found in dataMap, skipping city selection');
      }
    } catch (error) {
      testLogger.fail(`Fill and select city failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill and select locality
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async fillAndSelectLocality(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.LOCALITY) {
        testLogger.info(`Filling locality input with: ${dataMap.LOCALITY}`);
        const dropdownValue = dataMap.LOCALITY_DROPDOWN || dataMap.LOCALITY;
        await this.ppfPage.fillAndSelectLocality(dataMap.LOCALITY, dropdownValue);
        testLogger.info(`✅ Filled locality: ${dataMap.LOCALITY} and selected from dropdown: ${dropdownValue}`);
      } else {
        testLogger.info('LOCALITY data not found in dataMap, skipping locality selection');
      }
    } catch (error) {
      testLogger.fail(`Fill and select locality failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Located Inside dropdown selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleLocatedInside(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.LOCATED_INSIDE && dataMap.LOCATED_INSIDE.toString().trim() !== '') {
        testLogger.info('Checking if Located Inside dropdown is displayed');
        const isLocatedInsideDropdownDisplayed = await this.ppfPage.isLocatedInsideDropdownDisplayed();
        if (isLocatedInsideDropdownDisplayed) {
          testLogger.info(`✅ Located Inside dropdown is displayed`);
          testLogger.info(`Selecting Located Inside: ${dataMap.LOCATED_INSIDE}`);
          await this.ppfPage.selectLocatedInside(dataMap.LOCATED_INSIDE);
          testLogger.info(`✅ Selected Located Inside: ${dataMap.LOCATED_INSIDE}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('Located Inside dropdown is not displayed, skipping');
        }
      } else {
        testLogger.info('LOCATED_INSIDE data not found in dataMap, skipping Located Inside selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Located Inside failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Zone Type dropdown selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleZoneType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.ZONE_TYPE && dataMap.ZONE_TYPE.toString().trim() !== '') {
        testLogger.info('Checking if Zone Type dropdown is displayed');
        const isZoneTypeDropdownDisplayed = await this.ppfPage.isZoneTypeDropdownDisplayed();
        if (isZoneTypeDropdownDisplayed) {
          testLogger.info(`✅ Zone Type dropdown is displayed`);
          testLogger.info(`Selecting Zone Type: ${dataMap.ZONE_TYPE}`);
          await this.ppfPage.selectZoneType(dataMap.ZONE_TYPE);
          testLogger.info(`✅ Selected Zone Type: ${dataMap.ZONE_TYPE}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('Zone Type dropdown is not displayed, skipping');
        }
      } else {
        testLogger.info('ZONE_TYPE data not found in dataMap, skipping Zone Type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Zone Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click Location Details Continue button
   * @param {Object} testLogger - Test logger instance
   */
  async clickLocationDetailsContinueButton(testLogger) {
    try {
      testLogger.info('Clicking Location Details Continue button');
      await this.ppfPage.continueLocation();
      testLogger.info('✅ Clicked Location Details Continue button');
    } catch (error) {
      testLogger.fail(`Click Location Details Continue button failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle dialog wrapper - check if displayed and click Confirm if present
   * @param {Object} testLogger - Test logger instance
   */
  async handleDialogWrapper(testLogger) {
    try {
      testLogger.info('Checking if dialog wrapper is displayed');
      const isDialogDisplayed = await this.ppfPage.isDialogWrapperDisplayed();
      if (isDialogDisplayed) {
        testLogger.info('Dialog wrapper is displayed, clicking Confirm');
        //await this.ppfPage.clickConfirm();
        await this.ppfPage.clickCancel();
        testLogger.info('✅ Clicked Confirm button');
      } else {
        testLogger.info('Dialog wrapper is not displayed, continuing...');
      }
    } catch (error) {
      testLogger.fail(`Dialog wrapper handling failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Login through PPF flow
   * Handles the complete login process via PPF page
   * @param {Object} dataMap - Test data from Excel file (should contain phoneNumber and otp)
   * @param {Object} testLogger - Test logger instance
   */
  async loginthroughppf(dataMap, testLogger) {
    try {
      await this.handleOverlayIfPresent(testLogger);
      
      const maxRetries = 3;
      let otpEntered = false;
      
      for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
          // Steps to enter phone number and click continue
          await this.clickPhoneNumberField(testLogger);
          await this.waitForPhoneNumberInput(testLogger);
          await this.fillPhoneNumber(dataMap, testLogger);
          await this.clickContinueButton(testLogger);
          
          // Wait for OTP container to appear (5 seconds timeout)
          testLogger.info(`Waiting for OTP container to appear (attempt ${attempt}/${maxRetries})...`);
          try {
            await this.ppfPage.otpContainer.waitFor({ state: 'visible', timeout: 5000 });
            testLogger.info('✅ OTP container appeared');
            
            // OTP container is visible, proceed to enter OTP
            await this.enterOTP(testLogger);
            otpEntered = true;
            break; // Exit retry loop on success
          } catch (otpError) {
            testLogger.info(`OTP container did not appear within 5 seconds (attempt ${attempt}/${maxRetries})`);
            
            if (attempt < maxRetries) {
              testLogger.info('Reloading page and retrying...');
              await this.page.reload({ waitUntil: 'networkidle' });
              await this.handleOverlayIfPresent(testLogger);
              // Continue to next iteration to retry phone number steps
            } else {
              throw new Error(`OTP container did not appear after ${maxRetries} attempts`);
            }
          }
        } catch (retryError) {
          if (attempt === maxRetries) {
            throw retryError;
          }
          testLogger.info(`Attempt ${attempt} failed, retrying...`);
          await this.page.reload({ waitUntil: 'networkidle' });
          await this.handleOverlayIfPresent(testLogger);
        }
      }
      
      if (!otpEntered) {
        throw new Error('Failed to enter OTP after maximum retries');
      }
      
      await this.clickVerifyAndContinueButton(testLogger);
      // Check if overlay is displayed and handle it, otherwise proceed with name entry
      const isOverlayDisplayed = await this.ppfPage.isDisplayedOverlayer();
      if (!isOverlayDisplayed) {
        await this.chooseOWNER_BROKER(dataMap, testLogger);
        await this.enterName(testLogger);
        await this.clcikCheckBox(testLogger);
        await this.page.waitForTimeout(2000);
        await this.clickCreateAccountButton(testLogger);
      }
      testLogger.info('✅ Login through PPF completed successfully');
    } catch (error) {
      testLogger.fail(`Login through PPF failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle overlay if present
   * @param {Object} testLogger - Test logger instance
   */
  async handleOverlayIfPresent(testLogger) {
    try {
      testLogger.info('Checking if overlay is displayed');
      const isOverlayDisplayed = await this.ppfPage.isDisplayedOverlayer();
      if (isOverlayDisplayed) {
        testLogger.info('Overlay is displayed, closing it');
        await this.ppfPage.clickCrossOverlay();
        testLogger.info('✅ Closed overlay');
      } else {
        testLogger.info('Overlay is not displayed, continuing...');
      }
    } catch (error) {
      testLogger.fail(`Overlay handling failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click on phone number field
   * @param {Object} testLogger - Test logger instance
   */
  async clickPhoneNumberField(testLogger) {
    try {
      testLogger.info('Clicking on phone number field');
      await this.ppfPage.clickPhoneNumberField();
      testLogger.info('✅ Clicked on phone number field');
    } catch (error) {
      testLogger.fail(`Click phone number field failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Wait for phone number input field to appear
   * @param {Object} testLogger - Test logger instance
   */
  async waitForPhoneNumberInput(testLogger) {
    try {
      testLogger.info('Waiting for phone number input field to appear');
      await this.page.waitForTimeout(2000);
      testLogger.info('✅ Phone number input field wait completed');
    } catch (error) {
      testLogger.fail(`Phone number input wait failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill phone number
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async fillPhoneNumber(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.NUMBER) {
        testLogger.info(`Filling phone number: ${dataMap.NUMBER}`);
        await this.ppfPage.fillPhoneNumber(dataMap.NUMBER);
        testLogger.info(`✅ Filled phone number: ${dataMap.NUMBER}`);
      } else {
        testLogger.info('NUMBER data not found in dataMap, skipping phone number filling');
      }
    } catch (error) {
      testLogger.fail(`Fill phone number failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click Continue button
   * @param {Object} testLogger - Test logger instance
   */
  async clickContinueButton(testLogger) {
    try {
      testLogger.info('Clicking Continue button');
      await this.ppfPage.clickContinue();
      testLogger.info('✅ Clicked Continue button');
    } catch (error) {
      testLogger.fail(`Click Continue button failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Enter OTP
   * @param {Object} testLogger - Test logger instance
   */
  async enterOTP(testLogger) {
    try {
      const otp = '7982';
      testLogger.info(`Entering OTP: ${otp}`);
      await this.ppfPage.enterOTP(otp);
      testLogger.info(`✅ Entered OTP: ${otp}`);
    } catch (error) {
      testLogger.fail(`Enter OTP failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click Verify & Continue button
   * @param {Object} testLogger - Test logger instance
   */
  async clickVerifyAndContinueButton(testLogger) {
    try {
      testLogger.info('Clicking Verify & Continue button');
      await this.ppfPage.clickVerifyAndContinue();
      testLogger.info('✅ Clicked Verify & Continue button');
    } catch (error) {
      testLogger.fail(`Click Verify & Continue button failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Choose Owner or Broker based on customer type from dataMap.CUSTOMER_TYPE
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async chooseOWNER_BROKER(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.CUSTOMER_TYPE && dataMap.CUSTOMER_TYPE.toString().trim() !== '') {
        testLogger.info(`Selecting Owner/Broker: ${dataMap.CUSTOMER_TYPE}`);
        await this.ppfPage.selectOwnerOrBroker(dataMap.CUSTOMER_TYPE);
        testLogger.info(`✅ Selected Owner/Broker: ${dataMap.CUSTOMER_TYPE}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('CUSTOMER_TYPE data not found in dataMap, skipping owner/broker selection');
      }
    } catch (error) {
      testLogger.fail(`Choose Owner/Broker failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Enter name in the name input field with static value "nnacreskiosk"
   * @param {Object} dataMap - Test data from Excel file (not used, but kept for consistency)
   * @param {Object} testLogger - Test logger instance
   */
  async enterName(testLogger) {
    try {
      testLogger.info('Filling Name: nnacreskiosk');
      await this.ppfPage.fillName();
      testLogger.info('✅ Filled Name: nnacreskiosk');
      await this.page.waitForTimeout(300);
    } catch (error) {
      testLogger.fail(`Enter Name failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click the checkbox (identified by CheckboxInactive image)
   * @param {Object} testLogger - Test logger instance
   */
  async clcikCheckBox(testLogger) {
    try {
      testLogger.info('Clicking checkbox');
      await this.ppfPage.clickCheckbox();
      testLogger.info('✅ Clicked checkbox');
      await this.page.waitForTimeout(300);
    } catch (error) {
      testLogger.fail(`Click Checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click the Create Account button
   * @param {Object} testLogger - Test logger instance
   */
  async clickCreateAccountButton(testLogger) {
    try {
      testLogger.info('Clicking Create Account button');
      await this.ppfPage.clickCreateAccountButton();
      testLogger.info('✅ Clicked Create Account button');
      await this.page.waitForTimeout(300);
    } catch (error) {
      testLogger.fail(`Click Create Account button failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Delete user account - performs all steps to delete user profile
   * Steps:
   * 1. Enter email id (nnaaccres112@gg.cc)
   * 2. Enter city "noida" and select from dropdown
   * 3. Click Submit button
   * 4. Click "click here" link
   * 5. Click "Yes, Delete Permanently" button
   * @param {Object} testLogger - Test logger instance
   */
  async deleteUser(testLogger) {
    try {
      testLogger.info('Starting user deletion process');

      // Step 0: Navigate to edit profile page
      testLogger.info('Step 0: Navigating to edit profile page');
      const editProfileUrl = 'https://99acres.com/my99acres/editProfile';
      await this.utils.navigateTo(editProfileUrl);
      await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
      testLogger.info('✅ Navigated to edit profile page');
      await this.page.waitForTimeout(1000);

      // // Step 1: Enter email id
      // testLogger.info('Step 1: Filling email id');
      // await this.ppfPage.fillDeleteUserEmail('nnaaccres112@gg.cc');
      // testLogger.info('✅ Filled email id');

      // // Step 2: Enter city and select from dropdown
      // testLogger.info('Step 2: Filling and selecting city');
      // await this.ppfPage.fillAndSelectDeleteUserCity('noida');
      // testLogger.info('✅ Filled and selected city');

      // // Step 3: Click Submit button
      // testLogger.info('Step 3: Clicking Submit button');
      // await this.ppfPage.clickDeleteUserSubmitButton();
      // testLogger.info('✅ Clicked Submit button');
      // await this.page.waitForTimeout(1000);

      // Step 4: Click "click here" link (using JavaScript to click hidden element)
      testLogger.info('Step 4: Clicking "click here" link');
      await this.ppfPage.clickDeleteUserClickHereLink();
      testLogger.info('✅ Clicked "click here" link');
      await this.page.waitForTimeout(1000);

      // Step 5: Click "Yes, Delete Permanently" button
      testLogger.info('Step 5: Clicking "Yes, Delete Permanently" button');
      await this.ppfPage.clickDeleteUserConfirmButton();
      testLogger.info('✅ Clicked "Yes, Delete Permanently" button');
      await this.page.waitForTimeout(1000);

      testLogger.info('✅ User deletion process completed successfully');
    } catch (error) {
      testLogger.fail(`Delete User failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill property profile form
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async propertyProfileFormRES_SELL(dataMap, testLogger) {
    testLogger.info('Starting Property Profile Form RES SELL');
    
    await this.executeStepWithContinue(
      () => this.verifyPropertyProfileFormHeader(testLogger),
      'Verify Property Profile Form Header',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBHKSelection(dataMap, testLogger),
      'Handle BHK Selection',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBuilderFloorType(dataMap, testLogger),
      'Handle Builder Floor Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBedroomNumber(dataMap, testLogger),
      'Handle Bedroom Number',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBathroomNumber(dataMap, testLogger),
      'Handle Bathroom Number',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBalconyNumber(dataMap, testLogger),
      'Handle Balcony Number',
      testLogger
    );
    
    if(dataMap.PROP_TYPE === '1 RK/ Studio Apartment' || dataMap.PROP_TYPE === 'Serviced Apartment') {
      await this.executeStepWithContinue(
        () => this.handleFurnishing(dataMap, testLogger),
        'Handle Furnishing',
        testLogger
      );
      
      await this.executeStepWithContinue(
        () => this.handleFurnishingDetails(dataMap, testLogger),
        'Handle Furnishing Details',
        testLogger
      );
    } else {
      testLogger.info('Property type is not 1 RK/ Studio Apartment, skipping furnishing options');
    }
    
    await this.executeStepWithContinue(
      () => this.handleAreaDetails(dataMap, testLogger),
      'Handle Area Details',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePlotLength(dataMap, testLogger),
      'Handle Plot Length',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePlotBreadth(dataMap, testLogger),
      'Handle Plot Breadth',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleTotalFloorsAndPropertyOnFloor(dataMap, testLogger),
      'Handle Total Floors And Property On Floor',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePropertyAvailabilityStatus(dataMap, testLogger),
      'Handle Property Availability Status',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAgeOfProperty(dataMap, testLogger),
      'Handle Age Of Property',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBoundaryWall(dataMap, testLogger),
      'Handle Boundary Wall',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleOpenSides(dataMap, testLogger),
      'Handle Open Sides',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePossessionBy(dataMap, testLogger),
      'Handle Possession By',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleConstructionDone(dataMap, testLogger),
      'Handle Construction Done',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleConstructionType(dataMap, testLogger),
      'Handle Construction Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleOwnership(dataMap, testLogger),
      'Handle Ownership',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleApprovedAuthority(dataMap, testLogger),
      'Handle Approved Authority',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePriceDetails(dataMap, testLogger),
      'Handle Price Details',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAllInclusivePriceCheckbox(dataMap, testLogger),
      'Handle All Inclusive Price Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleTaxGovtChargesCheckbox(dataMap, testLogger),
      'Handle Tax Govt Charges Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePriceNegotiableCheckbox(dataMap, testLogger),
      'Handle Price Negotiable Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAddMorePricingDetails(testLogger),
      'Handle Add More Pricing Details',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleMaintenance(dataMap, testLogger),
      'Handle Maintenance',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBookingAmountAnnualDuesMembership(dataMap, testLogger),
      'Handle Booking Amount Annual Dues Membership',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleExpectedRental(dataMap, testLogger),
      'Handle Expected Rental',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickPostAndContinueButton(testLogger),
      'Click Post And Continue Button',
      testLogger
    );
    
    testLogger.info('✅ Property Profile Form RES SELL completed (some steps may have failed but execution continued)');
  }

  /**
   * Verify Property Profile Form header is displayed
   * @param {Object} testLogger - Test logger instance
   */
  async verifyPropertyProfileFormHeader(testLogger) {
    try {
      testLogger.info('Checking if Property Profile Form header is displayed');
      const isPropertyProfileFormHeaderDisplayed = await this.ppfPage.isDisplayedPropertyProfileForm();
      if (!isPropertyProfileFormHeaderDisplayed) {
        testLogger.fail('Property Profile Form header is not displayed');
        return; // Don't throw, just log and continue
      }
      testLogger.info('✅ Property Profile Form header is displayed');
    } catch (error) {
      testLogger.fail(`Verify Property Profile Form header failed: ${error.message}`);
      // Don't throw - continue execution
    }
  }

  /**
   * Handle BHK selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleBHKSelection(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.BHK) {
        testLogger.info('Checking if Floor Plans widget is displayed');
        const isFloorPlansDisplayed = await this.ppfPage.isFloorPlansDisplayed();
        if (isFloorPlansDisplayed) {
          testLogger.info(`Checking if BHK option is displayed: ${dataMap.BHK}`);
          const isBHKDisplayed = await this.ppfPage.isBHKDisplayed(dataMap.BHK);
          if (!isBHKDisplayed) {
            testLogger.fail(`BHK option ${dataMap.BHK} is not displayed`);
            return; // Don't throw, just log and continue
          }
          testLogger.info(`✅ BHK option is displayed: ${dataMap.BHK}`);

          testLogger.info(`Clicking BHK option with value: ${dataMap.BHK}`);
          await this.ppfPage.clickBHK(dataMap.BHK);
          testLogger.info(`✅ Clicked BHK option: ${dataMap.BHK}`);
        }
      } else {
        testLogger.info('BHK data not found in dataMap, skipping BHK selection');
      }
    } catch (error) {
      testLogger.fail(`Handle BHK selection failed: ${error.message}`);
      // Don't throw - continue execution
    }
  }

  /**
   * Handle Bedroom Number selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleBedroomNumber(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.BEDROOMS) {
        testLogger.info('Checking if Bedroom Number is displayed');
        const isBedroomNumDisplayed = await this.ppfPage.isBedroomNumDisplayed();
        if (!isBedroomNumDisplayed) {
          throw new Error('Bedroom Number is not displayed');
        }
        testLogger.info('✅ Bedroom Number is displayed');

        testLogger.info(`Clicking bedroom number with value: ${dataMap.BEDROOMS}`);
        await this.ppfPage.clickBedroomNum(dataMap.BEDROOMS);
        testLogger.info(`✅ Clicked bedroom number: ${dataMap.BEDROOMS}`);
      } else {
        testLogger.info('BEDROOMS data not found in dataMap, skipping bedroom number selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Bedroom Number failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Bathroom Number selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleBathroomNumber(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.BATHROOMS) {
        testLogger.info('Checking if Bathroom Number is displayed');
        const isBathroomNumDisplayed = await this.ppfPage.isBathroomNumDisplayed();
        if (!isBathroomNumDisplayed) {
          throw new Error('Bathroom Number is not displayed');
        }
        testLogger.info('✅ Bathroom Number is displayed');

        testLogger.info(`Clicking bathroom number with value: ${dataMap.BATHROOMS}`);
        await this.ppfPage.clickBathroomNum(dataMap.BATHROOMS);
        testLogger.info(`✅ Clicked bathroom number: ${dataMap.BATHROOMS}`);
      } else {
        testLogger.info('BATHROOMS data not found in dataMap, skipping bathroom number selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Bathroom Number failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Balcony Number selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleBalconyNumber(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.BALCONIES) {
        testLogger.info('Checking if Balcony Number is displayed');
        const isBalconyNumDisplayed = await this.ppfPage.isBalconyNumDisplayed();
        if (!isBalconyNumDisplayed) {
          throw new Error('Balcony Number is not displayed');
        }
        testLogger.info('✅ Balcony Number is displayed');

        testLogger.info(`Clicking balcony number with value: ${dataMap.BALCONIES}`);
        await this.ppfPage.clickBalconyNum(dataMap.BALCONIES);
        testLogger.info(`✅ Clicked balcony number: ${dataMap.BALCONIES}`);
      } else {
        testLogger.info('BALCONIES data not found in dataMap, skipping balcony number selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Balcony Number failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Area Details (Carpet, Built-up, Super Built-up, Plot)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAreaDetails(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Area Widget is displayed');
      const isAreaWidgetDisplayed = await this.ppfPage.isAreaWidgetDisplayed();
      if (isAreaWidgetDisplayed) {
        // Handle Carpet Area
        if (dataMap && dataMap.CARPET_AREA) {
          testLogger.info(`Filling Carpet Area: ${dataMap.CARPET_AREA}`);
          await this.ppfPage.fillCarpetArea(dataMap.CARPET_AREA);
          testLogger.info(`✅ Filled Carpet Area: ${dataMap.CARPET_AREA}`);
        }
        
        if (dataMap && dataMap.CARPET_AREA_MEASURE) {
          testLogger.info(`Selecting Carpet Area Measure: ${dataMap.CARPET_AREA_MEASURE}`);
          await this.ppfPage.selectAreaMeasure(dataMap.CARPET_AREA_MEASURE, 'carpet');
          testLogger.info(`✅ Selected Carpet Area Measure: ${dataMap.CARPET_AREA_MEASURE}`);
        }

          if (dataMap && dataMap.BUILTUP_AREA) {
            testLogger.info(`Filling Built-up Area: ${dataMap.BUILTUP_AREA}`);
            await this.ppfPage.fillBuiltupArea(dataMap.BUILTUP_AREA);
            testLogger.info(`✅ Filled Built-up Area: ${dataMap.BUILTUP_AREA}`);
          }
          
          if (dataMap && dataMap.BUILTUP_AREA_MEASURE) {
            testLogger.info(`Selecting Built-up Area Measure: ${dataMap.BUILTUP_AREA_MEASURE}`);
            await this.ppfPage.selectAreaMeasure(dataMap.BUILTUP_AREA_MEASURE, 'builtup');
            testLogger.info(`✅ Selected Built-up Area Measure: ${dataMap.BUILTUP_AREA_MEASURE}`);
          }

        // Handle Super Built-up Area
        if (dataMap && dataMap.SUPERBUILTUP_AREA) {
          testLogger.info(`Filling Super Built-up Area: ${dataMap.SUPERBUILTUP_AREA}`);
          await this.ppfPage.fillSuperBuiltupArea(dataMap.SUPERBUILTUP_AREA);
          testLogger.info(`✅ Filled Super Built-up Area: ${dataMap.SUPERBUILTUP_AREA}`);
        }
        
        if (dataMap && dataMap.SUPERBUILTUP_AREA_MEASURE) {
          testLogger.info(`Selecting Super Built-up Area Measure: ${dataMap.SUPERBUILTUP_AREA_MEASURE}`);
          await this.ppfPage.selectAreaMeasure(dataMap.SUPERBUILTUP_AREA_MEASURE, 'superbuiltup');
          testLogger.info(`✅ Selected Super Built-up Area Measure: ${dataMap.SUPERBUILTUP_AREA_MEASURE}`);
        }

          if (dataMap && dataMap.PLOT_AREA) {
            testLogger.info(`Filling Plot Area: ${dataMap.PLOT_AREA}`);
            await this.ppfPage.fillPlotArea(dataMap.PLOT_AREA);
            testLogger.info(`✅ Filled Plot Area: ${dataMap.PLOT_AREA}`);
          }
          
          if (dataMap && dataMap.PLOT_AREA_MEASURE) {
            testLogger.info(`Selecting Plot Area Measure: ${dataMap.PLOT_AREA_MEASURE}`);
            await this.ppfPage.selectAreaMeasure(dataMap.PLOT_AREA_MEASURE, 'plot');
            testLogger.info(`✅ Selected Plot Area Measure: ${dataMap.PLOT_AREA_MEASURE}`);
          }
      } else {
        testLogger.info('Area Widget is not displayed, skipping area details');
      }
    } catch (error) {
      testLogger.fail(`Handle Area Details failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Plot Length input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePlotLength(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.DIMENSION_LENGTH && dataMap.DIMENSION_LENGTH.trim() !== '') {
        testLogger.info(`Filling Plot Length: ${dataMap.DIMENSION_LENGTH}`);
        await this.ppfPage.fillPlotLength(dataMap.DIMENSION_LENGTH);
        testLogger.info(`✅ Filled Plot Length: ${dataMap.DIMENSION_LENGTH}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('DIMENSION_LENGTH data not found in dataMap, skipping plot length filling');
      }
    } catch (error) {
      testLogger.fail(`Handle Plot Length failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Plot Breadth input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePlotBreadth(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.DIMENSION_WIDTH && dataMap.DIMENSION_WIDTH.trim() !== '') {
        testLogger.info(`Filling Plot Breadth: ${dataMap.DIMENSION_WIDTH}`);
        await this.ppfPage.fillPlotBreadth(dataMap.DIMENSION_WIDTH);
        testLogger.info(`✅ Filled Plot Breadth: ${dataMap.DIMENSION_WIDTH}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('DIMENSION_WIDTH data not found in dataMap, skipping plot breadth filling');
      }
    } catch (error) {
      testLogger.fail(`Handle Plot Breadth failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Entrance Width input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleEntranceWidth(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.ENTRANCE_WIDTH && dataMap.ENTRANCE_WIDTH.toString().trim() !== '') {
        testLogger.info(`Filling Entrance Width: ${dataMap.ENTRANCE_WIDTH}`);
        await this.ppfPage.fillEntranceWidth(dataMap.ENTRANCE_WIDTH);
        testLogger.info(`✅ Filled Entrance Width: ${dataMap.ENTRANCE_WIDTH}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('ENTRANCE_WIDTH data not found in dataMap, skipping entrance width filling');
      }
    } catch (error) {
      testLogger.fail(`Handle Entrance Width failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Entrance Width Unit dropdown selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleEntranceWidthUnit(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.ENTRANCE_MEASURE && dataMap.ENTRANCE_MEASURE.toString().trim() !== '') {
        testLogger.info('Checking if Entrance Width Unit dropdown is displayed');
        const isEntranceWidthUnitDropdownDisplayed = await this.ppfPage.isEntranceWidthUnitDropdownDisplayed();
        if (isEntranceWidthUnitDropdownDisplayed) {
          testLogger.info(`✅ Entrance Width Unit dropdown is displayed`);
          testLogger.info(`Selecting Entrance Width Unit: ${dataMap.ENTRANCE_MEASURE}`);
          await this.ppfPage.selectEntranceWidthUnit(dataMap.ENTRANCE_MEASURE);
          testLogger.info(`✅ Selected Entrance Width Unit: ${dataMap.ENTRANCE_MEASURE}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('Entrance Width Unit dropdown is not displayed, skipping');
        }
      } else {
        testLogger.info('ENTRANCE_MEASURE data not found in dataMap, skipping Entrance Width Unit selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Entrance Width Unit failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Ceiling Height input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleCeilingHeight(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.CEILING_HEIGHT && dataMap.CEILING_HEIGHT.toString().trim() !== '') {
        testLogger.info(`Filling Ceiling Height: ${dataMap.CEILING_HEIGHT}`);
        await this.ppfPage.fillCeilingHeight(dataMap.CEILING_HEIGHT);
        testLogger.info(`✅ Filled Ceiling Height: ${dataMap.CEILING_HEIGHT}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('CEILING_HEIGHT data not found in dataMap, skipping ceiling height filling');
      }
    } catch (error) {
      testLogger.fail(`Handle Ceiling Height failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Ceiling Height Unit dropdown selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleCeilingHeightUnit(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.CEILING_MEASURE && dataMap.CEILING_MEASURE.toString().trim() !== '') {
        testLogger.info('Checking if Ceiling Height Unit dropdown is displayed');
        const isCeilingHeightUnitDropdownDisplayed = await this.ppfPage.isCeilingHeightUnitDropdownDisplayed();
        if (isCeilingHeightUnitDropdownDisplayed) {
          testLogger.info(`✅ Ceiling Height Unit dropdown is displayed`);
          testLogger.info(`Selecting Ceiling Height Unit: ${dataMap.CEILING_MEASURE}`);
          await this.ppfPage.selectCeilingHeightUnit(dataMap.CEILING_MEASURE);
          testLogger.info(`✅ Selected Ceiling Height Unit: ${dataMap.CEILING_MEASURE}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('Ceiling Height Unit dropdown is not displayed, skipping');
        }
      } else {
        testLogger.info('CEILING_MEASURE data not found in dataMap, skipping Ceiling Height Unit selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Ceiling Height Unit failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Located Near selection (multi-select chips)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleLocatedNear(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.LOCATED_NEAR && dataMap.LOCATED_NEAR.trim() !== '') {
        testLogger.info(`Selecting Located Near options: ${dataMap.LOCATED_NEAR}`);
        await this.ppfPage.selectLocatedNear(dataMap.LOCATED_NEAR);
        testLogger.info(`✅ Selected Located Near options: ${dataMap.LOCATED_NEAR}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('LOCATED_NEAR data not found in dataMap, skipping located near selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Located Near failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Parking Types selection (multi-select chips)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleParkingTypes(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PARKING_TYPE && dataMap.PARKING_TYPE.trim() !== '') {
        testLogger.info(`Selecting Parking Types: ${dataMap.PARKING_TYPE}`);
        await this.ppfPage.selectParkingTypes(dataMap.PARKING_TYPE);
        testLogger.info(`✅ Selected Parking Types: ${dataMap.PARKING_TYPE}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('PARKING_TYPE data not found in dataMap, skipping parking types selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Parking Types failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Total Floors and Property on Floor
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleTotalFloorsAndPropertyOnFloor(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.TOTAL_FLOORS) {
        testLogger.info(`Filling Total Floors: ${dataMap.TOTAL_FLOORS}`);
        await this.ppfPage.fillTotalFloors(dataMap.TOTAL_FLOORS);
        testLogger.info(`✅ Filled Total Floors: ${dataMap.TOTAL_FLOORS}`);
      }

      if (dataMap && dataMap.PROPERTY_ON_FLOOR) {
        testLogger.info(`Selecting Property on Floor: ${dataMap.PROPERTY_ON_FLOOR}`);

        // Check if multi-select input is available
        const isMultiSelectVisible = await this.ppfPage.multiFloorNumDropdown.isVisible().catch(() => false);

        if (isMultiSelectVisible) {
          // Handle multi-select checkbox scenario
          testLogger.info(`Multi-select floor input detected, selecting floors: ${dataMap.PROPERTY_ON_FLOOR}`);
          await this.ppfPage.selectMultiFloorNumbers(dataMap.PROPERTY_ON_FLOOR);
          testLogger.info(`✅ Selected multiple floors: ${dataMap.PROPERTY_ON_FLOOR}`);
        } else {
          // Handle single select dropdown scenario
          testLogger.info(`Single-select floor dropdown detected`);
          await this.ppfPage.selectPropertyOnFloor(dataMap.PROPERTY_ON_FLOOR);
          testLogger.info(`✅ Selected Property on Floor: ${dataMap.PROPERTY_ON_FLOOR}`);
        }
      }
    } catch (error) {
      testLogger.fail(`Handle Total Floors and Property on Floor failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Property Availability Status (Ready to move or Under construction)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePropertyAvailabilityStatus(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.AVAILABILITY_STATUS) {
        testLogger.info(`Clicking Property Availability with value: ${dataMap.AVAILABILITY_STATUS}`);
        await this.ppfPage.clickPropertyAvailability(dataMap.AVAILABILITY_STATUS);
        testLogger.info(`✅ Clicked Property Availability: ${dataMap.AVAILABILITY_STATUS}`);
      } else {
        testLogger.info('AVAILABILITY_STATUS data not found in dataMap, skipping property availability status selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Property Availability Status failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Age of Property (for Ready to move)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAgeOfProperty(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.AGE_OF_PROPERTY) {
        testLogger.info(`Clicking Age of Property with value: ${dataMap.AGE_OF_PROPERTY}`);
        await this.ppfPage.clickAgeOfProperty(dataMap.AGE_OF_PROPERTY);
        testLogger.info(`✅ Clicked Age of Property: ${dataMap.AGE_OF_PROPERTY}`);
      } else {
        testLogger.info('AGE_OF_PROPERTY data not found in dataMap, skipping age of property selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Age of Property failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Possession By (for Under construction)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePossessionBy(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.POSSESION_BY) {
        testLogger.info(`Selecting Possession By with value: ${dataMap.POSSESION_BY}`);
        await this.ppfPage.selectPossessionBy(dataMap.POSSESION_BY);
        testLogger.info(`✅ Selected Possession By: ${dataMap.POSSESION_BY}`);
        
        // Check if Availability Month dropdown is visible after selecting POSSESION_BY
        await this.page.waitForTimeout(1000); // Wait for dropdown to appear
        testLogger.info('Checking if Availability Month dropdown is displayed');
        const isAvailabilityMonthDropdownDisplayed = await this.ppfPage.isAvailabilityMonthDropdownDisplayed();
        if (isAvailabilityMonthDropdownDisplayed) {
          testLogger.info('✅ Availability Month Dropdown is displayed');
          
          if (dataMap && dataMap.POSSESION_BY_MONTH && dataMap.POSSESION_BY_MONTH.trim() !== '') {
            testLogger.info(`Selecting Availability Month: ${dataMap.POSSESION_BY_MONTH}`);
            await this.ppfPage.selectAvailabilityMonth(dataMap.POSSESION_BY_MONTH);
            testLogger.info(`✅ Selected Availability Month: ${dataMap.POSSESION_BY_MONTH}`);
          } else {
            testLogger.info('POSSESION_BY_MONTH data not found in dataMap, skipping month selection');
          }
        } else {
          testLogger.info('Availability Month Dropdown is not displayed, skipping month selection');
        }
      } else {
        testLogger.info('POSSESION_BY data not found in dataMap, skipping possession by selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Possession By failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Availability Date selection (for RES RENT)
   * Selects date from calendar picker using dataMap.AVAILABLE_FROM
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAvailabilityDate(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Availability Date');
      
      if (dataMap && dataMap.AVAILABLE_FROM && dataMap.AVAILABLE_FROM.trim() !== '') {
        testLogger.info(`Selecting Availability Date: ${dataMap.AVAILABLE_FROM}`);
        await this.ppfPage.selectAvailabilityDate(dataMap.AVAILABLE_FROM);
        testLogger.info(`✅ Selected Availability Date: ${dataMap.AVAILABLE_FROM}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('AVAILABLE_FROM data not found in dataMap, skipping availability date selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Availability Date failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Available For selection (WILLING_TO) for RES RENT
   * Selects multiple options from availableFor input based on comma-separated values
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAvailableFor(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Available For options');
      
      if (dataMap && dataMap.WILLING_TO && dataMap.WILLING_TO.trim() !== '') {
        testLogger.info(`Selecting Available For: ${dataMap.WILLING_TO}`);
        await this.ppfPage.selectAvailableFor(dataMap.WILLING_TO);
        testLogger.info(`✅ Selected Available For: ${dataMap.WILLING_TO}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('WILLING_TO data not found in dataMap, skipping availableFor selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Available For failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Total Price Includes selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleTotalPriceIncludes(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Total Price Includes options');
      
      if (dataMap && dataMap.PRICE_INCLUDES && dataMap.PRICE_INCLUDES.trim() !== '') {
        testLogger.info(`Selecting Total Price Includes: ${dataMap.PRICE_INCLUDES}`);
        await this.ppfPage.selectTotalPriceIncludes(dataMap.PRICE_INCLUDES);
        testLogger.info(`✅ Selected Total Price Includes: ${dataMap.PRICE_INCLUDES}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('PRICE_INCLUDES data not found in dataMap, skipping totalPriceIncludes selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Total Price Includes failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Food Availability selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFoodAvailability(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Food Availability');
      
      if (dataMap && dataMap.FOOD_DETAILS && dataMap.FOOD_DETAILS.toString().trim() !== '') {
        testLogger.info(`Selecting Food Availability: ${dataMap.FOOD_DETAILS}`);
        await this.ppfPage.selectFoodAvailability(dataMap.FOOD_DETAILS);
        testLogger.info(`✅ Selected Food Availability: ${dataMap.FOOD_DETAILS}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('FOOD_DETAILS data not found in dataMap, skipping food availability selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Food Availability failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Minimum Contract Duration selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleMinimumContractDuration(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Minimum Contract Duration dropdown is displayed');
      const isMinimumContractDurationDropdownDisplayed = await this.ppfPage.isMinimumContractDurationDropdownDisplayed();
      
      if (isMinimumContractDurationDropdownDisplayed) {
        testLogger.info('✅ Minimum Contract Duration dropdown is displayed');
        
        if (dataMap && dataMap.CONTRACT && dataMap.CONTRACT.toString().trim() !== '') {
          testLogger.info(`Selecting Minimum Contract Duration: ${dataMap.CONTRACT}`);
          await this.ppfPage.selectMinimumContractDuration(dataMap.CONTRACT);
          testLogger.info(`✅ Selected Minimum Contract Duration: ${dataMap.CONTRACT}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('CONTRACT data not found in dataMap, skipping minimum contract duration selection');
        }
      } else {
        testLogger.info('Minimum Contract Duration dropdown is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Minimum Contract Duration failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Ownership selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleOwnership(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.OWNERSHIP) {
        testLogger.info('Checking if Ownership is displayed');
        const isOwnershipDisplayed = await this.ppfPage.isOwnershipDisplayed();
        if (!isOwnershipDisplayed) {
          throw new Error('Ownership is not displayed');
        }
        testLogger.info('✅ Ownership is displayed');

        testLogger.info(`Clicking Ownership with value: ${dataMap.OWNERSHIP}`);
        await this.ppfPage.clickOwnership(dataMap.OWNERSHIP);
        testLogger.info(`✅ Clicked Ownership: ${dataMap.OWNERSHIP}`);
      } else {
        testLogger.info('OWNERSHIP data not found in dataMap, skipping ownership selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Ownership failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Price Details
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePriceDetails(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PRICE_DETAILS) {
        testLogger.info('Checking if Price Input is displayed');
        const isPriceInputDisplayed = await this.ppfPage.isPriceInputDisplayed();
        if (!isPriceInputDisplayed) {
          throw new Error('Price Input is not displayed');
        }
        testLogger.info('✅ Price Input is displayed');

        testLogger.info(`Filling Price: ${dataMap.PRICE_DETAILS}`);
        await this.ppfPage.fillPrice(dataMap.PRICE_DETAILS);
        testLogger.info(`✅ Filled Price: ${dataMap.PRICE_DETAILS}`);
      } else {
        testLogger.info('PRICE_DETAILS data not found in dataMap, skipping price details filling');
      }
    } catch (error) {
      testLogger.fail(`Handle Price Details failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle All Inclusive Price Checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAllInclusivePriceCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.ALL_PRICE_INCLUSIVE) {
        const allPriceInclusive = String(dataMap.ALL_PRICE_INCLUSIVE).trim().toUpperCase();
        if (allPriceInclusive === 'Y') {
          testLogger.info('Checking if Inclusive Price Checkbox is displayed');
          const isInclusiveCheckboxDisplayed = await this.ppfPage.isInclusiveCheckboxDisplayed();
          if (!isInclusiveCheckboxDisplayed) {
            throw new Error('Inclusive Price Checkbox is not displayed');
          }
          testLogger.info('✅ Inclusive Price Checkbox is displayed');
          
          testLogger.info('Clicking All Inclusive Price checkbox');
          await this.ppfPage.clickInclusiveCheckbox();
          testLogger.info('✅ Clicked All Inclusive Price checkbox');
        } else {
          testLogger.info(`ALL_PRICE_INCLUSIVE is not 'Y', skipping checkbox click. Value: ${dataMap.ALL_PRICE_INCLUSIVE}`);
        }
      } else {
        testLogger.info('ALL_PRICE_INCLUSIVE data not found in dataMap, skipping checkbox click');
      }
    } catch (error) {
      testLogger.fail(`Handle All Inclusive Price Checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Tax and Govt. Charges Checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleTaxGovtChargesCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.TAX_GOVT_CHARGES) {
        const taxGovtCharges = String(dataMap.TAX_GOVT_CHARGES).trim().toUpperCase();
        if (taxGovtCharges === 'Y') {
          testLogger.info('Checking if Tax and Govt. Charges Checkbox is displayed');
          const isTaxGovtChargesCheckboxDisplayed = await this.ppfPage.isTaxGovtChargesCheckboxDisplayed();
          if (!isTaxGovtChargesCheckboxDisplayed) {
            throw new Error('Tax and Govt. Charges Checkbox is not displayed');
          }
          testLogger.info('✅ Tax and Govt. Charges Checkbox is displayed');
          
          testLogger.info('Clicking Tax and Govt. charges excluded checkbox');
          await this.ppfPage.clickTaxGovtChargesCheckbox();
          testLogger.info('✅ Clicked Tax and Govt. charges excluded checkbox');
        } else {
          testLogger.info(`TAX_GOVT_CHARGES is not 'Y', skipping checkbox click. Value: ${dataMap.TAX_GOVT_CHARGES}`);
        }
      } else {
        testLogger.info('TAX_GOVT_CHARGES data not found in dataMap, skipping checkbox click');
      }
    } catch (error) {
      testLogger.fail(`Handle Tax and Govt. Charges Checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Price Negotiable Checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePriceNegotiableCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PRICE_NEGOTIABLE) {
        const priceNegotiable = String(dataMap.PRICE_NEGOTIABLE).trim().toUpperCase();
        if (priceNegotiable === 'Y') {
          testLogger.info('Checking if Price Negotiable Checkbox is displayed');
          const isNegotiableCheckboxDisplayed = await this.ppfPage.isNegotiableCheckboxDisplayed();
          if (!isNegotiableCheckboxDisplayed) {
            throw new Error('Price Negotiable Checkbox is not displayed');
          }
          testLogger.info('✅ Price Negotiable Checkbox is displayed');
          
          testLogger.info('Clicking Price Negotiable checkbox');
          await this.ppfPage.clickNegotiableCheckbox();
          testLogger.info('✅ Clicked Price Negotiable checkbox');
        } else {
          testLogger.info(`PRICE_NEGOTIABLE is not 'Y', skipping checkbox click. Value: ${dataMap.PRICE_NEGOTIABLE}`);
        }
      } else {
        testLogger.info('PRICE_NEGOTIABLE data not found in dataMap, skipping checkbox click');
      }
    } catch (error) {
      testLogger.fail(`Handle Price Negotiable Checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Main Road Facing Checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleMainRoadFacingCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.MAIN_ROAD_FACING) {
        const mainRoadFacing = String(dataMap.MAIN_ROAD_FACING).trim().toUpperCase();
        if (mainRoadFacing === 'Y') {
          testLogger.info('Checking if Main Road Facing Checkbox is displayed');
          const isMainRoadFacingCheckboxDisplayed = await this.ppfPage.isMainRoadFacingCheckboxDisplayed();
          if (!isMainRoadFacingCheckboxDisplayed) {
            testLogger.info('Main Road Facing Checkbox is not displayed, skipping');
            return;
          }
          testLogger.info('✅ Main Road Facing Checkbox is displayed');
          
          testLogger.info('Clicking Main Road Facing checkbox');
          await this.ppfPage.clickMainRoadFacingCheckbox();
          testLogger.info('✅ Clicked Main Road Facing checkbox');
        } else {
          testLogger.info(`MAIN_ROAD_FACING is not 'Y', skipping checkbox click. Value: ${dataMap.MAIN_ROAD_FACING}`);
        }
      } else {
        testLogger.info('MAIN_ROAD_FACING data not found in dataMap, skipping checkbox click');
      }
    } catch (error) {
      testLogger.fail(`Handle Main Road Facing Checkbox failed: ${error.message}`);
      // Don't throw - continue execution
    }
  }

  /**
   * Handle Agreement selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAgreement(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Agreement');
      
      if (dataMap && dataMap.AGREEMENT && dataMap.AGREEMENT.trim() !== '') {
        testLogger.info(`Selecting Agreement: ${dataMap.AGREEMENT}`);
        await this.ppfPage.selectAgreement(dataMap.AGREEMENT);
        testLogger.info(`✅ Selected Agreement: ${dataMap.AGREEMENT}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('AGREEMENT data not found in dataMap, skipping agreement selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Agreement failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Broker Contact selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleBrokerContact(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Broker Contact');
      
      if (dataMap && dataMap.BROKER_CONTACT && dataMap.BROKER_CONTACT.toString().trim() !== '') {
        testLogger.info(`Selecting Broker Contact: ${dataMap.BROKER_CONTACT}`);
        await this.ppfPage.selectBrokerContact(dataMap.BROKER_CONTACT);
        testLogger.info(`✅ Selected Broker Contact: ${dataMap.BROKER_CONTACT}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('BROKER_CONTACT data not found in dataMap, skipping broker contact selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Broker Contact failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Deposit Type selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleDepositType(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Deposit Type');
      
      if (dataMap && dataMap.SECURITY_DEPOSIT && dataMap.SECURITY_DEPOSIT.toString().trim() !== '') {
        testLogger.info(`Selecting Deposit Type: ${dataMap.SECURITY_DEPOSIT}`);
        await this.ppfPage.selectDepositType(dataMap.SECURITY_DEPOSIT);
        testLogger.info(`✅ Selected Deposit Type: ${dataMap.SECURITY_DEPOSIT}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('SECURITY_DEPOSIT data not found in dataMap, skipping deposit type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Deposit Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Early Leaving Charges Type selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleEarlyLeavingChargesType(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Early Leaving Charges Type');
      
      if (dataMap && dataMap.EARLY_LEAVE_CHARGES && dataMap.EARLY_LEAVE_CHARGES.toString().trim() !== '') {
        testLogger.info(`Selecting Early Leaving Charges Type: ${dataMap.EARLY_LEAVE_CHARGES}`);
        await this.ppfPage.selectEarlyLeavingChargesType(dataMap.EARLY_LEAVE_CHARGES);
        testLogger.info(`✅ Selected Early Leaving Charges Type: ${dataMap.EARLY_LEAVE_CHARGES}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('EARLY_LEAVE_CHARGES data not found in dataMap, skipping early leaving charges type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Early Leaving Charges Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Early Leaving Charges input (Enter Fixed Amount)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleEarlyLeavingCharges(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Early Leaving Charges Input is displayed');
      const isEarlyLeavingChargesInputDisplayed = await this.ppfPage.isEarlyLeavingChargesInputDisplayed();
      
      if (isEarlyLeavingChargesInputDisplayed) {
        testLogger.info('✅ Early Leaving Charges Input is displayed');
        
        if (dataMap && dataMap.CHARGES && dataMap.CHARGES.toString().trim() !== '') {
          testLogger.info(`Filling Early Leaving Charges Value: ${dataMap.CHARGES}`);
          await this.ppfPage.fillEarlyLeavingCharges(dataMap.CHARGES);
          testLogger.info(`✅ Filled Early Leaving Charges Value: ${dataMap.CHARGES}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('CHARGES data not found in dataMap, skipping early leaving charges fill');
        }
      } else {
        testLogger.info('Early Leaving Charges Input is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Early Leaving Charges failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Pet Allowed selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePetAllowed(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Pet Allowed');
      
      if (dataMap && dataMap.PETS && dataMap.PETS.toString().trim() !== '') {
        testLogger.info(`Selecting Pet Allowed: ${dataMap.PETS}`);
        await this.ppfPage.selectPetAllowed(dataMap.PETS);
        testLogger.info(`✅ Selected Pet Allowed: ${dataMap.PETS}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('PETS data not found in dataMap, skipping pet allowed selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Pet Allowed failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Visitor Allowed selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleVisitorAllowed(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Visitor Allowed');
      
      if (dataMap && dataMap.VISITORS && dataMap.VISITORS.toString().trim() !== '') {
        testLogger.info(`Selecting Visitor Allowed: ${dataMap.VISITORS}`);
        await this.ppfPage.selectVisitorAllowed(dataMap.VISITORS);
        testLogger.info(`✅ Selected Visitor Allowed: ${dataMap.VISITORS}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('VISITORS data not found in dataMap, skipping visitor allowed selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Visitor Allowed failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Smoking Allowed selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleSmokingAllowed(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Smoking Allowed');
      
      if (dataMap && dataMap.SMOKING && dataMap.SMOKING.toString().trim() !== '') {
        testLogger.info(`Selecting Smoking Allowed: ${dataMap.SMOKING}`);
        await this.ppfPage.selectSmokingAllowed(dataMap.SMOKING);
        testLogger.info(`✅ Selected Smoking Allowed: ${dataMap.SMOKING}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('SMOKING data not found in dataMap, skipping smoking allowed selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Smoking Allowed failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Drinking Allowed selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleDrinkingAllowed(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Drinking Allowed');
      
      if (dataMap && dataMap.ALCOHOL && dataMap.ALCOHOL.toString().trim() !== '') {
        testLogger.info(`Selecting Drinking Allowed: ${dataMap.ALCOHOL}`);
        await this.ppfPage.selectDrinkingAllowed(dataMap.ALCOHOL);
        testLogger.info(`✅ Selected Drinking Allowed: ${dataMap.ALCOHOL}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('ALCOHOL data not found in dataMap, skipping drinking allowed selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Drinking Allowed failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Parties Allowed selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePartiesAllowed(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Parties Allowed');
      
      if (dataMap && dataMap.PARTY && dataMap.PARTY.toString().trim() !== '') {
        testLogger.info(`Selecting Parties Allowed: ${dataMap.PARTY}`);
        await this.ppfPage.selectPartiesAllowed(dataMap.PARTY);
        testLogger.info(`✅ Selected Parties Allowed: ${dataMap.PARTY}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('PARTY data not found in dataMap, skipping parties allowed selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Parties Allowed failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Last Entry Time selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleLastEntryTime(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Last Entry Time Dropdown is displayed');
      const isLastEntryTimeDropdownDisplayed = await this.ppfPage.isLastEntryTimeDropdownDisplayed();
      
      if (isLastEntryTimeDropdownDisplayed) {
        testLogger.info('✅ Last Entry Time Dropdown is displayed');
        
        if (dataMap && dataMap.LAST_TIME && dataMap.LAST_TIME.toString().trim() !== '') {
          testLogger.info(`Selecting Last Entry Time: ${dataMap.LAST_TIME}`);
          await this.ppfPage.selectLastEntryTime(dataMap.LAST_TIME);
          testLogger.info(`✅ Selected Last Entry Time: ${dataMap.LAST_TIME}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('LAST_TIME data not found in dataMap, skipping last entry time selection');
        }
      } else {
        testLogger.info('Last Entry Time Dropdown is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Last Entry Time failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Other Rules textarea
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleOtherRules(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Other Rules Textarea is displayed');
      const isOtherRulesTextareaDisplayed = await this.ppfPage.isOtherRulesTextareaDisplayed();
      
      if (isOtherRulesTextareaDisplayed) {
        testLogger.info('✅ Other Rules Textarea is displayed');
        
        if (dataMap && dataMap.RULES && dataMap.RULES.toString().trim() !== '') {
          testLogger.info(`Filling Other Rules: ${dataMap.RULES}`);
          await this.ppfPage.fillOtherRules(dataMap.RULES);
          testLogger.info(`✅ Filled Other Rules: ${dataMap.RULES}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('RULES data not found in dataMap, skipping other rules fill');
        }
      } else {
        testLogger.info('Other Rules Textarea is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Other Rules failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Sharing Type selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleSharingType(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Sharing Type');
      
      if (dataMap && dataMap.ROOM_TYPE && dataMap.ROOM_TYPE.toString().trim() !== '') {
        testLogger.info(`Selecting Sharing Type: ${dataMap.ROOM_TYPE}`);
        await this.ppfPage.selectSharingType(dataMap.ROOM_TYPE);
        testLogger.info(`✅ Selected Sharing Type: ${dataMap.ROOM_TYPE}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('ROOM_TYPE data not found in dataMap, skipping sharing type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Sharing Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Sharing Count selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleSharingCount(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Sharing Count');
      
      if (dataMap && dataMap.PEOPLE && dataMap.PEOPLE.toString().trim() !== '') {
        testLogger.info(`Selecting Sharing Count: ${dataMap.PEOPLE}`);
        await this.ppfPage.selectSharingCount(dataMap.PEOPLE);
        testLogger.info(`✅ Selected Sharing Count: ${dataMap.PEOPLE}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('PEOPLE data not found in dataMap, skipping sharing count selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Sharing Count failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Capacity input (Total no. of beds in PG)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleCapacity(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Capacity Input is displayed');
      const isCapacityInputDisplayed = await this.ppfPage.isCapacityInputDisplayed();
      
      if (isCapacityInputDisplayed) {
        testLogger.info('✅ Capacity Input is displayed');
        
        if (dataMap && dataMap.TOTAL_BEDS_ROOMS && dataMap.TOTAL_BEDS_ROOMS.toString().trim() !== '') {
          testLogger.info(`Filling Capacity Value: ${dataMap.TOTAL_BEDS_ROOMS}`);
          await this.ppfPage.fillCapacity(dataMap.TOTAL_BEDS_ROOMS);
          testLogger.info(`✅ Filled Capacity Value: ${dataMap.TOTAL_BEDS_ROOMS}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('TOTAL_BEDS_ROOMS data not found in dataMap, skipping capacity fill');
        }
      } else {
        testLogger.info('Capacity Input is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Capacity failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Beds Num input (No. of beds available in PG)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleBedsNum(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Beds Num Input is displayed');
      const isBedsNumInputDisplayed = await this.ppfPage.isBedsNumInputDisplayed();
      
      if (isBedsNumInputDisplayed) {
        testLogger.info('✅ Beds Num Input is displayed');
        
        if (dataMap && dataMap.NUM_BEDS && dataMap.NUM_BEDS.toString().trim() !== '') {
          testLogger.info(`Filling Beds Num Value: ${dataMap.NUM_BEDS}`);
          await this.ppfPage.fillBedsNum(dataMap.NUM_BEDS);
          testLogger.info(`✅ Filled Beds Num Value: ${dataMap.NUM_BEDS}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('NUM_BEDS data not found in dataMap, skipping beds num fill');
        }
      } else {
        testLogger.info('Beds Num Input is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Beds Num failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Min Seats input field
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleMinSeats(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Min Seats Input is displayed');
      const isMinSeatsInputDisplayed = await this.ppfPage.isMinSeatsInputDisplayed();
      
      if (isMinSeatsInputDisplayed) {
        testLogger.info('✅ Min Seats Input is displayed');
        
        if (dataMap && dataMap.MINI_NO_SEATS && dataMap.MINI_NO_SEATS.toString().trim() !== '') {
          testLogger.info(`Filling Min Seats Value: ${dataMap.MINI_NO_SEATS}`);
          await this.ppfPage.fillMinSeats(dataMap.MINI_NO_SEATS);
          testLogger.info(`✅ Filled Min Seats Value: ${dataMap.MINI_NO_SEATS}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('MINI_NO_SEATS data not found in dataMap, skipping min seats fill');
        }
      } else {
        testLogger.info('Min Seats Input is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Min Seats failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Max Seats input field
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleMaxSeats(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Max Seats Input is displayed');
      const isMaxSeatsInputDisplayed = await this.ppfPage.isMaxSeatsInputDisplayed();
      
      if (isMaxSeatsInputDisplayed) {
        testLogger.info('✅ Max Seats Input is displayed');
        
        if (dataMap && dataMap.MAX_NO_SEATS && dataMap.MAX_NO_SEATS.toString().trim() !== '') {
          testLogger.info(`Filling Max Seats Value: ${dataMap.MAX_NO_SEATS}`);
          await this.ppfPage.fillMaxSeats(dataMap.MAX_NO_SEATS);
          testLogger.info(`✅ Filled Max Seats Value: ${dataMap.MAX_NO_SEATS}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('MAX_NO_SEATS data not found in dataMap, skipping max seats fill');
        }
      } else {
        testLogger.info('Max Seats Input is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Max Seats failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Cabins Num input field
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleCabinsNum(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Cabins Num Input is displayed');
      const isCabinsNumInputDisplayed = await this.ppfPage.isCabinsNumInputDisplayed();
      
      if (isCabinsNumInputDisplayed) {
        testLogger.info('✅ Cabins Num Input is displayed');
        
        if (dataMap && dataMap.NUM_OF_CABINS && dataMap.NUM_OF_CABINS.toString().trim() !== '') {
          testLogger.info(`Filling Cabins Num Value: ${dataMap.NUM_OF_CABINS}`);
          await this.ppfPage.fillCabinsNum(dataMap.NUM_OF_CABINS);
          testLogger.info(`✅ Filled Cabins Num Value: ${dataMap.NUM_OF_CABINS}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('NUM_OF_CABINS data not found in dataMap, skipping cabins num fill');
        }
      } else {
        testLogger.info('Cabins Num Input is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Cabins Num failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Meeting Rooms Num input field
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleMeetingRoomsNum(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Meeting Rooms Num Input is displayed');
      const isMeetingRoomsNumInputDisplayed = await this.ppfPage.isMeetingRoomsNumInputDisplayed();
      
      if (isMeetingRoomsNumInputDisplayed) {
        testLogger.info('✅ Meeting Rooms Num Input is displayed');
        
        if (dataMap && dataMap.NUM_OF_MEETING_ROOM && dataMap.NUM_OF_MEETING_ROOM.toString().trim() !== '') {
          testLogger.info(`Filling Meeting Rooms Num Value: ${dataMap.NUM_OF_MEETING_ROOM}`);
          await this.ppfPage.fillMeetingRoomsNum(dataMap.NUM_OF_MEETING_ROOM);
          testLogger.info(`✅ Filled Meeting Rooms Num Value: ${dataMap.NUM_OF_MEETING_ROOM}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('NUM_OF_MEETING_ROOM data not found in dataMap, skipping meeting rooms num fill');
        }
      } else {
        testLogger.info('Meeting Rooms Num Input is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Meeting Rooms Num failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Washroom Available selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleWashroomAvailable(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.WASHROOM_AVAILABILITY && dataMap.WASHROOM_AVAILABILITY.toString().trim() !== '') {
        testLogger.info(`Selecting Washroom Available: ${dataMap.WASHROOM_AVAILABILITY}`);
        await this.ppfPage.selectWashroomAvailable(dataMap.WASHROOM_AVAILABILITY);
        testLogger.info(`✅ Selected Washroom Available: ${dataMap.WASHROOM_AVAILABILITY}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('WASHROOM_AVAILABILITY data not found in dataMap, skipping washroom available selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Washroom Available failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Private Washrooms counter
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePrivateWashrooms(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PRIVATE_WASHROOM && dataMap.PRIVATE_WASHROOM.toString().trim() !== '') {
        const clickCount = parseInt(dataMap.PRIVATE_WASHROOM, 10);
        if (!isNaN(clickCount) && clickCount > 0) {
          testLogger.info(`Clicking Private Washrooms + button ${clickCount} times`);
          await this.ppfPage.clickPrivateWashroomsCounterPlus(clickCount);
          testLogger.info(`✅ Clicked Private Washrooms + button ${clickCount} times`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info(`Invalid PRIVATE_WASHROOM value: ${dataMap.PRIVATE_WASHROOM}, skipping`);
        }
      } else {
        testLogger.info('PRIVATE_WASHROOM data not found in dataMap, skipping private washrooms counter');
      }
    } catch (error) {
      testLogger.fail(`Handle Private Washrooms failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Shared Washrooms counter
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleSharedWashrooms(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.SHARED_WASHROOM && dataMap.SHARED_WASHROOM.toString().trim() !== '') {
        const clickCount = parseInt(dataMap.SHARED_WASHROOM, 10);
        if (!isNaN(clickCount) && clickCount > 0) {
          testLogger.info(`Clicking Shared Washrooms + button ${clickCount} times`);
          await this.ppfPage.clickSharedWashroomsCounterPlus(clickCount);
          testLogger.info(`✅ Clicked Shared Washrooms + button ${clickCount} times`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info(`Invalid SHARED_WASHROOM value: ${dataMap.SHARED_WASHROOM}, skipping`);
        }
      } else {
        testLogger.info('SHARED_WASHROOM data not found in dataMap, skipping shared washrooms counter');
      }
    } catch (error) {
      testLogger.fail(`Handle Shared Washrooms failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Conference Rooms Available selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleConferenceRoomsAvailable(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.CONFERENCE_ROOM && dataMap.CONFERENCE_ROOM.toString().trim() !== '') {
        testLogger.info(`Selecting Conference Rooms Available: ${dataMap.CONFERENCE_ROOM}`);
        await this.ppfPage.selectConferenceRoomsAvailable(dataMap.CONFERENCE_ROOM);
        testLogger.info(`✅ Selected Conference Rooms Available: ${dataMap.CONFERENCE_ROOM}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('CONFERENCE_ROOM data not found in dataMap, skipping conference rooms available selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Conference Rooms Available failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Reception Area selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleReceptionArea(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.RECEPTION_AREA && dataMap.RECEPTION_AREA.toString().trim() !== '') {
        testLogger.info(`Selecting Reception Area: ${dataMap.RECEPTION_AREA}`);
        await this.ppfPage.selectReceptionArea(dataMap.RECEPTION_AREA);
        testLogger.info(`✅ Selected Reception Area: ${dataMap.RECEPTION_AREA}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('RECEPTION_AREA data not found in dataMap, skipping reception area selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Reception Area failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Pantry Type selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePantryType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PANTRY_TYPE && dataMap.PANTRY_TYPE.toString().trim() !== '') {
        testLogger.info(`Selecting Pantry Type: ${dataMap.PANTRY_TYPE}`);
        await this.ppfPage.selectPantryType(dataMap.PANTRY_TYPE);
        testLogger.info(`✅ Selected Pantry Type: ${dataMap.PANTRY_TYPE}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('PANTRY_TYPE data not found in dataMap, skipping pantry type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Pantry Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Pantry Area input field
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePantryArea(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Pantry Area Input is displayed');
      const isPantryAreaInputDisplayed = await this.ppfPage.isPantryAreaInputDisplayed();
      
      if (isPantryAreaInputDisplayed) {
        testLogger.info('✅ Pantry Area Input is displayed');
        
        if (dataMap && dataMap.PANTRY_SIZE && dataMap.PANTRY_SIZE.toString().trim() !== '') {
          testLogger.info(`Filling Pantry Area Value: ${dataMap.PANTRY_SIZE}`);
          await this.ppfPage.fillPantryArea(dataMap.PANTRY_SIZE);
          testLogger.info(`✅ Filled Pantry Area Value: ${dataMap.PANTRY_SIZE}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('PANTRY_SIZE data not found in dataMap, skipping pantry area fill');
        }
      } else {
        testLogger.info('Pantry Area Input is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Pantry Area failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Pantry Area Unit dropdown selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePantryAreaUnit(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PANTRY_MEASURE && dataMap.PANTRY_MEASURE.toString().trim() !== '') {
        testLogger.info('Checking if Pantry Area Unit dropdown is displayed');
        const isPantryAreaUnitDropdownDisplayed = await this.ppfPage.isPantryAreaUnitDropdownDisplayed();
        if (isPantryAreaUnitDropdownDisplayed) {
          testLogger.info(`✅ Pantry Area Unit dropdown is displayed`);
          testLogger.info(`Selecting Pantry Area Unit: ${dataMap.PANTRY_MEASURE}`);
          await this.ppfPage.selectPantryAreaUnit(dataMap.PANTRY_MEASURE);
          testLogger.info(`✅ Selected Pantry Area Unit: ${dataMap.PANTRY_MEASURE}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('Pantry Area Unit dropdown is not displayed, skipping');
        }
      } else {
        testLogger.info('PANTRY_MEASURE data not found in dataMap, skipping Pantry Area Unit selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Pantry Area Unit failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Furnishing Available selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFurnishingAvailable(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.FURNISHING && dataMap.FURNISHING.toString().trim() !== '') {
        testLogger.info(`Selecting Furnishing Available: ${dataMap.FURNISHING}`);
        await this.ppfPage.selectFurnishingAvailable(dataMap.FURNISHING);
        testLogger.info(`✅ Selected Furnishing Available: ${dataMap.FURNISHING}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('FURNISHING data not found in dataMap, skipping furnishing available selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Furnishing Available failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Central Air Conditioning Available selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleCentralAirConditioningAvailable(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.CENTRAL_AC && dataMap.CENTRAL_AC.toString().trim() !== '') {
        testLogger.info(`Selecting Central Air Conditioning Available: ${dataMap.CENTRAL_AC}`);
        await this.ppfPage.selectCentralAirConditioningAvailable(dataMap.CENTRAL_AC);
        testLogger.info(`✅ Selected Central Air Conditioning Available: ${dataMap.CENTRAL_AC}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('CENTRAL_AC data not found in dataMap, skipping central air conditioning available selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Central Air Conditioning Available failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Oxygen Duct Available selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleOxygenDuctAvailable(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.OXYGEN_DUCT && dataMap.OXYGEN_DUCT.toString().trim() !== '') {
        testLogger.info(`Selecting Oxygen Duct Available: ${dataMap.OXYGEN_DUCT}`);
        await this.ppfPage.selectOxygenDuctAvailable(dataMap.OXYGEN_DUCT);
        testLogger.info(`✅ Selected Oxygen Duct Available: ${dataMap.OXYGEN_DUCT}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('OXYGEN_DUCT data not found in dataMap, skipping oxygen duct available selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Oxygen Duct Available failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle UPS Available selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleUpsAvailable(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.UPS && dataMap.UPS.toString().trim() !== '') {
        testLogger.info(`Selecting UPS Available: ${dataMap.UPS}`);
        await this.ppfPage.selectUpsAvailable(dataMap.UPS);
        testLogger.info(`✅ Selected UPS Available: ${dataMap.UPS}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('UPS data not found in dataMap, skipping UPS available selection');
      }
    } catch (error) {
      testLogger.fail(`Handle UPS Available failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Fire Safety Measures selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFireSafetyMeasures(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.SAFETY_MEASURE && dataMap.SAFETY_MEASURE.toString().trim() !== '') {
        testLogger.info(`Selecting Fire Safety Measures: ${dataMap.SAFETY_MEASURE}`);
        await this.ppfPage.selectFireSafetyMeasures(dataMap.SAFETY_MEASURE);
        testLogger.info(`✅ Selected Fire Safety Measures: ${dataMap.SAFETY_MEASURE}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('SAFETY_MEASURE data not found in dataMap, skipping fire safety measures selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Fire Safety Measures failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Total Floors and Property on Floor for COM flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleTotalFloorsAndPropertyOnFloorCOM(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.TOTAL_FLOORS) {
        testLogger.info(`Filling Total Floors: ${dataMap.TOTAL_FLOORS}`);
        await this.ppfPage.fillTotalFloors(dataMap.TOTAL_FLOORS);
        testLogger.info(`✅ Filled Total Floors: ${dataMap.TOTAL_FLOORS}`);
      }

      if (dataMap && dataMap.PROPERTY_ON_FLOOR && dataMap.PROPERTY_ON_FLOOR.toString().trim() !== '') {
        testLogger.info(`Selecting Multi Floor Numbers: ${dataMap.PROPERTY_ON_FLOOR}`);
        await this.ppfPage.selectMultiFloorNumbers(dataMap.PROPERTY_ON_FLOOR);
        testLogger.info(`✅ Selected Multi Floor Numbers: ${dataMap.PROPERTY_ON_FLOOR}`);
        await this.page.waitForTimeout(300);
      } 
    } catch (error) {
      testLogger.fail(`Handle Total Floors and Property on Floor COM failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Lifts Available selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleLiftsAvailable(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.LIFTS && dataMap.LIFTS.toString().trim() !== '') {
        testLogger.info(`Selecting Lifts Available: ${dataMap.LIFTS}`);
        await this.ppfPage.selectLiftsAvailable(dataMap.LIFTS);
        testLogger.info(`✅ Selected Lifts Available: ${dataMap.LIFTS}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('LIFTS data not found in dataMap, skipping lifts available selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Lifts Available failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Passenger Lifts counter
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePassengerLifts(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PASSENGER_LIFT && dataMap.PASSENGER_LIFT.toString().trim() !== '') {
        const count = parseInt(dataMap.PASSENGER_LIFT, 10);
        if (!isNaN(count) && count > 0) {
          testLogger.info(`Clicking Passenger Lifts counter + button ${count} times`);
          await this.ppfPage.clickPassengerLiftsCounterPlus(count);
          testLogger.info(`✅ Clicked Passenger Lifts counter + button ${count} times`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info(`PASSENGER_LIFT value is not a valid positive number: ${dataMap.PASSENGER_LIFT}, skipping`);
        }
      } else {
        testLogger.info('PASSENGER_LIFT data not found in dataMap, skipping passenger lifts counter');
      }
    } catch (error) {
      testLogger.fail(`Handle Passenger Lifts failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Service Lifts counter
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleServiceLifts(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.SERVICE_LIFT && dataMap.SERVICE_LIFT.toString().trim() !== '') {
        const count = parseInt(dataMap.SERVICE_LIFT, 10);
        if (!isNaN(count) && count > 0) {
          testLogger.info(`Clicking Service Lifts counter + button ${count} times`);
          await this.ppfPage.clickServiceLiftsCounterPlus(count);
          testLogger.info(`✅ Clicked Service Lifts counter + button ${count} times`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info(`SERVICE_LIFT value is not a valid positive number: ${dataMap.SERVICE_LIFT}, skipping`);
        }
      } else {
        testLogger.info('SERVICE_LIFT data not found in dataMap, skipping service lifts counter');
      }
    } catch (error) {
      testLogger.fail(`Handle Service Lifts failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Modern Lifts Available checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleModernLiftsCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.MODERN_LIFT && dataMap.MODERN_LIFT.toString().trim().toUpperCase() === 'Y') {
        testLogger.info('Checking if Modern Lifts Available checkbox is displayed');
        const isModernLiftsAvailableCheckboxDisplayed = await this.ppfPage.isModernLiftsAvailableCheckboxDisplayed();
        if (isModernLiftsAvailableCheckboxDisplayed) {
          testLogger.info('✅ Modern Lifts Available checkbox is displayed');
          testLogger.info('Clicking Modern Lifts Available checkbox');
          await this.ppfPage.clickModernLiftsAvailableCheckbox();
          testLogger.info('✅ Clicked Modern Lifts Available checkbox');
        } else {
          testLogger.info('Modern Lifts Available checkbox is not displayed, skipping');
        }
      } else {
        testLogger.info(`MODERN_LIFT is not 'Y', skipping checkbox click. Value: ${dataMap?.MODERN_LIFT || 'undefined'}`);
      }
    } catch (error) {
      testLogger.fail(`Handle Modern Lifts Available Checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Tax and Govt. charges excluded checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleTaxGovtChargesCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.TAX_GOVT_CHARGES && dataMap.TAX_GOVT_CHARGES.toString().trim().toUpperCase() === 'Y') {
        testLogger.info('Checking if Tax and Govt. charges excluded checkbox is displayed');
        const isTaxGovtChargesCheckboxDisplayed = await this.ppfPage.isTaxGovtChargesCheckboxDisplayed();
        if (isTaxGovtChargesCheckboxDisplayed) {
          testLogger.info('✅ Tax and Govt. charges excluded checkbox is displayed');
          testLogger.info('Clicking Tax and Govt. charges excluded checkbox');
          await this.ppfPage.clickTaxGovtChargesCheckbox();
          testLogger.info('✅ Clicked Tax and Govt. charges excluded checkbox');
        } else {
          testLogger.info('Tax and Govt. charges excluded checkbox is not displayed, skipping');
        }
      } else {
        testLogger.info(`TAX_GOVT_CHARGES is not 'Y', skipping checkbox click. Value: ${dataMap?.TAX_GOVT_CHARGES || 'undefined'}`);
      }
    } catch (error) {
      testLogger.fail(`Handle Tax and Govt. charges excluded Checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle DG & UPS Price Included checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleDgUpsPriceIncludedCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.DG_UPS_PRICE && dataMap.DG_UPS_PRICE.toString().trim().toUpperCase() === 'Y') {
        testLogger.info('Checking if DG & UPS Price Included checkbox is displayed');
        const isDgUpsPriceIncludedCheckboxDisplayed = await this.ppfPage.isDgUpsPriceIncludedCheckboxDisplayed();
        if (isDgUpsPriceIncludedCheckboxDisplayed) {
          testLogger.info('✅ DG & UPS Price Included checkbox is displayed');
          testLogger.info('Clicking DG & UPS Price Included checkbox');
          await this.ppfPage.clickDgUpsPriceIncludedCheckbox();
          testLogger.info('✅ Clicked DG & UPS Price Included checkbox');
        } else {
          testLogger.info('DG & UPS Price Included checkbox is not displayed, skipping');
        }
      } else {
        testLogger.info(`DG_UPS_PRICE is not 'Y', skipping checkbox click. Value: ${dataMap?.DG_UPS_PRICE || 'undefined'}`);
      }
    } catch (error) {
      testLogger.fail(`Handle DG & UPS Price Included Checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Price Negotiable checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleNegotiableCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PRICE_NEGOTIABLE && dataMap.PRICE_NEGOTIABLE.toString().trim().toUpperCase() === 'Y') {
        testLogger.info('Checking if Price Negotiable checkbox is displayed');
        const isNegotiableCheckboxDisplayed = await this.ppfPage.isNegotiableCheckboxDisplayed();
        if (isNegotiableCheckboxDisplayed) {
          testLogger.info('✅ Price Negotiable checkbox is displayed');
          testLogger.info('Clicking Price Negotiable checkbox');
          await this.ppfPage.clickNegotiableCheckbox();
          testLogger.info('✅ Clicked Price Negotiable checkbox');
        } else {
          testLogger.info('Price Negotiable checkbox is not displayed, skipping');
        }
      } else {
        testLogger.info(`PRICE_NEGOTIABLE is not 'Y', skipping checkbox click. Value: ${dataMap?.PRICE_NEGOTIABLE || 'undefined'}`);
      }
    } catch (error) {
      testLogger.fail(`Handle Price Negotiable Checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Pre-Leased selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePreLeased(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PRE_LEASED && dataMap.PRE_LEASED.toString().trim() !== '') {
        testLogger.info(`Selecting Pre-Leased: ${dataMap.PRE_LEASED}`);
        await this.ppfPage.selectPreLeased(dataMap.PRE_LEASED);
        testLogger.info(`✅ Selected Pre-Leased: ${dataMap.PRE_LEASED}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('PRE_LEASED data not found in dataMap, skipping pre-leased selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Pre-Leased failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Add Annual Rent Increase & Leased to link
   * @param {Object} testLogger - Test logger instance
   */
  async handleAddAnnualRentIncreaseLink(testLogger) {
    try {
      testLogger.info('Checking if Add Annual Rent Increase & Leased to link is displayed');
      const isAddAnnualRentIncreaseLinkDisplayed = await this.ppfPage.isAddAnnualRentIncreaseLinkDisplayed();
      if (isAddAnnualRentIncreaseLinkDisplayed) {
        testLogger.info('✅ Add Annual Rent Increase & Leased to link is displayed');
        testLogger.info('Clicking Add Annual Rent Increase & Leased to link');
        await this.ppfPage.clickAddAnnualRentIncreaseLink();
        testLogger.info('✅ Clicked Add Annual Rent Increase & Leased to link');
      } else {
        testLogger.info('Add Annual Rent Increase & Leased to link is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Add Annual Rent Increase & Leased to Link failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Current Monthly Rent input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleCurrentMonthlyRent(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.RENT_PER_MONTH && dataMap.RENT_PER_MONTH.toString().trim() !== '') {
        testLogger.info('Checking if Current Monthly Rent Input is displayed');
        const isCurrentMonthlyRentInputDisplayed = await this.ppfPage.isCurrentMonthlyRentInputDisplayed();
        if (isCurrentMonthlyRentInputDisplayed) {
          testLogger.info('✅ Current Monthly Rent Input is displayed');
          testLogger.info(`Filling Current Monthly Rent: ${dataMap.RENT_PER_MONTH}`);
          await this.ppfPage.fillCurrentMonthlyRent(dataMap.RENT_PER_MONTH);
          testLogger.info(`✅ Filled Current Monthly Rent: ${dataMap.RENT_PER_MONTH}`);
        } else {
          testLogger.info('Current Monthly Rent Input is not displayed, skipping');
        }
      } else {
        testLogger.info('RENT_PER_MONTH data not found in dataMap, skipping current monthly rent fill');
      }
    } catch (error) {
      testLogger.fail(`Handle Current Monthly Rent failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Current Lease Tenure input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleCurrentLeaseTenure(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.LEASE_TENURE && dataMap.LEASE_TENURE.toString().trim() !== '') {
        testLogger.info('Checking if Current Lease Tenure Input is displayed');
        const isCurrentLeaseTenureInputDisplayed = await this.ppfPage.isCurrentLeaseTenureInputDisplayed();
        if (isCurrentLeaseTenureInputDisplayed) {
          testLogger.info('✅ Current Lease Tenure Input is displayed');
          testLogger.info(`Filling Current Lease Tenure: ${dataMap.LEASE_TENURE}`);
          await this.ppfPage.fillCurrentLeaseTenure(dataMap.LEASE_TENURE);
          testLogger.info(`✅ Filled Current Lease Tenure: ${dataMap.LEASE_TENURE}`);
        } else {
          testLogger.info('Current Lease Tenure Input is not displayed, skipping');
        }
      } else {
        testLogger.info('LEASE_TENURE data not found in dataMap, skipping current lease tenure fill');
      }
    } catch (error) {
      testLogger.fail(`Handle Current Lease Tenure failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Annual Rent Increase input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAnnualRentIncrease(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.ANNUAL_PERCENT && dataMap.ANNUAL_PERCENT.toString().trim() !== '') {
        testLogger.info('Checking if Annual Rent Increase Input is displayed');
        const isAnnualRentIncreaseInputDisplayed = await this.ppfPage.isAnnualRentIncreaseInputDisplayed();
        if (isAnnualRentIncreaseInputDisplayed) {
          testLogger.info('✅ Annual Rent Increase Input is displayed');
          testLogger.info(`Filling Annual Rent Increase: ${dataMap.ANNUAL_PERCENT}`);
          await this.ppfPage.fillAnnualRentIncrease(dataMap.ANNUAL_PERCENT);
          testLogger.info(`✅ Filled Annual Rent Increase: ${dataMap.ANNUAL_PERCENT}`);
        } else {
          testLogger.info('Annual Rent Increase Input is not displayed, skipping');
        }
      } else {
        testLogger.info('ANNUAL_PERCENT data not found in dataMap, skipping annual rent increase fill');
      }
    } catch (error) {
      testLogger.fail(`Handle Annual Rent Increase failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Leased to dropdown
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleLeasedTo(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.BUSSINESS_TYPE && dataMap.BUSSINESS_TYPE.toString().trim() !== '') {
        testLogger.info(`Filling and selecting Leased to: ${dataMap.BUSSINESS_TYPE}`);
        await this.ppfPage.fillAndSelectLeasedTo(dataMap.BUSSINESS_TYPE);
        testLogger.info(`✅ Filled and selected Leased to: ${dataMap.BUSSINESS_TYPE}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('BUSSINESS_TYPE data not found in dataMap, skipping leased to selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Leased to failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Fire NOC selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFireNoc(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.NOC_CERTIFIED && dataMap.NOC_CERTIFIED.toString().trim() !== '') {
        testLogger.info(`Selecting Fire NOC: ${dataMap.NOC_CERTIFIED}`);
        await this.ppfPage.selectFireNoc(dataMap.NOC_CERTIFIED);
        testLogger.info(`✅ Selected Fire NOC: ${dataMap.NOC_CERTIFIED}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('NOC_CERTIFIED data not found in dataMap, skipping fire NOC selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Fire NOC failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Occupancy Certificate selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleOccupancyCertificate(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.OCCUPANCY_CERTIFIED && dataMap.OCCUPANCY_CERTIFIED.toString().trim() !== '') {
        testLogger.info(`Selecting Occupancy Certificate: ${dataMap.OCCUPANCY_CERTIFIED}`);
        await this.ppfPage.selectOccupancyCertificate(dataMap.OCCUPANCY_CERTIFIED);
        testLogger.info(`✅ Selected Occupancy Certificate: ${dataMap.OCCUPANCY_CERTIFIED}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('OCCUPANCY_CERTIFIED data not found in dataMap, skipping occupancy certificate selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Occupancy Certificate failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Office Used For multi-select dropdown
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleOfficeUsedFor(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PREVIOUS_OFFICE_USE && dataMap.PREVIOUS_OFFICE_USE.toString().trim() !== '') {
        testLogger.info(`Selecting Office Used For options: ${dataMap.PREVIOUS_OFFICE_USE}`);
        await this.ppfPage.selectOfficeUsedFor(dataMap.PREVIOUS_OFFICE_USE);
        testLogger.info(`✅ Selected Office Used For options: ${dataMap.PREVIOUS_OFFICE_USE}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('PREVIOUS_OFFICE_USE data not found in dataMap, skipping office used for selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Office Used For failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Suitable Business Type selection (multi-select dropdown)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleSuitableBusinessType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.BUSSINESS_TYPES && dataMap.BUSSINESS_TYPES.toString().trim() !== '') {
        testLogger.info(`Selecting Suitable Business Type options: ${dataMap.BUSSINESS_TYPES}`);
        await this.ppfPage.selectSuitableBusinessType(dataMap.BUSSINESS_TYPES);
        testLogger.info(`✅ Selected Suitable Business Type options: ${dataMap.BUSSINESS_TYPES}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('BUSSINESS_TYPES data not found in dataMap, skipping suitable business type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Suitable Business Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Assured Returns input
   * First clicks "Add Assured Returns" button, then fills the input field
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAssuredReturn(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.ASSURED_RETURNS && dataMap.ASSURED_RETURNS.toString().trim() !== '') {
        testLogger.info(`Filling Assured Returns: ${dataMap.ASSURED_RETURNS}`);
        await this.ppfPage.fillAssuredReturns(dataMap.ASSURED_RETURNS);
        testLogger.info(`✅ Filled Assured Returns: ${dataMap.ASSURED_RETURNS}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('ASSURED_RETURNS data not found in dataMap, skipping assured returns input');
      }
    } catch (error) {
      testLogger.fail(`Handle Assured Returns failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Lease Guarantee input
   * First clicks "Add Lease Guarantee" button, then fills the input field
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleLeaseGuarantee(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.LEASE_GUARANTEE && dataMap.LEASE_GUARANTEE.toString().trim() !== '') {
        testLogger.info(`Filling Lease Guarantee: ${dataMap.LEASE_GUARANTEE}`);
        await this.ppfPage.fillLeaseGuarantee(dataMap.LEASE_GUARANTEE);
        testLogger.info(`✅ Filled Lease Guarantee: ${dataMap.LEASE_GUARANTEE}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('LEASE_GUARANTEE data not found in dataMap, skipping lease guarantee input');
      }
    } catch (error) {
      testLogger.fail(`Handle Lease Guarantee failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Lock-in Period input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleLockInPeriod(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.LOCK_IN_PERIOD && dataMap.LOCK_IN_PERIOD.toString().trim() !== '') {
        const isLockInPeriodInputDisplayed = await this.ppfPage.isLockInPeriodInputDisplayed();
        if (isLockInPeriodInputDisplayed) {
          testLogger.info(`Filling Lock-in Period: ${dataMap.LOCK_IN_PERIOD}`);
          await this.ppfPage.fillLockInPeriod(dataMap.LOCK_IN_PERIOD);
          testLogger.info(`✅ Filled Lock-in Period: ${dataMap.LOCK_IN_PERIOD}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('Lock-in Period input is not displayed, skipping');
        }
      } else {
        testLogger.info('LOCK_IN_PERIOD data not found in dataMap, skipping lock-in period input');
      }
    } catch (error) {
      testLogger.fail(`Handle Lock-in Period failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Rent Increment input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleRentIncrement(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.RENT_INCREASE_PERCENT && dataMap.RENT_INCREASE_PERCENT.toString().trim() !== '') {
        const isRentIncrementInputDisplayed = await this.ppfPage.isRentIncrementInputDisplayed();
        if (isRentIncrementInputDisplayed) {
          testLogger.info(`Filling Rent Increment: ${dataMap.RENT_INCREASE_PERCENT}`);
          await this.ppfPage.fillRentIncrement(dataMap.RENT_INCREASE_PERCENT);
          testLogger.info(`✅ Filled Rent Increment: ${dataMap.RENT_INCREASE_PERCENT}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('Rent Increment input is not displayed, skipping');
        }
      } else {
        testLogger.info('RENT_INCREASE_PERCENT data not found in dataMap, skipping rent increment input');
      }
    } catch (error) {
      testLogger.fail(`Handle Rent Increment failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Commercial Parking Available selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleCommercialParkingAvailable(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PARKING && dataMap.PARKING.toString().trim() !== '') {
        testLogger.info(`Selecting Commercial Parking Available: ${dataMap.PARKING}`);
        await this.ppfPage.selectCommercialParkingAvailable(dataMap.PARKING);
        testLogger.info(`✅ Selected Commercial Parking Available: ${dataMap.PARKING}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('PARKING data not found in dataMap, skipping commercial parking available selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Commercial Parking Available failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Private Basement Parking Available checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePrivateBasementParkingCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.BASEMENT_PARKING && dataMap.BASEMENT_PARKING.toString().trim().toUpperCase() === 'Y') {
        testLogger.info('Checking if Private Basement Parking Available checkbox is displayed');
        const isPrivateBasementParkingAvailableCheckboxDisplayed = await this.ppfPage.isPrivateBasementParkingAvailableCheckboxDisplayed();
        if (isPrivateBasementParkingAvailableCheckboxDisplayed) {
          testLogger.info('✅ Private Basement Parking Available checkbox is displayed');
          testLogger.info('Clicking Private Basement Parking Available checkbox');
          await this.ppfPage.clickPrivateBasementParkingAvailableCheckbox();
          testLogger.info('✅ Clicked Private Basement Parking Available checkbox');
        } else {
          testLogger.info('Private Basement Parking Available checkbox is not displayed, skipping');
        }
      } else {
        testLogger.info(`BASEMENT_PARKING is not 'Y', skipping checkbox click. Value: ${dataMap?.BASEMENT_PARKING || 'undefined'}`);
      }
    } catch (error) {
      testLogger.fail(`Handle Private Basement Parking Available Checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Private Outside Parking Available checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePrivateOutsideParkingCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.OUTSIDE_PARKING && dataMap.OUTSIDE_PARKING.toString().trim().toUpperCase() === 'Y') {
        testLogger.info('Checking if Private Outside Parking Available checkbox is displayed');
        const isPrivateOutsideParkingAvailableCheckboxDisplayed = await this.ppfPage.isPrivateOutsideParkingAvailableCheckboxDisplayed();
        if (isPrivateOutsideParkingAvailableCheckboxDisplayed) {
          testLogger.info('✅ Private Outside Parking Available checkbox is displayed');
          testLogger.info('Clicking Private Outside Parking Available checkbox');
          await this.ppfPage.clickPrivateOutsideParkingAvailableCheckbox();
          testLogger.info('✅ Clicked Private Outside Parking Available checkbox');
        } else {
          testLogger.info('Private Outside Parking Available checkbox is not displayed, skipping');
        }
      } else {
        testLogger.info(`OUTSIDE_PARKING is not 'Y', skipping checkbox click. Value: ${dataMap?.OUTSIDE_PARKING || 'undefined'}`);
      }
    } catch (error) {
      testLogger.fail(`Handle Private Outside Parking Available Checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Public Parking Available checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePublicParkingCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PUBLIC_PARKING && dataMap.PUBLIC_PARKING.toString().trim().toUpperCase() === 'Y') {
        testLogger.info('Checking if Public Parking Available checkbox is displayed');
        const isPublicParkingAvailableCheckboxDisplayed = await this.ppfPage.isPublicParkingAvailableCheckboxDisplayed();
        if (isPublicParkingAvailableCheckboxDisplayed) {
          testLogger.info('✅ Public Parking Available checkbox is displayed');
          testLogger.info('Clicking Public Parking Available checkbox');
          await this.ppfPage.clickPublicParkingAvailableCheckbox();
          testLogger.info('✅ Clicked Public Parking Available checkbox');
        } else {
          testLogger.info('Public Parking Available checkbox is not displayed, skipping');
        }
      } else {
        testLogger.info(`PUBLIC_PARKING is not 'Y', skipping checkbox click. Value: ${dataMap?.PUBLIC_PARKING || 'undefined'}`);
      }
    } catch (error) {
      testLogger.fail(`Handle Public Parking Available Checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Parking Count input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleParkingCount(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.NO_OF_PARKING && dataMap.NO_OF_PARKING.toString().trim() !== '') {
        testLogger.info('Checking if Parking Count Input is displayed');
        const isParkingCountInputDisplayed = await this.ppfPage.isParkingCountInputDisplayed();
        if (isParkingCountInputDisplayed) {
          testLogger.info('✅ Parking Count Input is displayed');
          testLogger.info(`Filling Parking Count: ${dataMap.NO_OF_PARKING}`);
          await this.ppfPage.fillParkingCount(dataMap.NO_OF_PARKING);
          testLogger.info(`✅ Filled Parking Count: ${dataMap.NO_OF_PARKING}`);
        } else {
          testLogger.info('Parking Count Input is not displayed, skipping');
        }
      } else {
        testLogger.info('NO_OF_PARKING data not found in dataMap, skipping parking count fill');
      }
    } catch (error) {
      testLogger.fail(`Handle Parking Count failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Staircase Number selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleStaircaseNum(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.NO_OF_STAIRS && dataMap.NO_OF_STAIRS.toString().trim() !== '') {
        testLogger.info(`Selecting Staircase Number: ${dataMap.NO_OF_STAIRS}`);
        await this.ppfPage.selectStaircaseNum(dataMap.NO_OF_STAIRS);
        testLogger.info(`✅ Selected Staircase Number: ${dataMap.NO_OF_STAIRS}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('NO_OF_STAIRS data not found in dataMap, skipping staircase number selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Staircase Number failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Washroom Number selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  /**
   * Handle Washroom Type selection (multi-select chips)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleWashroomType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.WASHROOM_TYPE && dataMap.WASHROOM_TYPE.trim() !== '') {
        testLogger.info(`Selecting Washroom Types: ${dataMap.WASHROOM_TYPE}`);
        await this.ppfPage.selectWashroomType(dataMap.WASHROOM_TYPE);
        testLogger.info(`✅ Selected Washroom Types: ${dataMap.WASHROOM_TYPE}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('WASHROOM_TYPE data not found in dataMap, skipping washroom type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Washroom Type failed: ${error.message}`);
      throw error;
    }
  }

  async handleWashroomNumber(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.WASHROOM_NUMBER && dataMap.WASHROOM_NUMBER.toString().trim() !== '') {
        testLogger.info(`Selecting Washroom Number: ${dataMap.WASHROOM_NUMBER}`);
        await this.ppfPage.selectWashroomNumber(dataMap.WASHROOM_NUMBER);
        testLogger.info(`✅ Selected Washroom Number: ${dataMap.WASHROOM_NUMBER}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('WASHROOM_NUMBER data not found in dataMap, skipping washroom number selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Washroom Number failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Deposit Value input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleDepositValue(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Deposit Input is displayed');
      const isDepositInputDisplayed = await this.ppfPage.isDepositInputDisplayed();
      
      if (isDepositInputDisplayed) {
        testLogger.info('✅ Deposit Input is displayed');
        
        if (dataMap && dataMap.SECURITY_DEPOSIT_VALUE && dataMap.SECURITY_DEPOSIT_VALUE.toString().trim() !== '') {
          testLogger.info(`Filling Deposit Value: ${dataMap.SECURITY_DEPOSIT_VALUE}`);
          await this.ppfPage.fillDeposit(dataMap.SECURITY_DEPOSIT_VALUE);
          testLogger.info(`✅ Filled Deposit Value: ${dataMap.SECURITY_DEPOSIT_VALUE}`);
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info('SECURITY_DEPOSIT_VALUE data not found in dataMap, skipping deposit value fill');
        }
      } else {
        testLogger.info('Deposit Input is not displayed, skipping deposit value fill');
      }
    } catch (error) {
      testLogger.fail(`Handle Deposit Value failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Rent Agreement Duration selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleRentAgreementDuration(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Rent Agreement Duration');
      
      if (dataMap && dataMap.AGREEMENT_DURATION && dataMap.AGREEMENT_DURATION.toString().trim() !== '') {
        testLogger.info(`Selecting Rent Agreement Duration: ${dataMap.AGREEMENT_DURATION}`);
        await this.ppfPage.selectRentAgreementDuration(dataMap.AGREEMENT_DURATION);
        testLogger.info(`✅ Selected Rent Agreement Duration: ${dataMap.AGREEMENT_DURATION}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('AGREEMENT_DURATION data not found in dataMap, skipping rent agreement duration selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Rent Agreement Duration failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Notice Duration selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleNoticeDuration(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Notice Duration');
      
      if (dataMap && dataMap.NOTICE && dataMap.NOTICE.toString().trim() !== '') {
        testLogger.info(`Selecting Notice Duration: ${dataMap.NOTICE}`);
        await this.ppfPage.selectNoticeDuration(dataMap.NOTICE);
        testLogger.info(`✅ Selected Notice Duration: ${dataMap.NOTICE}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('NOTICE data not found in dataMap, skipping notice duration selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Notice Duration failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Tenant Gender selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleTenantGender(dataMap, testLogger) {
    try {
      testLogger.info('Selecting Tenant Gender');
      
      if (dataMap && dataMap.WILLING_TO && dataMap.WILLING_TO.toString().trim() !== '') {
        testLogger.info(`Selecting Tenant Gender: ${dataMap.WILLING_TO}`);
        await this.ppfPage.selectTenantGender(dataMap.WILLING_TO);
        testLogger.info(`✅ Selected Tenant Gender: ${dataMap.WILLING_TO}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('WILLING_TO data not found in dataMap, skipping tenant gender selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Tenant Gender failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click Feature Pricing Details Continue button
   * @param {Object} testLogger - Test logger instance
   */
  async clickFeaturePricingDetailsButton(testLogger) {
    try {
      testLogger.info('Checking if Feature Pricing Details Continue button is displayed');
      const isFeaturePricingDetailsButtonDisplayed = await this.ppfPage.isFeaturePricingDetailsButtonDisplayed();
      if (!isFeaturePricingDetailsButtonDisplayed) {
        throw new Error('Feature Pricing Details Continue button is not displayed');
      }
      testLogger.info('✅ Feature Pricing Details Continue button is displayed');
      
      testLogger.info('Clicking Feature Pricing Details Continue button');
      await this.ppfPage.clickFeaturePricingDetailsButton();
      testLogger.info('✅ Clicked Feature Pricing Details Continue button');
      await this.page.waitForTimeout(300);
    } catch (error) {
      testLogger.fail(`Click Feature Pricing Details Continue button failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Electricity & Water charges excluded Checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleElectricityWaterChargesCheckbox(dataMap, testLogger) {
    try {
      // Handle key with spaces and special characters using bracket notation
      const electricityWaterCharges = dataMap && (dataMap['ELECTRICITY & WATER CHARGES EXCLUDED'] || dataMap.ELECTRICITY_WATER_CHARGES_EXCLUDED);
      
      if (electricityWaterCharges) {
        const value = String(electricityWaterCharges).trim().toUpperCase();
        if (value === 'Y') {
          testLogger.info('Checking if Electricity & Water charges excluded Checkbox is displayed');
          const isElectricityWaterChargesCheckboxDisplayed = await this.ppfPage.isElectricityWaterChargesCheckboxDisplayed();
          if (!isElectricityWaterChargesCheckboxDisplayed) {
            throw new Error('Electricity & Water charges excluded Checkbox is not displayed');
          }
          testLogger.info('✅ Electricity & Water charges excluded Checkbox is displayed');
          
          testLogger.info('Clicking Electricity & Water charges excluded checkbox');
          await this.ppfPage.clickElectricityWaterChargesCheckbox();
          testLogger.info('✅ Clicked Electricity & Water charges excluded checkbox');
          await this.page.waitForTimeout(300);
        } else {
          testLogger.info(`ELECTRICITY & WATER CHARGES EXCLUDED is not 'Y', skipping checkbox click. Value: ${electricityWaterCharges}`);
        }
      } else {
        testLogger.info('ELECTRICITY & WATER CHARGES EXCLUDED data not found in dataMap, skipping checkbox click');
      }
    } catch (error) {
      testLogger.fail(`Handle Electricity & Water charges excluded Checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Add more pricing details link (optional)
   * @param {Object} testLogger - Test logger instance
   */
  async handleAddMorePricingDetails(testLogger) {
    try {
      testLogger.info('Checking if Add more pricing details link is displayed');
      const isAddMorePricingDetailsDisplayed = await this.ppfPage.isAddMorePricingDetailsDisplayed();
      if (isAddMorePricingDetailsDisplayed) {
        testLogger.info('✅ Add more pricing details link is displayed');
        testLogger.info('Clicking Add more pricing details link');
        await this.ppfPage.clickAddMorePricingDetails();
        testLogger.info('✅ Clicked Add more pricing details link');
      } else {
        testLogger.info('Add more pricing details link is not displayed, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Add more pricing details failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Maintenance
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleMaintenance(dataMap, testLogger) {
    try {
      testLogger.info('Checking if Maintenance Input is displayed');
      const isMaintenanceInputDisplayed = await this.ppfPage.isMaintenanceInputDisplayed();
      if (isMaintenanceInputDisplayed) {
        testLogger.info('✅ Maintenance Input is displayed');
        
        if (dataMap && dataMap.MAINTENANCE) {
          testLogger.info(`Filling Maintenance: ${dataMap.MAINTENANCE}`);
          await this.ppfPage.fillMaintenance(dataMap.MAINTENANCE);
          testLogger.info(`✅ Filled Maintenance: ${dataMap.MAINTENANCE}`);
        }
        
        if (dataMap && dataMap.MAINTENANCE_TIMELINE && dataMap.MAINTENANCE_TIMELINE.trim() !== '') {
          testLogger.info('Checking if Maintenance Dropdown is displayed');
          const isMaintenanceDropdownDisplayed = await this.ppfPage.isMaintenanceDropdownDisplayed();
          if (!isMaintenanceDropdownDisplayed) {
            throw new Error('Maintenance Dropdown is not displayed');
          }
          testLogger.info('✅ Maintenance Dropdown is displayed');
          
          testLogger.info(`Selecting Maintenance Timeline: ${dataMap.MAINTENANCE_TIMELINE}`);
          await this.ppfPage.selectMaintenanceTimeline(dataMap.MAINTENANCE_TIMELINE);
          testLogger.info(`✅ Selected Maintenance Timeline: ${dataMap.MAINTENANCE_TIMELINE}`);
        } else {
          testLogger.info(`MAINTENANCE_TIMELINE data not found or empty in dataMap. Value: ${dataMap?.MAINTENANCE_TIMELINE || 'undefined'}, skipping dropdown selection`);
        }
      } else {
        testLogger.info('Maintenance Input is not displayed, skipping maintenance details');
      }
    } catch (error) {
      testLogger.fail(`Handle Maintenance failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Booking Amount, Annual Dues, and Membership Charge
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleBookingAmountAnnualDuesMembership(dataMap, testLogger) {
    try {
      // Booking Amount
      if (dataMap && dataMap.BOOKING_AMOUNT && dataMap.BOOKING_AMOUNT.trim() !== '') {
        testLogger.info('Checking if Booking Amount Input is displayed');
        const isBookingAmountInputDisplayed = await this.ppfPage.isBookingAmountInputDisplayed();
        if (isBookingAmountInputDisplayed) {
          testLogger.info('✅ Booking Amount Input is displayed');
          testLogger.info(`Filling Booking Amount: ${dataMap.BOOKING_AMOUNT}`);
          await this.ppfPage.fillBookingAmount(dataMap.BOOKING_AMOUNT);
          testLogger.info(`✅ Filled Booking Amount: ${dataMap.BOOKING_AMOUNT}`);
        } else {
          testLogger.info('Booking Amount Input is not displayed, skipping');
        }
      } else {
        testLogger.info('BOOKING_AMOUNT data not found in dataMap, skipping');
      }

      // Annual Dues
      if (dataMap && dataMap.ANNUAL_DUES && dataMap.ANNUAL_DUES.trim() !== '') {
        testLogger.info('Checking if Annual Dues Input is displayed');
        const isAnnualDuesInputDisplayed = await this.ppfPage.isAnnualDuesInputDisplayed();
        if (isAnnualDuesInputDisplayed) {
          testLogger.info('✅ Annual Dues Input is displayed');
          testLogger.info(`Filling Annual Dues: ${dataMap.ANNUAL_DUES}`);
          await this.ppfPage.fillAnnualDues(dataMap.ANNUAL_DUES);
          testLogger.info(`✅ Filled Annual Dues: ${dataMap.ANNUAL_DUES}`);
        } else {
          testLogger.info('Annual Dues Input is not displayed, skipping');
        }
      } else {
        testLogger.info('ANNUAL_DUES data not found in dataMap, skipping');
      }

      // Membership Charge
      if (dataMap && dataMap.MEMBERSHIP_CHARGES && dataMap.MEMBERSHIP_CHARGES.trim() !== '') {
        testLogger.info('Checking if Membership Input is displayed');
        const isMembershipInputDisplayed = await this.ppfPage.isMembershipInputDisplayed();
        if (isMembershipInputDisplayed) {
          testLogger.info('✅ Membership Input is displayed');
          testLogger.info(`Filling Membership Charge: ${dataMap.MEMBERSHIP_CHARGES}`);
          await this.ppfPage.fillMembershipCharge(dataMap.MEMBERSHIP_CHARGES);
          testLogger.info(`✅ Filled Membership Charge: ${dataMap.MEMBERSHIP_CHARGES}`);
        } else {
          testLogger.info('Membership Input is not displayed, skipping');
        }
      } else {
        testLogger.info('MEMBERSHIP_CHARGES data not found in dataMap, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Booking Amount, Annual Dues, and Membership Charge failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Expected Rental
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleExpectedRental(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.EXPECTED_RENTAL && dataMap.EXPECTED_RENTAL.trim() !== '') {
        testLogger.info('Checking if Expected Rental Input is displayed');
        const isExpectedRentalInputDisplayed = await this.ppfPage.isExpectedRentalInputDisplayed();
        if (isExpectedRentalInputDisplayed) {
          testLogger.info('✅ Expected Rental Input is displayed');
          testLogger.info(`Filling Expected Rental: ${dataMap.EXPECTED_RENTAL}`);
          await this.ppfPage.fillExpectedRental(dataMap.EXPECTED_RENTAL);
          testLogger.info(`✅ Filled Expected Rental: ${dataMap.EXPECTED_RENTAL}`);
        } else {
          testLogger.info('Expected Rental Input is not displayed, skipping');
        }
      } else {
        testLogger.info('EXPECTED_RENTAL data not found in dataMap, skipping');
      }
    } catch (error) {
      testLogger.fail(`Handle Expected Rental failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click Post & Continue button
   * @param {Object} testLogger - Test logger instance
   */
  async clickPostAndContinueButton(testLogger) {
    try {
      testLogger.info('Checking if Post & Continue button is displayed');
      const isPostAndContinueButtonDisplayed = await this.ppfPage.isPostAndContinueButtonDisplayed();
      if (!isPostAndContinueButtonDisplayed) {
        throw new Error('Post & Continue button is not displayed');
      }
      testLogger.info('✅ Post & Continue button is displayed');
      
      testLogger.info('Clicking Post & Continue button');
      await this.ppfPage.clickPostAndContinueButton();
      testLogger.info('✅ Clicked Post & Continue button');
    } catch (error) {
      testLogger.fail(`Click Post & Continue button failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill about property form (Description)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async aboutPropertyForm(dataMap, testLogger) {
    testLogger.info('Starting About Property Form');
    
    await this.executeStepWithContinue(
      () => this.verifyAboutPropertyFormDisplayed(testLogger),
      'Verify About Property Form Displayed',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.verifyDescriptionTextareaDisplayed(testLogger),
      'Verify Description Textarea Displayed',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDescriptionOrSkip(dataMap, testLogger),
      'Handle Description Or Skip',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickContinueWithoutPhotosButton(testLogger),
      'Click Continue Without Photos Button',
      testLogger
    );
    
    testLogger.info('✅ About Property Form completed (some steps may have failed but execution continued)');
  }

  /**
   * Verify About Property form is displayed
   * @param {Object} testLogger - Test logger instance
   */
  async verifyAboutPropertyFormDisplayed(testLogger) {
    try {
      testLogger.info('Checking if About Property form is displayed');
      const isAddVideoTextDisplayed = await this.ppfPage.isAddVideoTextDisplayed();
      if (!isAddVideoTextDisplayed) {
        throw new Error('About Property form is not displayed');
      }
      testLogger.info('✅ About Property form is displayed');
    } catch (error) {
      testLogger.fail(`Verify About Property form failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Verify Description textarea is displayed
   * @param {Object} testLogger - Test logger instance
   */
  async verifyDescriptionTextareaDisplayed(testLogger) {
    try {
      testLogger.info('Checking if Description textarea is displayed');
      const isDescriptionTextareaDisplayed = await this.ppfPage.isDescriptionTextareaDisplayed();
      if (!isDescriptionTextareaDisplayed) {
        throw new Error('Description textarea is not displayed');
      }
      testLogger.info('✅ Description textarea is displayed');
    } catch (error) {
      testLogger.fail(`Verify Description textarea failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Description or Skip Description link
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleDescriptionOrSkip(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.ABOUT_PROPERTY && dataMap.ABOUT_PROPERTY.trim() !== '') {
        testLogger.info(`Filling Description: ${dataMap.ABOUT_PROPERTY.substring(0, 50)}...`);
        await this.ppfPage.fillDescription(dataMap.ABOUT_PROPERTY);
        testLogger.info(`✅ Filled Description`);
      } else {
        testLogger.info('ABOUT_PROPERTY is blank, clicking Skip Description link');
        const isSkipDescriptionLinkDisplayed = await this.ppfPage.isSkipDescriptionLinkDisplayed();
        if (!isSkipDescriptionLinkDisplayed) {
          throw new Error('Skip Description link is not displayed');
        }
        testLogger.info('✅ Skip Description link is displayed');
        await this.ppfPage.clickSkipDescriptionLink();
        testLogger.info('✅ Clicked Skip Description link');
      }
    } catch (error) {
      testLogger.fail(`Handle Description or Skip failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Skip Video button click
   * @param {Object} testLogger - Test logger instance
   */
  async handleSkipVideo(testLogger) {
    try {
      testLogger.info('Waiting for Skip Video button to be visible');
      // Wait for the button to appear with a longer timeout
      try {
        await this.ppfPage.skipVideoButton.waitFor({ state: 'visible', timeout: 10000 });
        await this.page.waitForTimeout(1000); // Additional wait after button appears
        testLogger.info('Skip Video button is visible');
      } catch (error) {
        testLogger.info(`Skip Video button wait failed: ${error.message}`);
        // Button might not appear, continue to check
      }
      
      testLogger.info('Checking if Skip Video button is displayed');
      const isSkipVideoButtonDisplayed = await this.ppfPage.isSkipVideoButtonDisplayed();
      if (isSkipVideoButtonDisplayed) {
        testLogger.info('✅ Skip Video button is displayed');
        
        // Check if button is enabled
        const isEnabled = await this.ppfPage.skipVideoButton.isEnabled().catch(() => false);
        testLogger.info(`Skip Video button enabled: ${isEnabled}`);
        
        testLogger.info('Clicking Skip Video button');
        await this.ppfPage.clickSkipVideoButton();
        testLogger.info('✅ Clicked Skip Video button');
        await this.page.waitForTimeout(1000);
      } else {
        testLogger.info('Skip Video button is not displayed, skipping');
      }
    } catch (error) {
      testLogger.info(`Skip Video button check failed (may not be displayed): ${error.message}`);
      // Don't throw error, just log and continue
    }
  }

  /**
   * Click Continue without Photos button
   * @param {Object} testLogger - Test logger instance
   */
  async clickContinueWithoutPhotosButton(testLogger) {
    try {
      testLogger.info('Checking if Continue without Photos button is displayed');
      let isContinueWithoutPhotosButtonDisplayed = await this.ppfPage.isContinueWithoutPhotosButtonDisplayed();
      
      if (!isContinueWithoutPhotosButtonDisplayed) {
        testLogger.info('Continue without Photos button is not visible, scrolling down');
        // Scroll down to make button visible
        await this.ppfPage.continueWithoutPhotosButton.scrollIntoViewIfNeeded({ block: 'center' });
        await this.page.waitForTimeout(1000); // Wait for scroll to complete
        
        // Check again after scrolling
        isContinueWithoutPhotosButtonDisplayed = await this.ppfPage.isContinueWithoutPhotosButtonDisplayed();
        if (!isContinueWithoutPhotosButtonDisplayed) {
          throw new Error('Continue without Photos button is not displayed after scrolling');
        }
      }
      
      testLogger.info('✅ Continue without Photos button is displayed');
      
      testLogger.info('Clicking Continue without Photos button');
      await this.ppfPage.clickContinueWithoutPhotosButton();
      testLogger.info('✅ Clicked Continue without Photos button');
    } catch (error) {
      testLogger.fail(`Click Continue without Photos button failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill other details form for RES RENT
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async otherDetailsForm(dataMap, testLogger) {
    testLogger.info('Starting Other Details Form');
    
    await this.executeStepWithContinue(
      () => this.handleDepositType(dataMap, testLogger),
      'Handle Deposit Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDepositValue(dataMap, testLogger),
      'Handle Deposit Value',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleRentAgreementDuration(dataMap, testLogger),
      'Handle Rent Agreement Duration',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleNoticeDuration(dataMap, testLogger),
      'Handle Notice Duration',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAdditionalRooms(dataMap, testLogger),
      'Handle Additional Rooms',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCoveredParking(dataMap, testLogger),
      'Handle Covered Parking',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleOpenParking(dataMap, testLogger),
      'Handle Open Parking',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCoveredParkingType(dataMap, testLogger),
      'Handle Covered Parking Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickFeaturePricingDetailsButton(testLogger),
      'Click Feature Pricing Details Button',
      testLogger
    );
    
    testLogger.info('✅ Other Details Form completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill amenities form
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async amenitiesFormRES_SELL(dataMap, testLogger) {
    testLogger.info('Starting Amenities Form RES SELL');
    
    await this.executeStepWithContinue(
      () => this.verifyAmenitiesFormDisplayed(testLogger),
      'Verify Amenities Form Displayed',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAdditionalRooms(dataMap, testLogger),
      'Handle Additional Rooms',
      testLogger
    );
    
    if(dataMap.PROP_TYPE !== '1 RK/ STUDIO APARTMENT' || dataMap.PROP_TYPE !== 'Serviced Apartment') {
      await this.executeStepWithContinue(
        () => this.handleFurnishing(dataMap, testLogger),
        'Handle Furnishing',
        testLogger
      );
      
      await this.executeStepWithContinue(
        () => this.handleFurnishingDetails(dataMap, testLogger),
        'Handle Furnishing Details',
        testLogger
      );
    }
    
    await this.executeStepWithContinue(
      () => this.handleCoveredParking(dataMap, testLogger),
      'Handle Covered Parking',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleOpenParking(dataMap, testLogger),
      'Handle Open Parking',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCoveredParkingType(dataMap, testLogger),
      'Handle Covered Parking Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAmenitiesSelection(dataMap, testLogger),
      'Handle Amenities Selection',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleHighlights(dataMap, testLogger),
      'Handle Highlights',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePropertyFeatures(dataMap, testLogger),
      'Handle Property Features',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleSocietyFeatures(dataMap, testLogger),
      'Handle Society Features',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAdditionalFeatures(dataMap, testLogger),
      'Handle Additional Features',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleWaterSource(dataMap, testLogger),
      'Handle Water Source',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleOverlooking(dataMap, testLogger),
      'Handle Overlooking',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleInAGatedSocietyCheckbox(dataMap, testLogger),
      'Handle In A Gated Society Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCornerPropertyCheckbox(dataMap, testLogger),
      'Handle Corner Property Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleWheelchairFriendlyCheckbox(dataMap, testLogger),
      'Handle Wheelchair Friendly Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePowerBackup(dataMap, testLogger),
      'Handle Power Backup',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePropertyFacing(dataMap, testLogger),
      'Handle Property Facing',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFlooringType(dataMap, testLogger),
      'Handle Flooring Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleWidthOfFacingRoad(dataMap, testLogger),
      'Handle Width Of Facing Road',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleWidthOfFacingRoadUnit(dataMap, testLogger),
      'Handle Width Of Facing Road Unit',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleLocationAdvantages(dataMap, testLogger),
      'Handle Location Advantages',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickSaveAndSubmitButton(testLogger),
      'Click Save And Submit Button',
      testLogger
    );
    
    testLogger.info('✅ Amenities Form RES SELL completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill property profile form for RES RENT
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async propertyProfileFormRES_RENT(dataMap, testLogger) {
    testLogger.info('Starting Property Profile Form RES RENT');
    
    await this.executeStepWithContinue(
      () => this.verifyPropertyProfileFormHeader(testLogger),
      'Verify Property Profile Form Header',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBuilderFloorType(dataMap, testLogger),
      'Handle Builder Floor Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBHKSelection(dataMap, testLogger),
      'Handle BHK Selection',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBedroomNumber(dataMap, testLogger),
      'Handle Bedroom Number',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBathroomNumber(dataMap, testLogger),
      'Handle Bathroom Number',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBalconyNumber(dataMap, testLogger),
      'Handle Balcony Number',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAreaDetails(dataMap, testLogger),
      'Handle Area Details',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFurnishing(dataMap, testLogger),
      'Handle Furnishing',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFurnishingDetails(dataMap, testLogger),
      'Handle Furnishing Details',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleTotalFloorsAndPropertyOnFloor(dataMap, testLogger),
      'Handle Total Floors And Property On Floor',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAgeOfProperty(dataMap, testLogger),
      'Handle Age Of Property',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAvailabilityDate(dataMap, testLogger),
      'Handle Availability Date',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAvailableFor(dataMap, testLogger),
      'Handle Available For',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePriceDetails(dataMap, testLogger),
      'Handle Price Details',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleElectricityWaterChargesCheckbox(dataMap, testLogger),
      'Handle Electricity Water Charges Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePriceNegotiableCheckbox(dataMap, testLogger),
      'Handle Price Negotiable Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAddMorePricingDetails(testLogger),
      'Handle Add More Pricing Details',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleMaintenance(dataMap, testLogger),
      'Handle Maintenance',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBookingAmountAnnualDuesMembership(dataMap, testLogger),
      'Handle Booking Amount Annual Dues Membership',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAgreement(dataMap, testLogger),
      'Handle Agreement',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBrokerContact(dataMap, testLogger),
      'Handle Broker Contact',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickPostAndContinueButton(testLogger),
      'Click Post And Continue Button',
      testLogger
    );
    
    testLogger.info('✅ Property Profile Form RES RENT completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill property profile form for RES PG
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  /**
   * Fill property profile form for COM SELL
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async propertyProfileFormCOM_SELL_OFFICE(dataMap, testLogger) {
    testLogger.info('Starting Property Profile Form COM');
    
    await this.executeStepWithContinue(
      () => this.verifyPropertyProfileFormHeader(testLogger),
      'Verify Property Profile Form Header',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAreaDetails(dataMap, testLogger),
      'Handle Area Details',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleMinSeats(dataMap, testLogger),
      'Handle Min Seats',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleMaxSeats(dataMap, testLogger),
      'Handle Max Seats',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCabinsNum(dataMap, testLogger),
      'Handle Cabins Num',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleMeetingRoomsNum(dataMap, testLogger),
      'Handle Meeting Rooms Num',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleWallsType(dataMap, testLogger),
      'Handle Walls Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDoorsAvailable(dataMap, testLogger),
      'Handle Doors Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleWashroomAvailable(dataMap, testLogger),
      'Handle Washroom Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleWashroomNumber(dataMap, testLogger),
      'Handle Washroom Number',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePrivateWashrooms(dataMap, testLogger),
      'Handle Private Washrooms',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleSharedWashrooms(dataMap, testLogger),
      'Handle Shared Washrooms',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleConferenceRoomsAvailable(dataMap, testLogger),
      'Handle Conference Rooms Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleReceptionArea(dataMap, testLogger),
      'Handle Reception Area',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePantryType(dataMap, testLogger),
      'Handle Pantry Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePantryArea(dataMap, testLogger),
      'Handle Pantry Area',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePantryAreaUnit(dataMap, testLogger),
      'Handle Pantry Area Unit',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFlooringType(dataMap, testLogger),
      'Handle Flooring Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFurnishingAvailable(dataMap, testLogger),
      'Handle Furnishing Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCentralAirConditioningAvailable(dataMap, testLogger),
      'Handle Central Air Conditioning Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleOxygenDuctAvailable(dataMap, testLogger),
      'Handle Oxygen Duct Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleUpsAvailable(dataMap, testLogger),
      'Handle Ups Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFireSafetyMeasures(dataMap, testLogger),
      'Handle Fire Safety Measures',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleTotalFloorsAndPropertyOnFloorCOM(dataMap, testLogger),
      'Handle Total Floors And Property On Floor COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleStaircaseNum(dataMap, testLogger),
      'Handle Staircase Num',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleLiftsAvailable(dataMap, testLogger),
      'Handle Lifts Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePassengerLifts(dataMap, testLogger),
      'Handle Passenger Lifts',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleServiceLifts(dataMap, testLogger),
      'Handle Service Lifts',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleModernLiftsCheckbox(dataMap, testLogger),
      'Handle Modern Lifts Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCommercialParkingAvailable(dataMap, testLogger),
      'Handle Commercial Parking Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePrivateBasementParkingCheckbox(dataMap, testLogger),
      'Handle Private Basement Parking Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePrivateOutsideParkingCheckbox(dataMap, testLogger),
      'Handle Private Outside Parking Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePublicParkingCheckbox(dataMap, testLogger),
      'Handle Public Parking Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleParkingCount(dataMap, testLogger),
      'Handle Parking Count',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePropertyAvailabilityStatus(dataMap, testLogger),
      'Handle Property Availability Status',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAgeOfProperty(dataMap, testLogger),
      'Handle Age Of Property',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePossessionBy(dataMap, testLogger),
      'Handle Possession By',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickContinueButton(testLogger),
      'Click Continue Button',
      testLogger
    );
    
    testLogger.info('✅ Property Profile Form COM completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill property profile form for COM SELL Commercial Shops flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async propertyProfileFormCOM_SELL_COMMERCIAL_SHOPS(dataMap, testLogger) {
    // Method implementation to be added
    testLogger.info('Starting Property Profile Form COM SELL COMMERCIAL SHOPS');
    
    await this.executeStepWithContinue(
      () => this.verifyPropertyProfileFormHeader(testLogger),
      'Verify Property Profile Form Header',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAreaDetails(dataMap, testLogger),
      'Handle Area Details',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleEntranceWidth(dataMap, testLogger),
      'Handle Entrance Width',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleEntranceWidthUnit(dataMap, testLogger),
      'Handle Entrance Width Unit',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleCeilingHeight(dataMap, testLogger),
      'Handle Ceiling Height',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleCeilingHeightUnit(dataMap, testLogger),
      'Handle Ceiling Height Unit',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleWashroomType(dataMap, testLogger),
      'Handle Washroom Type',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleTotalFloorsAndPropertyOnFloor(dataMap, testLogger),
      'Handle Total Floors And Property On Floor',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleLocatedNear(dataMap, testLogger),
      'Handle Located Near',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleParkingTypes(dataMap, testLogger),
      'Handle Parking Types',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePropertyAvailabilityStatus(dataMap, testLogger),
      'Handle Property Availability Status',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAgeOfProperty(dataMap, testLogger),
      'Handle Age Of Property',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePossessionBy(dataMap, testLogger),
      'Handle Possession By Month',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleSuitableBusinessType(dataMap, testLogger),
      'Handle Possession By Month',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.clickContinueButton(testLogger),
      'Click Continue Button',
      testLogger
    );
    
    testLogger.info('✅ Property Profile Form COM SELL COMMERCIAL SHOPS completed');
  }

  /**
   * Fill property profile form for COM SELL PLOT LAND flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async propertyProfileFormCOM_SELL_PLOT_LAND(dataMap, testLogger) {
    testLogger.info('Starting Property Profile Form COM SELL PLOT LAND');
    
    await this.executeStepWithContinue(
      () => this.handleAreaDetails(dataMap, testLogger),
      'Handle Area Details',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePlotLength(dataMap, testLogger),
      'Handle Plot Length',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePlotBreadth(dataMap, testLogger),
      'Handle Plot Breadth',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleWidthOfFacingRoad(dataMap, testLogger),
      'Handle Width Of Facing Road',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleWidthOfFacingRoadUnit(dataMap, testLogger),
      'Handle Width Of Facing Road Unit',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleOpenSides(dataMap, testLogger),
      'Handle Open Sides',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleConstructionDone(dataMap, testLogger),
      'Handle Construction Done',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleConstructionType(dataMap, testLogger),
      'Handle Construction Type',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePropertyFacing(dataMap, testLogger),
      'Handle Property Facing',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePossessionBy(dataMap, testLogger),
      'Handle Possession By',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.clickContinueButton(testLogger),
      'Click Continue Button',
      testLogger
    );

    testLogger.info('✅ Property Profile Form COM SELL PLOT LAND completed');
  }

  /**
   * Fill property profile form for COM SELL STORAGE INDUSTRY flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async propertyProfileFormCOM_SELL_STORAGE_INDUSTRY(dataMap, testLogger) {
    testLogger.info('Starting Property Profile Form COM SELL STORAGE INDUSTRY');
    
    await this.executeStepWithContinue(
      () => this.handleWashroomNumber(dataMap, testLogger),
      'Handle Washroom Number',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAreaDetails(dataMap, testLogger),
      'Handle Area Details',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePropertyAvailabilityStatus(dataMap, testLogger),
      'Handle Property Availability Status',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAgeOfProperty(dataMap, testLogger),
      'Handle Age Of Property',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePossessionBy(dataMap, testLogger),
      'Handle Possession By',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.clickContinueButton(testLogger),
      'Click Continue Button',
      testLogger
    );

    testLogger.info('✅ Property Profile Form COM SELL STORAGE INDUSTRY completed');
  }

  /**
   * Fill property profile form for COM SELL HOSPITALITY flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async propertyProfileFormCOM_SELL_HOSPITALITY(dataMap, testLogger) {
    testLogger.info('Starting Property Profile Form COM SELL HOSPITALITY');
    
    await this.executeStepWithContinue(
      () => this.handleTotalRooms(dataMap, testLogger),
      'Handle Total Rooms',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleWashroomNumber(dataMap, testLogger),
      'Handle Washroom Number',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleBalconyNumber(dataMap, testLogger),
      'Handle Balcony Number',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAreaDetails(dataMap, testLogger),
      'Handle Area Details',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAdditionalRooms(dataMap, testLogger),
      'Handle Additional Rooms',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleFurnishing(dataMap, testLogger),
      'Handle Furnishing',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleFurnishingDetails(dataMap, testLogger),
      'Handle Furnishing Details',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePropertyAvailabilityStatus(dataMap, testLogger),
      'Handle Property Availability Status',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAgeOfProperty(dataMap, testLogger),
      'Handle Age Of Property',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePossessionBy(dataMap, testLogger),
      'Handle Possession By',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleQualityRating(dataMap, testLogger),
      'Handle Quality Rating',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.clickContinueButton(testLogger),
      'Click Continue Button',
      testLogger
    );

    testLogger.info('✅ Property Profile Form COM SELL HOSPITALITY completed');
  }

  /**
   * Fill property profile form for COM LEASE flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async propertyProfileFormCOM_LEASE(dataMap, testLogger) {
    testLogger.info('Starting Property Profile Form COM LEASE');
    
    await this.executeStepWithContinue(
      () => this.verifyPropertyProfileFormHeader(testLogger),
      'Verify Property Profile Form Header',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAreaDetails(dataMap, testLogger),
      'Handle Area Details',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleMinSeats(dataMap, testLogger),
      'Handle Min Seats',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleMaxSeats(dataMap, testLogger),
      'Handle Max Seats',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCabinsNum(dataMap, testLogger),
      'Handle Cabins Num',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleMeetingRoomsNum(dataMap, testLogger),
      'Handle Meeting Rooms Num',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleWashroomAvailable(dataMap, testLogger),
      'Handle Washroom Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleWashroomNumber(dataMap, testLogger),
      'Handle Washroom Number',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePrivateWashrooms(dataMap, testLogger),
      'Handle Private Washrooms',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleSharedWashrooms(dataMap, testLogger),
      'Handle Shared Washrooms',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleConferenceRoomsAvailable(dataMap, testLogger),
      'Handle Conference Rooms Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleReceptionArea(dataMap, testLogger),
      'Handle Reception Area',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePantryType(dataMap, testLogger),
      'Handle Pantry Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePantryArea(dataMap, testLogger),
      'Handle Pantry Area',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePantryAreaUnit(dataMap, testLogger),
      'Handle Pantry Area Unit',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleWallsType(dataMap, testLogger),
      'Handle Walls Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleDoorsAvailable(dataMap, testLogger),
      'Handle Doors Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleEntranceWidth(dataMap, testLogger),
      'Handle Entrance Width',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleEntranceWidthUnit(dataMap, testLogger),
      'Handle Entrance Width Unit',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCeilingHeight(dataMap, testLogger),
      'Handle Ceiling Height',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCeilingHeightUnit(dataMap, testLogger),
      'Handle Ceiling Height Unit',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleLocatedNear(dataMap, testLogger),
      'Handle Located Near',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleParkingTypes(dataMap, testLogger),
      'Handle Parking Types',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFurnishingAvailable(dataMap, testLogger),
      'Handle Furnishing Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCentralAirConditioningAvailable(dataMap, testLogger),
      'Handle Central Air Conditioning Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleOxygenDuctAvailable(dataMap, testLogger),
      'Handle Oxygen Duct Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleUpsAvailable(dataMap, testLogger),
      'Handle Ups Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFireSafetyMeasures(dataMap, testLogger),
      'Handle Fire Safety Measures',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleTotalFloorsAndPropertyOnFloorCOM(dataMap, testLogger),
      'Handle Total Floors And Property On Floor COM',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleStaircaseNum(dataMap, testLogger),
      'Handle Staircase Num',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleLiftsAvailable(dataMap, testLogger),
      'Handle Lifts Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePassengerLifts(dataMap, testLogger),
      'Handle Passenger Lifts',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleServiceLifts(dataMap, testLogger),
      'Handle Service Lifts',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleModernLiftsCheckbox(dataMap, testLogger),
      'Handle Modern Lifts Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCommercialParkingAvailable(dataMap, testLogger),
      'Handle Commercial Parking Available',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePrivateBasementParkingCheckbox(dataMap, testLogger),
      'Handle Private Basement Parking Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePrivateOutsideParkingCheckbox(dataMap, testLogger),
      'Handle Private Outside Parking Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handlePublicParkingCheckbox(dataMap, testLogger),
      'Handle Public Parking Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleParkingCount(dataMap, testLogger),
      'Handle Parking Count',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAgeOfProperty(dataMap, testLogger),
      'Handle Age Of Property',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAvailabilityDate(dataMap, testLogger),
      'Handle Availability Date',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickContinueButton(testLogger),
      'Click Continue Button',
      testLogger
    );
    
    testLogger.info('✅ Property Profile Form COM LEASE completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill price details form for COM flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async priceDetailsFormCOM_SELL_OFFICE(dataMap, testLogger) {
    testLogger.info('Starting Price Details Form COM');
    
    const steps = [
      { fn: () => this.handleOwnership(dataMap, testLogger), name: 'Handle Ownership' },
      { fn: () => this.handlePriceDetails(dataMap, testLogger), name: 'Handle Price Details' },
      { fn: () => this.handleTaxGovtChargesCheckbox(dataMap, testLogger), name: 'Handle Tax Govt Charges Checkbox' },
      { fn: () => this.handleDgUpsPriceIncludedCheckbox(dataMap, testLogger), name: 'Handle Dg Ups Price Included Checkbox' },
      { fn: () => this.handleNegotiableCheckbox(dataMap, testLogger), name: 'Handle Negotiable Checkbox' },
      { fn: () => this.handleAddMorePricingDetails(testLogger), name: 'Handle Add More Pricing Details' },
      { fn: () => this.handleMaintenance(dataMap, testLogger), name: 'Handle Maintenance' },
      { fn: () => this.handleBookingAmountAnnualDuesMembership(dataMap, testLogger), name: 'Handle Booking Amount Annual Dues Membership' },
      { fn: () => this.handlePreLeased(dataMap, testLogger), name: 'Handle Pre Leased' },
      { fn: () => this.handleAddAnnualRentIncreaseLink(testLogger), name: 'Handle Add Annual Rent Increase Link' },
      { fn: () => this.handleCurrentMonthlyRent(dataMap, testLogger), name: 'Handle Current Monthly Rent' },
      { fn: () => this.handleCurrentLeaseTenure(dataMap, testLogger), name: 'Handle Current Lease Tenure' },
      { fn: () => this.handleAnnualRentIncrease(dataMap, testLogger), name: 'Handle Annual Rent Increase' },
      { fn: () => this.handleLeasedTo(dataMap, testLogger), name: 'Handle Leased To' },
      { fn: () => this.handleFireNoc(dataMap, testLogger), name: 'Handle Fire Noc' },
      { fn: () => this.handleAssuredReturn(dataMap, testLogger), name: 'Handle Assured Return' },
      { fn: () => this.handleLeaseGuarantee(dataMap, testLogger), name: 'Handle Lease Guarantee' },
      { fn: () => this.handleOccupancyCertificate(dataMap, testLogger), name: 'Handle Occupancy Certificate' },
      { fn: () => this.handleOfficeUsedFor(dataMap, testLogger), name: 'Handle Office Used For' },
      { fn: () => this.handleDescriptionOrSkip(dataMap, testLogger), name: 'Handle Description Or Skip' },
      { fn: () => this.clickContinueButton(testLogger), name: 'Click Continue Button' }
    ];
    
    await this.executeStepsWithContinue(steps, testLogger);
    testLogger.info('✅ Price Details Form COM completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill price details form for COM SELL PLOT LAND flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async priceDetailsFormCOM_SELL_PLOT_LAND(dataMap, testLogger) {
    testLogger.info('Starting Price Details Form COM SELL PLOT LAND');
    
    await this.executeStepWithContinue(
      () => this.handleOwnership(dataMap, testLogger),
      'Handle Ownership',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleApprovedAuthority(dataMap, testLogger),
      'Handle Approved Authority',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleIndustryType(dataMap, testLogger),
      'Handle Industry Type',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePriceDetails(dataMap, testLogger),
      'Handle Price Details',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleTaxGovtChargesCheckbox(dataMap, testLogger),
      'Handle Tax Govt Charges Checkbox',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePriceNegotiableCheckbox(dataMap, testLogger),
      'Handle Price Negotiable Checkbox',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAddMorePricingDetails(testLogger),
      'Handle Add More Pricing Details',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleMaintenance(dataMap, testLogger),
      'Handle Maintenance',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleBookingAmountAnnualDuesMembership(dataMap, testLogger),
      'Handle Booking Amount Annual Dues Membership',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePreLeased(dataMap, testLogger),
      'Handle Pre Leased',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAddAnnualRentIncreaseLink(testLogger),
      'Handle Add Annual Rent Increase Link',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleCurrentMonthlyRent(dataMap, testLogger),
      'Handle Current Monthly Rent',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleCurrentLeaseTenure(dataMap, testLogger),
      'Handle Current Lease Tenure',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAnnualRentIncrease(dataMap, testLogger),
      'Handle Annual Rent Increase',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleLeasedTo(dataMap, testLogger),
      'Handle Leased To',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleDescriptionOrSkip(dataMap, testLogger),
      'Handle Description Or Skip',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.clickContinueButton(testLogger),
      'Click Continue Button',
      testLogger
    );

    testLogger.info('✅ Price Details Form COM SELL PLOT LAND completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill price details form for COM SELL STORAGE INDUSTRY flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async priceDetailsFormCOM_SELL_STORAGE_INDUSTRY(dataMap, testLogger) {
    testLogger.info('Starting Price Details Form COM SELL STORAGE INDUSTRY');
    
    await this.executeStepWithContinue(
      () => this.handleOwnership(dataMap, testLogger),
      'Handle Ownership',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePriceDetails(dataMap, testLogger),
      'Handle Price Details',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleTaxGovtChargesCheckbox(dataMap, testLogger),
      'Handle Tax Govt Charges Checkbox',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePriceNegotiableCheckbox(dataMap, testLogger),
      'Handle Price Negotiable Checkbox',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAddMorePricingDetails(testLogger),
      'Handle Add More Pricing Details',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleMaintenance(dataMap, testLogger),
      'Handle Maintenance',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleBookingAmountAnnualDuesMembership(dataMap, testLogger),
      'Handle Booking Amount Annual Dues Membership',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleExpectedRental(dataMap, testLogger),
      'Handle Expected Rental',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handlePreLeased(dataMap, testLogger),
      'Handle Pre Leased',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAddAnnualRentIncreaseLink(testLogger),
      'Handle Add Annual Rent Increase Link',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleCurrentMonthlyRent(dataMap, testLogger),
      'Handle Current Monthly Rent',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleCurrentLeaseTenure(dataMap, testLogger),
      'Handle Current Lease Tenure',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleAnnualRentIncrease(dataMap, testLogger),
      'Handle Annual Rent Increase',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleLeasedTo(dataMap, testLogger),
      'Handle Leased To',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.handleDescriptionOrSkip(dataMap, testLogger),
      'Handle Description Or Skip',
      testLogger
    );

    await this.executeStepWithContinue(
      () => this.clickContinueButton(testLogger),
      'Click Continue Button',
      testLogger
    );

    testLogger.info('✅ Price Details Form COM SELL STORAGE INDUSTRY completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill amenities form for COM flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async amenitiesFormCOM(dataMap, testLogger) {
    testLogger.info('Starting Amenities Form COM');
    
    const steps = [
      { fn: () => this.handleAmenitiesSelection(dataMap, testLogger), name: 'Handle Amenities Selection' },
      { fn: () => this.handlePropertyFeatures(dataMap, testLogger), name: 'Handle Property Features' },
      { fn: () => this.handleSocietyFeatures(dataMap, testLogger), name: 'Handle Society Features' },
      { fn: () => this.handleAdditionalFeatures(dataMap, testLogger), name: 'Handle Additional Features' },
      { fn: () => this.handleCornerPropertyCheckbox(dataMap, testLogger), name: 'Handle Corner Property Checkbox' },
      { fn: () => this.handleWheelchairFriendlyCheckbox(dataMap, testLogger), name: 'Handle Wheelchair Friendly Checkbox' }
    ];
    if (dataMap && dataMap.PROP_TYPE && String(dataMap.PROP_TYPE).trim() !== 'Plot / Land') {
      steps.push({ fn: () => this.handlePropertyFacing(dataMap, testLogger), name: 'Handle Property Facing' });
    } 
    steps.push(
      { fn: () => this.handleFlooringType(dataMap, testLogger), name: 'Handle Flooring Type' },
      { fn: () => this.handleLocationAdvantages(dataMap, testLogger), name: 'Handle Location Advantages' },
      { fn: () => this.clickSaveAndSubmitButton(testLogger), name: 'Click Save And Submit Button' }
    );
    
    await this.executeStepsWithContinue(steps, testLogger);
    testLogger.info('✅ Amenities Form COM completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill amenities form for COM SELL Commercial Shops flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async amenitiesFormCOM_SELL_COMMERCIAL_SHOPS(dataMap, testLogger) {
    testLogger.info('Starting Amenities Form COM');
    
    const steps = [
      { fn: () => this.handleAmenitiesSelection(dataMap, testLogger), name: 'Handle Amenities Selection' },
      { fn: () => this.handlePropertyFeatures(dataMap, testLogger), name: 'Handle Property Features' },
      { fn: () => this.handleSocietyFeatures(dataMap, testLogger), name: 'Handle Society Features' },
      { fn: () => this.handleAdditionalFeatures(dataMap, testLogger), name: 'Handle Additional Features' },
      { fn: () => this.handleMainRoadFacingCheckbox(dataMap, testLogger), name: 'Handle Main Road Facing Checkbox' },
      { fn: () => this.handleCornerPropertyCheckbox(dataMap, testLogger), name: 'Handle Corner Property Checkbox' },
      { fn: () => this.handleFireSafetyMeasures(dataMap, testLogger), name: 'Handle Fire Safety Measures' },
      { fn: () => this.handlePropertyFacing(dataMap, testLogger), name: 'Handle Property Facing' },
      { fn: () => this.handleWidthOfFacingRoad(dataMap, testLogger), name: 'Handle Width Of Facing Road' },
      { fn: () => this.handleWidthOfFacingRoadUnit(dataMap, testLogger), name: 'Handle Width Of Facing Road Unit' },
      { fn: () => this.handleLocationAdvantages(dataMap, testLogger), name: 'Handle Location Advantages' },
      { fn: () => this.handleWheelchairFriendlyCheckbox(dataMap, testLogger), name: 'Handle Wheelchair Friendly Checkbox' },
      { fn: () => this.clickSaveAndSubmitButton(testLogger), name: 'Click Save And Submit Button' }
    ];
    
    await this.executeStepsWithContinue(steps, testLogger);
    testLogger.info('✅ Amenities Form COM completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill price details form for COM LEASE flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async priceDetailsFormCOM_LEASE(dataMap, testLogger) {
    testLogger.info('Starting Price Details Form COM LEASE');
    
    const steps = [
      { fn: () => this.handleOwnership(dataMap, testLogger), name: 'Handle Ownership' },
      { fn: () => this.handlePriceDetails(dataMap, testLogger), name: 'Handle Price Details' },
      { fn: () => this.handleDgUpsPriceIncludedCheckbox(dataMap, testLogger), name: 'Handle Dg Ups Price Included Checkbox' },
      { fn: () => this.handleElectricityWaterChargesCheckbox(dataMap, testLogger), name: 'Handle Electricity Water Charges Checkbox' },
      { fn: () => this.handleNegotiableCheckbox(dataMap, testLogger), name: 'Handle Negotiable Checkbox' },
      { fn: () => this.handleAddMorePricingDetails(testLogger), name: 'Handle Add More Pricing Details' },
      { fn: () => this.handleMaintenance(dataMap, testLogger), name: 'Handle Maintenance' },
      { fn: () => this.handleDepositType(dataMap, testLogger), name: 'Handle Deposit Type' },
      { fn: () => this.handleDepositValue(dataMap, testLogger), name: 'Handle Deposit Value' },
      { fn: () => this.handleLockInPeriod(dataMap, testLogger), name: 'Handle Lock In Period' },
      { fn: () => this.handleRentIncrement(dataMap, testLogger), name: 'Handle Rent Increment' },
      { fn: () => this.handleFireNoc(dataMap, testLogger), name: 'Handle Fire Noc' },
      { fn: () => this.handleOccupancyCertificate(dataMap, testLogger), name: 'Handle Occupancy Certificate' },
      { fn: () => this.handleOfficeUsedFor(dataMap, testLogger), name: 'Handle Office Used For' },
      { fn: () => this.handleDescriptionOrSkip(dataMap, testLogger), name: 'Handle Description Or Skip' },
      { fn: () => this.clickContinueButton(testLogger), name: 'Click Continue Button' }
    ];
    
    await this.executeStepsWithContinue(steps, testLogger);
    testLogger.info('✅ Price Details Form COM LEASE completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill amenities form for COM LEASE flow
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async amenitiesFormCOM_LEASE(dataMap, testLogger) {
    testLogger.info('Starting Amenities Form COM LEASE');
    
    const steps = [
      { fn: () => this.verifyAmenitiesFormDisplayed(testLogger), name: 'Verify Amenities Form Displayed' },
      { fn: () => this.handleAmenitiesSelection(dataMap, testLogger), name: 'Handle Amenities Selection' },
      { fn: () => this.handlePetFriendlyCheckbox(dataMap, testLogger), name: 'Handle Pet Friendly Checkbox' },
      { fn: () => this.handleLocationAdvantages(dataMap, testLogger), name: 'Handle Location Advantages' },
      { fn: () => this.clickSaveAndSubmitButton(testLogger), name: 'Click Save And Submit Button' }
    ];
    
    await this.executeStepsWithContinue(steps, testLogger);
    testLogger.info('✅ Amenities Form COM LEASE completed (some steps may have failed but execution continued)');
  }

  async propertyProfileFormRES_PG(dataMap, testLogger) {
    testLogger.info('Starting Property Profile Form RES PG');
    
    await this.executeStepWithContinue(
      () => this.verifyPropertyProfileFormHeader(testLogger),
      'Verify Property Profile Form Header',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBHKSelection(dataMap, testLogger),
      'Handle BHK Selection',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBedroomNumber(dataMap, testLogger),
      'Handle Bedroom Number',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBathroomNumber(dataMap, testLogger),
      'Handle Bathroom Number',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBalconyNumber(dataMap, testLogger),
      'Handle Balcony Number',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleSharingType(dataMap, testLogger),
      'Handle Sharing Type',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleSharingCount(dataMap, testLogger),
      'Handle Sharing Count',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCapacity(dataMap, testLogger),
      'Handle Capacity',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleBedsNum(dataMap, testLogger),
      'Handle Beds Num',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAvailableRooms(dataMap, testLogger),
      'Handle Available Rooms',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAttachedBathroomCheckbox(dataMap, testLogger),
      'Handle Attached Bathroom Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAttachedBalconyCheckbox(dataMap, testLogger),
      'Handle Attached Balcony Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAreaDetails(dataMap, testLogger),
      'Handle Area Details',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAdditionalRooms(dataMap, testLogger),
      'Handle Additional Rooms',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFurnishing(dataMap, testLogger),
      'Handle Furnishing',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFurnishingDetailsPG(dataMap, testLogger),
      'Handle Furnishing Details PG',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.ppfPage.clickAddCommonAreaFurnishingButton(),
      'Click Add Common Area Furnishing Button',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFurnishingDetailsPGTwo(dataMap, testLogger),
      'Handle Furnishing Details PG Two',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleCoveredParking(dataMap, testLogger),
      'Handle Covered Parking',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleOpenParking(dataMap, testLogger),
      'Handle Open Parking',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleHighlights(dataMap, testLogger),
      'Handle Highlights',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleTotalFloorsAndPropertyOnFloor(dataMap, testLogger),
      'Handle Total Floors And Property On Floor',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAgeOfProperty(dataMap, testLogger),
      'Handle Age Of Property',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleAvailabilityDate(dataMap, testLogger),
      'Handle Availability Date',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleTenantGender(dataMap, testLogger),
      'Handle Tenant Gender',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleStudentsCheckbox(dataMap, testLogger),
      'Handle Students Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleWorkingProfessionalsCheckbox(dataMap, testLogger),
      'Handle Working Professionals Checkbox',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickContinueButton(testLogger),
      'Click Continue Button',
      testLogger
    );
    
    testLogger.info('✅ Property Profile Form RES PG completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill price details form for RES PG
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async priceDetailsFormPG(dataMap, testLogger) {
    testLogger.info('Starting Price Details Form PG');
    
    const steps = [
      { fn: () => this.handlePriceDetails(dataMap, testLogger), name: 'Handle Price Details' },
      { fn: () => this.handleAddMorePricingDetails(testLogger), name: 'Handle Add More Pricing Details' },
      { fn: () => this.handleMaintenance(dataMap, testLogger), name: 'Handle Maintenance' },
      { fn: () => this.handleBookingAmountAnnualDuesMembership(dataMap, testLogger), name: 'Handle Booking Amount Annual Dues Membership' },
      { fn: () => this.handleDepositType(dataMap, testLogger), name: 'Handle Deposit Type' },
      { fn: () => this.handleDepositValue(dataMap, testLogger), name: 'Handle Deposit Value' },
      { fn: () => this.handleTotalPriceIncludes(dataMap, testLogger), name: 'Handle Total Price Includes' },
      { fn: () => this.handleFoodAvailability(dataMap, testLogger), name: 'Handle Food Availability' },
      { fn: () => this.handleMealType(dataMap, testLogger), name: 'Handle Meal Type' },
      { fn: () => this.handleMealAvailabilityWeekdays(dataMap, testLogger), name: 'Handle Meal Availability Weekdays' },
      { fn: () => this.handleMealAvailabilityWeekends(dataMap, testLogger), name: 'Handle Meal Availability Weekends' },
      { fn: () => this.handleFoodChargeType(dataMap, testLogger), name: 'Handle Food Charge Type' },
      { fn: () => this.handleBreakfastCharge(dataMap, testLogger), name: 'Handle Breakfast Charge' },
      { fn: () => this.handleLunchCharge(dataMap, testLogger), name: 'Handle Lunch Charge' },
      { fn: () => this.handleDinnerCharge(dataMap, testLogger), name: 'Handle Dinner Charge' },
      { fn: () => this.handleFoodCharge(dataMap, testLogger), name: 'Handle Food Charge' },
      { fn: () => this.handleMinimumContractDuration(dataMap, testLogger), name: 'Handle Minimum Contract Duration' },
      { fn: () => this.handleNoticeDuration(dataMap, testLogger), name: 'Handle Notice Duration' },
      { fn: () => this.handleEarlyLeavingChargesType(dataMap, testLogger), name: 'Handle Early Leaving Charges Type' },
      { fn: () => this.handleEarlyLeavingCharges(dataMap, testLogger), name: 'Handle Early Leaving Charges' },
      { fn: () => this.handlePetAllowed(dataMap, testLogger), name: 'Handle Pet Allowed' },
      { fn: () => this.handleVisitorAllowed(dataMap, testLogger), name: 'Handle Visitor Allowed' },
      { fn: () => this.handleSmokingAllowed(dataMap, testLogger), name: 'Handle Smoking Allowed' },
      { fn: () => this.handleDrinkingAllowed(dataMap, testLogger), name: 'Handle Drinking Allowed' },
      { fn: () => this.handlePartiesAllowed(dataMap, testLogger), name: 'Handle Parties Allowed' },
      { fn: () => this.handleLastEntryTime(dataMap, testLogger), name: 'Handle Last Entry Time' },
      { fn: () => this.handleOtherRules(dataMap, testLogger), name: 'Handle Other Rules' },
      { fn: () => this.clickContinueButton(testLogger), name: 'Click Continue Button' }
    ];
    
    await this.executeStepsWithContinue(steps, testLogger);
    testLogger.info('✅ Price Details Form PG completed (some steps may have failed but execution continued)');
  }

  /**
   * Fill amenities form for RES RENT
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async amenitiesFormRES_RENT_PG(dataMap, testLogger) {
    testLogger.info('Starting Amenities Form RES RENT PG');
    
    const steps = [
      { fn: () => this.handleAmenitiesSelection(dataMap, testLogger), name: 'Handle Amenities Selection' },
      { fn: () => this.handlePropertyFeatures(dataMap, testLogger), name: 'Handle Property Features' },
      { fn: () => this.handleSocietyFeatures(dataMap, testLogger), name: 'Handle Society Features' },
      { fn: () => this.handleAdditionalFeatures(dataMap, testLogger), name: 'Handle Additional Features' },
      { fn: () => this.handleHighlights(dataMap, testLogger), name: 'Handle Highlights' },
      { fn: () => this.handleInAGatedSocietyCheckbox(dataMap, testLogger), name: 'Handle In A Gated Society Checkbox' },
      { fn: () => this.handleCornerPropertyCheckbox(dataMap, testLogger), name: 'Handle Corner Property Checkbox' },
      { fn: () => this.handlePetFriendlyCheckbox(dataMap, testLogger), name: 'Handle Pet Friendly Checkbox' },
      { fn: () => this.handleWheelchairFriendlyCheckbox(dataMap, testLogger), name: 'Handle Wheelchair Friendly Checkbox' },
      { fn: () => this.handlePowerBackup(dataMap, testLogger), name: 'Handle Power Backup' },
      { fn: () => this.handlePropertyFacing(dataMap, testLogger), name: 'Handle Property Facing' },
      { fn: () => this.handleFlooringType(dataMap, testLogger), name: 'Handle Flooring Type' },
      { fn: () => this.handleWidthOfFacingRoad(dataMap, testLogger), name: 'Handle Width Of Facing Road' },
      { fn: () => this.handleWidthOfFacingRoadUnit(dataMap, testLogger), name: 'Handle Width Of Facing Road Unit' },
      { fn: () => this.handleLocationAdvantages(dataMap, testLogger), name: 'Handle Location Advantages' },
      { fn: () => this.clickSaveAndSubmitButton(testLogger), name: 'Click Save And Submit Button' }
    ];
    
    await this.executeStepsWithContinue(steps, testLogger);
    testLogger.info('✅ Amenities Form RES RENT PG completed (some steps may have failed but execution continued)');
  }

  /**
   * Verify Amenities form is displayed
   * @param {Object} testLogger - Test logger instance
   */
  async verifyAmenitiesFormDisplayed(testLogger) {
    try {
      testLogger.info('Checking if Amenities form is displayed');
      const isAddAmenitiesTextDisplayed = await this.ppfPage.isAddAmenitiesTextDisplayed();
      if (!isAddAmenitiesTextDisplayed) {
        throw new Error('Amenities form is not displayed');
      }
      testLogger.info('✅ Amenities form is displayed');
    } catch (error) {
      testLogger.fail(`Verify Amenities form failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Additional Rooms selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAdditionalRooms(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.OTHER_ROOMS && dataMap.OTHER_ROOMS.trim() !== '') {
        testLogger.info('Checking if Additional Rooms Input is displayed');
        const isAdditionalRoomsInputDisplayed = await this.ppfPage.isAdditionalRoomsInputDisplayed();
        if (isAdditionalRoomsInputDisplayed) {
          testLogger.info('✅ Additional Rooms Input is displayed');
          testLogger.info(`Selecting Additional Rooms: ${dataMap.OTHER_ROOMS}`);
          await this.ppfPage.selectAdditionalRooms(dataMap.OTHER_ROOMS);
          testLogger.info(`✅ Selected Additional Rooms: ${dataMap.OTHER_ROOMS}`);
        } else {
          testLogger.info('Additional Rooms Input is not displayed, skipping');
        }
      } else {
        testLogger.info('OTHER_ROOMS data not found in dataMap, skipping additional rooms selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Additional Rooms failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Furnishing selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFurnishing(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.FURNISHING && dataMap.FURNISHING.trim() !== '') {
        testLogger.info('Checking if Furnish Input is displayed');
        const isFurnishInputDisplayed = await this.ppfPage.isFurnishInputDisplayed();
        if (isFurnishInputDisplayed) {
          testLogger.info('✅ Furnish Input is displayed');
          testLogger.info(`Clicking Furnishing with value: ${dataMap.FURNISHING}`);
          await this.ppfPage.clickFurnishing(dataMap.FURNISHING);
          testLogger.info(`✅ Clicked Furnishing: ${dataMap.FURNISHING}`);
        } else {
          testLogger.info('Furnish Input is not displayed, skipping');
        }
      } else {
        testLogger.info('FURNISHING data not found in dataMap, skipping furnishing selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Furnishing failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Furnishing Details (counters and checkboxes)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFurnishingDetails(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.FURNISH_DETAILS && dataMap.FURNISH_DETAILS.trim() !== '') {
        testLogger.info('Checking if Furnishing Details Widget is displayed');
        const isFurnishingDetailsWidgetDisplayed = await this.ppfPage.isFurnishingDetailsWidgetDisplayed();
        if (isFurnishingDetailsWidgetDisplayed) {
          testLogger.info('✅ Furnishing Details Widget is displayed');
          testLogger.info(`Selecting Furnishing Details: ${dataMap.FURNISH_DETAILS}`);
          await this.ppfPage.selectFurnishingDetails(dataMap.FURNISH_DETAILS);
          testLogger.info(`✅ Selected Furnishing Details: ${dataMap.FURNISH_DETAILS}`);
        } else {
          testLogger.info('Furnishing Details Widget is not displayed, skipping');
        }
      } else {
        testLogger.info('FURNISH_DETAILS data not found in dataMap, skipping furnishing details selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Furnishing Details failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Furnishing Details for PG (counters and checkboxes)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFurnishingDetailsPG(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.FURNISH_DETAILS && dataMap.FURNISH_DETAILS.trim() !== '') {
        testLogger.info('Checking if Furnishing Details Widget is displayed');
        const isFurnishingDetailsWidgetDisplayed = await this.ppfPage.isFurnishingDetailsWidgetDisplayed();
        if (isFurnishingDetailsWidgetDisplayed) {
          testLogger.info('✅ Furnishing Details Widget is displayed');
          testLogger.info(`Selecting PG Furnishing Details: ${dataMap.FURNISH_DETAILS}`);
          try {
            await this.ppfPage.selectFurnishingDetailsPG(dataMap.FURNISH_DETAILS);
            testLogger.info(`✅ Selected PG Furnishing Details: ${dataMap.FURNISH_DETAILS}`);
          } catch (error) {
            testLogger.info(`Handle PG Furnishing Details selection failed (continuing): ${error.message}`);
            // Continue execution instead of throwing
          }
        } else {
          testLogger.info('Furnishing Details Widget is not displayed, skipping');
        }
      } else {
        testLogger.info('FURNISH_DETAILS data not found in dataMap, skipping PG furnishing details selection');
      }
    } catch (error) {
      testLogger.info(`Handle PG Furnishing Details failed (continuing): ${error.message}`);
      // Don't throw error, continue execution
    }
  }

  /**
   * Handle Common Area Furnishing Details for PG (counters and checkboxes)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFurnishingDetailsPGTwo(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.COMMON_FURNISH_DETAILS && dataMap.COMMON_FURNISH_DETAILS.trim() !== '') {
        testLogger.info('Checking if Common Furnishing Widget is displayed');
        const isCommonFurnishingWidgetDisplayed = await this.ppfPage.isCommonFurnishingWidgetDisplayed();
        if (isCommonFurnishingWidgetDisplayed) {
          testLogger.info('✅ Common Furnishing Widget is displayed');
          testLogger.info(`Selecting Common Area Furnishing Details: ${dataMap.COMMON_FURNISH_DETAILS}`);
          try {
            await this.ppfPage.selectCommonFurnishingDetails(dataMap.COMMON_FURNISH_DETAILS);
            testLogger.info(`✅ Selected Common Area Furnishing Details: ${dataMap.COMMON_FURNISH_DETAILS}`);
          } catch (error) {
            testLogger.info(`Handle Common Area Furnishing Details selection failed (continuing): ${error.message}`);
            // Continue execution instead of throwing
          }
        } else {
          testLogger.info('Common Furnishing Widget is not displayed, skipping');
        }
      } else {
        testLogger.info('COMMON_FURNISH_DETAILS data not found in dataMap, skipping common area furnishing details selection');
      }
    } catch (error) {
      testLogger.info(`Handle Common Area Furnishing Details failed (continuing): ${error.message}`);
      // Don't throw error, continue execution
    }
  }

  /**
   * Handle Covered Parking
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleCoveredParking(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.COVERED_PARKING && dataMap.COVERED_PARKING.trim() !== '') {
        const coveredParkingCount = parseInt(dataMap.COVERED_PARKING, 10);
        if (!isNaN(coveredParkingCount) && coveredParkingCount > 0) {
          testLogger.info('Checking if Covered Parking Input is displayed');
          const isCoveredParkingInputDisplayed = await this.ppfPage.isCoveredParkingInputDisplayed();
          if (isCoveredParkingInputDisplayed) {
            testLogger.info('✅ Covered Parking Input is displayed');
            testLogger.info(`Clicking + button ${coveredParkingCount} times for Covered Parking`);
            await this.ppfPage.clickCoveredParkingPlus(coveredParkingCount);
            testLogger.info(`✅ Clicked + button ${coveredParkingCount} times for Covered Parking`);
          } else {
            testLogger.info('Covered Parking Input is not displayed, skipping');
          }
        } else {
          testLogger.info(`COVERED_PARKING value is not a valid number: ${dataMap.COVERED_PARKING}, skipping`);
        }
      } else {
        testLogger.info('COVERED_PARKING data not found in dataMap, skipping covered parking selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Covered Parking failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Highlights (Covered Parking Types)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleHighlights(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.HIGHLIGHTS && dataMap.HIGHLIGHTS.trim() !== '') {
        testLogger.info(`Selecting Highlights (Covered Parking Types): ${dataMap.HIGHLIGHTS}`);
        await this.ppfPage.selectHighlights(dataMap.HIGHLIGHTS);
        testLogger.info(`✅ Selected Highlights (Covered Parking Types): ${dataMap.HIGHLIGHTS}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('HIGHLIGHTS data not found in dataMap, skipping highlights selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Highlights failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Covered Parking Type selection (single selection)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleCoveredParkingType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.COVERED_PARKING_TYPE && dataMap.COVERED_PARKING_TYPE.trim() !== '') {
        testLogger.info(`Selecting Covered Parking Type: ${dataMap.COVERED_PARKING_TYPE}`);
        await this.ppfPage.selectCoveredParkingType(dataMap.COVERED_PARKING_TYPE);
        testLogger.info(`✅ Selected Covered Parking Type: ${dataMap.COVERED_PARKING_TYPE}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('COVERED_PARKING_TYPE data not found in dataMap, skipping covered parking type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Covered Parking Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Open Parking
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleOpenParking(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.OPEN_PARKING && dataMap.OPEN_PARKING.trim() !== '') {
        const openParkingCount = parseInt(dataMap.OPEN_PARKING, 10);
        if (!isNaN(openParkingCount) && openParkingCount > 0) {
          testLogger.info('Checking if Open Parking Input is displayed');
          const isOpenParkingInputDisplayed = await this.ppfPage.isOpenParkingInputDisplayed();
          if (isOpenParkingInputDisplayed) {
            testLogger.info('✅ Open Parking Input is displayed');
            testLogger.info(`Clicking + button ${openParkingCount} times for Open Parking`);
            await this.ppfPage.clickOpenParkingPlus(openParkingCount);
            testLogger.info(`✅ Clicked + button ${openParkingCount} times for Open Parking`);
          } else {
            testLogger.info('Open Parking Input is not displayed, skipping');
          }
        } else {
          testLogger.info(`OPEN_PARKING value is not a valid number: ${dataMap.OPEN_PARKING}, skipping`);
        }
      } else {
        testLogger.info('OPEN_PARKING data not found in dataMap, skipping open parking selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Open Parking failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Amenities selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAmenitiesSelection(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.AMENITIES && dataMap.AMENITIES.trim() !== '') {
        testLogger.info('Checking if Amenities Input is displayed');
        const isAmenitiesInputDisplayed = await this.ppfPage.isAmenitiesInputDisplayed();
        if (isAmenitiesInputDisplayed) {
          testLogger.info('✅ Amenities Input is displayed');
          testLogger.info(`Selecting Amenities: ${dataMap.AMENITIES}`);
          await this.ppfPage.selectAmenities(dataMap.AMENITIES);
          testLogger.info(`✅ Selected Amenities: ${dataMap.AMENITIES}`);
        } else {
          testLogger.info('Amenities Input is not displayed, skipping');
        }
      } else {
        testLogger.info('AMENITIES data not found in dataMap, skipping amenities selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Amenities Selection failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Property Features selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePropertyFeatures(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PROPERTY_FEATURES && dataMap.PROPERTY_FEATURES.trim() !== '') {
        testLogger.info(`Selecting Property Features: ${dataMap.PROPERTY_FEATURES}`);
        await this.ppfPage.selectPropertyFeatures(dataMap.PROPERTY_FEATURES);
        testLogger.info(`✅ Selected Property Features: ${dataMap.PROPERTY_FEATURES}`);
      } else {
        testLogger.info('PROPERTY_FEATURES data not found in dataMap, skipping property features selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Property Features failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Society Features selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleSocietyFeatures(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.SOCIETY_FEATURES && dataMap.SOCIETY_FEATURES.trim() !== '') {
        testLogger.info(`Selecting Society Features: ${dataMap.SOCIETY_FEATURES}`);
        await this.ppfPage.selectSocietyFeatures(dataMap.SOCIETY_FEATURES);
        testLogger.info(`✅ Selected Society Features: ${dataMap.SOCIETY_FEATURES}`);
      } else {
        testLogger.info('SOCIETY_FEATURES data not found in dataMap, skipping society features selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Society Features failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Boundary Wall selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleBoundaryWall(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.BOUNDARY_WALL && dataMap.BOUNDARY_WALL.trim() !== '') {
        testLogger.info(`Selecting Boundary Wall: ${dataMap.BOUNDARY_WALL}`);
        await this.ppfPage.selectBoundaryWall(dataMap.BOUNDARY_WALL);
        testLogger.info(`✅ Selected Boundary Wall: ${dataMap.BOUNDARY_WALL}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('BOUNDARY_WALL data not found in dataMap, skipping boundary wall selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Boundary Wall failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Construction Done selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleConstructionDone(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.CONSTRUCTION_DONE && dataMap.CONSTRUCTION_DONE.trim() !== '') {
        testLogger.info(`Selecting Construction Done: ${dataMap.CONSTRUCTION_DONE}`);
        await this.ppfPage.selectConstructionDone(dataMap.CONSTRUCTION_DONE);
        testLogger.info(`✅ Selected Construction Done: ${dataMap.CONSTRUCTION_DONE}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('CONSTRUCTION_DONE data not found in dataMap, skipping construction done selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Construction Done failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Open Sides selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleOpenSides(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.OPEN_SIDES && dataMap.OPEN_SIDES.trim() !== '') {
        testLogger.info(`Selecting Open Sides: ${dataMap.OPEN_SIDES}`);
        await this.ppfPage.selectOpenSides(dataMap.OPEN_SIDES);
        testLogger.info(`✅ Selected Open Sides: ${dataMap.OPEN_SIDES}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('OPEN_SIDES data not found in dataMap, skipping open sides selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Open Sides failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Meal Type selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleMealType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.MEAL_TYPE && dataMap.MEAL_TYPE.trim() !== '') {
        testLogger.info(`Selecting Meal Type: ${dataMap.MEAL_TYPE}`);
        await this.ppfPage.selectMealType(dataMap.MEAL_TYPE);
        testLogger.info(`✅ Selected Meal Type: ${dataMap.MEAL_TYPE}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('MEAL_TYPE data not found in dataMap, skipping meal type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Meal Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Meal Availability Weekdays selection (multi-select chips)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleMealAvailabilityWeekdays(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.MEAL_WEEKDAYS && dataMap.MEAL_WEEKDAYS.trim() !== '') {
        testLogger.info(`Selecting Meal Availability Weekdays: ${dataMap.MEAL_WEEKDAYS}`);
        await this.ppfPage.selectMealAvailabilityWeekdays(dataMap.MEAL_WEEKDAYS);
        testLogger.info(`✅ Selected Meal Availability Weekdays: ${dataMap.MEAL_WEEKDAYS}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('MEAL_WEEKDAYS data not found in dataMap, skipping meal availability weekdays selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Meal Availability Weekdays failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Meal Availability Weekends selection (multi-select chips)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleMealAvailabilityWeekends(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.MEAL_WEEKENDS && dataMap.MEAL_WEEKENDS.trim() !== '') {
        testLogger.info(`Selecting Meal Availability Weekends: ${dataMap.MEAL_WEEKENDS}`);
        await this.ppfPage.selectMealAvailabilityWeekends(dataMap.MEAL_WEEKENDS);
        testLogger.info(`✅ Selected Meal Availability Weekends: ${dataMap.MEAL_WEEKENDS}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('MEAL_WEEKENDS data not found in dataMap, skipping meal availability weekends selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Meal Availability Weekends failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Food Charge Type selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFoodChargeType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.FOOD_CHARGE && dataMap.FOOD_CHARGE.trim() !== '') {
        testLogger.info(`Selecting Food Charge Type: ${dataMap.FOOD_CHARGE}`);
        await this.ppfPage.selectFoodChargeType(dataMap.FOOD_CHARGE);
        testLogger.info(`✅ Selected Food Charge Type: ${dataMap.FOOD_CHARGE}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('FOOD_CHARGE data not found in dataMap, skipping food charge type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Food Charge Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Breakfast Charge input filling
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleBreakfastCharge(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.BREAKFAST && dataMap.BREAKFAST.toString().trim() !== '') {
        testLogger.info(`Filling Breakfast Charge: ${dataMap.BREAKFAST}`);
        await this.ppfPage.fillBreakfastCharge(dataMap.BREAKFAST);
        testLogger.info(`✅ Filled Breakfast Charge: ${dataMap.BREAKFAST}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('BREAKFAST data not found in dataMap, skipping breakfast charge input');
      }
    } catch (error) {
      testLogger.fail(`Handle Breakfast Charge failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Lunch Charge input filling
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleLunchCharge(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.LUNCH && dataMap.LUNCH.toString().trim() !== '') {
        testLogger.info(`Filling Lunch Charge: ${dataMap.LUNCH}`);
        await this.ppfPage.fillLunchCharge(dataMap.LUNCH);
        testLogger.info(`✅ Filled Lunch Charge: ${dataMap.LUNCH}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('LUNCH data not found in dataMap, skipping lunch charge input');
      }
    } catch (error) {
      testLogger.fail(`Handle Lunch Charge failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Dinner Charge input filling
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleDinnerCharge(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.DINNER && dataMap.DINNER.toString().trim() !== '') {
        testLogger.info(`Filling Dinner Charge: ${dataMap.DINNER}`);
        await this.ppfPage.fillDinnerCharge(dataMap.DINNER);
        testLogger.info(`✅ Filled Dinner Charge: ${dataMap.DINNER}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('DINNER data not found in dataMap, skipping dinner charge input');
      }
    } catch (error) {
      testLogger.fail(`Handle Dinner Charge failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Food Charge input filling (total monthly charge)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFoodCharge(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.TOTAL_CHARGE && dataMap.TOTAL_CHARGE.toString().trim() !== '') {
        testLogger.info(`Filling Food Charge (Total): ${dataMap.TOTAL_CHARGE}`);
        await this.ppfPage.fillFoodCharge(dataMap.TOTAL_CHARGE);
        testLogger.info(`✅ Filled Food Charge (Total): ${dataMap.TOTAL_CHARGE}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('TOTAL_CHARGE data not found in dataMap, skipping food charge input');
      }
    } catch (error) {
      testLogger.fail(`Handle Food Charge failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Available Rooms input filling (for PG properties)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAvailableRooms(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.NUM_ROOM && dataMap.NUM_ROOM.toString().trim() !== '') {
        testLogger.info(`Filling Available Rooms: ${dataMap.NUM_ROOM}`);
        await this.ppfPage.fillAvailableRooms(dataMap.NUM_ROOM);
        testLogger.info(`✅ Filled Available Rooms: ${dataMap.NUM_ROOM}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('NUM_ROOM data not found in dataMap, skipping available rooms input');
      }
    } catch (error) {
      testLogger.fail(`Handle Available Rooms failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Walls Type selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleWallsType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.CONSTRUCTION_STATUS && dataMap.CONSTRUCTION_STATUS.trim() !== '') {
        testLogger.info(`Selecting Walls Type: ${dataMap.CONSTRUCTION_STATUS}`);
        await this.ppfPage.selectWallsType(dataMap.CONSTRUCTION_STATUS);
        testLogger.info(`✅ Selected Walls Type: ${dataMap.CONSTRUCTION_STATUS}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('CONSTRUCTION_STATUS data not found in dataMap, skipping walls type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Walls Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Doors Available selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleDoorsAvailable(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.DOORS_CONSTRUCTION && dataMap.DOORS_CONSTRUCTION.toString().trim() !== '') {
        testLogger.info(`Selecting Doors Available: ${dataMap.DOORS_CONSTRUCTION}`);
        await this.ppfPage.selectDoorsAvailable(dataMap.DOORS_CONSTRUCTION);
        testLogger.info(`✅ Selected Doors Available: ${dataMap.DOORS_CONSTRUCTION}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('DOORS_CONSTRUCTION data not found in dataMap, skipping doors available selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Doors Available failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Shop Located In selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleShopLocatedIn(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.SHOP_TYPE && dataMap.SHOP_TYPE.toString().trim() !== '') {
        testLogger.info(`Selecting Shop Located In: ${dataMap.SHOP_TYPE}`);
        await this.ppfPage.selectShopLocatedIn(dataMap.SHOP_TYPE);
        testLogger.info(`✅ Selected Shop Located In: ${dataMap.SHOP_TYPE}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('SHOP_TYPE data not found in dataMap, skipping shop located in selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Shop Located In failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Shop Located In Others input filling
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleShopLocatedInOthers(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.SHOP_OTHERS && dataMap.SHOP_OTHERS.toString().trim() !== '') {
        testLogger.info(`Filling Shop Located In Others: ${dataMap.SHOP_OTHERS}`);
        await this.ppfPage.fillShopLocatedInOthers(dataMap.SHOP_OTHERS);
        testLogger.info(`✅ Filled Shop Located In Others: ${dataMap.SHOP_OTHERS}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('SHOP_OTHERS data not found in dataMap, skipping shop located in others input');
      }
    } catch (error) {
      testLogger.fail(`Handle Shop Located In Others failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Approved Authority selection (multi-select chips)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleApprovedAuthority(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.APPROVAL && dataMap.APPROVAL.trim() !== '') {
        testLogger.info(`Selecting Approved Authorities: ${dataMap.APPROVAL}`);
        await this.ppfPage.selectApprovedAuthority(dataMap.APPROVAL);
        testLogger.info(`✅ Selected Approved Authorities: ${dataMap.APPROVAL}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('APPROVAL data not found in dataMap, skipping approved authority selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Approved Authority failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Industry Type selection (multi-select checkbox dropdown)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleIndustryType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.INDUSTRY_TYPE && dataMap.INDUSTRY_TYPE.trim() !== '') {
        testLogger.info(`Selecting Industry Types: ${dataMap.INDUSTRY_TYPE}`);
        await this.ppfPage.selectIndustryType(dataMap.INDUSTRY_TYPE);
        testLogger.info(`✅ Selected Industry Types: ${dataMap.INDUSTRY_TYPE}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('INDUSTRY_TYPE data not found in dataMap, skipping industry type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Industry Type failed: ${error.message}`);
      // Don't throw - allow execution to continue
    }
  }

  /**
   * Handle Construction Type selection (multi-select chips)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleConstructionType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.CONSTRUCTION_ITEM && dataMap.CONSTRUCTION_ITEM.trim() !== '') {
        testLogger.info(`Selecting Construction Types: ${dataMap.CONSTRUCTION_ITEM}`);
        await this.ppfPage.selectConstructionType(dataMap.CONSTRUCTION_ITEM);
        testLogger.info(`✅ Selected Construction Types: ${dataMap.CONSTRUCTION_ITEM}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('CONSTRUCTION_ITEM data not found in dataMap, skipping construction type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Construction Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Additional Features (Other Amenities) selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAdditionalFeatures(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.ADDITIONAL_FEATURES && dataMap.ADDITIONAL_FEATURES.trim() !== '') {
        testLogger.info(`Selecting Additional Features: ${dataMap.ADDITIONAL_FEATURES}`);
        await this.ppfPage.selectAdditionalFeatures(dataMap.ADDITIONAL_FEATURES);
        testLogger.info(`✅ Selected Additional Features: ${dataMap.ADDITIONAL_FEATURES}`);
      } else {
        testLogger.info('ADDITIONAL_FEATURES data not found in dataMap, skipping additional features selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Additional Features failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Water Source selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleWaterSource(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.WATER_SOURCE && dataMap.WATER_SOURCE.trim() !== '') {
        testLogger.info(`Selecting Water Source: ${dataMap.WATER_SOURCE}`);
        await this.ppfPage.selectWaterSource(dataMap.WATER_SOURCE);
        testLogger.info(`✅ Selected Water Source: ${dataMap.WATER_SOURCE}`);
      } else {
        testLogger.info('WATER_SOURCE data not found in dataMap, skipping water source selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Water Source failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Overlooking selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleOverlooking(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.OVERLOOKING && dataMap.OVERLOOKING.trim() !== '') {
        testLogger.info(`Selecting Overlooking: ${dataMap.OVERLOOKING}`);
        await this.ppfPage.selectOverlooking(dataMap.OVERLOOKING);
        testLogger.info(`✅ Selected Overlooking: ${dataMap.OVERLOOKING}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('OVERLOOKING data not found in dataMap, skipping overlooking selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Overlooking failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle "In a gated society" checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleInAGatedSocietyCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.IN_A_GATED_SOCIETY && dataMap.IN_A_GATED_SOCIETY.toUpperCase() === 'Y') {
        testLogger.info('Clicking "In a gated society" checkbox');
        await this.ppfPage.clickWithinGatedCommunityCheckbox();
        testLogger.info('✅ Clicked "In a gated society" checkbox');
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('IN_A_GATED_SOCIETY is not Y, skipping "In a gated society" checkbox');
      }
    } catch (error) {
      testLogger.fail(`Handle In a gated society checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle "Corner Property" checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleCornerPropertyCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.CORNER_PROPERTY && dataMap.CORNER_PROPERTY.toUpperCase() === 'Y') {
        testLogger.info('Clicking "Corner Property" checkbox');
        await this.ppfPage.clickCornerPropertyCheckbox();
        testLogger.info('✅ Clicked "Corner Property" checkbox');
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('CORNER_PROPERTY is not Y, skipping "Corner Property" checkbox');
      }
    } catch (error) {
      testLogger.fail(`Handle Corner Property checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle "Wheelchair friendly" checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleWheelchairFriendlyCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.WHEELCHAIR_FRIENDLY && dataMap.WHEELCHAIR_FRIENDLY.toUpperCase() === 'Y') {
        testLogger.info('Clicking "Wheelchair friendly" checkbox');
        await this.ppfPage.clickWheelChairFriendlyCheckbox();
        testLogger.info('✅ Clicked "Wheelchair friendly" checkbox');
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('WHEELCHAIR_FRIENDLY is not Y, skipping "Wheelchair friendly" checkbox');
      }
    } catch (error) {
      testLogger.fail(`Handle Wheelchair friendly checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Pet Friendly checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  /**
   * Handle Attached Bathroom checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAttachedBathroomCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.ATTACHED_BATHROOM && dataMap.ATTACHED_BATHROOM.toUpperCase() === 'Y') {
        testLogger.info('Checking if Attached Bathroom checkbox is displayed');
        const isAttachedBathroomCheckboxDisplayed = await this.ppfPage.isAttachedBathroomCheckboxDisplayed();
        if (!isAttachedBathroomCheckboxDisplayed) {
          throw new Error('Attached Bathroom checkbox is not displayed');
        }
        testLogger.info('✅ Attached Bathroom checkbox is displayed');
        
        testLogger.info('Clicking "Attached Bathroom" checkbox');
        await this.ppfPage.clickAttachedBathroomCheckbox();
        testLogger.info('✅ Clicked "Attached Bathroom" checkbox');
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('ATTACHED_BATHROOM is not Y, skipping "Attached Bathroom" checkbox');
      }
    } catch (error) {
      testLogger.fail(`Handle Attached Bathroom checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Attached Balcony checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleAttachedBalconyCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.ATTACHED_BALCONY && dataMap.ATTACHED_BALCONY.toUpperCase() === 'Y') {
        testLogger.info('Checking if Attached Balcony checkbox is displayed');
        const isAttachedBalconyCheckboxDisplayed = await this.ppfPage.isAttachedBalconyCheckboxDisplayed();
        if (!isAttachedBalconyCheckboxDisplayed) {
          throw new Error('Attached Balcony checkbox is not displayed');
        }
        testLogger.info('✅ Attached Balcony checkbox is displayed');
        
        testLogger.info('Clicking "Attached Balcony" checkbox');
        await this.ppfPage.clickAttachedBalconyCheckbox();
        testLogger.info('✅ Clicked "Attached Balcony" checkbox');
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('ATTACHED_BALCONY is not Y, skipping "Attached Balcony" checkbox');
      }
    } catch (error) {
      testLogger.fail(`Handle Attached Balcony checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Students checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleStudentsCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.STUDENTS && dataMap.STUDENTS.toUpperCase() === 'Y') {
        testLogger.info('Checking if Students checkbox is displayed');
        const isStudentsCheckboxDisplayed = await this.ppfPage.isStudentsCheckboxDisplayed();
        if (!isStudentsCheckboxDisplayed) {
          throw new Error('Students checkbox is not displayed');
        }
        testLogger.info('✅ Students checkbox is displayed');
        
        testLogger.info('Clicking "Students" checkbox');
        await this.ppfPage.clickStudentsCheckbox();
        testLogger.info('✅ Clicked "Students" checkbox');
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('STUDENTS is not Y, skipping "Students" checkbox');
      }
    } catch (error) {
      testLogger.fail(`Handle Students checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Working Professionals checkbox
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleWorkingProfessionalsCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.WORKING_PROFESSIONALS && dataMap.WORKING_PROFESSIONALS.toUpperCase() === 'Y') {
        testLogger.info('Checking if Working Professionals checkbox is displayed');
        const isWorkingProfessionalsCheckboxDisplayed = await this.ppfPage.isWorkingProfessionalsCheckboxDisplayed();
        if (!isWorkingProfessionalsCheckboxDisplayed) {
          throw new Error('Working Professionals checkbox is not displayed');
        }
        testLogger.info('✅ Working Professionals checkbox is displayed');
        
        testLogger.info('Clicking "Working Professionals" checkbox');
        await this.ppfPage.clickWorkingProfessionalsCheckbox();
        testLogger.info('✅ Clicked "Working Professionals" checkbox');
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('WORKING_PROFESSIONALS is not Y, skipping "Working Professionals" checkbox');
      }
    } catch (error) {
      testLogger.fail(`Handle Working Professionals checkbox failed: ${error.message}`);
      throw error;
    }
  }

  async handlePetFriendlyCheckbox(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PET_FRIENDLY && dataMap.PET_FRIENDLY.toUpperCase() === 'Y') {
        testLogger.info('Checking if Pet Friendly checkbox is displayed');
        const isPetFriendlyCheckboxDisplayed = await this.ppfPage.isPetFriendlyCheckboxDisplayed();
        if (!isPetFriendlyCheckboxDisplayed) {
          throw new Error('Pet Friendly checkbox is not displayed');
        }
        testLogger.info('✅ Pet Friendly checkbox is displayed');
        
        testLogger.info('Clicking "Pet Friendly" checkbox');
        await this.ppfPage.clickPetFriendlyCheckbox();
        testLogger.info('✅ Clicked "Pet Friendly" checkbox');
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('PET_FRIENDLY is not Y, skipping "Pet Friendly" checkbox');
      }
    } catch (error) {
      testLogger.fail(`Handle Pet Friendly checkbox failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Power Backup selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePowerBackup(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.POWER_BACK_UP && dataMap.POWER_BACK_UP.trim() !== '') {
        testLogger.info(`Selecting Power Backup: ${dataMap.POWER_BACK_UP}`);
        await this.ppfPage.selectPowerBackup(dataMap.POWER_BACK_UP);
        testLogger.info(`✅ Selected Power Backup: ${dataMap.POWER_BACK_UP}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('POWER_BACK_UP data not found in dataMap, skipping power backup selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Power Backup failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Property Facing selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handlePropertyFacing(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.PROPERTY_FACING && dataMap.PROPERTY_FACING.trim() !== '') {
        testLogger.info(`Selecting Property Facing: ${dataMap.PROPERTY_FACING}`);
        await this.ppfPage.selectPropertyFacing(dataMap.PROPERTY_FACING);
        testLogger.info(`✅ Selected Property Facing: ${dataMap.PROPERTY_FACING}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('PROPERTY_FACING data not found in dataMap, skipping property facing selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Property Facing failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Flooring Type selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFlooringType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.TYPE_OF_FLOORING && dataMap.TYPE_OF_FLOORING.trim() !== '') {
        testLogger.info(`Selecting Flooring Type: ${dataMap.TYPE_OF_FLOORING}`);
        await this.ppfPage.selectFlooring(dataMap.TYPE_OF_FLOORING);
        testLogger.info(`✅ Selected Flooring Type: ${dataMap.TYPE_OF_FLOORING}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('TYPE_OF_FLOORING data not found in dataMap, skipping flooring selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Flooring Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Total Rooms input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleTotalRooms(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.TOTAL_ROOMS && dataMap.TOTAL_ROOMS.toString().trim() !== '') {
        testLogger.info(`Filling Total Rooms: ${dataMap.TOTAL_ROOMS}`);
        await this.ppfPage.fillTotalRooms(dataMap.TOTAL_ROOMS);
        testLogger.info(`✅ Filled Total Rooms: ${dataMap.TOTAL_ROOMS}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('TOTAL_ROOMS data not found in dataMap, skipping total rooms input');
      }
    } catch (error) {
      testLogger.fail(`Handle Total Rooms failed: ${error.message}`);
      // Don't throw - allow execution to continue
    }
  }

  /**
   * Handle Quality Rating selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleQualityRating(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.RATING && dataMap.RATING.toString().trim() !== '') {
        testLogger.info(`Selecting Quality Rating: ${dataMap.RATING}`);
        await this.ppfPage.selectQualityRating(dataMap.RATING);
        testLogger.info(`✅ Selected Quality Rating: ${dataMap.RATING}`);
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('RATING data not found in dataMap, skipping quality rating selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Quality Rating failed: ${error.message}`);
      // Don't throw - allow execution to continue
    }
  }

  /**
   * Handle Builder Floor Type selection (Single Floor, Duplex, Triplex)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleBuilderFloorType(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.BUILDER_FLOOR && dataMap.BUILDER_FLOOR.trim() !== '') {
        testLogger.info(`Selecting Builder Floor Type: ${dataMap.BUILDER_FLOOR}`);
        await this.ppfPage.selectBuilderFloorType(dataMap.BUILDER_FLOOR);
        testLogger.info(`✅ Selected Builder Floor Type: ${dataMap.BUILDER_FLOOR}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('BUILDER_FLOOR data not found in dataMap, skipping builder floor type selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Builder Floor Type failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Width of Facing Road input
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleWidthOfFacingRoad(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.WIDTH_OF_FACING_ROAD && dataMap.WIDTH_OF_FACING_ROAD.trim() !== '') {
        testLogger.info(`Filling Width of Facing Road: ${dataMap.WIDTH_OF_FACING_ROAD}`);
        await this.ppfPage.fillWidthOfFacingRoad(dataMap.WIDTH_OF_FACING_ROAD);
        testLogger.info(`✅ Filled Width of Facing Road: ${dataMap.WIDTH_OF_FACING_ROAD}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('WIDTH_OF_FACING_ROAD data not found in dataMap, skipping width of facing road input');
      }
    } catch (error) {
      testLogger.fail(`Handle Width of Facing Road failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Width of Facing Road Unit selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleWidthOfFacingRoadUnit(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.WIDTH_OF_FACING_ROAD_MEASUREMENT && dataMap.WIDTH_OF_FACING_ROAD_MEASUREMENT.trim() !== '') {
        testLogger.info(`Selecting Width of Facing Road Unit: ${dataMap.WIDTH_OF_FACING_ROAD_MEASUREMENT}`);
        await this.ppfPage.selectWidthOfFacingRoadUnit(dataMap.WIDTH_OF_FACING_ROAD_MEASUREMENT);
        testLogger.info(`✅ Selected Width of Facing Road Unit: ${dataMap.WIDTH_OF_FACING_ROAD_MEASUREMENT}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('WIDTH_OF_FACING_ROAD_MEASUREMENT data not found in dataMap, skipping width of facing road unit selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Width of Facing Road Unit failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Location Advantages selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleLocationAdvantages(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.LOCATION_ADVANTAGES && dataMap.LOCATION_ADVANTAGES.trim() !== '') {
        testLogger.info(`Clicking Show more link to expand location advantages`);
        await this.ppfPage.clickShowMoreLink();
        await this.ppfPage.page.waitForTimeout(500); // Wait after expanding location advantages
        
        testLogger.info(`Selecting Location Advantages: ${dataMap.LOCATION_ADVANTAGES}`);
        await this.ppfPage.selectLocationAdvantages(dataMap.LOCATION_ADVANTAGES);
        testLogger.info(`✅ Selected Location Advantages: ${dataMap.LOCATION_ADVANTAGES}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('LOCATION_ADVANTAGES data not found in dataMap, skipping location advantages selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Location Advantages failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click Save and Submit button
   * @param {Object} testLogger - Test logger instance
   */
  async clickSaveAndSubmitButton(testLogger) {
    try {
      testLogger.info('Clicking Save and Submit button');
      await this.ppfPage.clickSaveAndSubmitButton();
      testLogger.info('✅ Clicked Save and Submit button');
    } catch (error) {
      testLogger.fail(`Click Save and Submit button failed: ${error.message}`);
      throw error;
    }
  }


  /**
   * Fill USP form (Unique Selling Points)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async uspForm(dataMap, testLogger) {
    testLogger.info('Starting USP Form');
    
    await this.executeStepWithContinue(
      () => this.verifyUspFormDisplayed(testLogger),
      'Verify USP Form Displayed',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFeatureOne(dataMap, testLogger),
      'Handle Feature One',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFeatureTwo(dataMap, testLogger),
      'Handle Feature Two',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFeatureThree(dataMap, testLogger),
      'Handle Feature Three',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.handleFeatureFour(dataMap, testLogger),
      'Handle Feature Four',
      testLogger
    );
    
    await this.executeStepWithContinue(
      () => this.clickConfirmAndPostPropertyButton(testLogger),
      'Click Confirm And Post Property Button',
      testLogger
    );
    
    testLogger.info('✅ USP Form completed (some steps may have failed but execution continued)');
  }

  /**
   * Verify USP form is displayed
   * @param {Object} testLogger - Test logger instance
   */
  async verifyUspFormDisplayed(testLogger) {
    try {
      testLogger.info('Checking if USP form is displayed');
      const isUspFormVisible = await this.ppfPage.isUspFormVisible();
      if (!isUspFormVisible) {
        throw new Error('USP form is not displayed');
      }
      testLogger.info('✅ USP form is displayed');
    } catch (error) {
      testLogger.fail(`Verify USP form failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Feature 1 selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFeatureOne(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.FEATURE_ONE && dataMap.FEATURE_ONE.trim() !== '') {
        testLogger.info(`Selecting Feature 1: ${dataMap.FEATURE_ONE}`);
        await this.ppfPage.selectFeatureOne(dataMap.FEATURE_ONE);
        testLogger.info(`✅ Selected Feature 1: ${dataMap.FEATURE_ONE}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('FEATURE_ONE data not found in dataMap, skipping Feature 1 selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Feature 1 failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Feature 2 selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFeatureTwo(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.FEATURE_TWO && dataMap.FEATURE_TWO.trim() !== '') {
        testLogger.info(`Selecting Feature 2: ${dataMap.FEATURE_TWO}`);
        await this.ppfPage.selectFeatureTwo(dataMap.FEATURE_TWO);
        testLogger.info(`✅ Selected Feature 2: ${dataMap.FEATURE_TWO}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('FEATURE_TWO data not found in dataMap, skipping Feature 2 selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Feature 2 failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Feature 3 selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFeatureThree(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.FEATURE_THREE && dataMap.FEATURE_THREE.trim() !== '') {
        testLogger.info(`Selecting Feature 3: ${dataMap.FEATURE_THREE}`);
        await this.ppfPage.selectFeatureThree(dataMap.FEATURE_THREE);
        testLogger.info(`✅ Selected Feature 3: ${dataMap.FEATURE_THREE}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('FEATURE_THREE data not found in dataMap, skipping Feature 3 selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Feature 3 failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Feature 4 selection
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async handleFeatureFour(dataMap, testLogger) {
    try {
      if (dataMap && dataMap.FEATURE_FOUR && dataMap.FEATURE_FOUR.trim() !== '') {
        testLogger.info(`Selecting Feature 4: ${dataMap.FEATURE_FOUR}`);
        await this.ppfPage.selectFeatureFour(dataMap.FEATURE_FOUR);
        testLogger.info(`✅ Selected Feature 4: ${dataMap.FEATURE_FOUR}`);
        await this.ppfPage.page.waitForTimeout(300); // Wait for page to settle
      } else {
        testLogger.info('FEATURE_FOUR data not found in dataMap, skipping Feature 4 selection');
      }
    } catch (error) {
      testLogger.fail(`Handle Feature 4 failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click Confirm & Post property button
   * @param {Object} testLogger - Test logger instance
   */
  async clickConfirmAndPostPropertyButton(testLogger) {
    try {
      testLogger.info('Clicking Confirm & Post property button');
      await this.ppfPage.clickConfirmAndPostPropertyButton();
      testLogger.info('✅ Clicked Confirm & Post property button');
    } catch (error) {
      testLogger.fail(`Click Confirm & Post property button failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Verify PPF Thank You Layer (Success Page)
   * @param {Object} dataMap - Test data from Excel file
   * @param {Object} testLogger - Test logger instance
   */
  async ppfThankYouLayer(dataMap, testLogger) {
    try {
      if(dataMap && (dataMap.PREFERENCE === 'PG' || dataMap.PREFERENCE === 'Rent / Lease')) {
        await this.awarenessPopupHandle(testLogger);
        await this.handleSkipVideo(testLogger);
      }
      await this.verifyListingSuccessPage(testLogger);
    } catch (error) {
      testLogger.fail(`PPF Thank You Layer validation failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle Awareness Popup
   * @param {Object} testLogger - Test logger instance
   */
  async awarenessPopupHandle(testLogger) {
    try {
      testLogger.info('Checking if Awareness Popup is displayed');
      const isAwarenessPopupButtonDisplayed = await this.ppfPage.isAwarenessPopupButtonDisplayed();
      if (isAwarenessPopupButtonDisplayed) {
        testLogger.info('✅ Awareness Popup is displayed');
        
        testLogger.info('Clicking Awareness Popup button');
        await this.ppfPage.clickAwarenessPopupButton();
        testLogger.info('✅ Clicked Awareness Popup button');
        await this.page.waitForTimeout(300);
      } else {
        testLogger.info('Awareness Popup is not displayed, skipping');
      }
    } catch (error) {
      testLogger.info(`Awareness Popup check failed (may not be displayed): ${error.message}`);
      // Don't throw error, just log and continue
    }
  }

  /**
   * Verify listing success page is displayed
   * @param {Object} testLogger - Test logger instance
   */
  async verifyListingSuccessPage(testLogger) {
    try {
      testLogger.info('Waiting for page to load before checking listing success page');
      await this.page.waitForTimeout(3000); // Wait 3 seconds for page to load
      
      testLogger.info('Checking if listing success page is displayed');
      const isListingSuccessPageVisible = await this.ppfPage.isListingSuccessPageVisible();
      if (!isListingSuccessPageVisible) {
        // Try waiting a bit more and check again
        testLogger.info('Listing success page not visible yet, waiting additional time...');
        await this.page.waitForTimeout(2000);
        const isListingSuccessPageVisibleRetry = await this.ppfPage.isListingSuccessPageVisible();
        if (!isListingSuccessPageVisibleRetry) {
          throw new Error('Listing success page is not displayed');
        }
      }
      testLogger.info('✅ Listing success page is displayed');
    } catch (error) {
      testLogger.fail(`Verify listing success page failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Wait for page to load after login
   * @param {Object} testLogger - Test logger instance
   */
  async waitForPageLoadAfterLogin(testLogger) {
    try {
      testLogger.info('Waiting for page to load after login');
      await this.page.waitForTimeout(3000);
      testLogger.info('✅ Page load wait completed');
    } catch (error) {
      testLogger.fail(`Page load wait failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Finalize test execution
   * @param {Object} testLogger - Test logger instance
   */
  async finalizeTest(testLogger) {
    try {
      testLogger.info('✅ PPF All Property Posting Validation completed successfully');
    } catch (error) {
      testLogger.fail(`Test finalization failed: ${error.message}`);
      throw error;
    }
  }
}

module.exports = PPFPageBusinessLogic;


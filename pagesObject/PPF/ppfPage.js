const { CommonActions } = require('../../utils/CommonActions.js');
const { config } = require('../../utils/config.js');
const { WaitUtils } = require('../../utils/waitUtils.js');

class PPFPage {
  constructor(page) {
    this.page = page;
    this.actions = new CommonActions(page);
    this.waitUtils = new WaitUtils(page);

    // Element locators
    this.dialogWrapper = page.locator('div.dialog_dialogWrapper__2_kKY');
    this.confirmButton = page.getByText('Confirm', { exact: true });
    this.cancelButton = page.getByText('Cancel', { exact: true });
    this.ppfStep1 = page.locator('div.page_ppf_step1__1icHe.pageComponent');
    this.preferenceInput = page.locator('#preference-input').first();
    this.overlay = page.locator('div.Modal_popContent__1TTM2');
    this.closeIcon = page.locator('i.iconS_Common_24.icon_close');
    this.phoneNumberClickField = page.locator('span.hyperlinks_small.pageComponent:visible');
    this.phoneNumberField = page.getByTitle('Phone Number');
    this.continueButton = page.getByText('Continue', { exact: true });
    this.ownerBrokerContainer = page.locator('div.aob__realEstateContainer');
    this.ownerOption = this.ownerBrokerContainer.getByText('Owner', { exact: true });
    this.brokerOption = this.ownerBrokerContainer.getByText('Broker', { exact: true });
    this.nameInput = page.locator('input[name="name"], input[inputtype="name"], input[title="Full Name"]').first();
    this.checkboxImage = page.locator('img[src="/universalapp/img/CheckboxInactive.shared.svg"], img[src*="CheckboxInactive"]').first();
    this.checkbox = this.checkboxImage.locator('..').first(); // Parent element of the image
    this.otpContainer = page.locator('div.OTP__OtpContainer.pageComponent');
    this.verifyAndContinueButton = page.getByText('Verify & Continue', { exact: true });
    this.createAccountButton = page.locator('button:has-text("Create Account"), div[data-label="SUBMIT"] button, div.footerSection__submitBtn button, button[data-sstheme="_BUTTON_TOP_LEVEL"]:has-text("Create Account")').first();
    this.createAccountButtonByText = page.getByText('Create Account', { exact: true });
    this.createAccountButtonByDataLabel = page.locator('div[data-label="SUBMIT"] button');
    this.createAccountButtonByClass = page.locator('div.footerSection__submitBtn button');
    this.deleteUserEmailInput = page.locator('input[name="email"], input[inputtype="email"], input[title="Email Id"]').first();
    this.deleteUserCitySearchBar = page.locator('#searchBar');
    this.deleteUserSubmitButton = page.locator('div.cityAndUserSelection__submitBtn button, button:has-text("Submit")').first();
    this.deleteUserClickHereLink = page.locator('span[data-label="PROFILE_DELETION_POPUP"], span[class*="getInTouch__deletProfileEvent"], span:has-text("click here")').first();
    this.deleteUserConfirmButton = page.locator('button[data-label="CONFIRMATION_PROFILE_DELETION"], button#CONFIRMATION_PROFILE_DELETION').first();
    this.resComInput = page.locator('#resCom-input');
    this.superPropertyTypeInput = page.locator('#superPropertyType-input');
    this.secondaryPropertyTypeInput = page.locator('#propertyType-input');
    this.primaryDetailsButton = page.locator('#PrimaryDetailsButton');
    this.locationHeader = page.locator('#LocationHeader-desktopHeader');
    this.cityInput = page.locator('#city');
    this.localityInput = page.locator('#locality');
    this.locatedInsideDropdown = page.locator('#locatedInside');
    this.zoneTypeDropdown = page.locator('#zoneType');
    this.locationDetailsButton = page.locator('#LocationDetailsButton');
    this.floorPlansWidget = page.locator('#FloorPlans-widget');
    this.floorPlanBedSlider = page.locator('#floorPlanBedSlider');
    this.basicDetailsHeader = page.locator('#BasicDetailsHeader-desktopHeader');
    this.bedroomNum = page.locator('#bedroomNum');
    this.addOtherOption = this.bedroomNum.locator('div.AddOther_addOtherLink__3jZ8s');
    this.bedroomInput = page.locator('#undefined-input');
    this.doneButton = page.locator('button.buttons_primaryRegular__2swW5.buttons_semi__32O7H').filter({ hasText: 'Done' }).first();
    this.altDoneButton = page.getByText('Done', { exact: true }).first();
    this.bathroomNum = page.locator('#bathroomNum');
    this.bathroomAddOtherOption = this.bathroomNum.locator('div.AddOther_addOtherLink__3jZ8s');
    this.bathroomInput = page.locator('#undefined-input');
    this.balconyNum = page.locator('#balconyNum');
    this.areaWidget = page.locator('#Area-widget');
    this.carpetAreaInput = page.locator('#carpet-input input[type="text"]');
    // Simple area unit dropdown locator with .first() to avoid strict mode violations
    this.getAreaUnitDropdown = (areaType) => {
      return page.locator('#areaUnit-input').first();
    };
    this.getAreaUnitDropdownOptions = (areaType) => {
      return this.getAreaUnitDropdown(areaType).locator('div.selectInput_dropdownList__AuMXU div.pageComponent[data-label="VALUE"]');
    };
    this.carpetAreaLink = page.getByText('+ Carpet Area', { exact: true });
    this.builtupAreaLink = page.getByText('+ Built-up Area', { exact: true });
    this.superBuiltupAreaLink = page.getByText('+ Super Built-up Area', { exact: true });
    this.plotAreaLink = page.getByText('+ Plot Area', { exact: true });
    this.totalFloorInput = page.locator('#totalFloor-input input[type="text"]');
    this.totalRoomsInput = page.locator('#totalRooms-input input[type="text"]');
    this.floorNumDropdown = page.locator('#floorNum-input');
    this.floorNumDropdownOptions = this.floorNumDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent[data-label="FLOOR_NUM.VALUE"]');
    this.multiFloorNumDropdown = page.locator('#multiFloorNum-input');
    this.plotLengthInput = page.locator('#plotLength-input input[type="text"]');
    this.plotBreadthInput = page.locator('#plotBreadth-input input[type="text"]');
    this.entranceWidthInput = page.locator('#entranceWidth-input input[type="text"]');
    this.entranceWidthUnitDropdown = page.locator('#entranceWidthUnit-input');
    this.entranceWidthUnitDropdownOptions = this.entranceWidthUnitDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent[data-label="VALUE"]');
    this.ceilingHeightInput = page.locator('#ceilingHeight-input input[type="text"]');
    this.ceilingHeightUnitDropdown = page.locator('#ceilingHeightUnit-input');
    this.ceilingHeightUnitDropdownOptions = this.ceilingHeightUnitDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent[data-label="VALUE"]');
    this.locatedNearInput = page.locator('#locatedNear-input');
    this.locatedNearOptions = this.locatedNearInput.locator('div.pageComponent[data-label="VALUE"]');
    this.parkingTypesInput = page.locator('#parkingTypes-input');
    this.parkingTypesOptions = this.parkingTypesInput.locator('div.pageComponent[data-label="VALUE"]');
    this.builderFloorTypeInput = page.locator('#builderFloorType-input');
    this.builderFloorTypeOptions = this.builderFloorTypeInput.locator('div.pageComponent');
    this.propertyAvailabilityInput = page.locator('#propertyAvailability-input');
    this.ageInput = page.locator('#age-input');
    this.availabilityDropdown = page.locator('#availability-input');
    this.ownershipInput = page.locator('#ownership-input');
    this.priceInput = page.locator('#price-input input[type="text"]');
    this.inclusiveCheckbox = page.getByText('All inclusive price', { exact: true });
    this.taxGovtChargesCheckbox = page.getByText('Tax and Govt. charges excluded', { exact: true });
    this.negotiableCheckbox = page.getByText('Price Negotiable', { exact: true });
    this.electricityWaterChargesCheckbox = page.getByText('Electricity & Water charges excluded', { exact: true });
    this.attachedBathroomCheckbox = page.getByText('Attached Bathroom', { exact: true });
    this.attachedBalconyCheckbox = page.getByText('Attached Balcony', { exact: true });
    this.studentsCheckbox = page.getByText('Students', { exact: true });
    this.workingProfessionalsCheckbox = page.getByText('Working Professionals', { exact: true });
    this.petFriendlyCheckbox = page.getByText('Pet Friendly', { exact: true });
    this.addMorePricingDetailsLink = page.locator('#PricingDetails-widget span.pageComponent[data-label="ADD_MORE_PRICING_DETAILS"]');
    this.maintenanceInput = page.locator('#maintenance-input input[type="text"]');
    this.maintenanceDropdown = page.locator('#maintenanceCriteria-input');
    this.bookingAmountInput = page.locator('#bookingAmount-input input[type="text"]');
    this.annualDuesInput = page.locator('#annualDues-input input[type="text"]');
    this.membershipInput = page.locator('#membership-input input[type="text"]');
    this.expectedRentalInput = page.locator('#expectedRental-input input[type="text"]');
    this.agreementTypeWidget = page.locator('#AgreementType-widget');
    this.agreementInput = page.locator('#agreement-input');
    this.isBrokerContactingTypeInput = page.locator('#isBrokerContactingType-input');
    this.depositTypeInput = page.locator('#depositType-input');
    this.earlyLeavingChargesTypeInput = page.locator('#earlyLeavingChargesType-input');
    this.earlyLeavingChargesInput = page.locator('#earlyLeavingCharges-input input[type="text"]');
    this.petAllowedInput = page.locator('#petAllowed-input');
    this.visitorAllowedInput = page.locator('#visitorAllowed-input');
    this.smokingAllowedInput = page.locator('#smokingAllowed-input');
    this.drinkingAllowedInput = page.locator('#drinkingAllowed-input');
    this.partiesAllowedInput = page.locator('#partiesAllowed-input');
    this.lastEntryTimeDropdown = page.locator('#lastEntryTime-input');
    this.otherRulesTextarea = page.locator('textarea[data-label="OTHER_RULE.VALUE"]');
    this.sharingTypeInput = page.locator('#sharingType-input');
    this.sharingCountInput = page.locator('#sharingCount-input');
    this.tenantGenderInput = page.locator('#tenantGender-input');
    this.capacityInput = page.locator('#capacity-input input[type="text"]');
    this.bedsNumInput = page.locator('#bedsNum-input input[type="text"]');
    this.minSeatsInput = page.locator('#minSeats-input input[type="text"]');
    this.maxSeatsInput = page.locator('#maxSeats-input input[type="text"]');
    this.cabinsNumInput = page.locator('#cabinsNum-input input[type="text"]');
    this.meetingRoomsNumInput = page.locator('#meetingRoomsNum-input input[type="text"]');
    this.pantryAreaInput = page.locator('#pantryArea-input input[type="text"]');
    this.pantryAreaUnitDropdown = page.locator('#pantryAreaUnit-input');
    this.furnishingAvailableInput = page.locator('#furnishingAvailable-input');
    this.centralAirConditioningAvailableInput = page.locator('#centralAirConditioningAvailable-input, #bareshellCentralAirConditioningAvailable-input');
    this.oxygenDuctAvailableInput = page.locator('#oxygenDuctAvailable-input');
    this.upsAvailableInput = page.locator('#upsAvailable-input');
    this.fireSafetyMeasuresInput = page.locator('#fireSafetyMeasures-input');
    this.liftsAvailableInput = page.locator('#liftsAvailable-input');
    this.passengerLiftsCounter = page.locator('#passengerLifts-input');
    this.serviceLiftsCounter = page.locator('#serviceLifts-input');
    this.modernLiftsAvailableCheckbox = page.locator('#modernLiftsAvailable-input');
    this.commercialParkingAvailableInput = page.locator('#commercialParkingAvailable-input');
    this.privateBasementParkingAvailableCheckbox = page.locator('#privateBasementParkingAvailable-input');
    this.privateOutsideParkingAvailableCheckbox = page.locator('#privateOutsideParkingAvailable-input');
    this.publicParkingAvailableCheckbox = page.locator('#publicParkingAvailable-input');
    this.parkingCountInput = page.locator('#parkingCount-input input[type="text"]');
    this.taxGovtChargesCheckbox = page.locator('#taxGovtCharges-input');
    this.mainRoadFacingCheckbox = page.locator('#mainRoadFacing-input');
    this.dgUpsPriceIncludedCheckbox = page.locator('#dgUpsPriceIncluded-input');
    this.negotiableCheckbox = page.locator('#negotiable-input');
    this.isPreLeasedInput = page.locator('#isPreLeased-input');
    this.additionalPreLeasedDetailsWidget = page.locator('#AdditionalPreLeasedDetails-widget');
    this.addAnnualRentIncreaseLink = this.additionalPreLeasedDetailsWidget.locator('span.pageComponent[data-label="ADDITIONAL_PRELEASED_DETAILS_ADD_MORE"]');
    this.currentMonthlyRentInput = page.locator('#currentMonthlyRent-input input[type="text"]');
    this.currentLeaseTenureInput = page.locator('#currentLeaseTenure-input input[type="text"]');
    this.annualRentIncreaseInput = page.locator('#annualRentIncrease-input input[type="text"]');
    this.leasedToInput = page.locator('#leasedTo-input input[id="undefined-input"]');
    this.fireNocInput = page.locator('#fireNoc-input');
    this.occupancyCertificateInput = page.locator('#occupancyCertificate-input');
    this.officeUsedForDropdown = page.locator('#officeUsedFor-input');
    this.suitableBusinessTypeDropdown = page.locator('#suitableBusinessType-input');
    this.approvedIndustryDropdown = page.locator('#approvedIndustry-input');
    this.addAssuredReturnsButton = page.getByText('Add Assured Returns', { exact: true });
    this.assuredReturnsInput = page.locator('#assuredReturns-input input[type="text"]');
    this.addLeaseGuaranteeButton = page.getByText('Add Lease Guarantee', { exact: true });
    this.leaseGuaranteeInput = page.locator('#leaseGuarantee-input input[type="text"]');
    this.lockInPeriodInput = page.locator('#lockInPeriod-input input[type="text"]');
    this.rentIncrementInput = page.locator('#rentIncrement-input input[type="text"]');
    this.staircaseNum = page.locator('#staircaseNum-input');
    this.staircaseInput = page.locator('#undefined-input');
    this.privateWashroomsCounter = page.locator('#privateWashrooms-input');
    this.sharedWashroomsCounter = page.locator('#sharedWashrooms-input');
    this.depositInput = page.locator('#deposit-input input[type="text"]');
    this.noticeDurationInput = page.locator('#noticeDuration-input');
    this.rentAgreementDurationDropdown = page.locator('#rentAgreementDuration-input');
    this.minimumContractDurationDropdown = page.locator('#minimumContractDuration-input');
    this.availabilityMonthDropdown = page.locator('#availabilityMonth-input');
    this.availabilityDateInput = page.locator('#availabilityDate-input');
    this.availableForInput = page.locator('#availableFor-input');
    this.totalPriceIncludesInput = page.locator('#totalPriceIncludes-input');
    this.foodAvailabilityInput = page.locator('#foodAvailability-input');
    this.washroomAvailableInput = page.locator('#washroomAvailable-input');
    this.washroomNumberInput = page.locator('#washroomNumber-input');
    this.washroomNumberOptions = this.washroomNumberInput.locator('#washroomNumber div.pageComponent[data-label="WASHROOM_NUMBER.VALUE"]');
    this.washroomNumberAddOtherOption = this.washroomNumberInput.locator('div.AddOther_addOtherLink__3jZ8s');
    this.washroomNumberCustomInput = page.locator('#undefined-input');
    this.washroomTypesInput = page.locator('#washroomTypes-input');
    this.washroomTypesOptions = this.washroomTypesInput.locator('div.pageComponent[data-label="WASHROOM_TYPES.VALUE"]');
    this.conferenceRoomsAvailableInput = page.locator('#conferenceRoomsAvailable-input');
    this.receptionAreaInput = page.locator('#receptionArea-input');
    this.pantryTypeInput = page.locator('#pantryType-input');
    this.postAndContinueButton = page.locator('#BasicDetailsPostPropertyButton');
    this.descriptionTextarea = page.locator('#description-input');
    this.skipDescriptionLink = page.locator('span.propertyDescription_hyperlinks_small__6cssA.pageComponent');
    this.continueWithoutPhotosButton = page.locator('#PhotoDetailsUpdatePropertyButton');
    this.continueWithoutPhotosButtonAlt = page.locator('#PhotoDetailsButton');
    this.featurePricingDetailsButton = page.locator('#FeaturePricingUpdatePropertyButton');
    this.addVideoText = page.getByText('Add one video of property', { exact: true });
    this.skipVideoButton = page.locator('button[data-label="QR_CLIP_SKIP_AND_POST"]');
    this.addAmenitiesText = page.getByText('Add amenities/unique features', { exact: true });
    this.additionalRoomsInput = page.locator('#additionalRooms-input');
    this.furnishInput = page.locator('#furnish-input');
    this.furnishingDetailsWidget = page.locator('#FurnishingDesktopDetails-widget');
    this.commonFurnishingWidget = page.locator('#CommonFurnishingDesktop-widget');
    this.coveredParkingInput = page.locator('#coveredParking-input');
    this.coveredParkingTypeInput = page.locator('#coveredParkingType-input');
    this.coveredParkingTypeOptions = this.coveredParkingTypeInput.locator('div.pageComponent');
    this.highlightsInput = page.locator('#highlights-input');
    this.highlightsOptions = this.highlightsInput.locator('div.pageComponent');
    this.isBoundaryWallMadeInput = page.locator('#isBoundaryWallMade-input');
    this.isBoundaryWallMadeOptions = this.isBoundaryWallMadeInput.locator('div.pageComponent');
    this.isConstructionInput = page.locator('#isConstruction-input');
    this.isConstructionOptions = this.isConstructionInput.locator('div.pageComponent');
    this.constructionTypeInput = page.locator('#constructionType-input');
    this.constructionTypeOptions = this.constructionTypeInput.locator('div.pageComponent');
    this.wallsTypeInput = page.locator('#wallsType-input');
    this.wallsTypeOptions = this.wallsTypeInput.locator('#wallsType div.pageComponent');
    this.doorsAvailableInput = page.locator('#doorsAvailable-input');
    this.doorsAvailableOptions = this.doorsAvailableInput.locator('#doorsAvailable div.pageComponent');
    this.shopLocatedInInput = page.locator('#shopLocatedIn-input');
    this.shopLocatedInOptions = this.shopLocatedInInput.locator('#shopLocatedIn div.pageComponent');
    this.shopLocatedInOthersInput = page.locator('input#shopLocatedInOthers-input');
    this.approvedAuthorityInput = page.locator('#approvedAuthority-input');
    this.approvedAuthorityOptions = this.approvedAuthorityInput.locator('div.pageComponent');
    this.foodTypeInput = page.locator('#foodType-input');
    this.foodTypeOptions = this.foodTypeInput.locator('div.pageComponent');
    this.foodAvailabilityWeekdaysInput = page.locator('#foodAvailabilityWeekdays-input');
    this.foodAvailabilityWeekdaysOptions = this.foodAvailabilityWeekdaysInput.locator('div.pageComponent');
    this.foodAvailabilityWeekendsInput = page.locator('#foodAvailabilityWeekends-input');
    this.foodAvailabilityWeekendsOptions = this.foodAvailabilityWeekendsInput.locator('div.pageComponent');
    this.foodChargeTypeInput = page.locator('#foodChargeType-input');
    this.foodChargeTypeOptions = this.foodChargeTypeInput.locator('div.pageComponent');
    this.breakfastChargeInput = page.locator('#breakfastCharge-input input[type="text"]');
    this.lunchChargeInput = page.locator('#lunchCharge-input input[type="text"]');
    this.dinnerChargeInput = page.locator('#dinnerCharge-input input[type="text"]');
    this.foodChargeInput = page.locator('#foodCharge-input input[type="text"]');
    this.availableRoomsInput = page.locator('#availableRooms-input input[type="text"]');
    this.openSideNumInput = page.locator('#openSideNum-input');
    this.openSideNumOptions = this.openSideNumInput.locator('div.pageComponent');
    this.openParkingInput = page.locator('#openParking-input');
    this.amenitiesInput = page.locator('#amenities-input');
    this.propertyFeaturesMoreLink1 = page.getByText('1 more', { exact: true }).first();
    this.propertyFeaturesMoreLink2 = page.getByText('2 more', { exact: true }).first();
    this.propertyFeaturesMoreLink3 = page.getByText('3 more', { exact: true }).first();
    this.propertyFeaturesMoreLink4 = page.getByText('4 more', { exact: true }).first();
    this.propertyFeaturesMoreLink5 = page.getByText('5 more', { exact: true }).first();
    this.propertyFeaturesMoreLink6 = page.getByText('6 more', { exact: true }).first();
    this.propertyFeaturesMoreLink = page.getByText('7 more', { exact: true }).first();
    this.propertyFeaturesMoreLink8 = page.getByText('8 more', { exact: true }).first();
    this.propertyFeaturesMoreLink9 = page.getByText('9 more', { exact: true }).first();
    this.propertyFeaturesMoreLink10 = page.getByText('10 more', { exact: true }).first();
    this.propertyFeaturesMoreLink11 = page.getByText('11 more', { exact: true }).first();
    this.propertyFeaturesInput = page.locator('#propertyFeatures-input');
    this.societyFeaturesMoreLink1 = page.getByText('1 more', { exact: true }).first();
    this.societyFeaturesMoreLink = page.getByText('2 more', { exact: true }).nth(0);
    this.societyFeaturesMoreLink3 = page.getByText('3 more', { exact: true }).first();
    this.societyFeaturesMoreLink4 = page.getByText('4 more', { exact: true }).first();
    this.societyFeaturesMoreLink5 = page.getByText('5 more', { exact: true }).first();
    this.societyFeaturesMoreLink6 = page.getByText('6 more', { exact: true }).first();
    this.societyFeaturesMoreLink7 = page.getByText('7 more', { exact: true }).first();
    this.societyFeaturesMoreLink8 = page.getByText('8 more', { exact: true }).first();
    this.societyFeaturesMoreLink9 = page.getByText('9 more', { exact: true }).first();
    this.societyFeaturesMoreLink10 = page.getByText('10 more', { exact: true }).first();
    this.societyFeaturesMoreLink11 = page.getByText('11 more', { exact: true }).first();
    this.societyFeaturesInput = page.locator('#societyFeatures-input');
    this.otherAmenitiesMoreLink = page.getByText('2 more', { exact: true }).nth(0)
    this.otherAmenitiesMoreLink1 = page.getByText('1 more', { exact: true }).first();
    this.otherAmenitiesInput = page.locator('#otherAmenities-input');
    this.waterSourceInput = page.locator('#waterSource-input');
    this.overlookingInput = page.locator('#overlooking-input');
    this.withinGatedCommunityInput = page.locator('#withinGatedCommunity-input');
    this.cornerPropertyInput = page.locator('#cornerProperty-input');
    this.wheelChairFriendlyInput = page.locator('#wheelChairFriendly-input');
    this.powerBackupInput = page.locator('#powerBackup-input');
    this.facingInput = page.locator('#facing-input, #facingDirection-input').first();
    this.qualityRatingInput = page.locator('#qualityRating-input');
    this.qualityRatingOptions = this.qualityRatingInput.locator('div.pageComponent[data-label="VALUE"]');
    this.flooringDropdown = page.locator('#flooring-input, #bsFlooring-input');
    this.widthOfFacingRoadInput = page.locator('#widthOfFacingRoad-input input[type="text"], #widthOfFacingRoadComm-input input[type="text"]').first();
    this.widthOfFacingRoadUnitDropdown = page.locator('#widthOfFacingRoadUnit-input, #widthOfFacingRoadUnitComm-input').first();
    this.showMoreLink = page.getByText('Show more', { exact: true });
    this.locationAdvantagesInput = page.locator('#locationAdvantages-input');
    // Try button first, then fallback to container or other IDs
    this.saveAndSubmitButton = page.locator('button#UspamenitiesButton, #UspamenitiesButton-button button, #UspamenitiesUpdatePropertyButton').first();
    this.skipToPostButton = page.getByText('Skip to Post', { exact: true });
    this.confirmAndPostPropertyButton = page.getByText('Confirm & Post property', { exact: true });
    this.addCommonAreaFurnishingButton = page.getByText('Add Common Area Furnishing', { exact: true });
    this.uspFormText = page.getByText('Tell us the TOP 4 unique property features*', { exact: true });
    this.listingSuccessPage = page.locator('div.style_container__3eiho');
    this.listingSuccessHeading = page.getByText('Your free listing will be live soon', { exact: true });
    this.awarenessPopupButton = page.locator('div[data-label="SELF_AWARENESS_CORRECT_ANSWER"]').getByText('No, it\'s a scam to debit money', { exact: true });
    this.featureOneDropdown = page.locator('[id="Feature 1"]');
    this.featureTwoDropdown = page.locator('[id="Feature 2"]');
    this.featureThreeDropdown = page.locator('[id="Feature 3"]');
    this.featureFourDropdown = page.locator('[id="Feature 4"]');
    
    // Child locators for dynamic operations
    this.otpInputs = this.otpContainer.locator('input');
    this.preferenceElements = this.preferenceInput.locator('*');
    this.resComRadioButtons = this.resComInput.locator('div.pageComponent[data-label="VALUE"]');
    this.propertyTypeOptions = this.superPropertyTypeInput.locator('div.pageComponent[data-label="VALUE"]');
    this.secondaryPropertyTypeOptions = this.secondaryPropertyTypeInput.locator('div.pageComponent[data-label="VALUE"]');
    this.bhkOptions = this.floorPlanBedSlider.locator('div.pageComponent[data-label="VALUE"]');
    this.bedroomOptions = this.bedroomNum.locator('div.pageComponent[data-label="CONFIG_BEDROOM.VALUE"]');
    this.bathroomOptions = this.bathroomNum.locator('div.pageComponent[data-label="CONFIG_BATHROOM.VALUE"]');
    this.balconyOptions = this.balconyNum.locator('div.pageComponent[data-label="CONFIG_BALCONY.VALUE"]');
    this.propertyAvailabilityOptions = this.propertyAvailabilityInput.locator('div.pageComponent[data-label="VALUE"]');
    this.ageOptions = this.ageInput.locator('div.pageComponent[data-label="VALUE"]');
    this.agreementOptions = this.agreementInput.locator('div.pageComponent[data-label="VALUE"]');
    this.isBrokerContactingTypeOptions = this.isBrokerContactingTypeInput.locator('div.pageComponent[data-label="VALUE"]');
    this.isPreLeasedOptions = this.isPreLeasedInput.locator('div.pageComponent[data-label="VALUE"]');
    this.leasedToDropdownOptions = page.locator('#leasedTo-input div.selectInput_dropdownList__AuMXU div.pageComponent, #leasedTo-input div[class*="dropdownList"] div.pageComponent');
    this.fireNocOptions = this.fireNocInput.locator('div.pageComponent[data-label="VALUE"]');
    this.occupancyCertificateOptions = this.occupancyCertificateInput.locator('div.pageComponent[data-label="VALUE"]');
    this.depositTypeOptions = this.depositTypeInput.locator('div.pageComponent[data-label="VALUE"]');
    this.earlyLeavingChargesTypeOptions = this.earlyLeavingChargesTypeInput.locator('div.pageComponent[data-label="VALUE"]');
    this.petAllowedOptions = this.petAllowedInput.locator('div.pageComponent[data-label="PET_ALLOWED.VALUE"]');
    this.visitorAllowedOptions = this.visitorAllowedInput.locator('div.pageComponent[data-label="VISITOR_ALLOWED.VALUE"]');
    this.smokingAllowedOptions = this.smokingAllowedInput.locator('div.pageComponent[data-label="SMOKING_ALLOWED.VALUE"]');
    this.drinkingAllowedOptions = this.drinkingAllowedInput.locator('div.pageComponent[data-label="DRINKING_ALLOWED.VALUE"]');
    this.partiesAllowedOptions = this.partiesAllowedInput.locator('div.pageComponent[data-label="PARTIES_ALLOWED.VALUE"]');
    this.lastEntryTimeDropdownOptions = this.lastEntryTimeDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent[data-label="LAST_ENTRY_TIME.VALUE"]');
    this.sharingTypeOptions = this.sharingTypeInput.locator('div.pageComponent[data-label="VALUE"]');
    this.sharingCountOptions = this.sharingCountInput.locator('div.pageComponent[data-label="VALUE"]');
    this.tenantGenderOptions = this.tenantGenderInput.locator('div.pageComponent[data-label="VALUE"]');
    this.noticeDurationOptions = this.noticeDurationInput.locator('div.pageComponent[data-label="VALUE"]');
    this.availabilityDropdownOptions = this.availabilityDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent[data-label="AVAILABILITY.VALUE"]');
    this.ownershipOptions = this.ownershipInput.locator('div.pageComponent[data-label="VALUE"]');
    this.maintenanceDropdownOptions = this.maintenanceDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent');
    this.availabilityMonthDropdownOptions = this.availabilityMonthDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent[data-label="AVAILABILITY_MONTH.VALUE"]');
    this.rentAgreementDurationDropdownOptions = this.rentAgreementDurationDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent[data-label="RENT_AGREEMENT_DURATION.VALUE"]');
    this.minimumContractDurationDropdownOptions = this.minimumContractDurationDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent[data-label="MINIMUM_CONTRACT_DURATION.VALUE"]');
    // Multi-floor dropdown options - will be resolved dynamically in selectMultiFloorNumbers method
    this.additionalRoomsOptions = this.additionalRoomsInput.locator('div.pageComponent[data-label="VALUE"]');
    this.furnishOptions = this.furnishInput.locator('div.pageComponent[data-label="VALUE"]');
    this.amenitiesOptions = this.amenitiesInput.locator('div.pageComponent[data-label="VALUE"]');
    this.propertyFeaturesOptions = this.propertyFeaturesInput.locator('div.pageComponent[data-label="VALUE"]');
    this.societyFeaturesOptions = this.societyFeaturesInput.locator('div.pageComponent[data-label="VALUE"]');
    this.otherAmenitiesOptions = this.otherAmenitiesInput.locator('div.pageComponent[data-label="VALUE"]');
    this.waterSourceOptions = this.waterSourceInput.locator('div.pageComponent[data-label="VALUE"]');
    this.overlookingOptions = this.overlookingInput.locator('div.pageComponent[data-label="VALUE"]');
    this.powerBackupOptions = this.powerBackupInput.locator('div.pageComponent[data-label="VALUE"]');
    this.facingOptions = this.facingInput.locator('div.pageComponent[data-label="VALUE"]');
    this.flooringDropdownOptions = this.flooringDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent[data-label="VALUE"]');
    this.widthOfFacingRoadUnitDropdownOptions = this.widthOfFacingRoadUnitDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent[data-label="VALUE"]');
    this.locationAdvantagesOptions = this.locationAdvantagesInput.locator('div.pageComponent[data-label="LOCATION_ADVANTAGES"]');
    this.featureOneDropdownOptions = this.featureOneDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent');
    this.featureTwoDropdownOptions = this.featureTwoDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent');
    this.featureThreeDropdownOptions = this.featureThreeDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent');
    this.featureFourDropdownOptions = this.featureFourDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent');
    this.availableForOptions = this.availableForInput.locator('div.pageComponent[data-label="VALUE"]');
    this.totalPriceIncludesOptions = this.totalPriceIncludesInput.locator('div.pageComponent[data-label="VALUE"]');
    this.foodAvailabilityOptions = this.foodAvailabilityInput.locator('div.pageComponent[data-label="FOOD_AVAILABILITY.VALUE"]');
    this.washroomAvailableOptions = this.washroomAvailableInput.locator('div.pageComponent[data-label="WASHROOM.VALUE"]');
    this.liftsAvailableOptions = this.liftsAvailableInput.locator('div.pageComponent[data-label="VALUE"]');
    this.commercialParkingAvailableOptions = this.commercialParkingAvailableInput.locator('div.pageComponent[data-label="VALUE"]');
    this.staircaseNumOptions = this.staircaseNum.locator('div.pageComponent[data-label="VALUE"]');
    this.staircaseAddOtherOption = this.staircaseNum.locator('div.AddOther_addOtherLink__3jZ8s');
    this.conferenceRoomsAvailableOptions = this.conferenceRoomsAvailableInput.locator('div.pageComponent[data-label="OPTIONS.VALUE"]');
    this.receptionAreaOptions = this.receptionAreaInput.locator('div.pageComponent[data-label="VALUE"]');
    this.pantryTypeOptions = this.pantryTypeInput.locator('div.pageComponent[data-label="PANTRY_TYPE.VALUE"]');
    this.pantryAreaUnitDropdownOptions = this.pantryAreaUnitDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent[data-label="PANTRY_SIZE_UNIT.VALUE"]');
    this.furnishingAvailableOptions = this.furnishingAvailableInput.locator('div.pageComponent[data-label="FURNISHING.VALUE"]');
    this.centralAirConditioningAvailableOptions = this.centralAirConditioningAvailableInput.locator('div.pageComponent[data-label="CENTRAL_AIR_CONDITIONING_AVAILABLE.VALUE"], div.pageComponent[data-label="CENTRAL_AIR_CONDITIONING.VALUE"]');
    this.oxygenDuctAvailableOptions = this.oxygenDuctAvailableInput.locator('div.pageComponent[data-label="OXYGEN_DUCT.VALUE"]');
    this.upsAvailableOptions = this.upsAvailableInput.locator('div.pageComponent[data-label="UPS_AVAILABILITY.VALUE"]');
    this.fireSafetyMeasuresOptions = this.fireSafetyMeasuresInput.locator('div.pageComponent[data-label="VALUE"]');
    this.locatedInsideDropdownOptions = this.locatedInsideDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent');
    this.zoneTypeDropdownOptions = this.zoneTypeDropdown.locator('div.selectInput_dropdownList__AuMXU div.pageComponent');
  }

  /**
   * Check if the dialog wrapper is displayed
   * Retries every 500ms for a maximum of 5000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isDialogWrapperDisplayed() {
    return await this.actions.isVisibleWithRetry(this.dialogWrapper, 'Dialog Wrapper');
  }

  /**
   * Click on the Confirm button
   */
  async clickConfirm() {
    await this.actions.clickElement(this.confirmButton);
  }

  /**
   * Click on the Cancel button
   */
  async clickCancel() {
    await this.actions.clickElement(this.cancelButton);
  }

  /**
   * Check if PPF Step 1 is displayed
   * Retries every 500ms for a maximum of 5000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isDisplayedPPFStep1() {
    return await this.actions.isVisibleWithRetry(this.ppfStep1, 'PPF Step 1');
  }

  /**
   * Check if overlay is displayed
   * Retries every 500ms for a maximum of 5000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isDisplayedOverlayer() {
    return await this.actions.isVisibleWithRetry(this.overlay, 'Overlay');
  }

  /**
   * Click on the close icon to close overlay
   */
  async clickCrossOverlay() {
    await this.actions.clickElement(this.closeIcon);
  }

  /**
   * Click on the phone number field (first step)
   */
  async clickPhoneNumberField() {
    await this.actions.clickElement(this.phoneNumberClickField);
  }

  /**
   * Fill phone number in the phone number field (second step)
   * @param {string} phoneNumber - Phone number to fill
   */
  async fillPhoneNumber(phoneNumber) {
    // Wait for the input field to be visible with longer timeout
    await this.phoneNumberField.waitFor({ state: 'visible', timeout: 10000 });
    await this.actions.fillInput(this.phoneNumberField, phoneNumber, 10000);
  }

  /**
   * Click on the Continue button
   */
  async clickContinue() {
    await this.actions.clickElement(this.continueButton);
  }

  /**
   * Click on the Verify & Continue button
   */
  async clickVerifyAndContinue() {
    await this.actions.clickElement(this.verifyAndContinueButton);
  }

  /**
   * Enter OTP in the OTP container fields
   * @param {string} otp - OTP to enter (e.g., "7982")
   */
  async enterOTP(otp) {
    // Wait for OTP container to be visible
    await this.actions.waitForVisibility(this.otpContainer);
    
    // Get all input fields inside the OTP container
    const count = await this.otpInputs.count();
    
    // Ensure we have at least 4 inputs and OTP has 4 digits
    if (count < 4) {
      throw new Error(`Expected at least 4 OTP input fields, but found ${count}`);
    }
    
    if (otp.length !== 4) {
      throw new Error(`OTP must be 4 digits, but got ${otp.length} digits`);
    }
    
    // Loop through each input and fill with corresponding OTP digit
    for (let i = 0; i < 4; i++) {
      const input = this.otpInputs.nth(i);
      await input.fill(otp[i]);
    }
    
    console.log(`✅ Entered OTP: ${otp}`);
  }

  /**
   * Select Owner or Broker based on customer type from dataMap.CUSTOMER_TYPE
   * @param {string} customerType - Value from dataMap.CUSTOMER_TYPE (e.g., "Owner", "Broker", "owner", "broker")
   */
  async selectOwnerOrBroker(customerType) {
    try {
      if (!customerType || !customerType.toString().trim()) {
        console.log('CUSTOMER_TYPE value is empty, skipping owner/broker selection');
        return;
      }

      const normalizedValue = customerType.toString().trim().toLowerCase();
      console.log(`Selecting Owner/Broker: ${customerType}`);

      // Wait for the container to be visible
      await this.actions.waitForVisibility(this.ownerBrokerContainer);
      await this.page.waitForTimeout(300);

      // Check if already selected
      if (normalizedValue === 'owner') {
        const isOwnerSelected = await this.ownerOption.evaluate((el) => {
          const parent = el.closest('div.aob__broker');
          return parent && parent.classList.contains('aob__brokerSelected');
        }).catch(() => false);

        if (isOwnerSelected) {
          console.log('Owner is already selected, skipping');
          return;
        }

        await this.actions.clickElement(this.ownerOption);
        console.log(`✅ Selected Owner`);
      } else if (normalizedValue === 'broker') {
        const isBrokerSelected = await this.brokerOption.evaluate((el) => {
          const parent = el.closest('div.aob__broker');
          return parent && parent.classList.contains('aob__brokerSelected');
        }).catch(() => false);

        if (isBrokerSelected) {
          console.log('Broker is already selected, skipping');
          return;
        }

        await this.actions.clickElement(this.brokerOption);
        console.log(`✅ Selected Broker`);
      } else {
        throw new Error(`Invalid CUSTOMER_TYPE value: ${customerType}. Expected "Owner" or "Broker"`);
      }

      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error selecting Owner/Broker: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill name input field with static value "nnacreskiosk"
   */
  async fillName() {
    try {
      const nameValue = 'nnacreskiosk';
      console.log(`Filling Name: ${nameValue}`);

      // Wait for name input to be visible
      await this.actions.waitForVisibility(this.nameInput);
      await this.page.waitForTimeout(300);

      // Fill the input field
      await this.actions.fillInput(this.nameInput, nameValue);
      console.log(`✅ Filled Name: ${nameValue}`);
      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error filling name: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click the checkbox (identified by CheckboxInactive image)
   */
  async clickCheckbox() {
    try {
      console.log('Clicking checkbox');

      // Wait for checkbox image to be visible
      await this.actions.waitForVisibility(this.checkboxImage);
      await this.page.waitForTimeout(300);

      // Try clicking the parent element (checkbox container)
      try {
        await this.actions.clickElement(this.checkbox);
        console.log('✅ Clicked checkbox');
      } catch (error) {
        // Fallback: try clicking the image directly
        await this.actions.clickElement(this.checkboxImage);
        console.log('✅ Clicked checkbox (via image)');
      }

      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error clicking checkbox: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click the Create Account button
   * Uses multiple selector strategies for better reliability
   */
  async clickCreateAccountButton() {
    try {
      console.log('Clicking Create Account button');

      // Try multiple selector strategies
      const selectors = [
        { locator: this.createAccountButton, name: 'Combined selector' },
        { locator: this.createAccountButtonByText, name: 'Text-based selector' },
        { locator: this.createAccountButtonByDataLabel, name: 'Data-label selector' },
        { locator: this.createAccountButtonByClass, name: 'Class-based selector' }
      ];

      let clicked = false;
      let lastError = null;

      for (let i = 0; i < selectors.length; i++) {
        try {
          const { locator, name } = selectors[i];
          console.log(`Trying selector strategy ${i + 1}/${selectors.length}: ${name}`);
          
          // Wait for button to be visible
          await locator.waitFor({ state: 'visible', timeout: 3000 });
          await this.page.waitForTimeout(300);

          // Scroll into view
          await locator.scrollIntoViewIfNeeded({ block: 'center' });
          await this.page.waitForTimeout(200);

          // Click the button
          await locator.click({ timeout: 3000 });
          console.log(`✅ Clicked Create Account button using ${name}`);
          clicked = true;
          break;
        } catch (error) {
          console.log(`Selector strategy ${i + 1} (${selectors[i].name}) failed: ${error.message}`);
          lastError = error;
          continue;
        }
      }

      if (!clicked) {
        throw new Error(`All selector strategies failed. Last error: ${lastError?.message}`);
      }

      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error clicking Create Account button: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill email input for user deletion
   * @param {string} emailValue - Email value (default: "nnaaccres112@gg.cc")
   */
  async fillDeleteUserEmail(emailValue = 'nnaaccres112@gg.cc') {
    try {
      console.log(`Filling Delete User Email: ${emailValue}`);

      // Wait for email input to be visible
      await this.actions.waitForVisibility(this.deleteUserEmailInput);
      await this.page.waitForTimeout(300);

      // Fill the input field
      await this.actions.fillInput(this.deleteUserEmailInput, emailValue);
      console.log(`✅ Filled Delete User Email: ${emailValue}`);
      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error filling delete user email: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill city search bar and select city from dropdown for user deletion
   * @param {string} cityValue - City value (default: "noida")
   */
  async fillAndSelectDeleteUserCity(cityValue = 'noida') {
    try {
      console.log(`Filling and selecting Delete User City: ${cityValue}`);

      // Wait for city search bar to be visible
      await this.actions.waitForVisibility(this.deleteUserCitySearchBar);
      await this.page.waitForTimeout(300);

      // Fill the city input
      await this.actions.fillInput(this.deleteUserCitySearchBar, cityValue);
      console.log(`✅ Filled city search bar with: ${cityValue}`);
      
      // Wait a bit for dropdown to appear
      await this.page.waitForTimeout(1000);
      
      // Try to select from dropdown
      try {
        const dropdownOption = this.page.getByText(cityValue, { exact: true }).first();
        await dropdownOption.waitFor({ state: 'visible', timeout: 3000 });
        await this.actions.clickElement(dropdownOption);
        console.log(`✅ Selected city from dropdown: ${cityValue}`);
      } catch (error) {
        // If dropdown option not found, try alternative selectors
        const altOption = this.page.getByText(cityValue, { exact: false }).first();
        try {
          await altOption.waitFor({ state: 'visible', timeout: 3000 });
          await this.actions.clickElement(altOption);
          console.log(`✅ Selected city from dropdown (alternative): ${cityValue}`);
        } catch (altError) {
          console.warn(`⚠️ Could not find dropdown option for city: ${cityValue}. Continuing...`);
          // Continue even if dropdown selection fails, as the input might be sufficient
        }
      }

      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error filling and selecting delete user city: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click Submit button for user deletion
   */
  async clickDeleteUserSubmitButton() {
    try {
      console.log('Clicking Delete User Submit button');

      // Wait for button to be visible
      await this.actions.waitForVisibility(this.deleteUserSubmitButton);
      await this.page.waitForTimeout(300);

      // Click the button
      await this.actions.clickElement(this.deleteUserSubmitButton);
      console.log('✅ Clicked Delete User Submit button');
      await this.page.waitForTimeout(500);
    } catch (error) {
      console.log(`⚠️ Error clicking Delete User Submit button: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click "click here" link to open profile deletion popup
   */
  async clickDeleteUserClickHereLink() {
    try {
      console.log('Clicking Delete User "click here" link');

      // Scroll down to find the element
      console.log('Scrolling down to find "click here" link');
      await this.page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
      });
      await this.page.waitForTimeout(1000);

      // Check if element exists (even if hidden)
      const elementExists = await this.deleteUserClickHereLink.count() > 0;
      console.log(`Element exists: ${elementExists}`);

      if (!elementExists) {
        throw new Error('"click here" link element not found on page');
      }

      // Try to scroll the element into view
      try {
        await this.deleteUserClickHereLink.scrollIntoViewIfNeeded({ block: 'center' });
        await this.page.waitForTimeout(500);
      } catch (scrollError) {
        console.log('Could not scroll element into view, continuing...');
      }

      // Wait for link to be visible with retry
      let isVisible = false;
      const maxRetries = 10;
      for (let i = 0; i < maxRetries; i++) {
        try {
          isVisible = await this.deleteUserClickHereLink.isVisible({ timeout: 1000 });
          if (isVisible) {
            console.log(`"click here" link is visible (attempt ${i + 1}/${maxRetries})`);
            break;
          }
        } catch (error) {
          // Scroll down more
          await this.page.evaluate(() => {
            window.scrollBy(0, 500);
          });
          await this.page.waitForTimeout(500);
        }
      }

      // If still not visible, try to make it visible or click it anyway
      if (!isVisible) {
        console.log('Element exists but is not visible, trying to make it visible...');
        
        // Try to remove hidden styles via JavaScript
        await this.deleteUserClickHereLink.evaluate((el) => {
          el.style.display = 'block';
          el.style.visibility = 'visible';
          el.style.opacity = '1';
        }).catch(() => {
          console.log('Could not modify element styles');
        });
        
        await this.page.waitForTimeout(500);
        
        // Check visibility again
        isVisible = await this.deleteUserClickHereLink.isVisible({ timeout: 1000 }).catch(() => false);
      }

      if (!isVisible) {
        // Final attempt: Use JavaScript to click the element directly (works even if hidden)
        console.log('Element exists but is hidden, using JavaScript to click directly...');
        
        // Try multiple selector strategies with JavaScript
        const clickSuccess = await this.page.evaluate(() => {
          // Try different selectors
          const selectors = [
            'span[data-label="PROFILE_DELETION_POPUP"]',
            'span.getInTouch__deletProfileEvent',
            'span:has-text("click here")',
            'span[class*="getInTouch__deletProfileEvent"]'
          ];
          
          for (const selector of selectors) {
            try {
              const element = document.querySelector(selector);
              if (element) {
                // Make it visible first
                element.style.display = 'block';
                element.style.visibility = 'visible';
                element.style.opacity = '1';
                
                // Try to click it
                element.click();
                return true;
              }
            } catch (e) {
              continue;
            }
          }
          
          // Try finding by text content
          const allSpans = document.querySelectorAll('span');
          for (const span of allSpans) {
            if (span.textContent && span.textContent.trim().toLowerCase().includes('click here')) {
              span.style.display = 'block';
              span.style.visibility = 'visible';
              span.style.opacity = '1';
              span.click();
              return true;
            }
          }
          
          return false;
        });
        
        if (clickSuccess) {
          console.log('✅ Clicked Delete User "click here" link (via JavaScript)');
          await this.page.waitForTimeout(1000);
          return;
        }
        
        // Fallback: Try force click
        console.log('JavaScript click failed, trying force click...');
        await this.page.evaluate(() => {
          window.scrollTo(0, document.body.scrollHeight);
        });
        await this.page.waitForTimeout(1000);
        
        try {
          await this.deleteUserClickHereLink.scrollIntoViewIfNeeded({ block: 'center' });
          await this.page.waitForTimeout(500);
        } catch (e) {
          // Ignore scroll error
        }

        // Try force click
        await this.deleteUserClickHereLink.click({ force: true, timeout: 3000 });
        console.log('✅ Clicked Delete User "click here" link (force click)');
        await this.page.waitForTimeout(500);
        return;
      }

      // Even if visible, use JavaScript click to bypass interception issues
      // The element might be intercepted by overlays or other elements
      console.log('Element is visible, but using JavaScript click to bypass potential interception...');
      
      // Use page.evaluate to find and click the element directly
      const clickSuccess = await this.page.evaluate(() => {
        try {
          // Try multiple selector strategies
          const selectors = [
            'span[data-label="PROFILE_DELETION_POPUP"]',
            'span.getInTouch__deletProfileEvent',
            'span[class*="getInTouch__deletProfileEvent"]',
            'span:has-text("click here")'
          ];
          
          let element = null;
          
          // Try to find element by selectors
          for (const selector of selectors) {
            try {
              element = document.querySelector(selector);
              if (element) {
                console.log(`Found element with selector: ${selector}`);
                break;
              }
            } catch (e) {
              continue;
            }
          }
          
          // If not found by selectors, try finding by text content
          if (!element) {
            const allSpans = document.querySelectorAll('span');
            for (const span of allSpans) {
              const text = span.textContent ? span.textContent.trim().toLowerCase() : '';
              const dataLabel = span.getAttribute('data-label');
              if ((text.includes('click here') || dataLabel === 'PROFILE_DELETION_POPUP') && 
                  (span.classList.contains('getInTouch__deletProfileEvent') || dataLabel === 'PROFILE_DELETION_POPUP')) {
                element = span;
                console.log('Found element by text content and data-label');
                break;
              }
            }
          }
          
          if (!element) {
            console.error('Element not found');
            return false;
          }
          
          // Make sure element is visible and clickable
          element.style.display = 'block';
          element.style.visibility = 'visible';
          element.style.opacity = '1';
          element.style.pointerEvents = 'auto';
          element.style.zIndex = '99999';
          element.style.position = 'relative';
          
          // Scroll into view
          element.scrollIntoView({ behavior: 'instant', block: 'center' });
          
          // Dispatch multiple click events to ensure it's triggered
          const events = ['mousedown', 'mouseup', 'click'];
          events.forEach(eventType => {
            const event = new MouseEvent(eventType, {
              bubbles: true,
              cancelable: true,
              view: window,
              buttons: 1
            });
            element.dispatchEvent(event);
          });
          
          // Also try native click
          element.click();
          
          // Try triggering click via focus and Enter key
          if (element.focus) {
            element.focus();
          }
          
          const enterEvent = new KeyboardEvent('keydown', {
            bubbles: true,
            cancelable: true,
            key: 'Enter',
            code: 'Enter',
            keyCode: 13
          });
          element.dispatchEvent(enterEvent);
          
          console.log('JavaScript click executed');
          return true;
        } catch (e) {
          console.error('JavaScript click failed:', e);
          return false;
        }
      });
      
      // Wait a bit for the click to register
      await this.page.waitForTimeout(1500);
      
      if (clickSuccess) {
        console.log('✅ Clicked Delete User "click here" link (via JavaScript, bypassing interception)');
        
        // Verify the click worked by checking if modal appears
        let modalAppeared = false;
        const maxRetries = 5;
        for (let i = 0; i < maxRetries; i++) {
          try {
            const modalSelectors = [
              'button[data-label="CONFIRMATION_PROFILE_DELETION"]',
              'button#CONFIRMATION_PROFILE_DELETION',
              'button:has-text("Yes, Delete Permanently")',
              'button:has-text("Delete Permanently")'
            ];
            
            for (const selector of modalSelectors) {
              try {
                const modalButton = await this.page.locator(selector).first();
                if (await modalButton.isVisible({ timeout: 2000 }).catch(() => false)) {
                  modalAppeared = true;
                  console.log(`Modal appeared (attempt ${i + 1}/${maxRetries})`);
                  break;
                }
              } catch (e) {
                continue;
              }
            }
            
            if (modalAppeared) break;
            
            // If modal didn't appear, try clicking again
            if (i < maxRetries - 1) {
              console.log(`Modal not appeared yet, retrying click (attempt ${i + 1}/${maxRetries})...`);
              await this.page.evaluate(() => {
                const selectors = [
                  'span[data-label="PROFILE_DELETION_POPUP"]',
                  'span.getInTouch__deletProfileEvent',
                  'span[class*="getInTouch__deletProfileEvent"]'
                ];
                for (const selector of selectors) {
                  const el = document.querySelector(selector);
                  if (el) {
                    el.click();
                    return true;
                  }
                }
                return false;
              });
              await this.page.waitForTimeout(1000);
            }
          } catch (e) {
            await this.page.waitForTimeout(500);
          }
        }
        
        if (!modalAppeared) {
          console.log('⚠️ Modal did not appear after click, but continuing...');
        }
        
        // Wait for navigation or modal to appear with longer timeout
        try {
          await Promise.race([
            this.page.waitForNavigation({ timeout: 10000 }).catch(() => {}),
            this.page.waitForSelector('button[data-label="CONFIRMATION_PROFILE_DELETION"], button#CONFIRMATION_PROFILE_DELETION, button:has-text("Yes, Delete Permanently"), button:has-text("Delete Permanently")', { timeout: 10000 }).catch(() => {}),
            this.page.waitForTimeout(3000)
          ]);
        } catch (e) {
          // Ignore navigation errors, modal might still appear
          console.log('Waiting for modal to appear...');
          await this.page.waitForTimeout(2000);
        }
        return;
      }
      
      // Fallback: Try normal click with force option
      console.log('JavaScript click returned false, trying force click...');
      try {
        await this.deleteUserClickHereLink.scrollIntoViewIfNeeded({ block: 'center' });
        await this.page.waitForTimeout(500);
        await this.deleteUserClickHereLink.click({ force: true, timeout: 5000 });
        console.log('✅ Clicked Delete User "click here" link (force click)');
        await this.page.waitForTimeout(2000);
      } catch (forceError) {
        console.log(`Force click also failed: ${forceError.message}`);
        throw new Error(`All click methods failed. Last error: ${forceError.message}`);
      }
    } catch (error) {
      console.log(`⚠️ Error clicking Delete User "click here" link: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click "Yes, Delete Permanently" button to confirm user deletion
   */
  async clickDeleteUserConfirmButton() {
    try {
      console.log('Clicking Delete User Confirm button');

      // Wait for button to be visible with longer timeout and retry
      let buttonVisible = false;
      const maxRetries = 10;
      for (let i = 0; i < maxRetries; i++) {
        try {
          buttonVisible = await this.deleteUserConfirmButton.isVisible({ timeout: 2000 });
          if (buttonVisible) {
            console.log(`Confirm button is visible (attempt ${i + 1}/${maxRetries})`);
            break;
          }
        } catch (error) {
          // Wait a bit before retrying
          await this.page.waitForTimeout(500);
          // Try scrolling down in case the modal is below viewport
          await this.page.evaluate(() => {
            window.scrollBy(0, 300);
          });
        }
      }

      if (!buttonVisible) {
        // Try to find button via JavaScript with multiple selectors
        console.log('Button not visible, trying JavaScript click with multiple selectors...');
        const clicked = await this.page.evaluate(() => {
          const selectors = [
            'button[data-label="CONFIRMATION_PROFILE_DELETION"]',
            'button#CONFIRMATION_PROFILE_DELETION',
            'button:has-text("Yes, Delete Permanently")',
            'button:has-text("Delete Permanently")',
            'button:has-text("Yes")',
            '[data-label="CONFIRMATION_PROFILE_DELETION"]',
            '#CONFIRMATION_PROFILE_DELETION'
          ];
          
          for (const selector of selectors) {
            try {
              const button = document.querySelector(selector);
              if (button) {
                button.scrollIntoView({ behavior: 'instant', block: 'center' });
                button.click();
                return true;
              }
            } catch (e) {
              continue;
            }
          }
          
          // Try finding by text content
          const allButtons = document.querySelectorAll('button');
          for (const button of allButtons) {
            const text = button.textContent ? button.textContent.trim().toLowerCase() : '';
            if (text.includes('delete permanently') || text.includes('yes, delete') || 
                (text.includes('yes') && text.includes('delete'))) {
              button.scrollIntoView({ behavior: 'instant', block: 'center' });
              button.click();
              return true;
            }
          }
          
          return false;
        });
        
        if (clicked) {
          console.log('✅ Clicked Delete User Confirm button (via JavaScript)');
          await this.page.waitForTimeout(1000);
          return;
        }
        
        throw new Error('Confirm button not found after multiple attempts');
      }

      // Normal click if visible
      await this.page.waitForTimeout(300);
      await this.actions.clickElement(this.deleteUserConfirmButton);
      console.log('✅ Clicked Delete User Confirm button');
      await this.page.waitForTimeout(500);
    } catch (error) {
      console.log(`⚠️ Error clicking Delete User Confirm button: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click on preference input element that matches the provided text
   * @param {string} textToMatch - Text to match against element content (exact match only)
   */
  async clickPreferenceInputByText(textToMatch) {
    // Wait for the container to be visible
    await this.actions.waitForVisibility(this.preferenceInput);
    
    // Get all elements inside the preference input locator
    const count = await this.preferenceElements.count();
    
    // Normalize the search text for exact matching
    const searchText = textToMatch.trim().toLowerCase();
    
    // Loop through all elements and find the one with exact match
    for (let i = 0; i < count; i++) {
      const element = this.preferenceElements.nth(i);
      try {
        const text = await element.textContent();
        if (text) {
          const normalizedText = text.trim().toLowerCase();
          // Exact match only
          if (normalizedText === searchText) {
            await this.actions.clickElement(element);
            console.log(`✅ Clicked preference input with exact match: ${textToMatch} (${text.trim()})`);
            return;
          }
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    throw new Error(`No preference input element found with exact match for text: ${textToMatch}`);
  }

  /**
   * Click Residential/Commercial radio button based on value (R or C) or text (Residential or Commercial)
   * @param {string} resComValue - Value from dataMap.RES_COM (R/C or Residential/Commercial)
   */
  async clickResComRadioButton(resComValue) {
    await this.actions.waitForVisibility(this.resComInput);
    const count = await this.resComRadioButtons.count();
    
    // Normalize the input value - convert text to value if needed
    let searchValue = resComValue.trim();
    if (searchValue.toLowerCase() === 'residential') {
      searchValue = 'R';
    } else if (searchValue.toLowerCase() === 'commercial') {
      searchValue = 'C';
    }
    
    // Loop through all radio buttons and find the one matching the value
    for (let i = 0; i < count; i++) {
      const radioButton = this.resComRadioButtons.nth(i);
      try {
        const customInfo = await radioButton.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && customInfoObj.custom_object.value === searchValue) {
            await this.actions.clickElement(radioButton);
            console.log(`✅ Clicked ResCom radio button with value: ${resComValue} (${searchValue})`);
            return;
          }
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    throw new Error(`No ResCom radio button found matching value: ${resComValue}`);
  }

  /**
   * Click property type based on value or text from dataMap.PROP_TYPE
   * @param {string|number} propTypeValue - Value from dataMap.PROP_TYPE (numeric: 1, 2, 3, 4, 5, 22, 80, 90, etc. or text: "Flat/Apartment", etc.)
   */
  async clickSuperPropertyType(propTypeValue) {
    await this.actions.waitForVisibility(this.superPropertyTypeInput);
    const count = await this.propertyTypeOptions.count();
    
    // Convert propTypeValue to string for comparison (in case it comes as number)
    const searchValue = String(propTypeValue).trim();
    
    // First, try to match by value in data-custominfo
    for (let i = 0; i < count; i++) {
      const option = this.propertyTypeOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Clicked property type with value: ${propTypeValue} (${text})`);
            return;
          }
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.propertyTypeOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
          await this.actions.clickElement(option);
          console.log(`✅ Clicked property type with exact text match: ${propTypeValue} (${text.trim()})`);
          return;
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    throw new Error(`No property type found matching value: ${propTypeValue}`);
  }

  /**
   * Select secondary property type based on value or text from dataMap.PROP_KIND
   * @param {string|number} propKindValue - Value from dataMap.PROP_KIND (numeric: 91, 92, 93 or text: "Ready to move office space", "Bare shell office space", "Co-working office space")
   */
  async selectSecondaryPropertyType(propKindValue) {
    await this.actions.waitForVisibility(this.secondaryPropertyTypeInput);
    const count = await this.secondaryPropertyTypeOptions.count();
    
    // Convert propKindValue to string for comparison (in case it comes as number)
    const searchValue = String(propKindValue).trim();
    
    // First, try to match by value in data-custominfo
    for (let i = 0; i < count; i++) {
      const option = this.secondaryPropertyTypeOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected secondary property type with value: ${propKindValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.secondaryPropertyTypeOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected secondary property type with exact text match: ${propKindValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    throw new Error(`No secondary property type found matching value: ${propKindValue}`);
  }

  /**
   * Click the Primary Details Continue button
   */
  async clickPrimaryDetailsButton() {
    await this.actions.clickElement(this.primaryDetailsButton);
    console.log('✅ Clicked Primary Details Continue button');
  }

  /**
   * Check if the Location Header is displayed
   * Retries every 500ms for a maximum of 5000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isLocationHeaderDisplayed() {
    return await this.actions.isVisibleWithRetry(this.locationHeader, 'Location Header');
  }

  /**
   * Fill city input and select from dropdown
   * @param {string} cityValue - City value from dataMap.CITY
   */
  async fillAndSelectCity(cityValue) {
    // Fill the city input
    await this.actions.waitForVisibility(this.cityInput);
    await this.actions.fillInput(this.cityInput, cityValue, config.elementFillTimeout);
    console.log(`✅ Filled city input with: ${cityValue}`);
    
    // Wait a bit for dropdown to appear
    await this.page.waitForTimeout(1000);
    
    // Try to find and click the dropdown option matching the city value
    // Common dropdown selectors - adjust based on actual dropdown structure
    const dropdownOption = this.page.locator(`text=${cityValue}`).first();
    try {
      await dropdownOption.waitFor({ state: 'visible', timeout: 5000 });
      await this.actions.clickElement(dropdownOption);
      console.log(`✅ Selected city from dropdown: ${cityValue}`);
    } catch (error) {
      // If dropdown option not found, try alternative selectors
      const altOption = this.page.getByText(cityValue, { exact: false }).first();
      try {
        await altOption.waitFor({ state: 'visible', timeout: 3000 });
        await this.actions.clickElement(altOption);
        console.log(`✅ Selected city from dropdown (alternative): ${cityValue}`);
      } catch (altError) {
        console.warn(`⚠️ Could not find dropdown option for city: ${cityValue}. Continuing...`);
        // Continue even if dropdown selection fails, as the input might be sufficient
      }
    }
  }

  /**
   * Fill locality input and select from dropdown
   * @param {string} localityValue - Locality value from dataMap.LOCALITY (for filling input)
   * @param {string} dropdownValue - Dropdown value from dataMap.LOCALITY_DROPDOWN (for selecting from dropdown)
   */
  async fillAndSelectLocality(localityValue, dropdownValue) {
    // Fill the locality input
    await this.actions.waitForVisibility(this.localityInput);
    await this.localityInput.clear();
    await this.actions.fillInput(this.localityInput, localityValue, config.elementFillTimeout);
    console.log(`✅ Filled locality input with: ${localityValue}`);
    
    // Wait for dropdown to appear - try multiple strategies
    await this.page.waitForTimeout(1500);
    
    // Use dropdownValue for selecting from dropdown if provided, otherwise use localityValue
    const valueToSelect = dropdownValue || localityValue;
    
    // Try multiple selector strategies to find the dropdown option
    let dropdownSelected = false;
    
    // Strategy 1: Exact text match
    try {
      const dropdownOption = this.page.getByText(valueToSelect, { exact: true }).first();
      await dropdownOption.waitFor({ state: 'visible', timeout: 5000 });
      await this.actions.clickElement(dropdownOption);
      console.log(`✅ Selected locality from dropdown (exact match): ${valueToSelect}`);
      dropdownSelected = true;
    } catch (error) {
      // Strategy 2: Partial text match
      try {
        const altOption = this.page.getByText(valueToSelect, { exact: false }).first();
        await altOption.waitFor({ state: 'visible', timeout: 5000 });
        await this.actions.clickElement(altOption);
        console.log(`✅ Selected locality from dropdown (partial match): ${valueToSelect}`);
        dropdownSelected = true;
      } catch (altError) {
        // Strategy 3: Using locator with text
        try {
          const locatorOption = this.page.locator(`text=${valueToSelect}`).first();
          await locatorOption.waitFor({ state: 'visible', timeout: 5000 });
          await this.actions.clickElement(locatorOption);
          console.log(`✅ Selected locality from dropdown (locator): ${valueToSelect}`);
          dropdownSelected = true;
        } catch (locatorError) {
          // Strategy 4: Try clicking on any element containing the text
          try {
            const containsOption = this.page.locator(`*:has-text("${valueToSelect}")`).first();
            await containsOption.waitFor({ state: 'visible', timeout: 5000 });
            await this.actions.clickElement(containsOption);
            console.log(`✅ Selected locality from dropdown (contains): ${valueToSelect}`);
            dropdownSelected = true;
          } catch (containsError) {
            console.error(`❌ Failed to select locality dropdown option: ${valueToSelect}`);
            throw new Error(`Could not find and click dropdown option for locality: ${valueToSelect}. All strategies failed.`);
          }
        }
      }
    }
    
    // Wait a bit after selection to ensure it's processed
    await this.page.waitForTimeout(500);
  }

  /**
   * Click the Location Details Continue button
   */
  async continueLocation() {
    // Wait for button to be visible and enabled
    await this.locationDetailsButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.page.waitForTimeout(500); // Small wait to ensure page is ready
    await this.actions.clickElement(this.locationDetailsButton);
    console.log('✅ Clicked Location Details Continue button');
    // Wait a bit after clicking to ensure navigation starts
    await this.page.waitForTimeout(1000);
  }

  /**
   * Check if Floor Plans widget is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isFloorPlansDisplayed() {
    return await this.actions.isVisibleWithRetry(this.floorPlansWidget, 'Floor Plans Widget');
  }

  /**
   * Check if specific BHK option is displayed
   * @param {string|number} bhkValue - BHK value to check (1, 2, 3, Other or "1 BHK", "2 BHK", etc.)
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isBHKDisplayed(bhkValue) {
    await this.actions.waitForVisibility(this.floorPlanBedSlider);
    const count = await this.bhkOptions.count();
    
    // Normalize the input value - convert text to value if needed
    let searchValue = String(bhkValue).trim();
    // Extract number if value contains "bhk" (e.g., "1 BHK" -> "1")
    const bhkMatch = searchValue.match(/^(\d+)\s*bhk$/i);
    if (bhkMatch) {
      searchValue = bhkMatch[1];
    }
    
    // Try to find the option by value in data-custominfo
    for (let i = 0; i < count; i++) {
      const option = this.bhkOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            return await this.actions.isVisibleWithRetry(option, `BHK option ${bhkValue}`);
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.bhkOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
          return await this.actions.isVisibleWithRetry(option, `BHK option ${bhkValue}`);
        }
      } catch (error) {
        continue;
      }
    }
    
    return false;
  }

  /**
   * Click BHK option based on value from dataMap.BHK
   * @param {string|number} bhkValue - BHK value from dataMap.BHK (1, 2, 3, Other or "1 BHK", "2 BHK", etc.)
   */
  async clickBHK(bhkValue) {
    await this.actions.waitForVisibility(this.floorPlanBedSlider);
    const count = await this.bhkOptions.count();
    
    // Normalize the input value - convert text to value if needed
    let searchValue = String(bhkValue).trim();
    // Extract number if value contains "bhk" (e.g., "1 BHK" -> "1")
    const bhkMatch = searchValue.match(/^(\d+)\s*bhk$/i);
    if (bhkMatch) {
      searchValue = bhkMatch[1];
    }
    
    // First, try to match by value in data-custominfo
    for (let i = 0; i < count; i++) {
      const option = this.bhkOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Clicked BHK option with exact value match: ${bhkValue} (${text.trim()})`);
            return;
          }
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.bhkOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
          await this.actions.clickElement(option);
          console.log(`✅ Clicked BHK option with exact text match: ${bhkValue} (${text.trim()})`);
          return;
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    throw new Error(`No BHK option found matching value: ${bhkValue}`);
  }

  /**
   * Check if Property Profile Form header is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isDisplayedPropertyProfileForm() {
    return await this.actions.isVisibleWithRetry(this.basicDetailsHeader, 'Property Profile Form Header');
  }

  /**
   * Check if Bedroom Number selector is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isBedroomNumDisplayed() {
    return await this.actions.isVisibleWithRetry(this.bedroomNum, 'Bedroom Number');
  }

  /**
   * Click bedroom number option based on value from dataMap.BEDROOMS
   * If value > 4, clicks "Add other", fills the number, and clicks done
   * @param {string|number} bedroomsValue - Bedroom value from dataMap.BEDROOMS
   */
  async clickBedroomNum(bedroomsValue) {
    await this.actions.waitForVisibility(this.bedroomNum);
    const bedroomsNum = parseInt(bedroomsValue);
    
    if (bedroomsNum <= 4) {
      // Click the standard option (1, 2, 3, or 4)
      const count = await this.bedroomOptions.count();
      const searchValue = String(bedroomsNum);
      
      // Try to find and click the option matching the value
      for (let i = 0; i < count; i++) {
        const option = this.bedroomOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('span').textContent();
              console.log(`✅ Clicked bedroom number option: ${bedroomsValue} (${text})`);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
      throw new Error(`No bedroom number option found matching value: ${bedroomsValue}`);
    } else {
      // Click "Add other" option
      await this.actions.clickElement(this.addOtherOption);
      console.log(`✅ Clicked Add other option for bedrooms: ${bedroomsValue}`);
      
      // Wait for input field to appear
      await this.page.waitForTimeout(1000);
      
      // Find and fill the input field using id="undefined-input"
      try {
        await this.bedroomInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.actions.fillInput(this.bedroomInput, String(bedroomsValue), config.elementFillTimeout);
        console.log(`✅ Filled bedroom number: ${bedroomsValue}`);
      } catch (error) {
        throw new Error(`Could not find input field (#undefined-input) after clicking Add other for bedroom number: ${bedroomsValue}`);
      }
      
      // Find and click the "Done" button
      try {
        await this.doneButton.waitFor({ state: 'visible', timeout: 5000 });
        await this.actions.clickElement(this.doneButton);
        console.log(`✅ Clicked Done button for bedroom number: ${bedroomsValue}`);
      } catch (error) {
        // Fallback: Try generic Done button
        try {
          await this.altDoneButton.waitFor({ state: 'visible', timeout: 3000 });
          await this.actions.clickElement(this.altDoneButton);
          console.log(`✅ Clicked Done button (alternative) for bedroom number: ${bedroomsValue}`);
        } catch (altError) {
          throw new Error(`Could not find Done button after filling bedroom number: ${bedroomsValue}`);
        }
      }
    }
  }

  /**
   * Check if Bathroom Number selector is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isBathroomNumDisplayed() {
    return await this.actions.isVisibleWithRetry(this.bathroomNum, 'Bathroom Number');
  }

  /**
   * Click bathroom number option based on value from dataMap.BATHROOMS
   * If value > 4, clicks "Add other", fills the number, and clicks done
   * @param {string|number} bathroomsValue - Bathroom value from dataMap.BATHROOMS
   */
  async clickBathroomNum(bathroomsValue) {
    await this.actions.waitForVisibility(this.bathroomNum);
    const bathroomsNum = parseInt(bathroomsValue);
    
    if (bathroomsNum <= 4) {
      // Click the standard option (1, 2, 3, or 4)
      const count = await this.bathroomOptions.count();
      const searchValue = String(bathroomsNum);
      
      // Try to find and click the option matching the value
      for (let i = 0; i < count; i++) {
        const option = this.bathroomOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('span').textContent();
              console.log(`✅ Clicked bathroom number option: ${bathroomsValue} (${text})`);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
      throw new Error(`No bathroom number option found matching value: ${bathroomsValue}`);
    } else {
      // Click "Add other" option
      await this.actions.clickElement(this.bathroomAddOtherOption);
      console.log(`✅ Clicked Add other option for bathrooms: ${bathroomsValue}`);
      
      // Wait for input field to appear
      await this.page.waitForTimeout(1000);
      
      // Find and fill the input field using id="undefined-input"
      try {
        await this.bathroomInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.actions.fillInput(this.bathroomInput, String(bathroomsValue), config.elementFillTimeout);
        console.log(`✅ Filled bathroom number: ${bathroomsValue}`);
      } catch (error) {
        throw new Error(`Could not find input field (#undefined-input) after clicking Add other for bathroom number: ${bathroomsValue}`);
      }
      
      // Find and click the "Done" button
      try {
        await this.doneButton.waitFor({ state: 'visible', timeout: 5000 });
        await this.actions.clickElement(this.doneButton);
        console.log(`✅ Clicked Done button for bathroom number: ${bathroomsValue}`);
      } catch (error) {
        // Fallback: Try generic Done button
        try {
          await this.altDoneButton.waitFor({ state: 'visible', timeout: 3000 });
          await this.actions.clickElement(this.altDoneButton);
          console.log(`✅ Clicked Done button (alternative) for bathroom number: ${bathroomsValue}`);
        } catch (altError) {
          throw new Error(`Could not find Done button after filling bathroom number: ${bathroomsValue}`);
        }
      }
    }
  }

  /**
   * Check if Balcony Number selector is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isBalconyNumDisplayed() {
    return await this.actions.isVisibleWithRetry(this.balconyNum, 'Balcony Number');
  }

  /**
   * Click balcony number option based on value from dataMap.BALCONIES
   * @param {string|number} balconiesValue - Balcony value from dataMap.BALCONIES (0, 1, 2, 3, or 4 for "More than 3")
   */
  async clickBalconyNum(balconiesValue) {
    await this.actions.waitForVisibility(this.balconyNum);
    const count = await this.balconyOptions.count();
    
    // Normalize the input value - convert to string
    let searchValue = String(balconiesValue).trim();
    
    // Handle "More than 3" or values > 3 - map to "4" (exact match for "more than 3" text)
    const normalizedValue = searchValue.toLowerCase();
    if (normalizedValue === 'more than 3' || normalizedValue === 'more' || parseInt(searchValue) > 3) {
      searchValue = '4';
    }
    
    // Try to find and click the option matching the value
    for (let i = 0; i < count; i++) {
      const option = this.balconyOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Clicked balcony number option: ${balconiesValue} (${text})`);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content
    for (let i = 0; i < count; i++) {
      const option = this.balconyOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
          await this.actions.clickElement(option);
          console.log(`✅ Clicked balcony number option by text: ${balconiesValue} (${text})`);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No balcony number option found matching value: ${balconiesValue}`);
  }

  /**
   * Check if Area widget is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAreaWidgetDisplayed() {
    return await this.actions.isVisibleWithRetry(this.areaWidget, 'Area Widget');
  }

  /**
   * Click Built-up Area link if it exists
   */
  async clickBuiltupAreaLink() {
    try {
      // Wait for area widget to be visible first
      await this.actions.waitForVisibility(this.areaWidget);
      
      // Wait for the link to be visible and click it
      const isVisible = await this.actions.isVisibleWithRetry(this.builtupAreaLink, 'Built-up Area link');
      if (isVisible) {
        await this.actions.clickElement(this.builtupAreaLink);
        console.log('✅ Clicked Built-up Area link');
        await this.page.waitForTimeout(1000);
        return true;
      } else {
        console.log('Built-up Area link is not visible (might already be clicked)');
        return false;
      }
    } catch (error) {
      console.log(`Built-up Area link not found: ${error.message}`);
      return false;
    }
  }

  /**
   * Click Super Built-up Area link if it exists
   */
  async clickSuperBuiltupAreaLink() {
    try {
      // Wait for area widget to be visible first
      await this.actions.waitForVisibility(this.areaWidget);
      
      // Wait for the link to be visible and click it
      const isVisible = await this.actions.isVisibleWithRetry(this.superBuiltupAreaLink, 'Super Built-up Area link');
      if (isVisible) {
        await this.actions.clickElement(this.superBuiltupAreaLink);
        console.log('✅ Clicked Super Built-up Area link');
        await this.page.waitForTimeout(1000);
        return true;
      } else {
        console.log('Super Built-up Area link is not visible (might already be clicked)');
        return false;
      }
    } catch (error) {
      console.log(`Super Built-up Area link not found: ${error.message}`);
      return false;
    }
  }

  /**
   * Click Carpet Area link if it exists
   */
  async clickCarpetAreaLink() {
    try {
      // Wait for area widget to be visible first
      await this.actions.waitForVisibility(this.areaWidget);
      
      // Wait for the link to be visible and click it
      const isVisible = await this.actions.isVisibleWithRetry(this.carpetAreaLink, 'Carpet Area link');
      if (isVisible) {
        await this.actions.clickElement(this.carpetAreaLink);
        console.log('✅ Clicked Carpet Area link');
        await this.page.waitForTimeout(1000);
        return true;
      } else {
        console.log('Carpet Area link is not visible (might already be clicked)');
        return false;
      }
    } catch (error) {
      console.log(`Carpet Area link not found: ${error.message}`);
      return false;
    }
  }

  /**
   * Click Plot Area link if it exists
   */
  async clickPlotAreaLink() {
    try {
      // Wait for area widget to be visible first
      await this.actions.waitForVisibility(this.areaWidget);
      
      // Wait for the link to be visible and click it
      const isVisible = await this.actions.isVisibleWithRetry(this.plotAreaLink, 'Plot Area link');
      if (isVisible) {
        await this.actions.clickElement(this.plotAreaLink);
        console.log('✅ Clicked Plot Area link');
        await this.page.waitForTimeout(1000);
        return true;
      } else {
        console.log('Plot Area link is not visible (might already be clicked)');
        return false;
      }
    } catch (error) {
      console.log(`Plot Area link not found: ${error.message}`);
      return false;
    }
  }

  /**
   * Fill carpet area input (clicks link first if needed)
   * @param {string|number} areaValue - Carpet area value
   */
  async fillCarpetArea(areaValue) {
    // First, check if the input already exists (link might have been clicked already)
    const possibleSelectors = [
      '#carpetArea-input input[type="text"]',
      '#carpet-input input[type="text"]',
      'div[id*="carpet" i] input[type="text"]',
      'div[id*="carpet-area" i] input[type="text"]'
    ];
    
    // Check if input already exists
    let inputFound = false;
    for (const selector of possibleSelectors) {
      try {
        const input = this.page.locator(selector).first();
        const isVisible = await input.isVisible({ timeout: 2000 }).catch(() => false);
        if (isVisible) {
          await this.actions.fillInput(input, String(areaValue), config.elementFillTimeout);
          console.log(`✅ Filled Carpet Area: ${areaValue}`);
          inputFound = true;
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    // If input doesn't exist, try to click the link
    let linkClicked = false;
    if (!inputFound) {
      linkClicked = await this.clickCarpetAreaLink();
      
      // Wait a bit for the input to appear after clicking the link
      if (linkClicked) {
        await this.page.waitForTimeout(2000);
      }
      
      // Try to find the input again after clicking the link
      for (const selector of possibleSelectors) {
        try {
          const input = this.page.locator(selector).first();
          await input.waitFor({ state: 'visible', timeout: 5000 });
          await this.actions.fillInput(input, String(areaValue), config.elementFillTimeout);
          console.log(`✅ Filled Carpet Area: ${areaValue}`);
          inputFound = true;
          break;
        } catch (error) {
          continue;
        }
      }
    }
    
    if (!inputFound) {
      throw new Error(`Could not find Carpet Area input field. Tried clicking link: ${linkClicked}`);
    }
  }

  /**
   * Fill built-up area input (clicks link first if needed)
   * @param {string|number} areaValue - Built-up area value
   */
  async fillBuiltupArea(areaValue) {
    // First, check if the input already exists (link might have been clicked already)
    const possibleSelectors = [
      '#builtupArea-input input[type="text"]',
      '#builtup-input input[type="text"]',
      'div[id*="builtup" i] input[type="text"]',
      'div[id*="built-up" i] input[type="text"]'
    ];
    
    // Check if input already exists
    let inputFound = false;
    for (const selector of possibleSelectors) {
      try {
        const input = this.page.locator(selector).first();
        const isVisible = await input.isVisible({ timeout: 2000 }).catch(() => false);
        if (isVisible) {
          await this.actions.fillInput(input, String(areaValue), config.elementFillTimeout);
          console.log(`✅ Filled Built-up Area: ${areaValue}`);
          inputFound = true;
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    // If input doesn't exist, try to click the link
    let linkClicked = false;
    if (!inputFound) {
      linkClicked = await this.clickBuiltupAreaLink();
      
      // Wait a bit for the input to appear after clicking the link
      if (linkClicked) {
        await this.page.waitForTimeout(2000);
      }
      
      // Try to find the input again after clicking the link
      for (const selector of possibleSelectors) {
        try {
          const input = this.page.locator(selector).first();
          await input.waitFor({ state: 'visible', timeout: 5000 });
          await this.actions.fillInput(input, String(areaValue), config.elementFillTimeout);
          console.log(`✅ Filled Built-up Area: ${areaValue}`);
          inputFound = true;
          break;
        } catch (error) {
          continue;
        }
      }
    }
    
    if (!inputFound) {
      throw new Error(`Could not find Built-up Area input field. Tried clicking link: ${linkClicked}`);
    }
  }

  /**
   * Fill super built-up area input (clicks link first if needed)
   * @param {string|number} areaValue - Super built-up area value
   */
  async fillSuperBuiltupArea(areaValue) {
    // First, check if the input already exists (link might have been clicked already)
    const possibleSelectors = [
      '#superBuiltupArea-input input[type="text"]',
      '#superbuiltup-input input[type="text"]',
      'div[id*="superbuiltup" i] input[type="text"]',
      'div[id*="super-builtup" i] input[type="text"]',
      'div[id*="super" i] input[type="text"]'
    ];
    
    // Check if input already exists
    let inputFound = false;
    for (const selector of possibleSelectors) {
      try {
        const input = this.page.locator(selector).first();
        const isVisible = await input.isVisible({ timeout: 2000 }).catch(() => false);
        if (isVisible) {
          await this.actions.fillInput(input, String(areaValue), config.elementFillTimeout);
          console.log(`✅ Filled Super Built-up Area: ${areaValue}`);
          inputFound = true;
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    // If input doesn't exist, try to click the link
    let linkClicked = false;
    if (!inputFound) {
      linkClicked = await this.clickSuperBuiltupAreaLink();
      
      // Wait a bit for the input to appear after clicking the link
      if (linkClicked) {
        await this.page.waitForTimeout(2000);
      }
      
      // Try to find the input again after clicking the link
      for (const selector of possibleSelectors) {
        try {
          const input = this.page.locator(selector).first();
          await input.waitFor({ state: 'visible', timeout: 5000 });
          await this.actions.fillInput(input, String(areaValue), config.elementFillTimeout);
          console.log(`✅ Filled Super Built-up Area: ${areaValue}`);
          inputFound = true;
          break;
        } catch (error) {
          continue;
        }
      }
    }
    
    if (!inputFound) {
      throw new Error(`Could not find Super Built-up Area input field. Tried clicking link: ${linkClicked}`);
    }
  }

  /**
   * Fill plot area input
   * @param {string|number} areaValue - Plot area value
   */
  /**
   * Fill plot area input (clicks link first if needed)
   * @param {string|number} areaValue - Plot area value
   */
  async fillPlotArea(areaValue) {
    // First, check if the input already exists (link might have been clicked already)
    const possibleSelectors = [
      '#plotArea-input input[type="text"]',
      '#plot-input input[type="text"]',
      '#superArea-input input[type="text"]',
      'div[id*="plot" i] input[type="text"]',
      'div[id*="plot-area" i] input[type="text"]'
    ];
    
    // Check if input already exists
    let inputFound = false;
    for (const selector of possibleSelectors) {
      try {
        const input = this.page.locator(selector).first();
        const isVisible = await input.isVisible({ timeout: 2000 }).catch(() => false);
        if (isVisible) {
          await this.actions.fillInput(input, String(areaValue), config.elementFillTimeout);
          console.log(`✅ Filled Plot Area: ${areaValue}`);
          inputFound = true;
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    // If input doesn't exist, try to click the link
    let linkClicked = false;
    if (!inputFound) {
      linkClicked = await this.clickPlotAreaLink();
      
      // Wait a bit for the input to appear after clicking the link
      if (linkClicked) {
        await this.page.waitForTimeout(2000);
      }
      
      // Try to find the input again after clicking the link
      for (const selector of possibleSelectors) {
        try {
          const input = this.page.locator(selector).first();
          await input.waitFor({ state: 'visible', timeout: 5000 });
          await this.actions.fillInput(input, String(areaValue), config.elementFillTimeout);
          console.log(`✅ Filled Plot Area: ${areaValue}`);
          inputFound = true;
          break;
        } catch (error) {
          continue;
        }
      }
    }
    
    if (!inputFound) {
      throw new Error(`Could not find Plot Area input field. Tried clicking link: ${linkClicked}`);
    }
  }

  /**
   * Fill total floors input
   * @param {string|number} totalFloors - Total floors value from dataMap.TOTAL_FLOORS
   */
  async fillTotalFloors(totalFloors) {
    await this.actions.waitForVisibility(this.totalFloorInput);
    await this.actions.fillInput(this.totalFloorInput, String(totalFloors), config.elementFillTimeout);
    console.log(`✅ Filled Total Floors: ${totalFloors}`);
  }

  /**
   * Fill total rooms input
   * @param {string|number} totalRooms - Total rooms value from dataMap.TOTAL_ROOMS
   */
  async fillTotalRooms(totalRooms) {
    await this.actions.waitForVisibility(this.totalRoomsInput);
    await this.actions.fillInput(this.totalRoomsInput, String(totalRooms), config.elementFillTimeout);
    console.log(`✅ Filled Total Rooms: ${totalRooms}`);
  }

  /**
   * Fill Plot Length input field
   * @param {string|number} plotLength - Plot length value from dataMap.DIMENSION_LENGTH
   */
  async fillPlotLength(plotLength) {
    await this.actions.waitForVisibility(this.plotLengthInput);
    await this.actions.fillInput(this.plotLengthInput, String(plotLength), config.elementFillTimeout);
    console.log(`✅ Filled Plot Length: ${plotLength}`);
  }

  /**
   * Fill Plot Breadth input field
   * @param {string|number} plotBreadth - Plot breadth value from dataMap.DIMENSION_WIDTH
   */
  async fillPlotBreadth(plotBreadth) {
    await this.actions.waitForVisibility(this.plotBreadthInput);
    await this.actions.fillInput(this.plotBreadthInput, String(plotBreadth), config.elementFillTimeout);
    console.log(`✅ Filled Plot Breadth: ${plotBreadth}`);
  }

  /**
   * Fill Entrance Width input field
   * @param {string|number} entranceWidth - Entrance width value from dataMap.ENTRANCE_WIDTH
   */
  async fillEntranceWidth(entranceWidth) {
    await this.actions.waitForVisibility(this.entranceWidthInput);
    await this.actions.fillInput(this.entranceWidthInput, String(entranceWidth), config.elementFillTimeout);
    console.log(`✅ Filled Entrance Width: ${entranceWidth}`);
  }

  /**
   * Fill Ceiling Height input field
   * @param {string|number} ceilingHeight - Ceiling height value from dataMap.CEILING_HEIGHT
   */
  async fillCeilingHeight(ceilingHeight) {
    await this.actions.waitForVisibility(this.ceilingHeightInput);
    await this.actions.fillInput(this.ceilingHeightInput, String(ceilingHeight), config.elementFillTimeout);
    console.log(`✅ Filled Ceiling Height: ${ceilingHeight}`);
  }

  /**
   * Check if Ceiling Height Unit dropdown is displayed
   * @returns {Promise<boolean>} - True if dropdown is visible
   */
  async isCeilingHeightUnitDropdownDisplayed() {
    return await this.actions.isVisibleWithRetry(this.ceilingHeightUnitDropdown, 'Ceiling Height Unit Dropdown');
  }

  /**
   * Select Ceiling Height Unit from dropdown based on dataMap.CEILING_MEASURE
   * @param {string|number} ceilingMeasureValue - Value from dataMap.CEILING_MEASURE (e.g., "1" for "ft.", "2" for "mt.", or "ft.", "mt.")
   */
  async selectCeilingHeightUnit(ceilingMeasureValue) {
    await this.actions.waitForVisibility(this.ceilingHeightUnitDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.ceilingHeightUnitDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(ceilingMeasureValue).trim();
    
    // Try to find and click the option
    const count = await this.ceilingHeightUnitDropdownOptions.count();
    let foundAndClicked = false;
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.ceilingHeightUnitDropdownOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected Ceiling Height Unit with exact value match: ${ceilingMeasureValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive)
    if (!foundAndClicked) {
      for (let i = 0; i < count; i++) {
        const option = this.ceilingHeightUnitDropdownOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected Ceiling Height Unit with text match: ${ceilingMeasureValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    // Close dropdown if needed
    if (foundAndClicked) {
      await this.page.waitForTimeout(300);
      await this.page.keyboard.press('Escape');
    } else {
      await this.page.keyboard.press('Escape');
      throw new Error(`No ceiling height unit option found matching value: ${ceilingMeasureValue}`);
    }
  }

  /**
   * Check if Entrance Width Unit dropdown is displayed
   * @returns {Promise<boolean>} - True if dropdown is visible
   */
  async isEntranceWidthUnitDropdownDisplayed() {
    return await this.actions.isVisibleWithRetry(this.entranceWidthUnitDropdown, 'Entrance Width Unit Dropdown');
  }

  /**
   * Select Entrance Width Unit from dropdown based on dataMap.ENTRANCE_MEASURE
   * @param {string|number} entranceMeasureValue - Value from dataMap.ENTRANCE_MEASURE (e.g., "1" for "ft.", "2" for "mt.", or "ft.", "mt.")
   */
  async selectEntranceWidthUnit(entranceMeasureValue) {
    await this.actions.waitForVisibility(this.entranceWidthUnitDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.entranceWidthUnitDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(entranceMeasureValue).trim();
    
    // Try to find and click the option
    const count = await this.entranceWidthUnitDropdownOptions.count();
    let foundAndClicked = false;
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.entranceWidthUnitDropdownOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected Entrance Width Unit with exact value match: ${entranceMeasureValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive)
    if (!foundAndClicked) {
      for (let i = 0; i < count; i++) {
        const option = this.entranceWidthUnitDropdownOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected Entrance Width Unit with text match: ${entranceMeasureValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    // Close dropdown if needed
    if (foundAndClicked) {
      await this.page.waitForTimeout(300);
      await this.page.keyboard.press('Escape');
    } else {
      await this.page.keyboard.press('Escape');
      throw new Error(`No entrance width unit option found matching value: ${entranceMeasureValue}`);
    }
  }

  /**
   * Select property on floor from dropdown
   * @param {string|number} floorValue - Floor value from dataMap.PROPERTY_ON_FLOOR (can be "B", "L", "G", 1, 2, 3, etc. or "Basement", "Lower Ground", "Ground", etc.)
   */
  async selectPropertyOnFloor(floorValue) {
    await this.actions.waitForVisibility(this.floorNumDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.floorNumDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(floorValue).trim();
    
    // Try to find and click the option
    const count = await this.floorNumDropdownOptions.count();
    let foundAndClicked = false;
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.floorNumDropdownOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected property on floor with exact value match: ${floorValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    if (!foundAndClicked) {
      for (let i = 0; i < count; i++) {
        const option = this.floorNumDropdownOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected property on floor with exact text match: ${floorValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No property on floor option found with exact match for value: ${floorValue}`);
    }
  }

  /**
   * Select multiple floor numbers from multi-select dropdown based on comma-separated values
   * @param {string} floorValues - Comma-separated values from dataMap.PROPERTY_OF_FLOOR (e.g., "1,2,3" or "G,1,2")
   */
  async selectMultiFloorNumbers(floorValues) {
    try {
      if (!floorValues || !floorValues.trim()) {
        console.log('PROPERTY_OF_FLOOR value is empty, skipping multi-floor selection');
        return;
      }

      // Scroll container once at the beginning
      await this.multiFloorNumDropdown.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500);

      // Split comma-separated values
      const floorsToSelect = floorValues.split(',').map(floor => floor.trim()).filter(floor => floor);
      
      if (floorsToSelect.length === 0) {
        console.log('No valid floor numbers found in PROPERTY_OF_FLOOR value');
        return;
      }

      console.log(`Selecting Multi Floor Numbers: ${floorsToSelect.join(', ')}`);

      // Click to open dropdown
      const dropdownContainer = this.multiFloorNumDropdown.locator('div.multiSelectInput_custom_input_wrapper__vv0yZ').first();
      await this.actions.waitForVisibility(dropdownContainer);
      await this.actions.clickElement(dropdownContainer);
      await this.page.waitForTimeout(500);

      // Wait for dropdown options to be visible
      await this.page.waitForTimeout(300);

      // Try to find dropdown options - check multiple possible selectors
      let dropdownOptions = null;
      const possibleSelectors = [
        'div[class*="multiSelectInput_dropdownList"] div.pageComponent',
        'div.selectInput_dropdownList__AuMXU div.pageComponent',
        'div.pageComponent[data-label*="FLOOR"]',
        'div.pageComponent[data-label*="VALUE"]'
      ];

      for (const selector of possibleSelectors) {
        try {
          const options = this.multiFloorNumDropdown.locator(selector);
          const count = await options.count();
          if (count > 0) {
            dropdownOptions = options;
            console.log(`Found dropdown options using selector: ${selector} (${count} options)`);
            break;
          }
        } catch (error) {
          continue;
        }
      }

      if (!dropdownOptions) {
        // Fallback: try to find any pageComponent within the dropdown
        dropdownOptions = this.multiFloorNumDropdown.locator('div.pageComponent').filter({ hasNotText: 'Your Floor No. (optional)' });
      }

      const count = await dropdownOptions.count();
      const selectedFloors = [];

      // Mapping for special floor names to their data-custominfo values
      const floorNameMapping = {
        'basement': 'B',
        'lower ground': 'L',
        'lowerground': 'L',
        'ground': 'G'
      };

      // For each floor to select
      for (const floorToSelect of floorsToSelect) {
        let foundAndSelected = false;
        const searchValue = String(floorToSelect).trim();
        const normalizedSearchValue = searchValue.toLowerCase().trim();
        
        // Get the mapped value if it's a special floor name
        const mappedValue = floorNameMapping[normalizedSearchValue];

        // Try to find and click the option
        for (let i = 0; i < count; i++) {
          const option = dropdownOptions.nth(i);
          try {
            // First, try to match by label text (since that's what user provides)
            const labelText = await option.locator('label').textContent().catch(() => null);
            if (labelText && labelText.trim().toLowerCase() === normalizedSearchValue) {
              // Check if already selected
              const isSelected = await option.evaluate((el) => {
                const checkbox = el.querySelector('input[type="checkbox"]');
                return checkbox && checkbox.checked;
              }).catch(() => false);

              if (!isSelected) {
                await option.evaluate((el) => {
                  const checkbox = el.querySelector('input[type="checkbox"]');
                  if (checkbox) checkbox.click();
                });
                selectedFloors.push(labelText.trim());
                foundAndSelected = true;
                await this.page.waitForTimeout(100);
                break;
              } else {
                console.log(`Floor "${labelText.trim()}" is already selected, skipping`);
                foundAndSelected = true;
                break;
              }
            }

            // If not found by label text, try to match by data-custominfo value
            const customInfo = await option.getAttribute('data-custominfo');
            if (customInfo) {
              try {
                const customInfoObj = JSON.parse(customInfo);
                const customValue = customInfoObj.custom_object && String(customInfoObj.custom_object.value);
                
                // Match by mapped value (for special names) or direct value match
                if (customValue && (customValue === searchValue || (mappedValue && customValue === mappedValue))) {
                  // Check if already selected
                  const isSelected = await option.evaluate((el) => {
                    const checkbox = el.querySelector('input[type="checkbox"]');
                    return checkbox && checkbox.checked;
                  }).catch(() => false);

                  if (!isSelected) {
                    await option.evaluate((el) => {
                      const checkbox = el.querySelector('input[type="checkbox"]');
                      if (checkbox) checkbox.click();
                    });
                    const displayText = await option.locator('label').textContent().catch(() => searchValue);
                    selectedFloors.push(displayText.trim());
                    foundAndSelected = true;
                    await this.page.waitForTimeout(100);
                    break;
                  } else {
                    const displayText = await option.locator('label').textContent().catch(() => searchValue);
                    console.log(`Floor "${displayText.trim()}" is already selected, skipping`);
                    foundAndSelected = true;
                    break;
                  }
                }
              } catch (parseError) {
                continue;
              }
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Floor number "${floorToSelect}" not found in multi-floor dropdown`);
        }
      }

      // Click outside or press Escape to close dropdown (if needed)
      try {
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(200);
      } catch (error) {
        // Ignore if Escape doesn't work
      }

      if (selectedFloors.length > 0) {
        console.log(`✅ Selected Multi Floor Numbers: ${selectedFloors.join(', ')}`);
      } else {
        console.log('No new floor numbers were selected');
      }
    } catch (error) {
      console.log(`⚠️ Error selecting multi-floor numbers: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Builder Floor Type from radio buttons based on value from dataMap.BUILDER_FLOOR
   * @param {string|number} floorTypeValue - Value from dataMap.BUILDER_FLOOR (1 for "Single Floor", 2 for "Duplex", 3 for "Triplex", or text)
   */
  async selectBuilderFloorType(floorTypeValue) {
    await this.actions.waitForVisibility(this.builderFloorTypeInput);
    const count = await this.builderFloorTypeOptions.count();

    // Normalize the search value
    let searchValue = String(floorTypeValue).trim();

    // Convert text to numeric value if needed
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'SINGLE FLOOR' || upperValue === 'SINGLE' || upperValue === '1') {
      searchValue = '1';
    } else if (upperValue === 'DUPLEX' || upperValue === '2') {
      searchValue = '2';
    } else if (upperValue === 'TRIPLEX' || upperValue === '3') {
      searchValue = '3';
    }

    // First, try to match by id (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.builderFloorTypeOptions.nth(i);
      try {
        const optionId = await option.getAttribute('id');
        if (optionId === searchValue) {
          await this.actions.clickElement(option);
          const text = await option.locator('span').textContent();
          console.log(`✅ Selected builder floor type with exact ID match: ${floorTypeValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }

    // If not found by id, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.builderFloorTypeOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected builder floor type with text match: ${floorTypeValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }

    throw new Error(`No builder floor type option found matching value: ${floorTypeValue}`);
  }

  /**
   * Check if Property Availability input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isPropertyAvailabilityDisplayed() {
    return await this.actions.isVisibleWithRetry(this.propertyAvailabilityInput, 'Property Availability');
  }

  /**
   * Click property availability option based on value or text from dataMap.AVAILABILITY_STATUS
   * Uses exact matching only
   * @param {string|number} availabilityValue - Value from dataMap.AVAILABILITY_STATUS (e.g., "I", "5", "Ready to move", "Under construction")
   */
  async clickPropertyAvailability(availabilityValue) {
    await this.actions.waitForVisibility(this.propertyAvailabilityInput);
    const count = await this.propertyAvailabilityOptions.count();
    
    // Convert availabilityValue to string for comparison (in case it comes as number)
    const searchValue = String(availabilityValue).trim();
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.propertyAvailabilityOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Clicked property availability with exact value match: ${availabilityValue} (${text.trim()})`);
            return;
          }
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.propertyAvailabilityOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim() === searchValue) {
          await this.actions.clickElement(option);
          console.log(`✅ Clicked property availability with exact text match: ${availabilityValue} (${text.trim()})`);
          return;
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    throw new Error(`No property availability option found with exact match for value: ${availabilityValue}`);
  }

  /**
   * Check if Age of Property input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAgeOfPropertyDisplayed() {
    return await this.actions.isVisibleWithRetry(this.ageInput, 'Age of Property');
  }

  /**
   * Click age of property option based on value or text from dataMap.AGE_OF_PROPERTY
   * Uses exact matching only
   * @param {string|number} ageValue - Value from dataMap.AGE_OF_PROPERTY (e.g., 1, 2, 3, 6, "0-1 years", "1-5 years", etc.)
   */
  async clickAgeOfProperty(ageValue) {
    await this.actions.waitForVisibility(this.ageInput);
    const count = await this.ageOptions.count();
    
    // Convert ageValue to string for comparison (in case it comes as number)
    const searchValue = String(ageValue).trim();
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.ageOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Clicked age of property with exact value match: ${ageValue} (${text.trim()})`);
            return;
          }
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.ageOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim() === searchValue) {
          await this.actions.clickElement(option);
          console.log(`✅ Clicked age of property with exact text match: ${ageValue} (${text.trim()})`);
          return;
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    throw new Error(`No age of property option found with exact match for value: ${ageValue}`);
  }

  /**
   * Check if Possession dropdown is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isPossessionDropdownDisplayed() {
    return await this.actions.isVisibleWithRetry(this.availabilityDropdown, 'Possession Dropdown');
  }

  /**
   * Select possession by from dropdown based on value or text from dataMap.POSSESION_BY
   * Uses exact matching only
   * @param {string|number} possessionValue - Value from dataMap.POSSESION_BY (e.g., "Q", "H", 2026, 2027, "Within 3 Months", "By 2026", etc.)
   */
  async selectPossessionBy(possessionValue) {
    await this.actions.waitForVisibility(this.availabilityDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.availabilityDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(possessionValue).trim();
    
    // Try to find and click the option
    const count = await this.availabilityDropdownOptions.count();
    let foundAndClicked = false;
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.availabilityDropdownOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected possession by with exact value match: ${possessionValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    if (!foundAndClicked) {
      for (let i = 0; i < count; i++) {
        const option = this.availabilityDropdownOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === searchValue) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected possession by with exact text match: ${possessionValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No possession by option found with exact match for value: ${possessionValue}`);
    }
    await this.page.waitForTimeout(500); // Small wait after selection
  }

  /**
   * Check if Located Inside Dropdown is displayed
   * @returns {Promise<boolean>} - True if dropdown is displayed
   */
  async isLocatedInsideDropdownDisplayed() {
    return await this.actions.isVisibleWithRetry(this.locatedInsideDropdown, 'Located Inside Dropdown');
  }

  /**
   * Select Located Inside from dropdown based on value from dataMap.LOCATED_INSIDE
   * @param {string} locatedInsideValue - Value from dataMap.LOCATED_INSIDE (e.g., "IT Park", "Business Park", "other")
   */
  async selectLocatedInside(locatedInsideValue) {
    await this.actions.waitForVisibility(this.locatedInsideDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.locatedInsideDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(locatedInsideValue).trim();
    
    // Try to find and click the option
    const count = await this.locatedInsideDropdownOptions.count();
    let foundAndClicked = false;
    
    // Match by text content (case-insensitive match)
    for (let i = 0; i < count; i++) {
      const option = this.locatedInsideDropdownOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected Located Inside with text match: ${locatedInsideValue} (${text.trim()})`);
          foundAndClicked = true;
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No Located Inside option found matching value: ${locatedInsideValue}`);
    }
    await this.page.waitForTimeout(300); // Small wait after selection
  }

  /**
   * Check if Zone Type Dropdown is displayed
   * @returns {Promise<boolean>} - True if dropdown is displayed
   */
  async isZoneTypeDropdownDisplayed() {
    return await this.actions.isVisibleWithRetry(this.zoneTypeDropdown, 'Zone Type Dropdown');
  }

  /**
   * Select Zone Type from dropdown based on value from dataMap.ZONE_TYPE
   * @param {string} zoneTypeValue - Value from dataMap.ZONE_TYPE (e.g., "Industrial", "Commercial", "Residential", etc.)
   */
  async selectZoneType(zoneTypeValue) {
    await this.actions.waitForVisibility(this.zoneTypeDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.zoneTypeDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(zoneTypeValue).trim();
    
    // Try to find and click the option
    const count = await this.zoneTypeDropdownOptions.count();
    let foundAndClicked = false;
    
    // Match by text content (case-insensitive match)
    for (let i = 0; i < count; i++) {
      const option = this.zoneTypeDropdownOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected Zone Type with text match: ${zoneTypeValue} (${text.trim()})`);
          foundAndClicked = true;
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No Zone Type option found matching value: ${zoneTypeValue}`);
    }
    await this.page.waitForTimeout(300); // Small wait after selection
  }

  /**
   * Check if Availability Month dropdown is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAvailabilityMonthDropdownDisplayed() {
    return await this.actions.isVisibleWithRetry(this.availabilityMonthDropdown, 'Availability Month Dropdown');
  }

  /**
   * Select availability month from dropdown based on value or text from dataMap.POSSESION_BY_MONTH
   * Uses exact matching only
   * @param {string|number} monthValue - Month value from dataMap.POSSESION_BY_MONTH (e.g., 1, 2, 3, etc. or "January", "February", etc.)
   */
  async selectAvailabilityMonth(monthValue) {
    await this.actions.waitForVisibility(this.availabilityMonthDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.availabilityMonthDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(monthValue).trim();
    
    // Try to find and click the option
    const count = await this.availabilityMonthDropdownOptions.count();
    let foundAndClicked = false;
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.availabilityMonthDropdownOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected availability month with exact value match: ${monthValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    if (!foundAndClicked) {
      for (let i = 0; i < count; i++) {
        const option = this.availabilityMonthDropdownOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === searchValue) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected availability month with exact text match: ${monthValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No availability month option found with exact match for value: ${monthValue}`);
    }
    await this.page.waitForTimeout(500); // Small wait after selection
  }

  /**
   * Check if Ownership input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isOwnershipDisplayed() {
    return await this.actions.isVisibleWithRetry(this.ownershipInput, 'Ownership');
  }

  /**
   * Click ownership option based on value or text from dataMap.OWNERSHIP
   * Uses exact matching only
   * @param {string|number} ownershipValue - Value from dataMap.OWNERSHIP (e.g., 1, 2, 3, 4, "Freehold", "Leasehold", etc.)
   */
  async clickOwnership(ownershipValue) {
    await this.actions.waitForVisibility(this.ownershipInput);
    const count = await this.ownershipOptions.count();
    
    // Convert ownershipValue to string for comparison (in case it comes as number)
    const searchValue = String(ownershipValue).trim();
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.ownershipOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Clicked ownership with exact value match: ${ownershipValue} (${text.trim()})`);
            return;
          }
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.ownershipOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim() === searchValue) {
          await this.actions.clickElement(option);
          console.log(`✅ Clicked ownership with exact text match: ${ownershipValue} (${text.trim()})`);
          return;
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    throw new Error(`No ownership option found with exact match for value: ${ownershipValue}`);
  }

  /**
   * Check if Price input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isPriceInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.priceInput, 'Price Input');
  }

  /**
   * Fill price input field
   * @param {string|number} priceValue - Price value from dataMap.PRICE_DETAILS
   */
  async fillPrice(priceValue) {
    await this.actions.waitForVisibility(this.priceInput);
    await this.actions.fillInput(this.priceInput, String(priceValue), config.elementFillTimeout);
    console.log(`✅ Filled Price: ${priceValue}`);
  }

  /**
   * Check if Inclusive Price checkbox is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isInclusiveCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.inclusiveCheckbox, 'Inclusive Price Checkbox');
  }

  /**
   * Click the All Inclusive Price checkbox
   */
  async clickInclusiveCheckbox() {
    await this.actions.waitForVisibility(this.inclusiveCheckbox);
    await this.actions.clickElement(this.inclusiveCheckbox);
    console.log(`✅ Clicked All Inclusive Price checkbox`);
  }

  /**
   * Check if Tax and Govt. Charges checkbox is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isTaxGovtChargesCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.taxGovtChargesCheckbox, 'Tax and Govt. Charges Checkbox');
  }

  /**
   * Click the Tax and Govt. charges excluded checkbox
   */
  async clickTaxGovtChargesCheckbox() {
    await this.actions.waitForVisibility(this.taxGovtChargesCheckbox);
    await this.actions.clickElement(this.taxGovtChargesCheckbox);
    console.log(`✅ Clicked Tax and Govt. charges excluded checkbox`);
  }

  /**
   * Check if Main Road Facing checkbox is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isMainRoadFacingCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.mainRoadFacingCheckbox, 'Main Road Facing Checkbox');
  }

  /**
   * Click the Main Road Facing checkbox
   */
  async clickMainRoadFacingCheckbox() {
    await this.actions.waitForVisibility(this.mainRoadFacingCheckbox);
    const checkbox = this.mainRoadFacingCheckbox.locator('input[type="checkbox"]').first();
    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      await this.actions.clickElement(this.mainRoadFacingCheckbox);
      console.log('✅ Clicked Main Road Facing checkbox');
    } else {
      console.log('Main Road Facing checkbox is already checked');
    }
    await this.page.waitForTimeout(300);
  }

  /**
   * Check if Price Negotiable checkbox is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isNegotiableCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.negotiableCheckbox, 'Price Negotiable Checkbox');
  }

  /**
   * Click the Price Negotiable checkbox
   */
  async clickNegotiableCheckbox() {
    await this.actions.waitForVisibility(this.negotiableCheckbox);
    await this.actions.clickElement(this.negotiableCheckbox);
    console.log(`✅ Clicked Price Negotiable checkbox`);
  }

  /**
   * Check if Electricity & Water charges excluded checkbox is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isElectricityWaterChargesCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.electricityWaterChargesCheckbox, 'Electricity & Water charges excluded Checkbox');
  }

  /**
   * Click the Electricity & Water charges excluded checkbox
   */
  async clickElectricityWaterChargesCheckbox() {
    await this.actions.waitForVisibility(this.electricityWaterChargesCheckbox);
    await this.actions.clickElement(this.electricityWaterChargesCheckbox);
    console.log(`✅ Clicked Electricity & Water charges excluded checkbox`);
  }

  /**
   * Check if Attached Bathroom checkbox is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAttachedBathroomCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.attachedBathroomCheckbox, 'Attached Bathroom Checkbox');
  }

  /**
   * Click the Attached Bathroom checkbox
   */
  async clickAttachedBathroomCheckbox() {
    await this.actions.waitForVisibility(this.attachedBathroomCheckbox);
    await this.actions.clickElement(this.attachedBathroomCheckbox);
    console.log(`✅ Clicked Attached Bathroom checkbox`);
  }

  /**
   * Check if Attached Balcony checkbox is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAttachedBalconyCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.attachedBalconyCheckbox, 'Attached Balcony Checkbox');
  }

  /**
   * Click the Attached Balcony checkbox
   */
  async clickAttachedBalconyCheckbox() {
    await this.actions.waitForVisibility(this.attachedBalconyCheckbox);
    await this.actions.clickElement(this.attachedBalconyCheckbox);
    console.log(`✅ Clicked Attached Balcony checkbox`);
  }

  /**
   * Check if Students checkbox is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isStudentsCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.studentsCheckbox, 'Students Checkbox');
  }

  /**
   * Click the Students checkbox
   */
  async clickStudentsCheckbox() {
    await this.actions.waitForVisibility(this.studentsCheckbox);
    await this.actions.clickElement(this.studentsCheckbox);
    console.log(`✅ Clicked Students checkbox`);
  }

  /**
   * Check if Working Professionals checkbox is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isWorkingProfessionalsCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.workingProfessionalsCheckbox, 'Working Professionals Checkbox');
  }

  /**
   * Click the Working Professionals checkbox
   */
  async clickWorkingProfessionalsCheckbox() {
    await this.actions.waitForVisibility(this.workingProfessionalsCheckbox);
    await this.actions.clickElement(this.workingProfessionalsCheckbox);
    console.log(`✅ Clicked Working Professionals checkbox`);
  }

  /**
   * Check if Pet Friendly checkbox is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isPetFriendlyCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.petFriendlyCheckbox, 'Pet Friendly Checkbox');
  }

  /**
   * Click the Pet Friendly checkbox
   */
  async clickPetFriendlyCheckbox() {
    await this.actions.waitForVisibility(this.petFriendlyCheckbox);
    await this.actions.clickElement(this.petFriendlyCheckbox);
    console.log(`✅ Clicked Pet Friendly checkbox`);
  }

  /**
   * Check if Add more pricing details link is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAddMorePricingDetailsDisplayed() {
    return await this.actions.isVisibleWithRetry(this.addMorePricingDetailsLink, 'Add more pricing details');
  }

  /**
   * Click the Add more pricing details link
   */
  async clickAddMorePricingDetails() {
    await this.actions.waitForVisibility(this.addMorePricingDetailsLink);
    await this.actions.clickElement(this.addMorePricingDetailsLink);
    console.log(`✅ Clicked Add more pricing details link`);
  }

  /**
   * Check if Maintenance input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isMaintenanceInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.maintenanceInput, 'Maintenance Input');
  }

  /**
   * Fill maintenance input field
   * @param {string|number} maintenanceValue - Maintenance value from dataMap.MAINTENANCE
   */
  async fillMaintenance(maintenanceValue) {
    await this.actions.waitForVisibility(this.maintenanceInput);
    await this.actions.fillInput(this.maintenanceInput, String(maintenanceValue), config.elementFillTimeout);
    console.log(`✅ Filled Maintenance: ${maintenanceValue}`);
  }

  /**
   * Check if Maintenance dropdown is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isMaintenanceDropdownDisplayed() {
    return await this.actions.isVisibleWithRetry(this.maintenanceDropdown, 'Maintenance Dropdown');
  }

  /**
   * Select maintenance timeline from dropdown based on text from dataMap.MAINTENANCE_TIMELINE
   * Uses exact matching only
   * @param {string} timelineValue - Timeline value from dataMap.MAINTENANCE_TIMELINE (e.g., "Monthly", "Annually", "One Time", "Per Unit/Monthly")
   */
  async selectMaintenanceTimeline(timelineValue) {
    await this.actions.waitForVisibility(this.maintenanceDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.maintenanceDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(timelineValue).trim();
    
    // Try to find and click the option
    const count = await this.maintenanceDropdownOptions.count();
    let foundAndClicked = false;
    
    // Match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.maintenanceDropdownOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim() === searchValue) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected maintenance timeline with exact text match: ${timelineValue} (${text.trim()})`);
          foundAndClicked = true;
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No maintenance timeline option found with exact match for value: ${timelineValue}`);
    }
    await this.page.waitForTimeout(500); // Small wait after selection
  }

  /**
   * Check if Booking Amount input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isBookingAmountInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.bookingAmountInput, 'Booking Amount Input');
  }

  /**
   * Fill booking amount input field
   * @param {string|number} bookingAmount - Booking amount value from dataMap.BOOKING_AMOUNT
   */
  async fillBookingAmount(bookingAmount) {
    await this.actions.waitForVisibility(this.bookingAmountInput);
    await this.actions.fillInput(this.bookingAmountInput, String(bookingAmount), config.elementFillTimeout);
    console.log(`✅ Filled Booking Amount: ${bookingAmount}`);
  }

  /**
   * Check if Annual Dues input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAnnualDuesInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.annualDuesInput, 'Annual Dues Input');
  }

  /**
   * Fill annual dues input field
   * @param {string|number} annualDues - Annual dues value from dataMap.ANNUAL_DUES
   */
  async fillAnnualDues(annualDues) {
    await this.actions.waitForVisibility(this.annualDuesInput);
    await this.actions.fillInput(this.annualDuesInput, String(annualDues), config.elementFillTimeout);
    console.log(`✅ Filled Annual Dues: ${annualDues}`);
  }

  /**
   * Check if Membership input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isMembershipInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.membershipInput, 'Membership Input');
  }

  /**
   * Fill membership charge input field
   * @param {string|number} membershipCharge - Membership charge value from dataMap.MEMBERSHIP_CHARGES
   */
  async fillMembershipCharge(membershipCharge) {
    await this.actions.waitForVisibility(this.membershipInput);
    await this.actions.fillInput(this.membershipInput, String(membershipCharge), config.elementFillTimeout);
    console.log(`✅ Filled Membership Charge: ${membershipCharge}`);
  }

  /**
   * Check if Expected Rental input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isExpectedRentalInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.expectedRentalInput, 'Expected Rental Input');
  }

  /**
   * Fill expected rental input field
   * @param {string|number} expectedRental - Expected rental value from dataMap.EXPECTED_RENTAL
   */
  async fillExpectedRental(expectedRental) {
    await this.actions.waitForVisibility(this.expectedRentalInput);
    await this.actions.fillInput(this.expectedRentalInput, String(expectedRental), config.elementFillTimeout);
    console.log(`✅ Filled Expected Rental: ${expectedRental}`);
  }

  /**
   * Check if Agreement Type widget is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAgreementTypeWidgetDisplayed() {
    return await this.actions.isVisibleWithRetry(this.agreementTypeWidget, 'Agreement Type Widget');
  }

  /**
   * Click the Agreement Type widget
   */
  async clickAgreementTypeWidget() {
    await this.actions.waitForVisibility(this.agreementTypeWidget);
    await this.actions.clickElement(this.agreementTypeWidget);
    console.log(`✅ Clicked Agreement Type widget`);
  }

  /**
   * Check if Post & Continue button is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isPostAndContinueButtonDisplayed() {
    return await this.actions.isVisibleWithRetry(this.postAndContinueButton, 'Post & Continue Button');
  }

  /**
   * Click the Post & Continue button
   */
  async clickPostAndContinueButton() {
    await this.actions.waitForVisibility(this.postAndContinueButton);
    await this.actions.clickElement(this.postAndContinueButton);
    console.log(`✅ Clicked Post & Continue button`);
  }

  /**
   * Check if Description textarea is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isDescriptionTextareaDisplayed() {
    return await this.actions.isVisibleWithRetry(this.descriptionTextarea, 'Description Textarea');
  }

  /**
   * Fill description textarea field
   * @param {string} description - Description text from dataMap.ABOUT_PROPERTY
   */
  async fillDescription(description) {
    await this.actions.waitForVisibility(this.descriptionTextarea);
    await this.actions.fillInput(this.descriptionTextarea, String(description), config.elementFillTimeout);
    console.log(`✅ Filled Description: ${description.substring(0, 50)}...`);
  }

  /**
   * Check if Skip Description link is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isSkipDescriptionLinkDisplayed() {
    return await this.actions.isVisibleWithRetry(this.skipDescriptionLink, 'Skip Description Link');
  }

  /**
   * Click the Skip Description link
   */
  async clickSkipDescriptionLink() {
    await this.actions.waitForVisibility(this.skipDescriptionLink);
    await this.actions.clickElement(this.skipDescriptionLink);
    console.log(`✅ Clicked Skip Description link`);
  }

  /**
   * Check if Add one video of property text is displayed (to verify About Property form is displayed)
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAddVideoTextDisplayed() {
    return await this.actions.isVisibleWithRetry(this.addVideoText, 'Add one video of property');
  }

  /**
   * Check if Add amenities/unique features text is displayed (to verify Amenities form is displayed)
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAddAmenitiesTextDisplayed() {
    return await this.actions.isVisibleWithRetry(this.addAmenitiesText, 'Add amenities/unique features');
  }

  /**
   * Check if USP form is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isUspFormVisible() {
    return await this.actions.isVisibleWithRetry(this.uspFormText, 'USP Form');
  }

  /**
   * Check if listing success page is displayed
   * Retries every 500ms for a maximum of 5000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isListingSuccessPageVisible() {
    return await this.actions.isVisibleWithRetry(this.listingSuccessHeading, 'Listing Success Page');
  }

  /**
   * Select Feature 1 from dropdown
   * Uses exact matching only
   * @param {string} featureValue - Feature value from dataMap.FEATURE_ONE (e.g., "North Facing", "Private Garden", etc.)
   */
  async selectFeatureOne(featureValue) {
    await this.actions.waitForVisibility(this.featureOneDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.featureOneDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(featureValue).trim();
    
    // Try to find and click the option
    const count = await this.featureOneDropdownOptions.count();
    let foundAndClicked = false;
    
    // Match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.featureOneDropdownOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim() === searchValue) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected Feature 1 with exact text match: ${featureValue} (${text.trim()})`);
          foundAndClicked = true;
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No Feature 1 option found with exact match for value: ${featureValue}`);
    }
  }

  /**
   * Select Feature 2 from dropdown
   * Uses exact matching only
   * @param {string} featureValue - Feature value from dataMap.FEATURE_TWO (e.g., "North Facing", "Private Garden", etc.)
   */
  async selectFeatureTwo(featureValue) {
    await this.actions.waitForVisibility(this.featureTwoDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.featureTwoDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(featureValue).trim();
    
    // Try to find and click the option
    const count = await this.featureTwoDropdownOptions.count();
    let foundAndClicked = false;
    
    // Match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.featureTwoDropdownOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim() === searchValue) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected Feature 2 with exact text match: ${featureValue} (${text.trim()})`);
          foundAndClicked = true;
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No Feature 2 option found with exact match for value: ${featureValue}`);
    }
  }

  /**
   * Select Feature 3 from dropdown
   * Uses exact matching only
   * @param {string} featureValue - Feature value from dataMap.FEATURE_THREE (e.g., "North Facing", "Private Garden", etc.)
   */
  async selectFeatureThree(featureValue) {
    await this.actions.waitForVisibility(this.featureThreeDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.featureThreeDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(featureValue).trim();
    
    // Try to find and click the option
    const count = await this.featureThreeDropdownOptions.count();
    let foundAndClicked = false;
    
    // Match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.featureThreeDropdownOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim() === searchValue) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected Feature 3 with exact text match: ${featureValue} (${text.trim()})`);
          foundAndClicked = true;
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No Feature 3 option found with exact match for value: ${featureValue}`);
    }
  }

  /**
   * Select Feature 4 from dropdown
   * Uses exact matching only
   * @param {string} featureValue - Feature value from dataMap.FEATURE_FOUR (e.g., "North Facing", "Private Garden", etc.)
   */
  async selectFeatureFour(featureValue) {
    await this.actions.waitForVisibility(this.featureFourDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.featureFourDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(featureValue).trim();
    
    // Try to find and click the option
    const count = await this.featureFourDropdownOptions.count();
    let foundAndClicked = false;
    
    // Match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.featureFourDropdownOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim() === searchValue) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected Feature 4 with exact text match: ${featureValue} (${text.trim()})`);
          foundAndClicked = true;
          break;
        }
      } catch (error) {
        continue;
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No Feature 4 option found with exact match for value: ${featureValue}`);
    }
  }

  /**
   * Check if Additional Rooms input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAdditionalRoomsInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.additionalRoomsInput, 'Additional Rooms Input');
  }

  /**
   * Select additional rooms from comma-separated values in dataMap.OTHER_ROOMS
   * Only selects options that are not already selected
   * Uses exact matching only
   * @param {string} roomsValue - Comma-separated room names from dataMap.OTHER_ROOMS (e.g., "Pooja Room,Study Room,Servant Room")
   */
  async selectAdditionalRooms(roomsValue) {
    await this.actions.waitForVisibility(this.additionalRoomsInput);
    
    // Split comma-separated values and trim each
    const roomsToSelect = roomsValue.split(',').map(room => room.trim()).filter(room => room !== '');
    
    if (roomsToSelect.length === 0) {
      console.log('No rooms to select');
      return;
    }
    
    const count = await this.additionalRoomsOptions.count();
    const selectedRooms = [];
    
    // For each room to select
    for (const roomToSelect of roomsToSelect) {
      let foundAndSelected = false;
      
      // Try to find and click the option
      for (let i = 0; i < count; i++) {
        const option = this.additionalRoomsOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === roomToSelect) {
            // Check if already selected (has active class or checked attribute)
            const isSelected = await option.evaluate((el) => {
              return el.classList.contains('active') || 
                     el.classList.contains('radioInput_active__2BRQm') ||
                     el.getAttribute('aria-checked') === 'true';
            }).catch(() => false);
            
            if (!isSelected) {
              await this.actions.clickElement(option);
              console.log(`✅ Selected additional room: ${roomToSelect}`);
              selectedRooms.push(roomToSelect);
              foundAndSelected = true;
            } else {
              console.log(`ℹ️ Additional room already selected, skipping: ${roomToSelect}`);
              selectedRooms.push(roomToSelect);
              foundAndSelected = true;
            }
            break;
          }
        } catch (error) {
          continue;
        }
      }
      
      if (!foundAndSelected) {
        console.log(`⚠️ Could not find additional room option: ${roomToSelect}`);
      }
    }
    
    if (selectedRooms.length > 0) {
      console.log(`✅ Selected additional rooms: ${selectedRooms.join(', ')}`);
    }
  }

  /**
   * Check if Furnish input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isFurnishInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.furnishInput, 'Furnish Input');
  }

  /**
   * Click furnishing option based on value or text from dataMap.FURNISHING
   * Uses exact matching only
   * @param {string|number} furnishValue - Value from dataMap.FURNISHING (e.g., 1, 2, 4, "Furnished", "Semi-furnished", "Un-furnished")
   */
  async clickFurnishing(furnishValue) {
    await this.actions.waitForVisibility(this.furnishInput);
    const count = await this.furnishOptions.count();
    
    // Convert furnishValue to string for comparison (in case it comes as number)
    const searchValue = String(furnishValue).trim();
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.furnishOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Clicked furnishing with exact value match: ${furnishValue} (${text.trim()})`);
            return;
          }
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.furnishOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim() === searchValue) {
          await this.actions.clickElement(option);
          console.log(`✅ Clicked furnishing with exact text match: ${furnishValue} (${text.trim()})`);
          return;
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    throw new Error(`No furnishing option found with exact match for value: ${furnishValue}`);
  }

  /**
   * Check if Furnishing Details widget is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isFurnishingDetailsWidgetDisplayed() {
    return await this.actions.isVisibleWithRetry(this.furnishingDetailsWidget, 'Furnishing Details Widget');
  }

  /**
   * Click the plus button for a counter furnishing item (Light, Fans, AC, TV, Beds, Wardrobe, Geyser)
   * @param {string} itemName - Name of the furnishing item (e.g., "Light", "Fans", "AC")
   * @param {number} count - Number of times to click the plus button
   */
  async clickFurnishingCounterPlus(itemName, count) {
    // Map item names to their input IDs
    const itemIdMap = {
      'Light': 'furnishing_Light-input',
      'Fans': 'furnishing_Fan-input',
      'AC': 'furnishing_Ac-input',
      'TV': 'furnishing_Tv-input',
      'Beds': 'furnishing_Bed-input',
      'Wardrobe': 'furnishing_Ward-input',
      'Geyser': 'furnishing_Gey-input'
    };

    const itemId = itemIdMap[itemName];
    if (!itemId) {
      throw new Error(`Unknown counter furnishing item: ${itemName}`);
    }

    const itemContainer = this.page.locator(`#${itemId}`);
    const plusButton = itemContainer.locator('span.caption_subdued_large i.iconS_PPFDesk_16.icon_plusIcon').first();
    
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(itemContainer, `${itemName} container`);
    if (!isVisible) {
      // Only scroll if not visible
      await itemContainer.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    // Ensure plus button is ready
    await plusButton.waitFor({ state: 'attached', timeout: 3000 });
    
    // Scroll button into view with block center to avoid overlays
    await plusButton.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await this.page.waitForTimeout(300); // Wait for any overlays to settle
    
    for (let i = 0; i < count; i++) {
      try {
        // Try normal click first
        await plusButton.click({ timeout: 3000, force: false });
      } catch (error) {
        // If intercepted, try force click
        try {
          await plusButton.click({ timeout: 2000, force: true });
        } catch (forceError) {
          // Last resort: JavaScript click
          await plusButton.evaluate((el) => el.click());
        }
      }
      await this.page.waitForTimeout(150); // Small wait between clicks
    }
    
    console.log(`✅ Clicked + button ${count} times for ${itemName}`);
  }

  /**
   * Click the plus button for Private Washrooms counter
   * @param {number} count - Number of times to click the plus button
   */
  async clickPrivateWashroomsCounterPlus(count) {
    const plusButton = this.privateWashroomsCounter.locator('span.caption_subdued_large i.iconS_PPF_20.icon_plusIcon').first();
    
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(this.privateWashroomsCounter, 'Private Washrooms counter');
    if (!isVisible) {
      await this.privateWashroomsCounter.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    // Ensure plus button is ready
    await plusButton.waitFor({ state: 'attached', timeout: 3000 });
    
    // Scroll button into view with block center to avoid overlays
    await plusButton.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await this.page.waitForTimeout(300);
    
    for (let i = 0; i < count; i++) {
      try {
        await plusButton.click({ timeout: 3000, force: false });
      } catch (error) {
        try {
          await plusButton.click({ timeout: 2000, force: true });
        } catch (forceError) {
          try {
            await plusButton.evaluate((el) => el.click());
          } catch (jsClickError) {
            console.log(`⚠️ Failed to click + button for Private Washrooms on attempt ${i + 1}: ${jsClickError.message}, continuing`);
            continue;
          }
        }
      }
      await this.page.waitForTimeout(150);
    }
    console.log(`✅ Clicked + button ${count} times for Private Washrooms`);
  }

  /**
   * Click the plus button for Shared Washrooms counter
   * @param {number} count - Number of times to click the plus button
   */
  async clickSharedWashroomsCounterPlus(count) {
    const plusButton = this.sharedWashroomsCounter.locator('span.caption_subdued_large i.iconS_PPF_20.icon_plusIcon').first();
    
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(this.sharedWashroomsCounter, 'Shared Washrooms counter');
    if (!isVisible) {
      await this.sharedWashroomsCounter.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    // Ensure plus button is ready
    await plusButton.waitFor({ state: 'attached', timeout: 3000 });
    
    // Scroll button into view with block center to avoid overlays
    await plusButton.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await this.page.waitForTimeout(300);
    
    for (let i = 0; i < count; i++) {
      try {
        await plusButton.click({ timeout: 3000, force: false });
      } catch (error) {
        try {
          await plusButton.click({ timeout: 2000, force: true });
        } catch (forceError) {
          try {
            await plusButton.evaluate((el) => el.click());
          } catch (jsClickError) {
            console.log(`⚠️ Failed to click + button for Shared Washrooms on attempt ${i + 1}: ${jsClickError.message}, continuing`);
            continue;
          }
        }
      }
      await this.page.waitForTimeout(150);
    }
    console.log(`✅ Clicked + button ${count} times for Shared Washrooms`);
  }

  /**
   * Click the plus button for Passenger Lifts counter
   * @param {number} count - Number of times to click the plus button
   */
  async clickPassengerLiftsCounterPlus(count) {
    const plusButton = this.passengerLiftsCounter.locator('span.caption_subdued_large i.iconS_PPFDesk_16.icon_plusIcon').first();
    
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(this.passengerLiftsCounter, 'Passenger Lifts counter');
    if (!isVisible) {
      await this.passengerLiftsCounter.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    // Ensure plus button is ready
    await plusButton.waitFor({ state: 'attached', timeout: 3000 });
    
    // Scroll button into view with block center to avoid overlays
    await plusButton.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await this.page.waitForTimeout(300);
    
    for (let i = 0; i < count; i++) {
      try {
        await plusButton.click({ timeout: 3000, force: false });
      } catch (error) {
        try {
          await plusButton.click({ timeout: 2000, force: true });
        } catch (forceError) {
          try {
            await plusButton.evaluate((el) => el.click());
          } catch (jsClickError) {
            console.log(`⚠️ Failed to click + button for Passenger Lifts on attempt ${i + 1}: ${jsClickError.message}, continuing`);
            continue;
          }
        }
      }
      await this.page.waitForTimeout(150);
    }
    console.log(`✅ Clicked + button ${count} times for Passenger Lifts`);
  }

  /**
   * Click the plus button for Service Lifts counter
   * @param {number} count - Number of times to click the plus button
   */
  async clickServiceLiftsCounterPlus(count) {
    const plusButton = this.serviceLiftsCounter.locator('span.caption_subdued_large i.iconS_PPFDesk_16.icon_plusIcon').first();
    
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(this.serviceLiftsCounter, 'Service Lifts counter');
    if (!isVisible) {
      await this.serviceLiftsCounter.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    // Ensure plus button is ready
    await plusButton.waitFor({ state: 'attached', timeout: 3000 });
    
    // Scroll button into view with block center to avoid overlays
    await plusButton.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await this.page.waitForTimeout(300);
    
    for (let i = 0; i < count; i++) {
      try {
        await plusButton.click({ timeout: 3000, force: false });
      } catch (error) {
        try {
          await plusButton.click({ timeout: 2000, force: true });
        } catch (forceError) {
          try {
            await plusButton.evaluate((el) => el.click());
          } catch (jsClickError) {
            console.log(`⚠️ Failed to click + button for Service Lifts on attempt ${i + 1}: ${jsClickError.message}, continuing`);
            continue;
          }
        }
      }
      await this.page.waitForTimeout(150);
    }
    console.log(`✅ Clicked + button ${count} times for Service Lifts`);
  }

  /**
   * Click checkbox for a furnishing item (Sofa, Washing Machine, etc.)
   * @param {string} itemName - Name of the furnishing item
   */
  async clickFurnishingCheckbox(itemName) {
    // Map item names to their input IDs
    const itemIdMap = {
      'Sofa': 'furnishing_Sofa-input',
      'Washing Machine': 'furnishing_Washmchn-input',
      'Stove': 'furnishing_Stv-input',
      'Fridge': 'furnishing_Ref-input',
      'Water Purifier': 'furnishing_Wtrpurfr-input',
      'Microwave': 'furnishing_Microwave-input',
      'Modular Kitchen': 'furnishing_Kit-input',
      'Chimney': 'furnishing_Chmny-input',
      'Dinning Table': 'furnishing_Dinngtbl-input',
      'Curtains': 'furnishing_Curt-input',
      'Exhaust Fan': 'furnishing_Exhstfn-input'
    };

    const itemId = itemIdMap[itemName];
    if (!itemId) {
      throw new Error(`Unknown checkbox furnishing item: ${itemName}`);
    }

    // Click on the container div or label instead of the hidden checkbox
    const container = this.page.locator(`#${itemId} div.toggleInput_furnishingCheck__1-nNC`).first();
    const label = this.page.locator(`#${itemId} label`).first();
    const checkbox = this.page.locator(`#${itemId} input[type="checkbox"]`);
    
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(container, `${itemName} checkbox`);
    if (!isVisible) {
      // Only scroll if not visible
      await container.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(100);
    }
    
    // Check if already checked
    const isChecked = await checkbox.isChecked().catch(() => false);
    if (!isChecked) {
      // Try clicking on the label first, if not available, click container
      try {
        await label.waitFor({ state: 'attached', timeout: 2000 });
        await label.click({ timeout: 2000 });
        console.log(`✅ Clicked checkbox label for ${itemName}`);
      } catch (error) {
        // Fallback to clicking container
        await container.waitFor({ state: 'attached', timeout: 2000 });
        await container.click({ timeout: 2000 });
        console.log(`✅ Clicked checkbox container for ${itemName}`);
      }
    } else {
      console.log(`ℹ️ Checkbox already checked for ${itemName}, skipping`);
    }
  }

  /**
   * Select furnishing details from comma-separated values in dataMap.FURNISH_DETAILS
   * Handles both counter items (with numbers) and checkbox items (without numbers)
   * @param {string} furnishDetailsValue - Comma-separated furnishing details (e.g., "Light 2,Fans 5,Sofa,Washing Machine")
   */
  async selectFurnishingDetails(furnishDetailsValue) {
    // Check visibility without scrolling first
    const isWidgetVisible = await this.actions.isVisibleWithRetry(this.furnishingDetailsWidget, 'Furnishing Details Widget');
    if (!isWidgetVisible) {
      // Scroll widget into view once at the beginning
      await this.furnishingDetailsWidget.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    // Split comma-separated values and trim each
    const items = furnishDetailsValue.split(',').map(item => item.trim()).filter(item => item !== '');
    
    if (items.length === 0) {
      console.log('No furnishing details to select');
      return;
    }

    // Counter items that use + button
    const counterItems = ['Light', 'Fans', 'AC', 'TV', 'Beds', 'Wardrobe', 'Geyser'];
    
    for (const item of items) {
      // Check if item has a number (e.g., "Light 2")
      const match = item.match(/^(.+?)\s+(\d+)$/);
      
      if (match) {
        // Has a number - it's a counter item
        const itemName = match[1].trim();
        const count = parseInt(match[2], 10);
        
        if (counterItems.includes(itemName)) {
          await this.clickFurnishingCounterPlus(itemName, count);
        } else {
          console.log(`⚠️ Unknown counter item: ${itemName}`);
        }
      }
    }
    await this.clickFurnishingCheckbox(item);
    
    console.log(`✅ Selected furnishing details: ${furnishDetailsValue}`);
  }

  /**
   * Click the plus button for a PG counter furnishing item (Light, AC, TV, Beds, Wardrobe)
   * @param {string} itemName - Name of the furnishing item (e.g., "Light", "AC", "TV")
   * @param {number} count - Number of times to click the plus button
   */
  async clickFurnishingCounterPlusPG(itemName, count) {
    // Map item names to their input IDs for PG
    const itemIdMap = {
      'Light': 'furnishing_Light-input',
      'AC': 'furnishing_Ac-input',
      'TV': 'furnishing_Tv-input',
      'Beds': 'furnishing_Bed-input',
      'Wardrobe': 'furnishing_Ward-input'
    };

    const itemId = itemIdMap[itemName];
    if (!itemId) {
      console.log(`⚠️ Unknown PG counter furnishing item: ${itemName}, skipping`);
      return; // Continue instead of throwing error
    }

    const itemContainer = this.page.locator(`#${itemId}`);
    const plusButton = itemContainer.locator('span.caption_subdued_large i.iconS_PPFDesk_16.icon_plusIcon').first();
    
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(itemContainer, `${itemName} container`);
    if (!isVisible) {
      // Only scroll if not visible
      await itemContainer.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
      // Check again after scrolling
      const isStillVisible = await this.actions.isVisibleWithRetry(itemContainer, `${itemName} container`);
      if (!isStillVisible) {
        console.log(`⚠️ PG counter item container for ${itemName} is not visible after scrolling, skipping`);
        return; // Continue instead of throwing error
      }
    }
    
    // Ensure plus button is ready
    try {
      await plusButton.waitFor({ state: 'attached', timeout: 3000 });
    } catch (error) {
      console.log(`⚠️ Plus button for ${itemName} is not attached, skipping`);
      return; // Continue instead of throwing error
    }
    
    // Check if plus button is visible
    const isPlusButtonVisible = await plusButton.isVisible().catch(() => false);
    if (!isPlusButtonVisible) {
      console.log(`⚠️ Plus button for ${itemName} is not visible, skipping`);
      return; // Continue instead of throwing error
    }
    
    // Scroll button into view with block center to avoid overlays
    await plusButton.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await this.page.waitForTimeout(300); // Wait for any overlays to settle
    
    for (let i = 0; i < count; i++) {
      try {
        // Try normal click first
        await plusButton.click({ timeout: 3000, force: false });
      } catch (error) {
        // If intercepted, try force click
        try {
          await plusButton.click({ timeout: 2000, force: true });
        } catch (forceError) {
          // Last resort: JavaScript click
          try {
            await plusButton.evaluate((el) => el.click());
          } catch (jsError) {
            console.log(`⚠️ Failed to click plus button for ${itemName} (attempt ${i + 1}/${count}), continuing`);
            // Continue to next iteration instead of throwing
          }
        }
      }
      await this.page.waitForTimeout(150); // Small wait between clicks
    }
    
    console.log(`✅ Clicked + button ${count} times for PG ${itemName}`);
  }

  /**
   * Click a PG furnishing checkbox item (Fans, Geyser, Fridge, Curtains, Study Table)
   * @param {string} itemName - Name of the furnishing checkbox item
   */
  async clickFurnishingCheckboxPG(itemName) {
    // Map item names to their input IDs for PG checkboxes
    const itemIdMap = {
      'Fans': 'furnishing_fan_toggle-input',
      'Geyser': 'furnishing_geyser_toggle-input',
      'Fridge': 'furnishing_Ref-input',
      'Curtains': 'furnishing_Curt-input',
      'Study Table': 'furnishing_studytable-input'
    };

    const itemId = itemIdMap[itemName];
    if (!itemId) {
      console.log(`⚠️ Unknown PG furnishing checkbox item: ${itemName}, skipping`);
      return; // Continue instead of throwing error
    }

    const checkboxContainer = this.page.locator(`#${itemId}`);
    const checkbox = checkboxContainer.locator('input[type="checkbox"]').first();
    
    // Check visibility without scrolling first
    const isVisible = await this.actions.isVisibleWithRetry(checkboxContainer, `${itemName} checkbox container`);
    if (!isVisible) {
      // Scroll container into view once if not visible
      await checkboxContainer.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
      // Check again after scrolling
      const isStillVisible = await this.actions.isVisibleWithRetry(checkboxContainer, `${itemName} checkbox container`);
      if (!isStillVisible) {
        console.log(`⚠️ PG checkbox container for ${itemName} is not visible after scrolling, skipping`);
        return; // Continue instead of throwing error
      }
    }
    
    // Check if checkbox is already checked
    const isChecked = await checkbox.isChecked().catch(() => false);
    if (isChecked) {
      console.log(`⚠️ PG checkbox for ${itemName} is already checked, skipping`);
      return;
    }
    
    // Click the checkbox
    try {
      await checkbox.click({ timeout: 3000, force: false });
      console.log(`✅ Clicked PG furnishing checkbox: ${itemName}`);
      await this.page.waitForTimeout(200);
    } catch (error) {
      // Try clicking the label instead
      try {
        const label = checkboxContainer.locator('label').first();
        await label.click({ timeout: 2000, force: true });
        console.log(`✅ Clicked PG furnishing checkbox label: ${itemName}`);
        await this.page.waitForTimeout(200);
      } catch (labelError) {
        console.log(`⚠️ Failed to click PG checkbox for ${itemName}: ${labelError.message}, continuing`);
        // Continue instead of throwing error
      }
    }
  }

  /**
   * Select PG furnishing details from comma-separated values in dataMap.FURNISH_DETAILS
   * Handles both counter items (with numbers) and checkbox items (without numbers)
   * @param {string} furnishDetailsValue - Comma-separated furnishing details (e.g., "Light 2,AC 1,Fans,Geyser")
   */
  async selectFurnishingDetailsPG(furnishDetailsValue) {
    // Check visibility without scrolling first
    const isWidgetVisible = await this.actions.isVisibleWithRetry(this.furnishingDetailsWidget, 'Furnishing Details Widget');
    if (!isWidgetVisible) {
      // Scroll widget into view once at the beginning
      await this.furnishingDetailsWidget.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    // Split comma-separated values and trim each
    const items = furnishDetailsValue.split(',').map(item => item.trim()).filter(item => item !== '');
    
    if (items.length === 0) {
      console.log('No PG furnishing details to select');
      return;
    }

    // Counter items that use + button for PG
    const counterItems = ['Light', 'AC', 'TV', 'Beds', 'Wardrobe'];
    
    for (const item of items) {
      // Check if item has a number (e.g., "Light 2")
      const match = item.match(/^(.+?)\s+(\d+)$/);
      
      if (match) {
        // Has a number - it's a counter item
        const itemName = match[1].trim();
        const count = parseInt(match[2], 10);
        
        if (counterItems.includes(itemName)) {
          try {
            await this.clickFurnishingCounterPlusPG(itemName, count);
          } catch (error) {
            console.log(`⚠️ Failed to click PG counter for ${itemName}: ${error.message}, continuing`);
            // Continue to next item instead of throwing
          }
        } else {
          console.log(`⚠️ Unknown PG counter item: ${itemName}, skipping`);
        }
      } else {
        // No number - it's a checkbox item
        try {
          await this.clickFurnishingCheckboxPG(item);
        } catch (error) {
          console.log(`⚠️ Failed to click PG checkbox for ${item}: ${error.message}, continuing`);
          // Continue to next item instead of throwing
        }
      }
    }
    
    console.log(`✅ Selected PG furnishing details: ${furnishDetailsValue}`);
  }

  /**
   * Check if Common Furnishing widget is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isCommonFurnishingWidgetDisplayed() {
    return await this.actions.isVisibleWithRetry(this.commonFurnishingWidget, 'Common Furnishing Widget');
  }

  /**
   * Click the plus button for a common area counter furnishing item
   * @param {string} itemName - Name of the furnishing item (e.g., "TV", "Light", "AC")
   * @param {number} count - Number of times to click the plus button
   */
  async clickCommonFurnishingCounterPlus(itemName, count) {
    // Map item names to their input IDs for common area
    const itemIdMap = {
      'TV': 'commonFurnish_Tv-input',
      'Light': 'commonFurnish_light-input',
      'AC': 'commonFurnish_Ac-input',
      'Wardrobe': 'commonFurnish_wardrobe-input',
      'Washing Machine': 'commonFurnish_washingMachine-input'
    };

    const itemId = itemIdMap[itemName];
    if (!itemId) {
      console.log(`⚠️ Unknown common area counter furnishing item: ${itemName}, skipping`);
      return; // Continue instead of throwing error
    }

    const itemContainer = this.page.locator(`#${itemId}`);
    const plusButton = itemContainer.locator('span.caption_subdued_large i.iconS_PPFDesk_16.icon_plusIcon').first();
    
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(itemContainer, `${itemName} container`);
    if (!isVisible) {
      // Only scroll if not visible
      await itemContainer.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
      // Check again after scrolling
      const isStillVisible = await this.actions.isVisibleWithRetry(itemContainer, `${itemName} container`);
      if (!isStillVisible) {
        console.log(`⚠️ Common area counter item container for ${itemName} is not visible after scrolling, skipping`);
        return; // Continue instead of throwing error
      }
    }
    
    // Ensure plus button is ready
    try {
      await plusButton.waitFor({ state: 'attached', timeout: 3000 });
    } catch (error) {
      console.log(`⚠️ Plus button for ${itemName} is not attached, skipping`);
      return; // Continue instead of throwing error
    }
    
    // Check if plus button is visible
    const isPlusButtonVisible = await plusButton.isVisible().catch(() => false);
    if (!isPlusButtonVisible) {
      console.log(`⚠️ Plus button for ${itemName} is not visible, skipping`);
      return; // Continue instead of throwing error
    }
    
    // Scroll button into view with block center to avoid overlays
    await plusButton.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await this.page.waitForTimeout(300); // Wait for any overlays to settle
    
    for (let i = 0; i < count; i++) {
      try {
        // Try normal click first
        await plusButton.click({ timeout: 3000, force: false });
      } catch (error) {
        // If intercepted, try force click
        try {
          await plusButton.click({ timeout: 2000, force: true });
        } catch (forceError) {
          // Last resort: JavaScript click
          try {
            await plusButton.evaluate((el) => el.click());
          } catch (jsError) {
            console.log(`⚠️ Failed to click plus button for ${itemName} (attempt ${i + 1}/${count}), continuing`);
            // Continue to next iteration instead of throwing
          }
        }
      }
      await this.page.waitForTimeout(150); // Small wait between clicks
    }
    
    console.log(`✅ Clicked + button ${count} times for common area ${itemName}`);
  }

  /**
   * Click a common area furnishing checkbox item
   * @param {string} itemName - Name of the furnishing checkbox item
   */
  async clickCommonFurnishingCheckbox(itemName) {
    // Map item names to their input IDs for common area checkboxes
    const itemIdMap = {
      'Fans': 'commonFurnish_fans-input',
      'Sofa': 'commonFurnish_sofa-input',
      'Geyser': 'commonFurnish_geyser-input',
      'Stove': 'commonFurnish_stove-input',
      'Fridge': 'commonFurnish_fridge-input',
      'Water Purifier': 'commonFurnish_WaterPurfier-input',
      'Microwave': 'commonFurnish_microwave-input',
      'Modular Kitchen': 'commonFurnish_ModularKitchen-input',
      'Chimney': 'commonFurnish_chimney-input',
      'Dining Table': 'commonFurnish_diningTable-input',
      'Curtains': 'commonFurnish_curtains-input',
      'Exhaust Fan': 'commonFurnish_exhaustFan-input'
    };

    const itemId = itemIdMap[itemName];
    if (!itemId) {
      console.log(`⚠️ Unknown common area furnishing checkbox item: ${itemName}, skipping`);
      return; // Continue instead of throwing error
    }

    const checkboxContainer = this.page.locator(`#${itemId}`);
    const checkbox = checkboxContainer.locator('input[type="checkbox"]').first();
    
    // Check visibility without scrolling first
    const isVisible = await this.actions.isVisibleWithRetry(checkboxContainer, `${itemName} checkbox container`);
    if (!isVisible) {
      // Scroll container into view once if not visible
      await checkboxContainer.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
      // Check again after scrolling
      const isStillVisible = await this.actions.isVisibleWithRetry(checkboxContainer, `${itemName} checkbox container`);
      if (!isStillVisible) {
        console.log(`⚠️ Common area checkbox container for ${itemName} is not visible after scrolling, skipping`);
        return; // Continue instead of throwing error
      }
    }
    
    // Check if checkbox is already checked
    const isChecked = await checkbox.isChecked().catch(() => false);
    if (isChecked) {
      console.log(`⚠️ Common area checkbox for ${itemName} is already checked, skipping`);
      return;
    }
    
    // Click the checkbox
    try {
      await checkbox.click({ timeout: 3000, force: false });
      console.log(`✅ Clicked common area furnishing checkbox: ${itemName}`);
      await this.page.waitForTimeout(200);
    } catch (error) {
      // Try clicking the label instead
      try {
        const label = checkboxContainer.locator('label').first();
        await label.click({ timeout: 2000, force: true });
        console.log(`✅ Clicked common area furnishing checkbox label: ${itemName}`);
        await this.page.waitForTimeout(200);
      } catch (labelError) {
        console.log(`⚠️ Failed to click common area checkbox for ${itemName}: ${labelError.message}, continuing`);
        // Continue instead of throwing error
      }
    }
  }

  /**
   * Select common area furnishing details from comma-separated values in dataMap.COMMON_FURNISH_DETAILS
   * Handles both counter items (with numbers) and checkbox items (without numbers)
   * @param {string} furnishDetailsValue - Comma-separated furnishing details (e.g., "TV 2,Light 1,Fans,Sofa")
   */
  async selectCommonFurnishingDetails(furnishDetailsValue) {
    // Check visibility without scrolling first
    const isWidgetVisible = await this.actions.isVisibleWithRetry(this.commonFurnishingWidget, 'Common Furnishing Widget');
    if (!isWidgetVisible) {
      // Scroll widget into view once at the beginning
      await this.commonFurnishingWidget.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    // Split comma-separated values and trim each
    const items = furnishDetailsValue.split(',').map(item => item.trim()).filter(item => item !== '');
    
    if (items.length === 0) {
      console.log('No common area furnishing details to select');
      return;
    }

    // Counter items that use + button for common area
    const counterItems = ['TV', 'Light', 'AC', 'Wardrobe', 'Washing Machine'];
    
    for (const item of items) {
      // Check if item has a number (e.g., "TV 2")
      const match = item.match(/^(.+?)\s+(\d+)$/);
      
      if (match) {
        // Has a number - it's a counter item
        const itemName = match[1].trim();
        const count = parseInt(match[2], 10);
        
        if (counterItems.includes(itemName)) {
          try {
            await this.clickCommonFurnishingCounterPlus(itemName, count);
          } catch (error) {
            console.log(`⚠️ Failed to click common area counter for ${itemName}: ${error.message}, continuing`);
            // Continue to next item instead of throwing
          }
        } else {
          console.log(`⚠️ Unknown common area counter item: ${itemName}, skipping`);
        }
      } else {
        // No number - it's a checkbox item
        try {
          await this.clickCommonFurnishingCheckbox(item);
        } catch (error) {
          console.log(`⚠️ Failed to click common area checkbox for ${item}: ${error.message}, continuing`);
          // Continue to next item instead of throwing
        }
      }
    }
    
    console.log(`✅ Selected common area furnishing details: ${furnishDetailsValue}`);
  }

  /**
   * Check if Covered Parking input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isCoveredParkingInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.coveredParkingInput, 'Covered Parking Input');
  }

  /**
   * Click the plus button for Covered Parking a specified number of times
   * @param {number} count - Number of times to click the plus button
   */
  async clickCoveredParkingPlus(count) {
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(this.coveredParkingInput, 'Covered Parking Input');
    if (!isVisible) {
      await this.coveredParkingInput.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(100);
    }
    
    const plusButton = this.coveredParkingInput.locator('span.caption_subdued_large i.iconS_PPF_20.icon_plusIcon').first();
    await plusButton.waitFor({ state: 'attached', timeout: 3000 });
    
    // Scroll button into view with block center to avoid overlays
    await plusButton.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await this.page.waitForTimeout(300); // Wait for any overlays to settle
    
    for (let i = 0; i < count; i++) {
      try {
        // Try normal click first
        await plusButton.click({ timeout: 3000, force: false });
      } catch (error) {
        // If intercepted, try force click
        try {
          await plusButton.click({ timeout: 2000, force: true });
        } catch (forceError) {
          // Last resort: JavaScript click
          await plusButton.evaluate((el) => el.click());
        }
      }
      await this.page.waitForTimeout(150); // Small wait between clicks
    }
    
    console.log(`✅ Clicked + button ${count} times for Covered Parking`);
  }

  /**
   * Check if Open Parking input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isOpenParkingInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.openParkingInput, 'Open Parking Input');
  }

  /**
   * Click the plus button for Open Parking a specified number of times
   * @param {number} count - Number of times to click the plus button
   */
  async clickOpenParkingPlus(count) {
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(this.openParkingInput, 'Open Parking Input');
    if (!isVisible) {
      await this.openParkingInput.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(100);
    }
    
    const plusButton = this.openParkingInput.locator('span.caption_subdued_large i.iconS_PPF_20.icon_plusIcon').first();
    await plusButton.waitFor({ state: 'attached', timeout: 3000 });
    
    // Scroll button into view with block center to avoid overlays
    await plusButton.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await this.page.waitForTimeout(300); // Wait for any overlays to settle
    
    for (let i = 0; i < count; i++) {
      try {
        // Try normal click first
        await plusButton.click({ timeout: 3000, force: false });
      } catch (error) {
        // If intercepted, try force click
        try {
          await plusButton.click({ timeout: 2000, force: true });
        } catch (forceError) {
          // Last resort: JavaScript click
          await plusButton.evaluate((el) => el.click());
        }
      }
      await this.page.waitForTimeout(150); // Small wait between clicks
    }
    
    console.log(`✅ Clicked + button ${count} times for Open Parking`);
  }

  /**
   * Check if Amenities input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAmenitiesInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.amenitiesInput, 'Amenities Input');
  }

  /**
   * Select amenities from comma-separated values in dataMap.AMENITIES
   * Only selects options that are not already selected
   * Uses exact matching only
   * @param {string} amenitiesValue - Comma-separated amenity names from dataMap.AMENITIES (e.g., "Maintenance Staff,Water Storage,Security / Fire Alarm")
   */
  async selectAmenities(amenitiesValue) {
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(this.amenitiesInput, 'Amenities Input');
    if (!isVisible) {
      await this.amenitiesInput.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    // Split comma-separated values and trim each
    const amenitiesToSelect = amenitiesValue.split(',').map(amenity => amenity.trim()).filter(amenity => amenity !== '');
    
    if (amenitiesToSelect.length === 0) {
      console.log('No amenities to select');
      return;
    }
    
    const count = await this.amenitiesOptions.count();
    const selectedAmenities = [];
    
    // For each amenity to select
    for (const amenityToSelect of amenitiesToSelect) {
      let foundAndSelected = false;
      
      // Try to find and click the option
      for (let i = 0; i < count; i++) {
        const option = this.amenitiesOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === amenityToSelect) {
            // Check if already selected (has active class or blueRightTick icon)
            const isSelected = await option.evaluate((el) => {
              return el.classList.contains('tags-and-chips_active__37Gi0') ||
                     el.querySelector('i.icon_blueRightTick') !== null;
            }).catch(() => false);
            
            if (!isSelected) {
              // Direct click without visibility check to avoid scrolling
              await option.waitFor({ state: 'attached', timeout: 2000 });
              await option.click({ timeout: 2000 });
              console.log(`✅ Selected amenity: ${amenityToSelect}`);
              selectedAmenities.push(amenityToSelect);
              foundAndSelected = true;
            } else {
              console.log(`ℹ️ Amenity already selected, skipping: ${amenityToSelect}`);
              selectedAmenities.push(amenityToSelect);
              foundAndSelected = true;
            }
            break;
          }
        } catch (error) {
          continue;
        }
      }
      
      if (!foundAndSelected) {
        console.log(`⚠️ Could not find amenity option: ${amenityToSelect}`);
      }
    }
    
    if (selectedAmenities.length > 0) {
      console.log(`✅ Selected amenities: ${selectedAmenities.join(', ')}`);
    }
  }

  /**
   * Click "more" link (1-11 more) to expand property features
   * Checks links in ascending order (1 more, 2 more, ..., 11 more) and clicks the first visible one
   */
  async clickPropertyFeaturesMoreLink() {
    try {
      // Check for "more" links from 1 to 11 in ascending order
      const moreLinks = [
        { link: this.propertyFeaturesMoreLink1, text: '1 more' },
        { link: this.propertyFeaturesMoreLink2, text: '2 more' },
        { link: this.propertyFeaturesMoreLink3, text: '3 more' },
        { link: this.propertyFeaturesMoreLink4, text: '4 more' },
        { link: this.propertyFeaturesMoreLink5, text: '5 more' },
        { link: this.propertyFeaturesMoreLink6, text: '6 more' },
        { link: this.propertyFeaturesMoreLink, text: '7 more' },
        { link: this.propertyFeaturesMoreLink8, text: '8 more' },
        { link: this.propertyFeaturesMoreLink9, text: '9 more' },
        { link: this.propertyFeaturesMoreLink10, text: '10 more' },
        { link: this.propertyFeaturesMoreLink11, text: '11 more' }
      ];

      for (const { link, text } of moreLinks) {
        try {
          const isVisible = await this.actions.isVisibleWithRetry(link, `Property Features More Link (${text})`);
          if (isVisible) {
            await link.scrollIntoViewIfNeeded();
            await this.page.waitForTimeout(200);
            await link.click({ timeout: 3000 });
            await this.page.waitForTimeout(1000); // Wait for features to expand
            console.log(`✅ Clicked "${text}" link to expand property features`);
            return true;
          }
        } catch (error) {
          // Continue to next link if this one is not visible or clickable
          continue;
        }
      }

      return false;
    } catch (error) {
      console.log(`ℹ️ Property Features "more" link (1-11) not found or already clicked: ${error.message}`);
      return false;
    }
  }

  /**
   * Select property features from comma-separated values in dataMap.PROPERTY_FEATURES
   * Only selects options that are not already selected
   * Uses exact matching only
   * @param {string} propertyFeaturesValue - Comma-separated property feature names from dataMap.PROPERTY_FEATURES
   */
  async selectPropertyFeatures(propertyFeaturesValue) {
    // First click any "more" link (1-11 more) if it exists
    await this.clickPropertyFeaturesMoreLink();
    
    // Wait for overlay/banner to appear (max 5 seconds) and close it if present
    try {
      const overlayVisible = await this.closeIcon.waitFor({ state: 'visible', timeout: 5000 }).catch(() => false);
      if (overlayVisible) {
        await this.closeIcon.click({ timeout: 2000 });
        console.log('✅ Closed overlay/banner after clicking "7 more"');
        await this.page.waitForTimeout(500); // Small wait after closing overlay
      }
    } catch (error) {
      // Overlay didn't appear, continue
      console.log('ℹ️ No overlay/banner appeared after clicking "7 more"');
    }
    
    // Scroll property features container into view after clicking "7 more" to avoid clicking Save and Submit button
    const containerExists = await this.propertyFeaturesInput.count() > 0;
    if (containerExists) {
      await this.propertyFeaturesInput.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500); // Wait for scroll to complete
      console.log('✅ Scrolled property features container into view');
    }
    
    // Split comma-separated values and trim each
    const featuresToSelect = propertyFeaturesValue.split(',').map(feature => feature.trim()).filter(feature => feature !== '');
    
    if (featuresToSelect.length === 0) {
      console.log('No property features to select');
      return;
    }
    
    const selectedFeatures = [];
    
    // For each feature to select, use getByText scoped to the container to avoid scrolling
    for (const featureToSelect of featuresToSelect) {
      try {
        // Scope getByText to the propertyFeaturesInput container to avoid scrolling to bottom
        const featureElement = this.propertyFeaturesInput.getByText(featureToSelect, { exact: true });
        
        // Check if element exists
        const count = await featureElement.count();
        if (count === 0) {
          console.log(`⚠️ Could not find property feature option: ${featureToSelect}`);
          continue;
        }
        
        // Get the first matching element and find its parent div
        const textElement = featureElement.first();
        // Get parent div - the span's parent is the div with data-label="VALUE"
        const option = textElement.locator('..').first();
        
        // Check if already selected without scrolling using evaluate
        const isSelected = await option.evaluate((el) => {
          return el.classList.contains('tags-and-chips_active__37Gi0') ||
                 el.querySelector('i.icon_blueRightTick') !== null;
        }).catch(() => false);
        
        if (isSelected) {
          console.log(`ℹ️ Property feature already selected, skipping: ${featureToSelect}`);
          selectedFeatures.push(featureToSelect);
          continue;
        }
        
        // Click using evaluate to avoid scrolling
        await option.evaluate((el) => {
          el.click();
        });
        
        console.log(`✅ Selected property feature: ${featureToSelect}`);
        selectedFeatures.push(featureToSelect);
        // Small wait between clicks
        await this.page.waitForTimeout(100);
      } catch (error) {
        console.log(`⚠️ Error selecting property feature ${featureToSelect}: ${error.message}`);
      }
    }
    
    if (selectedFeatures.length > 0) {
      console.log(`✅ Successfully selected ${selectedFeatures.length} property feature(s): ${selectedFeatures.join(', ')}`);
    }
  }

  /**
   * Click "more" link (1-11 more) to expand society features
   * Checks links in ascending order (1 more, 2 more, ..., 11 more) and clicks the first visible one
   */
  async clickSocietyFeaturesMoreLink() {
    try {
      // Check for "more" links from 1 to 11 in ascending order
      const moreLinks = [
        { link: this.societyFeaturesMoreLink1, text: '1 more' },
        { link: this.societyFeaturesMoreLink, text: '2 more' },
        { link: this.societyFeaturesMoreLink3, text: '3 more' },
        { link: this.societyFeaturesMoreLink4, text: '4 more' },
        { link: this.societyFeaturesMoreLink5, text: '5 more' },
        { link: this.societyFeaturesMoreLink6, text: '6 more' },
        { link: this.societyFeaturesMoreLink7, text: '7 more' },
        { link: this.societyFeaturesMoreLink8, text: '8 more' },
        { link: this.societyFeaturesMoreLink9, text: '9 more' },
        { link: this.societyFeaturesMoreLink10, text: '10 more' },
        { link: this.societyFeaturesMoreLink11, text: '11 more' }
      ];

      for (const { link, text } of moreLinks) {
        try {
          const isVisible = await this.actions.isVisibleWithRetry(link, `Society Features More Link (${text})`);
          if (isVisible) {
            await link.scrollIntoViewIfNeeded();
            await this.page.waitForTimeout(200);
            await link.click({ timeout: 3000 });
            await this.page.waitForTimeout(1000); // Wait for features to expand
            console.log(`✅ Clicked "${text}" link to expand society features`);
            return true;
          }
        } catch (error) {
          // Continue to next link if this one is not visible or clickable
          continue;
        }
      }

      return false;
    } catch (error) {
      console.log(`ℹ️ Society Features "more" link (1-11) not found or already clicked: ${error.message}`);
      return false;
    }
  }

  /**
   * Select society features from comma-separated values in dataMap.SOCIETY_FEATURES
   * Only selects options that are not already selected
   * Uses exact matching only
   * @param {string} societyFeaturesValue - Comma-separated society feature names from dataMap.SOCIETY_FEATURES
   */
  async selectSocietyFeatures(societyFeaturesValue) {
    // Scroll society features container into view first so "more" link is visible
    const containerExists = await this.societyFeaturesInput.count() > 0;
    if (containerExists) {
      await this.societyFeaturesInput.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500); // Wait for scroll to complete
      console.log('✅ Scrolled society features container into view');
    }
    
    // First click any "more" link (1-11 more) if it exists
    await this.clickSocietyFeaturesMoreLink();
    
    // Split comma-separated values and trim each
    const featuresToSelect = societyFeaturesValue.split(',').map(feature => feature.trim()).filter(feature => feature !== '');
    
    if (featuresToSelect.length === 0) {
      console.log('No society features to select');
      return;
    }
    
    const count = await this.societyFeaturesOptions.count();
    const selectedFeatures = [];
    
    // For each feature to select
    for (const featureToSelect of featuresToSelect) {
      let foundAndSelected = false;
      
      // Try to find and click the option
      for (let i = 0; i < count; i++) {
        const option = this.societyFeaturesOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === featureToSelect) {
            // Check if already selected (has active class or blueRightTick icon)
            const isSelected = await option.evaluate((el) => {
              return el.classList.contains('tags-and-chips_active__37Gi0') ||
                     el.querySelector('i.icon_blueRightTick') !== null;
            }).catch(() => false);
            
            if (!isSelected) {
              // Direct click without visibility check to avoid scrolling
              await option.waitFor({ state: 'attached', timeout: 2000 });
              await option.click({ timeout: 2000 });
              console.log(`✅ Selected society feature: ${featureToSelect}`);
              selectedFeatures.push(featureToSelect);
              foundAndSelected = true;
            } else {
              console.log(`ℹ️ Society feature already selected, skipping: ${featureToSelect}`);
              selectedFeatures.push(featureToSelect);
              foundAndSelected = true;
            }
            break;
          }
        } catch (error) {
          continue;
        }
      }
      
      if (!foundAndSelected) {
        console.log(`⚠️ Could not find society feature option: ${featureToSelect}`);
      }
    }
    
    if (selectedFeatures.length > 0) {
      console.log(`✅ Selected society features: ${selectedFeatures.join(', ')}`);
    }
  }

  /**
   * Click "1 more" or "2 more" link to expand other amenities
   */
  async clickOtherAmenitiesMoreLink() {
    try {
      // Try "1 more" first (since it's more likely to be present)
      let isVisible = await this.actions.isVisibleWithRetry(this.otherAmenitiesMoreLink1, 'Other Amenities More Link (1 more)');
      let linkToClick = this.otherAmenitiesMoreLink1;
      let linkText = '1 more';

      // If "1 more" is not visible, try "2 more"
      if (!isVisible) {
        isVisible = await this.actions.isVisibleWithRetry(this.otherAmenitiesMoreLink, 'Other Amenities More Link (2 more)');
        linkToClick = this.otherAmenitiesMoreLink;
        linkText = '2 more';
      }

      if (isVisible) {
        await linkToClick.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(200);
        await linkToClick.click({ timeout: 3000 });
        await this.page.waitForTimeout(1000); // Wait for amenities to expand
        console.log(`✅ Clicked "${linkText}" link to expand other amenities`);
        return true;
      }
      return false;
    } catch (error) {
      console.log(`ℹ️ "1 more" or "2 more" link not found or already clicked: ${error.message}`);
      return false;
    }
  }

  /**
   * Select additional features (other amenities) from comma-separated values in dataMap.ADDITIONAL_FEATURES
   * Only selects options that are not already selected
   * Uses exact matching only
   * @param {string} additionalFeaturesValue - Comma-separated additional feature names from dataMap.ADDITIONAL_FEATURES
   */
  async selectAdditionalFeatures(additionalFeaturesValue) {
    // First click "2 more" link if it exists
    await this.clickOtherAmenitiesMoreLink();
    
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(this.otherAmenitiesInput, 'Other Amenities Input');
    if (!isVisible) {
      await this.otherAmenitiesInput.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    // Split comma-separated values and trim each
    const featuresToSelect = additionalFeaturesValue.split(',').map(feature => feature.trim()).filter(feature => feature !== '');
    
    if (featuresToSelect.length === 0) {
      console.log('No additional features to select');
      return;
    }
    
    const count = await this.otherAmenitiesOptions.count();
    const selectedFeatures = [];
    
    // For each feature to select
    for (const featureToSelect of featuresToSelect) {
      let foundAndSelected = false;
      
      // Try to find and click the option
      for (let i = 0; i < count; i++) {
        const option = this.otherAmenitiesOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === featureToSelect) {
            // Check if already selected (has active class or blueRightTick icon)
            const isSelected = await option.evaluate((el) => {
              return el.classList.contains('tags-and-chips_active__37Gi0') ||
                     el.querySelector('i.icon_blueRightTick') !== null;
            }).catch(() => false);
            
            if (!isSelected) {
              // Direct click without visibility check to avoid scrolling
              await option.waitFor({ state: 'attached', timeout: 2000 });
              await option.click({ timeout: 2000 });
              console.log(`✅ Selected additional feature: ${featureToSelect}`);
              selectedFeatures.push(featureToSelect);
              foundAndSelected = true;
            } else {
              console.log(`ℹ️ Additional feature already selected, skipping: ${featureToSelect}`);
              selectedFeatures.push(featureToSelect);
              foundAndSelected = true;
            }
            break;
          }
        } catch (error) {
          continue;
        }
      }
      
      if (!foundAndSelected) {
        console.log(`⚠️ Could not find additional feature option: ${featureToSelect}`);
      }
    }
    
    if (selectedFeatures.length > 0) {
      console.log(`✅ Selected additional features: ${selectedFeatures.join(', ')}`);
    }
  }

  /**
   * Select water source from comma-separated values in dataMap.WATER_SOURCE
   * Only selects options that are not already selected
   * Uses exact matching only
   * @param {string} waterSourceValue - Comma-separated water source names from dataMap.WATER_SOURCE
   */
  async selectWaterSource(waterSourceValue) {
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(this.waterSourceInput, 'Water Source Input');
    if (!isVisible) {
      await this.waterSourceInput.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    // Split comma-separated values and trim each
    const sourcesToSelect = waterSourceValue.split(',').map(source => source.trim()).filter(source => source !== '');
    
    if (sourcesToSelect.length === 0) {
      console.log('No water sources to select');
      return;
    }
    
    const count = await this.waterSourceOptions.count();
    const selectedSources = [];
    
    // For each source to select
    for (const sourceToSelect of sourcesToSelect) {
      let foundAndSelected = false;
      
      // Try to find and click the option
      for (let i = 0; i < count; i++) {
        const option = this.waterSourceOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === sourceToSelect) {
            // Check if already selected (has active class or blueRightTick icon)
            const isSelected = await option.evaluate((el) => {
              return el.classList.contains('tags-and-chips_active__37Gi0') ||
                     el.querySelector('i.icon_blueRightTick') !== null;
            }).catch(() => false);
            
            if (!isSelected) {
              // Direct click without visibility check to avoid scrolling
              await option.waitFor({ state: 'attached', timeout: 2000 });
              await option.click({ timeout: 2000 });
              console.log(`✅ Selected water source: ${sourceToSelect}`);
              selectedSources.push(sourceToSelect);
              foundAndSelected = true;
            } else {
              console.log(`ℹ️ Water source already selected, skipping: ${sourceToSelect}`);
              selectedSources.push(sourceToSelect);
              foundAndSelected = true;
            }
            break;
          }
        } catch (error) {
          continue;
        }
      }
      
      if (!foundAndSelected) {
        console.log(`⚠️ Could not find water source option: ${sourceToSelect}`);
      }
    }
    
    if (selectedSources.length > 0) {
      console.log(`✅ Selected water sources: ${selectedSources.join(', ')}`);
    }
  }

  /**
   * Select overlooking from comma-separated values in dataMap.OVERLOOKING
   * Only selects options that are not already selected
   * Uses exact matching only
   * @param {string} overlookingValue - Comma-separated overlooking names from dataMap.OVERLOOKING
   */
  async selectOverlooking(overlookingValue) {
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(this.overlookingInput, 'Overlooking Input');
    if (!isVisible) {
      await this.overlookingInput.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    // Split comma-separated values and trim each
    const optionsToSelect = overlookingValue.split(',').map(option => option.trim()).filter(option => option !== '');
    
    if (optionsToSelect.length === 0) {
      console.log('No overlooking options to select');
      return;
    }
    
    const count = await this.overlookingOptions.count();
    const selectedOptions = [];
    
    // For each option to select
    for (const optionToSelect of optionsToSelect) {
      let foundAndSelected = false;
      
      // Try to find and click the option
      for (let i = 0; i < count; i++) {
        const option = this.overlookingOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === optionToSelect) {
            // Check if already selected (has active class or blueRightTick icon)
            const isSelected = await option.evaluate((el) => {
              return el.classList.contains('tags-and-chips_active__37Gi0') ||
                     el.querySelector('i.icon_blueRightTick') !== null;
            }).catch(() => false);
            
            if (!isSelected) {
              // Direct click without visibility check to avoid scrolling
              await option.waitFor({ state: 'attached', timeout: 2000 });
              await option.click({ timeout: 2000 });
              console.log(`✅ Selected overlooking: ${optionToSelect}`);
              selectedOptions.push(optionToSelect);
              foundAndSelected = true;
            } else {
              console.log(`ℹ️ Overlooking already selected, skipping: ${optionToSelect}`);
              selectedOptions.push(optionToSelect);
              foundAndSelected = true;
            }
            break;
          }
        } catch (error) {
          continue;
        }
      }
      
      if (!foundAndSelected) {
        console.log(`⚠️ Could not find overlooking option: ${optionToSelect}`);
      }
    }
    
    if (selectedOptions.length > 0) {
      console.log(`✅ Selected overlooking: ${selectedOptions.join(', ')}`);
    }
  }

  /**
   * Click "In a gated society" checkbox if not already checked
   */
  async clickWithinGatedCommunityCheckbox() {
    try {
      const container = this.withinGatedCommunityInput.locator('div.toggleInput_checkbox_wrapper__3MxZY').first();
      const label = this.withinGatedCommunityInput.locator('label').first();
      const checkbox = this.withinGatedCommunityInput.locator('input[type="checkbox"]');
      
      // Check visibility without scrolling, then scroll once if needed
      const isVisible = await this.actions.isVisibleWithRetry(container, 'Within Gated Community checkbox');
      if (!isVisible) {
        await container.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(100);
      }
      
      // Check if already checked
      const isChecked = await checkbox.isChecked().catch(() => false);
      if (!isChecked) {
        // Try clicking on the label first, if not available, click container
        try {
          await label.waitFor({ state: 'attached', timeout: 2000 });
          await label.click({ timeout: 2000 });
          console.log('✅ Clicked "In a gated society" checkbox');
        } catch (error) {
          // Fallback to clicking container
          await container.waitFor({ state: 'attached', timeout: 2000 });
          await container.click({ timeout: 2000 });
          console.log('✅ Clicked "In a gated society" checkbox container');
        }
      } else {
        console.log('ℹ️ "In a gated society" checkbox already checked, skipping');
      }
    } catch (error) {
      console.log(`⚠️ Could not click "In a gated society" checkbox: ${error.message}`);
    }
  }

  /**
   * Click "Corner Property" checkbox if not already checked
   */
  async clickCornerPropertyCheckbox() {
    try {
      const container = this.cornerPropertyInput.locator('div.toggleInput_checkbox_wrapper__3MxZY').first();
      const label = this.cornerPropertyInput.locator('label').first();
      const checkbox = this.cornerPropertyInput.locator('input[type="checkbox"]');
      
      // Check visibility without scrolling, then scroll once if needed
      const isVisible = await this.actions.isVisibleWithRetry(container, 'Corner Property checkbox');
      if (!isVisible) {
        await container.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(100);
      }
      
      // Check if already checked
      const isChecked = await checkbox.isChecked().catch(() => false);
      if (!isChecked) {
        // Try clicking on the label first, if not available, click container
        try {
          await label.waitFor({ state: 'attached', timeout: 2000 });
          await label.click({ timeout: 2000 });
          console.log('✅ Clicked "Corner Property" checkbox');
        } catch (error) {
          // Fallback to clicking container
          await container.waitFor({ state: 'attached', timeout: 2000 });
          await container.click({ timeout: 2000 });
          console.log('✅ Clicked "Corner Property" checkbox container');
        }
      } else {
        console.log('ℹ️ "Corner Property" checkbox already checked, skipping');
      }
    } catch (error) {
      console.log(`⚠️ Could not click "Corner Property" checkbox: ${error.message}`);
    }
  }

  /**
   * Click "Wheelchair friendly" checkbox if not already checked
   */
  async clickWheelChairFriendlyCheckbox() {
    try {
      const container = this.wheelChairFriendlyInput.locator('div.toggleInput_checkbox_wrapper__3MxZY').first();
      const label = this.wheelChairFriendlyInput.locator('label').first();
      const checkbox = this.wheelChairFriendlyInput.locator('input[type="checkbox"]');
      
      // Check visibility without scrolling, then scroll once if needed
      const isVisible = await this.actions.isVisibleWithRetry(container, 'Wheelchair Friendly checkbox');
      if (!isVisible) {
        await container.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(100);
      }
      
      // Check if already checked
      const isChecked = await checkbox.isChecked().catch(() => false);
      if (!isChecked) {
        // Try clicking on the label first, if not available, click container
        try {
          await label.waitFor({ state: 'attached', timeout: 2000 });
          await label.click({ timeout: 2000 });
          console.log('✅ Clicked "Wheelchair friendly" checkbox');
        } catch (error) {
          // Fallback to clicking container
          await container.waitFor({ state: 'attached', timeout: 2000 });
          await container.click({ timeout: 2000 });
          console.log('✅ Clicked "Wheelchair friendly" checkbox container');
        }
      } else {
        console.log('ℹ️ "Wheelchair friendly" checkbox already checked, skipping');
      }
    } catch (error) {
      console.log(`⚠️ Could not click "Wheelchair friendly" checkbox: ${error.message}`);
    }
  }

  /**
   * Check if Continue without Photos button is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isContinueWithoutPhotosButtonDisplayed() {
    // Try primary locator first
    let isVisible = await this.actions.isVisibleWithRetry(this.continueWithoutPhotosButton, 'Continue without Photos Button (Primary)');
    if (!isVisible) {
      // Try alternative locator
      isVisible = await this.actions.isVisibleWithRetry(this.continueWithoutPhotosButtonAlt, 'Continue without Photos Button (Alternative)');
    }
    return isVisible;
  }

  /**
   * Click the Continue without Photos button
   */
  async clickContinueWithoutPhotosButton() {
    // Determine which locator to use
    let buttonToUse = this.continueWithoutPhotosButton;
    let buttonText = 'Primary';

    // Check which locator is visible
    const primaryVisible = await this.continueWithoutPhotosButton.isVisible().catch(() => false);
    const altVisible = await this.continueWithoutPhotosButtonAlt.isVisible().catch(() => false);

    if (altVisible && !primaryVisible) {
      buttonToUse = this.continueWithoutPhotosButtonAlt;
      buttonText = 'Alternative';
    }

    // Check visibility first
    const isVisible = await buttonToUse.isVisible().catch(() => false);
    if (!isVisible) {
      // Scroll down to make button visible
      await buttonToUse.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500); // Wait for scroll to complete
    }
    await this.actions.waitForVisibility(buttonToUse);
    await this.actions.clickElement(buttonToUse);
    console.log(`✅ Clicked Continue without Photos button (${buttonText})`);
  }

  /**
   * Select power backup option from radio buttons
   * @param {string} powerBackupValue - Power backup value from dataMap.POWER_BACK_UP (can be "N", "P", "F" or "None", "Partial", "Full")
   */
  async selectPowerBackup(powerBackupValue) {
    // Check visibility without scrolling, then scroll once if needed
    const isVisible = await this.actions.isVisibleWithRetry(this.powerBackupInput, 'Power Backup Input');
    if (!isVisible) {
      await this.powerBackupInput.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200);
    }
    
    const count = await this.powerBackupOptions.count();
    
    // Convert powerBackupValue to string for comparison
    const searchValue = String(powerBackupValue).trim();
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.powerBackupOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await option.waitFor({ state: 'attached', timeout: 2000 });
            await option.click({ timeout: 2000 });
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected power backup with exact value match: ${powerBackupValue} (${text.trim()})`);
            return;
          }
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.powerBackupOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim() === searchValue) {
          await option.waitFor({ state: 'attached', timeout: 2000 });
          await option.click({ timeout: 2000 });
          console.log(`✅ Selected power backup with exact text match: ${powerBackupValue} (${text.trim()})`);
          return;
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    throw new Error(`No power backup option found with exact match for value: ${powerBackupValue}`);
  }

  /**
   * Select property facing option from radio buttons
   * @param {string} facingValue - Property facing value from dataMap.PROPERTY_FACING (can be numeric "1", "2", etc. or text "North", "South", "East", "West", etc.)
   */
  async selectPropertyFacing(facingValue) {
    // Scroll container once at the beginning to bring it into view
    await this.facingInput.scrollIntoViewIfNeeded({ block: 'center' });
    await this.page.waitForTimeout(500);
    
    const count = await this.facingOptions.count();
    
    // Convert facingValue to string for comparison
    const searchValue = String(facingValue).trim();
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.facingOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            // Use evaluate to click without Playwright's auto-scroll
            await option.evaluate((el) => el.click());
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected property facing with exact value match: ${facingValue} (${text.trim()})`);
            await this.page.waitForTimeout(100);
            return;
          }
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.facingOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim() === searchValue) {
          // Use evaluate to click without Playwright's auto-scroll
          await option.evaluate((el) => el.click());
          console.log(`✅ Selected property facing with exact text match: ${facingValue} (${text.trim()})`);
          await this.page.waitForTimeout(100);
          return;
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    throw new Error(`No property facing option found with exact match for value: ${facingValue}`);
  }

  /**
   * Select quality rating option from radio buttons
   * @param {string} ratingValue - Quality rating value from dataMap.RATING (can be numeric "0", "1", "2", etc. or text "No Rating", "1 Star", "2 Star", etc.)
   */
  async selectQualityRating(ratingValue) {
    // Scroll container once at the beginning to bring it into view
    await this.qualityRatingInput.scrollIntoViewIfNeeded({ block: 'center' });
    await this.page.waitForTimeout(500);
    
    const count = await this.qualityRatingOptions.count();
    
    // Convert ratingValue to string for comparison
    const searchValue = String(ratingValue).trim();
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.qualityRatingOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            // Use evaluate to click without Playwright's auto-scroll
            await option.evaluate((el) => el.click());
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected quality rating with exact value match: ${ratingValue} (${text.trim()})`);
            await this.page.waitForTimeout(100);
            return;
          }
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    for (let i = 0; i < count; i++) {
      const option = this.qualityRatingOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        if (text && text.trim() === searchValue) {
          // Use evaluate to click without Playwright's auto-scroll
          await option.evaluate((el) => el.click());
          console.log(`✅ Selected quality rating with exact text match: ${ratingValue} (${text.trim()})`);
          await this.page.waitForTimeout(100);
          return;
        }
      } catch (error) {
        // Continue to next element if this one fails
        continue;
      }
    }
    
    throw new Error(`No quality rating option found with exact match for value: ${ratingValue}`);
  }

  /**
   * Select flooring type from dropdown
   * @param {string} flooringValue - Flooring value from dataMap.TYPE_OF_FLOORING (can be numeric "1", "2", etc. or text "Marble", "Granite", "Ceramic", etc.)
   */
  async selectFlooring(flooringValue) {
    await this.actions.waitForVisibility(this.flooringDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.flooringDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(flooringValue).trim();
    
    // Try to find and click the option
    const count = await this.flooringDropdownOptions.count();
    let foundAndClicked = false;
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.flooringDropdownOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected flooring with exact value match: ${flooringValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    if (!foundAndClicked) {
      for (let i = 0; i < count; i++) {
        const option = this.flooringDropdownOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === searchValue) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected flooring with exact text match: ${flooringValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No flooring option found with exact match for value: ${flooringValue}`);
    }
  }

  /**
   * Fill width of facing road input field
   * @param {string|number} widthValue - Width value from dataMap.WIDTH_OF_FACING_ROAD
   */
  async fillWidthOfFacingRoad(widthValue) {
    await this.actions.waitForVisibility(this.widthOfFacingRoadInput);
    await this.actions.fillInput(this.widthOfFacingRoadInput, String(widthValue), config.elementFillTimeout);
    console.log(`✅ Filled Width of Facing Road: ${widthValue}`);
  }

  /**
   * Select width of facing road unit from dropdown
   * @param {string} unitValue - Unit value from dataMap.WIDTH_OF_FACING_ROAD_MEASUREMENT (can be numeric "1", "2" or text "Feet", "Meter")
   */
  async selectWidthOfFacingRoadUnit(unitValue) {
    await this.actions.waitForVisibility(this.widthOfFacingRoadUnitDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.widthOfFacingRoadUnitDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(unitValue).trim();
    
    // Try to find and click the option
    const count = await this.widthOfFacingRoadUnitDropdownOptions.count();
    let foundAndClicked = false;
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.widthOfFacingRoadUnitDropdownOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected width of facing road unit with exact value match: ${unitValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    if (!foundAndClicked) {
      for (let i = 0; i < count; i++) {
        const option = this.widthOfFacingRoadUnitDropdownOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === searchValue) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected width of facing road unit with exact text match: ${unitValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No width of facing road unit option found with exact match for value: ${unitValue}`);
    }
  }

  /**
   * Click "Show more" link to expand location advantages section
   */
  async clickShowMoreLink() {
    const isVisible = await this.actions.isVisibleWithRetry(this.showMoreLink, 'Show more link');
    if (isVisible) {
      await this.actions.clickElement(this.showMoreLink);
      await this.page.waitForTimeout(500);
      console.log('✅ Clicked Show more link');
    } else {
      console.log('ℹ️ Show more link not visible, skipping');
    }
  }

  /**
   * Select location advantages from the list
   * @param {string} advantagesValue - Comma-separated location advantages from dataMap.LOCATION_ADVANTAGES (e.g., "Close to Metro Station,Close to School,Close to Hospital")
   */
  async selectLocationAdvantages(advantagesValue) {
    // Scroll container into view once, then wait
    await this.locationAdvantagesInput.scrollIntoViewIfNeeded({ block: 'center' });
    await this.page.waitForTimeout(500);
    
    // Split comma-separated values and trim each
    const advantagesToSelect = advantagesValue.split(',').map(advantage => advantage.trim()).filter(advantage => advantage !== '');
    
    if (advantagesToSelect.length === 0) {
      console.log('No location advantages to select');
      return;
    }
    
    const selectedAdvantages = [];
    
    // For each advantage to select, use getByText scoped to the container to avoid scrolling
    for (const advantageToSelect of advantagesToSelect) {
      try {
        // Use getByText scoped to container to find the span element
        const spanLocator = this.locationAdvantagesInput.getByText(advantageToSelect, { exact: true });
        const spanCount = await spanLocator.count();
        
        if (spanCount > 0) {
          // Navigate to parent div (using LOCATION_ADVANTAGES data-label)
          const optionDiv = spanLocator.locator('xpath=ancestor::div[@data-label="LOCATION_ADVANTAGES"][1]').first();
          
          // Check if already selected and click using evaluate to avoid scrolling
          const wasSelected = await optionDiv.evaluate((el) => {
            const isSelected = el.classList.contains('tags-and-chips_active__37Gi0') ||
                              el.querySelector('i.icon_blueRightTick') !== null;
            if (!isSelected) {
              el.click();
            }
            return isSelected;
          }).catch(() => false);
          
          if (wasSelected) {
            console.log(`ℹ️ Location advantage already selected, skipping: ${advantageToSelect}`);
          } else {
            console.log(`✅ Selected location advantage: ${advantageToSelect}`);
          }
          selectedAdvantages.push(advantageToSelect);
          await this.page.waitForTimeout(100);
        } else {
          console.log(`⚠️ Could not find location advantage option: ${advantageToSelect}`);
        }
      } catch (error) {
        console.log(`⚠️ Error selecting location advantage ${advantageToSelect}: ${error.message}`);
      }
    }
    
    if (selectedAdvantages.length > 0) {
      console.log(`✅ Selected location advantages: ${selectedAdvantages.join(', ')}`);
    }
  }

  /**
   * Click Save and Submit button
   */
  async clickSaveAndSubmitButton() {
    await this.actions.waitForVisibility(this.saveAndSubmitButton);
    await this.actions.clickElement(this.saveAndSubmitButton);
    console.log('✅ Clicked Save and Submit button');
  }

  /**
   * Click Skip to Post button
   */
  async clickSkipToPostButton() {
    await this.actions.waitForVisibility(this.skipToPostButton);
    await this.actions.clickElement(this.skipToPostButton);
    console.log('✅ Clicked Skip to Post button');
  }

  /**
   * Click Confirm & Post property button
   */
  async clickConfirmAndPostPropertyButton() {
    await this.actions.waitForVisibility(this.confirmAndPostPropertyButton);
    await this.actions.clickElement(this.confirmAndPostPropertyButton);
    console.log('✅ Clicked Confirm & Post property button');
  }

  /**
   * Click Add Common Area Furnishing button
   */
  async clickAddCommonAreaFurnishingButton() {
    await this.actions.waitForVisibility(this.addCommonAreaFurnishingButton);
    await this.actions.clickElement(this.addCommonAreaFurnishingButton);
    console.log('✅ Clicked Add Common Area Furnishing button');
  }

  /**
   * Select area unit from dropdown
   * @param {string|number} measureValue - Measure value (can be text like "sq.ft." or number like 1, 2, 3, etc.)
   * @param {string} areaType - Type of area (carpet, builtup, superbuiltup, plot) to determine which dropdown
   */
  async selectAreaMeasure(measureValue, areaType) {
    let dropdownContainer;
    let dropdownOptions;
    
    // Use smart locator that avoids strict mode violations
    dropdownContainer = this.getAreaUnitDropdown(areaType);
    dropdownOptions = this.getAreaUnitDropdownOptions(areaType);
    
    // Click to open dropdown
    await this.actions.waitForVisibility(dropdownContainer);
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    let searchValue = String(measureValue).trim().toLowerCase();
    
    // Try to find and click the option
    const count = await dropdownOptions.count();
    let foundAndClicked = false;
    
    // First, try to match by value in data-custominfo
    for (let i = 0; i < count; i++) {
      const option = dropdownOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === String(measureValue)) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected area measure: ${measureValue} (${text})`);
            foundAndClicked = true;
            break;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content
    if (!foundAndClicked) {
      for (let i = 0; i < count; i++) {
        const option = dropdownOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected area measure by text: ${measureValue} (${text})`);
            foundAndClicked = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No area measure option found matching value: ${measureValue}`);
    }
  }

  /**
   * Select date from availability date calendar picker
   * Parses date from dataMap.AVAILABLE_FROM (supports multiple formats) and selects it from the calendar
   * @param {string} dateString - Date string from dataMap.AVAILABLE_FROM (supports YYYY-MM-DD or full date strings)
   */
  async selectAvailabilityDate(dateString) {
    try {
      if (!dateString || !dateString.trim()) {
        throw new Error('Date string is empty or invalid');
      }

      let year, month, day;

      // Try to parse as YYYY-MM-DD format first
      const dateParts = dateString.trim().split('-');
      if (dateParts.length === 3 && dateParts[0].length === 4) {
        // Format: YYYY-MM-DD
        year = parseInt(dateParts[0], 10);
        month = parseInt(dateParts[1], 10); // 1-12
        day = parseInt(dateParts[2], 10);
      } else {
        // Try to parse as Date object (handles full date strings)
        const dateObj = new Date(dateString.trim());
        if (isNaN(dateObj.getTime())) {
          throw new Error(`Invalid date format. Could not parse: ${dateString}`);
        }
        year = dateObj.getFullYear();
        month = dateObj.getMonth() + 1; // JavaScript months are 0-indexed, so add 1
        day = dateObj.getDate();
      }

      if (isNaN(year) || isNaN(month) || isNaN(day)) {
        throw new Error(`Invalid date values. Year: ${year}, Month: ${month}, Day: ${day}`);
      }

      // Wait for and click the date input to open the calendar
      const dateInput = this.availabilityDateInput.locator('input.datePicker_inputBox__3mHh2');
      await this.actions.waitForVisibility(dateInput);
      await this.actions.clickElement(dateInput);
      await this.page.waitForTimeout(500);

      // Wait for flatpickr calendar to appear
      const calendar = this.page.locator('.flatpickr-calendar').first();
      await calendar.waitFor({ state: 'visible', timeout: 5000 });

      // Get current displayed month and year
      const currentMonthYear = await calendar.locator('.flatpickr-current-month').textContent();
      const currentMonth = parseInt(await calendar.locator('.flatpickr-current-month .flatpickr-monthDropdown-months').evaluate(el => el.value), 10);
      const currentYear = parseInt(await calendar.locator('.flatpickr-current-month .numInputWrapper input').first().inputValue(), 10);

      // Calculate how many months to navigate
      const monthsDiff = (year - currentYear) * 12 + (month - currentMonth);

      // Navigate to the correct month/year
      if (monthsDiff !== 0) {
        const navButton = monthsDiff > 0 
          ? calendar.locator('.flatpickr-next-month') 
          : calendar.locator('.flatpickr-prev-month');
        
        const absDiff = Math.abs(monthsDiff);
        for (let i = 0; i < absDiff; i++) {
          await navButton.click();
          await this.page.waitForTimeout(300);
        }
      }

      // Select the day
      const daySelector = `span.flatpickr-day[aria-label*="${year}"][aria-label*="${this.getMonthName(month)}"][aria-label*="${day}"]`;
      const dayElement = calendar.locator(daySelector).first();
      
      // Alternative: find by day number if aria-label doesn't work
      if (!(await dayElement.count())) {
        // Try finding by day number in the current month view
        const allDays = calendar.locator('span.flatpickr-day:not(.flatpickr-disabled)');
        const dayCount = await allDays.count();
        
        for (let i = 0; i < dayCount; i++) {
          const dayEl = allDays.nth(i);
          const dayText = await dayEl.textContent();
          const ariaLabel = await dayEl.getAttribute('aria-label') || '';
          
          if (parseInt(dayText, 10) === day && 
              (ariaLabel.includes(year.toString()) || ariaLabel.includes(this.getMonthName(month)))) {
            await dayEl.click();
            await this.page.waitForTimeout(300);
            console.log(`✅ Selected availability date: ${dateString} (${year}-${month}-${day})`);
            await this.closeCalendar();
            return;
          }
        }
      } else {
        await dayElement.click();
        await this.page.waitForTimeout(300);
        console.log(`✅ Selected availability date: ${dateString} (${year}-${month}-${day})`);
        await this.closeCalendar();
        return;
      }

      // Fallback: Use JavaScript to set the date directly via flatpickr
      // Format date as YYYY-MM-DD for flatpickr
      const formattedDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      await this.page.evaluate((dateStr) => {
        const input = document.querySelector('#availabilityDate-input input.flatpickr-input');
        if (input && input._flatpickr) {
          input._flatpickr.setDate(dateStr, true);
        }
      }, formattedDate);

      await this.page.waitForTimeout(300);
      console.log(`✅ Selected availability date via JavaScript: ${formattedDate} (from ${dateString})`);
      
      // Close the calendar after selecting the date
      await this.closeCalendar();
    } catch (error) {
      console.error(`Failed to select availability date: ${error.message}`);
      throw error;
    }
  }

  /**
   * Close the flatpickr calendar
   */
  async closeCalendar() {
    try {
      // Try multiple methods to close the calendar
      const calendar = this.page.locator('.flatpickr-calendar').first();
      const isVisible = await calendar.isVisible().catch(() => false);
      
      if (isVisible) {
        // Method 1: Close via flatpickr API
        await this.page.evaluate(() => {
          const input = document.querySelector('#availabilityDate-input input.flatpickr-input');
          if (input && input._flatpickr) {
            input._flatpickr.close();
          }
        });
        
        await this.page.waitForTimeout(200);
        
        // Method 2: If still visible, click outside or press Escape
        const stillVisible = await calendar.isVisible().catch(() => false);
        if (stillVisible) {
          // Press Escape key to close
          await this.page.keyboard.press('Escape');
          await this.page.waitForTimeout(200);
          
          // Method 3: Click outside the calendar (on the input field)
          const dateInput = this.availabilityDateInput.locator('input.datePicker_inputBox__3mHh2');
          await dateInput.click();
          await this.page.waitForTimeout(200);
        }
        
        console.log('✅ Calendar closed successfully');
      }
    } catch (error) {
      console.log(`Note: Calendar close attempt completed (may already be closed): ${error.message}`);
    }
  }

  /**
   * Get month name from month number (1-12)
   * @param {number} month - Month number (1-12)
   * @returns {string} Month name
   */
  getMonthName(month) {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'];
    return months[month - 1];
  }

  /**
   * Select multiple options from "Available For" input based on comma-separated values
   * @param {string} willingToValue - Comma-separated values from dataMap.WILLING_TO (e.g., "Family,Single men")
   */
  async selectAvailableFor(willingToValue) {
    try {
      if (!willingToValue || !willingToValue.trim()) {
        console.log('WILLING_TO value is empty, skipping availableFor selection');
        return;
      }

      // Scroll container once at the beginning
      await this.availableForInput.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500);

      // Split comma-separated values
      const optionsToSelect = willingToValue.split(',').map(opt => opt.trim()).filter(opt => opt);
      
      if (optionsToSelect.length === 0) {
        console.log('No valid options found in WILLING_TO value');
        return;
      }

      const count = await this.availableForOptions.count();
      const selectedOptions = [];

      // For each option to select
      for (const optionToSelect of optionsToSelect) {
        let foundAndSelected = false;

        // Try to find and click the option
        for (let i = 0; i < count; i++) {
          const option = this.availableForOptions.nth(i);
          try {
            const text = await option.locator('span').textContent();
            if (text && text.trim() === optionToSelect) {
              // Check if already selected (has active class or blueRightTick icon)
              const isSelected = await option.evaluate((el) => {
                return el.classList.contains('tags-and-chips_active__37Gi0') ||
                       el.querySelector('i.icon_blueRightTick') !== null;
              }).catch(() => false);

              if (!isSelected) {
                // Use evaluate to click without Playwright's auto-scroll
                await option.evaluate((el) => el.click());
                await this.page.waitForTimeout(100);
                console.log(`✅ Selected availableFor: ${optionToSelect}`);
                selectedOptions.push(optionToSelect);
                foundAndSelected = true;
              } else {
                console.log(`ℹ️ AvailableFor already selected, skipping: ${optionToSelect}`);
                selectedOptions.push(optionToSelect);
                foundAndSelected = true;
              }
              break;
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Could not find availableFor option: ${optionToSelect}`);
        }
      }

      if (selectedOptions.length > 0) {
        console.log(`✅ Selected availableFor: ${selectedOptions.join(', ')}`);
      }
    } catch (error) {
      console.error(`Failed to select availableFor: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select multiple options from "Total Price Includes" input based on comma-separated values
   * @param {string} priceIncludesValue - Comma-separated values from dataMap.PRICE_INCLUDES (e.g., "Laundry,Electricity,Water")
   */
  async selectTotalPriceIncludes(priceIncludesValue) {
    try {
      if (!priceIncludesValue || !priceIncludesValue.trim()) {
        console.log('PRICE_INCLUDES value is empty, skipping totalPriceIncludes selection');
        return;
      }

      // Scroll container once at the beginning
      await this.totalPriceIncludesInput.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500);

      // Split comma-separated values
      const optionsToSelect = priceIncludesValue.split(',').map(opt => opt.trim()).filter(opt => opt);
      
      if (optionsToSelect.length === 0) {
        console.log('No valid options found in PRICE_INCLUDES value');
        return;
      }

      console.log(`Selecting Total Price Includes options: ${optionsToSelect.join(', ')}`);

      const count = await this.totalPriceIncludesOptions.count();
      const selectedOptions = [];

      // For each option to select
      for (const optionToSelect of optionsToSelect) {
        let foundAndSelected = false;

        // Try to find and click the option
        for (let i = 0; i < count; i++) {
          const option = this.totalPriceIncludesOptions.nth(i);
          try {
            const text = await option.locator('span').textContent();
            if (text && text.trim() === optionToSelect) {
              // Check if already selected (has active class or blueRightTick icon)
              const isSelected = await option.evaluate((el) => {
                return el.classList.contains('tags-and-chips_active__37Gi0') ||
                       el.querySelector('i.icon_blueRightTick') !== null;
              }).catch(() => false);

              if (!isSelected) {
                // Use evaluate to click without Playwright's auto-scroll
                await option.evaluate((el) => el.click());
                await this.page.waitForTimeout(100);
                selectedOptions.push(optionToSelect);
                foundAndSelected = true;
                console.log(`✅ Selected Total Price Includes option: ${optionToSelect}`);
                break;
              } else {
                console.log(`Total Price Includes option already selected: ${optionToSelect}`);
                foundAndSelected = true;
                break;
              }
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Could not find Total Price Includes option: ${optionToSelect}`);
        }
      }

      if (selectedOptions.length > 0) {
        console.log(`✅ Selected Total Price Includes: ${selectedOptions.join(', ')}`);
      }
    } catch (error) {
      console.error(`Failed to select totalPriceIncludes: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select agreement option based on value or text from dataMap.AGREEMENT
   * Uses exact matching only
   * @param {string|number} agreementValue - Value from dataMap.AGREEMENT (e.g., 1, 2, "Company lease agreement", "Any")
   */
  async selectAgreement(agreementValue) {
    try {
      await this.actions.waitForVisibility(this.agreementInput);
      const count = await this.agreementOptions.count();
      
      // Convert agreementValue to string for comparison (in case it comes as number)
      const searchValue = String(agreementValue).trim();
      
      // First, try to match by value in data-custominfo (exact match)
      for (let i = 0; i < count; i++) {
        const option = this.agreementOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('span').textContent();
              console.log(`✅ Selected agreement with exact value match: ${agreementValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      // If not found by value, try to match by text content (exact match only)
      for (let i = 0; i < count; i++) {
        const option = this.agreementOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === searchValue) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected agreement with exact text match: ${agreementValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      throw new Error(`No agreement option found with exact match for value: ${agreementValue}`);
    } catch (error) {
      console.error(`Failed to select agreement: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select sharing type (Sharing/Private) based on value from dataMap.ROOM_TYPE
   * @param {string|number} roomTypeValue - Value from dataMap.ROOM_TYPE ("Sharing", "Private", "1", "2")
   */
  async selectSharingType(roomTypeValue) {
    try {
      await this.actions.waitForVisibility(this.sharingTypeInput);
      const count = await this.sharingTypeOptions.count();
      
      // Normalize the search value
      let searchValue = String(roomTypeValue).trim();
      
      // Convert text to numeric value if needed
      const upperValue = searchValue.toUpperCase();
      if (upperValue === 'SHARING' || upperValue === 'SHARE') {
        searchValue = '1';
      } else if (upperValue === 'PRIVATE') {
        searchValue = '2';
      }
      
      // First, try to match by value in data-custominfo (exact match)
      for (let i = 0; i < count; i++) {
        const option = this.sharingTypeOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('span').textContent();
              console.log(`✅ Selected sharing type with exact value match: ${roomTypeValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      // If not found by value, try to match by text content (exact match only)
      for (let i = 0; i < count; i++) {
        const option = this.sharingTypeOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected sharing type with exact text match: ${roomTypeValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      throw new Error(`No sharing type option found with exact match for value: ${roomTypeValue}`);
    } catch (error) {
      console.error(`Failed to select sharing type: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select sharing count (2, 3, 4, 4+) based on value from dataMap.PEOPLE
   * @param {string|number} peopleValue - Value from dataMap.PEOPLE ("2", "3", "4", "5", "4+")
   */
  async selectSharingCount(peopleValue) {
    try {
      await this.actions.waitForVisibility(this.sharingCountInput);
      const count = await this.sharingCountOptions.count();
      
      // Normalize the search value
      let searchValue = String(peopleValue).trim();
      
      // Convert "4+" to "5" (as per the HTML structure where 4+ has value 5)
      if (searchValue === '4+' || searchValue === '4 plus' || searchValue.toLowerCase() === 'four plus') {
        searchValue = '5';
      }
      
      // First, try to match by value in data-custominfo (exact match)
      for (let i = 0; i < count; i++) {
        const option = this.sharingCountOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('span').textContent();
              console.log(`✅ Selected sharing count with exact value match: ${peopleValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      // If not found by value, try to match by text content (exact match only)
      for (let i = 0; i < count; i++) {
        const option = this.sharingCountOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === searchValue) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected sharing count with exact text match: ${peopleValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      throw new Error(`No sharing count option found with exact match for value: ${peopleValue}`);
    } catch (error) {
      console.error(`Failed to select sharing count: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select tenant gender (Girls/Boys/Any) based on value from dataMap.WILLING_TO
   * @param {string|number} willingToValue - Value from dataMap.WILLING_TO ("Girls", "Boys", "Any", "1", "2", "3")
   */
  async selectTenantGender(willingToValue) {
    try {
      await this.actions.waitForVisibility(this.tenantGenderInput);
      const count = await this.tenantGenderOptions.count();
      
      // Normalize the search value
      let searchValue = String(willingToValue).trim();
      
      // Convert text to numeric value if needed
      const upperValue = searchValue.toUpperCase();
      if (upperValue === 'GIRLS' || upperValue === 'GIRL') {
        searchValue = '1';
      } else if (upperValue === 'BOYS' || upperValue === 'BOY') {
        searchValue = '2';
      } else if (upperValue === 'ANY') {
        searchValue = '3';
      }
      
      // First, try to match by value in data-custominfo (exact match)
      for (let i = 0; i < count; i++) {
        const option = this.tenantGenderOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('span').textContent();
              console.log(`✅ Selected tenant gender with exact value match: ${willingToValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      // If not found by value, try to match by text content (exact match only)
      for (let i = 0; i < count; i++) {
        const option = this.tenantGenderOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected tenant gender with exact text match: ${willingToValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      throw new Error(`No tenant gender option found with exact match for value: ${willingToValue}`);
    } catch (error) {
      console.error(`Failed to select tenant gender: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select food availability (Available/Not Available) based on value from dataMap.FOOD_DETAILS
   * @param {string} foodDetailsValue - Value from dataMap.FOOD_DETAILS ("Available", "Not Available", "AVAILABLE", "NOT_AVAILABLE")
   */
  async selectFoodAvailability(foodDetailsValue) {
    try {
      await this.actions.waitForVisibility(this.foodAvailabilityInput);
      const count = await this.foodAvailabilityOptions.count();
      
      // Normalize the search value
      let searchValue = String(foodDetailsValue).trim();
      
      // Convert text to value if needed
      const upperValue = searchValue.toUpperCase();
      if (upperValue === 'AVAILABLE') {
        searchValue = 'AVAILABLE';
      } else if (upperValue === 'NOT AVAILABLE' || upperValue === 'NOT_AVAILABLE') {
        searchValue = 'NOT_AVAILABLE';
      }
      
      // First, try to match by value in data-custominfo (exact match)
      for (let i = 0; i < count; i++) {
        const option = this.foodAvailabilityOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('span').textContent();
              console.log(`✅ Selected food availability with exact value match: ${foodDetailsValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      // If not found by value, try to match by text content (exact match only)
      for (let i = 0; i < count; i++) {
        const option = this.foodAvailabilityOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected food availability with exact text match: ${foodDetailsValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      throw new Error(`No food availability option found with exact match for value: ${foodDetailsValue}`);
    } catch (error) {
      console.error(`Failed to select food availability: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Washroom Available option from radio buttons based on value from dataMap.WASHROOM_AVAILABILITY
   * @param {string|number} washroomValue - Value from dataMap.WASHROOM_AVAILABILITY (1 for "Available", 0 for "Not - Available", or text)
   */
  async selectWashroomAvailable(washroomValue) {
    await this.actions.waitForVisibility(this.washroomAvailableInput);
    const count = await this.washroomAvailableOptions.count();
    
    // Normalize the search value
    let searchValue = String(washroomValue).trim();
    
    // Convert text to numeric value if needed
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'AVAILABLE' || upperValue === 'YES' || upperValue === 'Y') {
      searchValue = '1';
    } else if (upperValue === 'NOT AVAILABLE' || upperValue === 'NOT-AVAILABLE' || upperValue === 'NO' || upperValue === 'N') {
      searchValue = '0';
    }
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.washroomAvailableOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected washroom available with exact value match: ${washroomValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.washroomAvailableOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected washroom available with text match: ${washroomValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No washroom available option found matching value: ${washroomValue}`);
  }

  /**
   * Select Conference Rooms Available option from radio buttons based on value from dataMap.CONFERENCE_ROOM
   * @param {string|number} conferenceRoomValue - Value from dataMap.CONFERENCE_ROOM (1 for "Available", 0 for "Not - Available", or text)
   */
  async selectConferenceRoomsAvailable(conferenceRoomValue) {
    await this.actions.waitForVisibility(this.conferenceRoomsAvailableInput);
    const count = await this.conferenceRoomsAvailableOptions.count();
    
    // Normalize the search value
    let searchValue = String(conferenceRoomValue).trim();
    
    // Convert text to numeric value if needed
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'AVAILABLE' || upperValue === 'YES' || upperValue === 'Y') {
      searchValue = '1';
    } else if (upperValue === 'NOT AVAILABLE' || upperValue === 'NOT-AVAILABLE' || upperValue === 'NO' || upperValue === 'N') {
      searchValue = '0';
    }
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.conferenceRoomsAvailableOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected conference rooms available with exact value match: ${conferenceRoomValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.conferenceRoomsAvailableOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected conference rooms available with text match: ${conferenceRoomValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No conference rooms available option found matching value: ${conferenceRoomValue}`);
  }

  /**
   * Select Lifts Available option from radio buttons based on value from dataMap.LIFTS
   * @param {string|number} liftsValue - Value from dataMap.LIFTS (1 for "Available", 0 for "Not - Available", or text)
   */
  async selectLiftsAvailable(liftsValue) {
    await this.actions.waitForVisibility(this.liftsAvailableInput);
    const count = await this.liftsAvailableOptions.count();
    
    // Normalize the search value
    let searchValue = String(liftsValue).trim();
    
    // Convert text to numeric value if needed
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'AVAILABLE' || upperValue === 'YES' || upperValue === 'Y') {
      searchValue = '1';
    } else if (upperValue === 'NOT AVAILABLE' || upperValue === 'NOT-AVAILABLE' || upperValue === 'NO' || upperValue === 'N') {
      searchValue = '0';
    }
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.liftsAvailableOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected lifts available with exact value match: ${liftsValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.liftsAvailableOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected lifts available with text match: ${liftsValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No lifts available option found matching value: ${liftsValue}`);
  }

  /**
   * Check if Modern Lifts Available checkbox is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isModernLiftsAvailableCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.modernLiftsAvailableCheckbox, 'Modern Lifts Available Checkbox');
  }

  /**
   * Click Modern Lifts Available checkbox
   */
  async clickModernLiftsAvailableCheckbox() {
    await this.actions.waitForVisibility(this.modernLiftsAvailableCheckbox);
    const checkbox = this.modernLiftsAvailableCheckbox.locator('input[type="checkbox"]').first();
    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      await this.actions.clickElement(this.modernLiftsAvailableCheckbox);
      console.log('✅ Clicked Modern Lifts Available checkbox');
    } else {
      console.log('Modern Lifts Available checkbox is already checked');
    }
    await this.page.waitForTimeout(300);
  }

  /**
   * Select Commercial Parking Available option from radio buttons based on value from dataMap.PARKING
   * @param {string|number} parkingValue - Value from dataMap.PARKING (1 for "Available", 0 for "Not - Available", or text)
   */
  async selectCommercialParkingAvailable(parkingValue) {
    await this.actions.waitForVisibility(this.commercialParkingAvailableInput);
    const count = await this.commercialParkingAvailableOptions.count();
    
    // Normalize the search value
    let searchValue = String(parkingValue).trim();
    
    // Convert text to numeric value if needed
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'AVAILABLE' || upperValue === 'YES' || upperValue === 'Y') {
      searchValue = '1';
    } else if (upperValue === 'NOT AVAILABLE' || upperValue === 'NOT-AVAILABLE' || upperValue === 'NO' || upperValue === 'N') {
      searchValue = '0';
    }
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.commercialParkingAvailableOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected commercial parking available with exact value match: ${parkingValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.commercialParkingAvailableOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected commercial parking available with text match: ${parkingValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No commercial parking available option found matching value: ${parkingValue}`);
  }

  /**
   * Select Covered Parking Type options from radio buttons
   * Supports both single selection (dataMap.COVERED_PARKING_TYPE) and multi-selection (dataMap.HIGHLIGHTS with comma-separated values)
   * @param {string} parkingTypeValue - Single value (e.g., "Stilt") or comma-separated values (e.g., "Stilt, Ground")
   */
  async selectCoveredParkingType(parkingTypeValue) {
    try {
      if (!parkingTypeValue || !parkingTypeValue.trim()) {
        console.log('Parking type value is empty, skipping covered parking type selection');
        return;
      }

      await this.actions.waitForVisibility(this.coveredParkingTypeInput);

      // Split comma-separated values and normalize (supports both single and multi-selection)
      const parkingTypesToSelect = parkingTypeValue.split(',').map(type => type.trim().toLowerCase()).filter(type => type);

      if (parkingTypesToSelect.length === 0) {
        console.log('No valid parking types found in value');
        return;
      }

      console.log(`Selecting Covered Parking Types: ${parkingTypesToSelect.join(', ')}`);

      const count = await this.coveredParkingTypeOptions.count();

      // Process each parking type to select
      for (const parkingType of parkingTypesToSelect) {
        let foundAndSelected = false;

        // Try to find and click the option
        for (let i = 0; i < count; i++) {
          const option = this.coveredParkingTypeOptions.nth(i);
          try {
            const text = await option.locator('span').textContent();
            const normalizedText = text ? text.trim().toLowerCase() : '';

            // Match parking type by text content
            if (normalizedText === parkingType ||
                (parkingType === 'stilt' && normalizedText === 'stilt') ||
                (parkingType === 'ground' && normalizedText === 'ground') ||
                (parkingType === 'basement' && normalizedText === 'basement')) {

              // Check if already selected (for radio buttons, only one can be active)
              const isActive = await option.locator('.radioInput_active__2BRQm').count() > 0;

              if (!isActive) {
                await this.actions.clickElement(option);
                console.log(`✅ Selected covered parking type: ${text.trim()}`);
                await this.page.waitForTimeout(300);
              } else {
                console.log(`Parking type "${text.trim()}" is already selected`);
              }

              foundAndSelected = true;
              break;
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Parking type "${parkingType}" not found in covered parking options`);
        }
      }
    } catch (error) {
      console.log(`⚠️ Error selecting covered parking types: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Highlights options from clickable chips/tags based on comma-separated values from dataMap.HIGHLIGHTS
   * @param {string} highlightsValue - Comma-separated values from dataMap.HIGHLIGHTS (e.g., "Lift(s)", "Roof Rights", "Security Guard")
   */
  async selectHighlights(highlightsValue) {
    try {
      if (!highlightsValue || !highlightsValue.trim()) {
        console.log('HIGHLIGHTS value is empty, skipping highlights selection');
        return;
      }

      await this.actions.waitForVisibility(this.highlightsInput);

      // Split comma-separated values and normalize
      const highlightsToSelect = highlightsValue.split(',').map(highlight => highlight.trim().toLowerCase()).filter(highlight => highlight);

      if (highlightsToSelect.length === 0) {
        console.log('No valid highlights found in HIGHLIGHTS value');
        return;
      }

      console.log(`Selecting Highlights: ${highlightsToSelect.join(', ')}`);

      const count = await this.highlightsOptions.count();

      // Process each highlight to select
      for (const highlight of highlightsToSelect) {
        let foundAndSelected = false;

        // Try to find and click the highlight chip
        for (let i = 0; i < count; i++) {
          const option = this.highlightsOptions.nth(i);
          try {
            const text = await option.locator('span').textContent();
            const normalizedText = text ? text.trim().toLowerCase() : '';

            // Match highlight by text content
            if (normalizedText === highlight ||
                (highlight === 'lift(s)' && normalizedText === 'lift(s)') ||
                (highlight === 'roof rights' && normalizedText === 'roof rights') ||
                (highlight === 'security guard' && normalizedText === 'security guard')) {

              // Check if already selected (look for active/selected state)
              const isActive = await option.locator('.tags-and-chips_active, .active').count() > 0;

              if (!isActive) {
                await this.actions.clickElement(option);
                console.log(`✅ Selected highlight: ${text.trim()}`);
                await this.page.waitForTimeout(300);
              } else {
                console.log(`Highlight "${text.trim()}" is already selected`);
              }

              foundAndSelected = true;
              break;
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Highlight "${highlight}" not found in highlights options`);
        }
      }
    } catch (error) {
      console.log(`⚠️ Error selecting highlights: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Boundary Wall option from radio buttons based on value from dataMap.BOUNDARY_WALL
   * @param {string|number} boundaryWallValue - Value from dataMap.BOUNDARY_WALL (1/"Yes"/"Y"/true for "Yes", 0/"No"/"N"/false for "No")
   */
  async selectBoundaryWall(boundaryWallValue) {
    await this.actions.waitForVisibility(this.isBoundaryWallMadeInput);
    const count = await this.isBoundaryWallMadeOptions.count();

    // Normalize the search value
    let searchValue = String(boundaryWallValue).trim();

    // Convert text to boolean value if needed
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'YES' || upperValue === 'Y' || upperValue === 'TRUE' || upperValue === '1') {
      searchValue = 'true';
    } else if (upperValue === 'NO' || upperValue === 'N' || upperValue === 'FALSE' || upperValue === '0') {
      searchValue = 'false';
    }

    // First, try to match by data-custominfo value (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.isBoundaryWallMadeOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected boundary wall with exact value match: ${boundaryWallValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }

    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.isBoundaryWallMadeOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected boundary wall with text match: ${boundaryWallValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }

    throw new Error(`No boundary wall option found matching value: ${boundaryWallValue}`);
  }

  /**
   * Select Construction Done option from radio buttons based on value from dataMap.CONSTRUCTION_DONE
   * @param {string|number} constructionValue - Value from dataMap.CONSTRUCTION_DONE (1/"Yes"/"Y" for "Yes", 0/"No"/"N" for "No")
   */
  async selectConstructionDone(constructionValue) {
    await this.actions.waitForVisibility(this.isConstructionInput);
    const count = await this.isConstructionOptions.count();

    // Normalize the search value
    let searchValue = String(constructionValue).trim();

    // Convert text to Y/N value if needed
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'YES' || upperValue === 'Y' || upperValue === 'TRUE' || upperValue === '1') {
      searchValue = 'Y';
    } else if (upperValue === 'NO' || upperValue === 'N' || upperValue === 'FALSE' || upperValue === '0') {
      searchValue = 'N';
    }

    // First, try to match by data-custominfo value (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.isConstructionOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected construction done with exact value match: ${constructionValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }

    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.isConstructionOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected construction done with text match: ${constructionValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }

    throw new Error(`No construction done option found matching value: ${constructionValue}`);
  }

  /**
   * Select Open Sides option from radio buttons based on value from dataMap.OPEN_SIDES
   * @param {string|number} openSidesValue - Value from dataMap.OPEN_SIDES (1, 2, 3, or 4 for "3+")
   */
  async selectOpenSides(openSidesValue) {
    await this.actions.waitForVisibility(this.openSideNumInput);
    const count = await this.openSideNumOptions.count();

    // Normalize the search value
    let searchValue = String(openSidesValue).trim();

    // Convert text to numeric value if needed
    const upperValue = searchValue.toUpperCase();
    if (upperValue === '3+' || upperValue === '3PLUS' || upperValue === 'MORE THAN 3') {
      searchValue = '4';
    } else if (upperValue === '1' || upperValue === 'ONE') {
      searchValue = '1';
    } else if (upperValue === '2' || upperValue === 'TWO') {
      searchValue = '2';
    } else if (upperValue === '3' || upperValue === 'THREE') {
      searchValue = '3';
    }

    // First, try to match by data-custominfo value (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.openSideNumOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected open sides with exact value match: ${openSidesValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }

    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.openSideNumOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected open sides with text match: ${openSidesValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }

    throw new Error(`No open sides option found matching value: ${openSidesValue}`);
  }

  /**
   * Select Approved Authority options from clickable chips/tags based on comma-separated values from dataMap.APPROVAL
   * @param {string} approvalValue - Comma-separated values from dataMap.APPROVAL (e.g., "YEIDA", "UPAVP", "NOIDA")
   */
  async selectApprovedAuthority(approvalValue) {
    try {
      if (!approvalValue || !approvalValue.trim()) {
        console.log('APPROVAL value is empty, skipping approved authority selection');
        return;
      }

      await this.actions.waitForVisibility(this.approvedAuthorityInput);

      // Split comma-separated values and normalize
      const authoritiesToSelect = approvalValue.split(',').map(authority => authority.trim().toLowerCase()).filter(authority => authority);

      if (authoritiesToSelect.length === 0) {
        console.log('No valid authorities found in APPROVAL value');
        return;
      }

      console.log(`Selecting Approved Authorities: ${authoritiesToSelect.join(', ')}`);

      const count = await this.approvedAuthorityOptions.count();

      // Process each authority to select
      for (const authority of authoritiesToSelect) {
        let foundAndSelected = false;

        // Try to find and click the authority chip
        for (let i = 0; i < count; i++) {
          const option = this.approvedAuthorityOptions.nth(i);
          try {
            const text = await option.locator('span').textContent();
            const normalizedText = text ? text.trim().toLowerCase() : '';

            // Match authority by text content
            if (normalizedText === authority ||
                (authority === 'yeida' && normalizedText === 'yeida') ||
                (authority === 'upavp' && normalizedText === 'upavp') ||
                (authority === 'noida' && normalizedText === 'noida')) {

              // Check if already selected (look for active/selected state)
              const isActive = await option.locator('.tags-and-chips_active__37Gi0').count() > 0;

              if (!isActive) {
                await this.actions.clickElement(option);
                console.log(`✅ Selected approved authority: ${text.trim()}`);
                await this.page.waitForTimeout(300);
              } else {
                console.log(`Approved authority "${text.trim()}" is already selected`);
              }

              foundAndSelected = true;
              break;
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Approved authority "${authority}" not found in approved authority options`);
        }
      }
    } catch (error) {
      console.log(`⚠️ Error selecting approved authorities: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Meal Type option from radio buttons based on value from dataMap.MEAL_TYPE
   * @param {string} mealTypeValue - Value from dataMap.MEAL_TYPE ("VEG" for "Only Veg", "VEG_NONVEG" for "Veg & Non Veg")
   */
  async selectMealType(mealTypeValue) {
    await this.actions.waitForVisibility(this.foodTypeInput);
    const count = await this.foodTypeOptions.count();

    // Normalize the search value
    let searchValue = String(mealTypeValue).trim().toUpperCase();

    // First, try to match by data-custominfo value (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.foodTypeOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected meal type with exact value match: ${mealTypeValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }

    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.foodTypeOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected meal type with text match: ${mealTypeValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }

    throw new Error(`No meal type option found matching value: ${mealTypeValue}`);
  }

  /**
   * Select Meal Availability Weekdays options from clickable chips/tags based on comma-separated values from dataMap.MEAL_WEEKDAYS
   * @param {string} mealWeekdaysValue - Comma-separated values from dataMap.MEAL_WEEKDAYS (e.g., "Breakfast", "Lunch", "Dinner")
   */
  async selectMealAvailabilityWeekdays(mealWeekdaysValue) {
    try {
      if (!mealWeekdaysValue || !mealWeekdaysValue.trim()) {
        console.log('MEAL_WEEKDAYS value is empty, skipping meal availability weekdays selection');
        return;
      }

      await this.actions.waitForVisibility(this.foodAvailabilityWeekdaysInput);

      // Split comma-separated values and normalize
      const mealsToSelect = mealWeekdaysValue.split(',').map(meal => meal.trim().toLowerCase()).filter(meal => meal);

      if (mealsToSelect.length === 0) {
        console.log('No valid meals found in MEAL_WEEKDAYS value');
        return;
      }

      console.log(`Selecting Meal Availability Weekdays: ${mealsToSelect.join(', ')}`);

      const count = await this.foodAvailabilityWeekdaysOptions.count();

      // Process each meal to select
      for (const meal of mealsToSelect) {
        let foundAndSelected = false;

        // Try to find and click the meal chip
        for (let i = 0; i < count; i++) {
          const option = this.foodAvailabilityWeekdaysOptions.nth(i);
          try {
            const text = await option.locator('span').textContent();
            const normalizedText = text ? text.trim().toLowerCase() : '';

            // Match meal by text content
            if (normalizedText === meal ||
                (meal === 'breakfast' && normalizedText === 'breakfast') ||
                (meal === 'lunch' && normalizedText === 'lunch') ||
                (meal === 'dinner' && normalizedText === 'dinner')) {

              // Check if already selected (look for active/selected state)
              const isActive = await option.locator('.tags-and-chips_active__37Gi0').count() > 0;

              if (!isActive) {
                await this.actions.clickElement(option);
                console.log(`✅ Selected meal availability weekday: ${text.trim()}`);
                await this.page.waitForTimeout(300);
              } else {
                console.log(`Meal availability "${text.trim()}" is already selected`);
              }

              foundAndSelected = true;
              break;
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Meal "${meal}" not found in meal availability weekdays options`);
        }
      }
    } catch (error) {
      console.log(`⚠️ Error selecting meal availability weekdays: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Meal Availability Weekends options from clickable chips/tags based on comma-separated values from dataMap.MEAL_WEEKENDS
   * @param {string} mealWeekendsValue - Comma-separated values from dataMap.MEAL_WEEKENDS (e.g., "Breakfast", "Lunch", "Dinner")
   */
  async selectMealAvailabilityWeekends(mealWeekendsValue) {
    try {
      if (!mealWeekendsValue || !mealWeekendsValue.trim()) {
        console.log('MEAL_WEEKENDS value is empty, skipping meal availability weekends selection');
        return;
      }

      await this.actions.waitForVisibility(this.foodAvailabilityWeekendsInput);

      // Split comma-separated values and normalize
      const mealsToSelect = mealWeekendsValue.split(',').map(meal => meal.trim().toLowerCase()).filter(meal => meal);

      if (mealsToSelect.length === 0) {
        console.log('No valid meals found in MEAL_WEEKENDS value');
        return;
      }

      console.log(`Selecting Meal Availability Weekends: ${mealsToSelect.join(', ')}`);

      const count = await this.foodAvailabilityWeekendsOptions.count();

      // Process each meal to select
      for (const meal of mealsToSelect) {
        let foundAndSelected = false;

        // Try to find and click the meal chip
        for (let i = 0; i < count; i++) {
          const option = this.foodAvailabilityWeekendsOptions.nth(i);
          try {
            const text = await option.locator('span').textContent();
            const normalizedText = text ? text.trim().toLowerCase() : '';

            // Match meal by text content
            if (normalizedText === meal ||
                (meal === 'breakfast' && normalizedText === 'breakfast') ||
                (meal === 'lunch' && normalizedText === 'lunch') ||
                (meal === 'dinner' && normalizedText === 'dinner')) {

              // Check if already selected (look for active/selected state)
              const isActive = await option.locator('.tags-and-chips_active__37Gi0').count() > 0;

              if (!isActive) {
                await this.actions.clickElement(option);
                console.log(`✅ Selected meal availability weekend: ${text.trim()}`);
                await this.page.waitForTimeout(300);
              } else {
                console.log(`Meal availability "${text.trim()}" is already selected`);
              }

              foundAndSelected = true;
              break;
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Meal "${meal}" not found in meal availability weekends options`);
        }
      }
    } catch (error) {
      console.log(`⚠️ Error selecting meal availability weekends: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Food Charge Type option from radio buttons based on value from dataMap.FOOD_CHARGE
   * @param {string} foodChargeValue - Value from dataMap.FOOD_CHARGE ("INCLUDED" for "Included in rent", "ADDITIONAL_MEAL" for "Per meal basis", "ADDITIONAL_MONTH" for "Fixed monthly amount")
   */
  async selectFoodChargeType(foodChargeValue) {
    await this.actions.waitForVisibility(this.foodChargeTypeInput);
    const count = await this.foodChargeTypeOptions.count();

    // Normalize the search value
    let searchValue = String(foodChargeValue).trim().toUpperCase();

    // First, try to match by data-custominfo value (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.foodChargeTypeOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected food charge type with exact value match: ${foodChargeValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }

    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.foodChargeTypeOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected food charge type with text match: ${foodChargeValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }

    throw new Error(`No food charge type option found matching value: ${foodChargeValue}`);
  }

  /**
   * Fill Breakfast Charge input field based on dataMap.BREAKFAST
   * @param {string|number} breakfastValue - Value from dataMap.BREAKFAST
   */
  async fillBreakfastCharge(breakfastValue) {
    try {
      if (!breakfastValue || breakfastValue.toString().trim() === '') {
        console.log('BREAKFAST value is empty, skipping breakfast charge input');
        return;
      }

      console.log(`Filling Breakfast Charge: ${breakfastValue}`);
      await this.actions.fillInput(this.breakfastChargeInput, breakfastValue.toString());
      console.log(`✅ Filled Breakfast Charge: ${breakfastValue}`);
      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error filling breakfast charge: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill Lunch Charge input field based on dataMap.LUNCH
   * @param {string|number} lunchValue - Value from dataMap.LUNCH
   */
  async fillLunchCharge(lunchValue) {
    try {
      if (!lunchValue || lunchValue.toString().trim() === '') {
        console.log('LUNCH value is empty, skipping lunch charge input');
        return;
      }

      console.log(`Filling Lunch Charge: ${lunchValue}`);
      await this.actions.fillInput(this.lunchChargeInput, lunchValue.toString());
      console.log(`✅ Filled Lunch Charge: ${lunchValue}`);
      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error filling lunch charge: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill Dinner Charge input field based on dataMap.DINNER
   * @param {string|number} dinnerValue - Value from dataMap.DINNER
   */
  async fillDinnerCharge(dinnerValue) {
    try {
      if (!dinnerValue || dinnerValue.toString().trim() === '') {
        console.log('DINNER value is empty, skipping dinner charge input');
        return;
      }

      console.log(`Filling Dinner Charge: ${dinnerValue}`);
      await this.actions.fillInput(this.dinnerChargeInput, dinnerValue.toString());
      console.log(`✅ Filled Dinner Charge: ${dinnerValue}`);
      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error filling dinner charge: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill Food Charge input field based on dataMap.TOTAL_CHARGE
   * @param {string|number} foodChargeValue - Value from dataMap.TOTAL_CHARGE
   */
  async fillFoodCharge(foodChargeValue) {
    try {
      if (!foodChargeValue || foodChargeValue.toString().trim() === '') {
        console.log('TOTAL_CHARGE value is empty, skipping food charge input');
        return;
      }

      console.log(`Filling Food Charge: ${foodChargeValue}`);
      await this.actions.fillInput(this.foodChargeInput, foodChargeValue.toString());
      console.log(`✅ Filled Food Charge: ${foodChargeValue}`);
      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error filling food charge: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill Available Rooms input field based on dataMap.NUM_ROOM
   * @param {string|number} availableRoomsValue - Value from dataMap.NUM_ROOM
   */
  async fillAvailableRooms(availableRoomsValue) {
    try {
      if (!availableRoomsValue || availableRoomsValue.toString().trim() === '') {
        console.log('NUM_ROOM value is empty, skipping available rooms input');
        return;
      }

      console.log(`Filling Available Rooms: ${availableRoomsValue}`);
      await this.actions.fillInput(this.availableRoomsInput, availableRoomsValue.toString());
      console.log(`✅ Filled Available Rooms: ${availableRoomsValue}`);
      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error filling available rooms: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill Assured Returns input field
   * First clicks "Add Assured Returns" button, then fills the input field
   * @param {string|number} assuredReturnsValue - Assured returns value from dataMap.ASSURED_RETURNS
   */
  async fillAssuredReturns(assuredReturnsValue) {
    try {
      if (!assuredReturnsValue || assuredReturnsValue.toString().trim() === '') {
        console.log('ASSURED_RETURNS value is empty, skipping assured returns input');
        return;
      }

      console.log(`Filling Assured Returns: ${assuredReturnsValue}`);

      // First, click "Add Assured Returns" button
      try {
        await this.actions.waitForVisibility(this.addAssuredReturnsButton);
        await this.actions.clickElement(this.addAssuredReturnsButton);
        console.log(`✅ Clicked "Add Assured Returns" button`);
        await this.page.waitForTimeout(500);
      } catch (error) {
        // Check if input is already visible (button might have been clicked already)
        const isInputVisible = await this.assuredReturnsInput.isVisible({ timeout: 1000 }).catch(() => false);
        if (!isInputVisible) {
          throw new Error(`Could not click "Add Assured Returns" button: ${error.message}`);
        }
        console.log(`Input field already visible, skipping button click`);
      }

      // Wait for input field to appear and fill it
      await this.assuredReturnsInput.waitFor({ state: 'visible', timeout: 5000 });
      await this.actions.fillInput(this.assuredReturnsInput, assuredReturnsValue.toString());
      console.log(`✅ Filled Assured Returns: ${assuredReturnsValue}`);
      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error filling assured returns: ${error.message}`);
      throw error;
    }
  }

  /**
   * Fill Lease Guarantee input field
   * First clicks "Add Lease Guarantee" button, then fills the input field
   * @param {string|number} leaseGuaranteeValue - Lease guarantee value from dataMap.LEASE_GUARANTEE
   */
  async fillLeaseGuarantee(leaseGuaranteeValue) {
    try {
      if (!leaseGuaranteeValue || leaseGuaranteeValue.toString().trim() === '') {
        console.log('LEASE_GUARANTEE value is empty, skipping lease guarantee input');
        return;
      }

      console.log(`Filling Lease Guarantee: ${leaseGuaranteeValue}`);

      // First, click "Add Lease Guarantee" button
      try {
        await this.actions.waitForVisibility(this.addLeaseGuaranteeButton);
        await this.actions.clickElement(this.addLeaseGuaranteeButton);
        console.log(`✅ Clicked "Add Lease Guarantee" button`);
        await this.page.waitForTimeout(500);
      } catch (error) {
        // Check if input is already visible (button might have been clicked already)
        const isInputVisible = await this.leaseGuaranteeInput.isVisible({ timeout: 1000 }).catch(() => false);
        if (!isInputVisible) {
          throw new Error(`Could not click "Add Lease Guarantee" button: ${error.message}`);
        }
        console.log(`Input field already visible, skipping button click`);
      }

      // Wait for input field to appear and fill it
      await this.leaseGuaranteeInput.waitFor({ state: 'visible', timeout: 5000 });
      await this.actions.fillInput(this.leaseGuaranteeInput, leaseGuaranteeValue.toString());
      console.log(`✅ Filled Lease Guarantee: ${leaseGuaranteeValue}`);
      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error filling lease guarantee: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Walls Type option from radio buttons based on value from dataMap.CONSTRUCTION_STATUS
   * @param {string|number} constructionStatusValue - Value from dataMap.CONSTRUCTION_STATUS ("No walls" for 1, "Brick walls" for 2, "Cemented walls" for 3, "Plastered walls" for 4)
   */
  async selectWallsType(constructionStatusValue) {
    await this.actions.waitForVisibility(this.wallsTypeInput);
    const count = await this.wallsTypeOptions.count();

    // Normalize the search value
    let searchValue = String(constructionStatusValue).trim().toLowerCase();

    // First, try to match by data-custominfo value (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.wallsTypeOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected walls type with exact value match: ${constructionStatusValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }

    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.wallsTypeOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected walls type with text match: ${constructionStatusValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }

    throw new Error(`No walls type option found matching value: ${constructionStatusValue}`);
  }

  /**
   * Select Doors Available option from radio buttons based on value from dataMap.DOORS_CONSTRUCTION
   * @param {string|boolean} doorsConstructionValue - Value from dataMap.DOORS_CONSTRUCTION ("Yes" for true, "No" for false)
   */
  async selectDoorsAvailable(doorsConstructionValue) {
    await this.actions.waitForVisibility(this.doorsAvailableInput);
    const count = await this.doorsAvailableOptions.count();

    // Normalize the search value
    let searchValue = String(doorsConstructionValue).trim().toLowerCase();

    // Convert various true/false representations
    if (searchValue === 'yes' || searchValue === 'true' || searchValue === '1' || searchValue === 'y') {
      searchValue = 'true';
    } else if (searchValue === 'no' || searchValue === 'false' || searchValue === '0' || searchValue === 'n') {
      searchValue = 'false';
    }

    // First, try to match by data-custominfo value (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.doorsAvailableOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected doors available with exact value match: ${doorsConstructionValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }

    // If not found by value, try to match by text content (case-insensitive)
    for (let i = 0; i < count; i++) {
      const option = this.doorsAvailableOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase() : '';
        if (normalizedText === searchValue.toLowerCase() ||
            (searchValue === 'true' && normalizedText === 'yes') ||
            (searchValue === 'false' && normalizedText === 'no')) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected doors available with text match: ${doorsConstructionValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }

    throw new Error(`No doors available option found matching value: ${doorsConstructionValue}`);
  }

  /**
   * Select Shop Located In option from radio buttons based on value from dataMap.SHOP_TYPE
   * @param {string|number} shopTypeValue - Value from dataMap.SHOP_TYPE (1 for "Mall", 2 for "Commercial Project", 3 for "Residential Project", 4 for "Retail Complex/Building", 5 for "Market / High Street", 6 for "Others")
   */
  async selectShopLocatedIn(shopTypeValue) {
    await this.actions.waitForVisibility(this.shopLocatedInInput);
    const count = await this.shopLocatedInOptions.count();

    // Normalize the search value
    let searchValue = String(shopTypeValue).trim().toLowerCase();

    // Map text values to numeric values
    if (searchValue === 'mall' || searchValue === '1') {
      searchValue = '1';
    } else if (searchValue === 'commercial project' || searchValue === 'commercial' || searchValue === '2') {
      searchValue = '2';
    } else if (searchValue === 'residential project' || searchValue === 'residential' || searchValue === '3') {
      searchValue = '3';
    } else if (searchValue === 'retail complex/building' || searchValue === 'retail complex' || searchValue === 'retail' || searchValue === '4') {
      searchValue = '4';
    } else if (searchValue === 'market / high street' || searchValue === 'market' || searchValue === 'high street' || searchValue === 'highstreet' || searchValue === '5') {
      searchValue = '5';
    } else if (searchValue === 'others' || searchValue === 'other' || searchValue === '6') {
      searchValue = '6';
    }

    // First, try to match by data-custominfo value (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.shopLocatedInOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected shop located in with exact value match: ${shopTypeValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }

    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.shopLocatedInOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected shop located in with text match: ${shopTypeValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }

    throw new Error(`No shop located in option found matching value: ${shopTypeValue}`);
  }

  /**
   * Fill Shop Located In Others input field based on dataMap.SHOP_OTHERS
   * @param {string} shopOthersValue - Value from dataMap.SHOP_OTHERS
   */
  async fillShopLocatedInOthers(shopOthersValue) {
    try {
      if (!shopOthersValue || shopOthersValue.toString().trim() === '') {
        console.log('SHOP_OTHERS value is empty, skipping shop located in others input');
        return;
      }

      console.log(`Filling Shop Located In Others: ${shopOthersValue}`);
      await this.actions.fillInput(this.shopLocatedInOthersInput, shopOthersValue.toString());
      console.log(`✅ Filled Shop Located In Others: ${shopOthersValue}`);
      await this.page.waitForTimeout(300);
    } catch (error) {
      console.log(`⚠️ Error filling shop located in others: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Washroom Type options from clickable chips/tags based on comma-separated values from dataMap.WASHROOM_TYPE
   * @param {string} washroomTypeValue - Comma-separated values from dataMap.WASHROOM_TYPE (e.g., "Private washrooms", "Public washrooms", "Not Available")
   */
  async selectWashroomType(washroomTypeValue) {
    try {
      if (!washroomTypeValue || !washroomTypeValue.trim()) {
        console.log('WASHROOM_TYPE value is empty, skipping washroom type selection');
        return;
      }

      // Scroll container once at the beginning
      await this.washroomTypesInput.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500);

      // Split comma-separated values and normalize
      const optionsToSelect = washroomTypeValue.split(',').map(opt => opt.trim()).filter(opt => opt);
      
      if (optionsToSelect.length === 0) {
        console.log('No valid options found in WASHROOM_TYPE value');
        return;
      }

      console.log(`Selecting Washroom Type options: ${optionsToSelect.join(', ')}`);

      const count = await this.washroomTypesOptions.count();
      const selectedOptions = [];

      // For each option to select
      for (const optionToSelect of optionsToSelect) {
        let foundAndSelected = false;
        const normalizedOption = optionToSelect.toLowerCase().trim();

        // Try to find and click the option
        for (let i = 0; i < count; i++) {
          const option = this.washroomTypesOptions.nth(i);
          try {
            // Get text and data-custominfo value
            const text = await option.locator('span').textContent();
            const normalizedText = text ? text.trim().toLowerCase() : '';
            
            // Get data-custominfo value
            const customInfoValue = await option.evaluate((el) => {
              const dataAttr = el.getAttribute('data-custominfo');
              if (dataAttr) {
                try {
                  const parsed = JSON.parse(dataAttr);
                  return parsed.custom_object?.value?.toString().toLowerCase();
                } catch {
                  return null;
                }
              }
              return null;
            }).catch(() => null);

            // Match by text content or by value (1, 2, RESET)
            const matches = normalizedText === normalizedOption ||
                           (customInfoValue && (
                             ((normalizedOption === '1' || normalizedOption === 'private washrooms') && customInfoValue === '1') ||
                             ((normalizedOption === '2' || normalizedOption === 'public washrooms') && customInfoValue === '2') ||
                             ((normalizedOption === 'reset' || normalizedOption === 'not available') && customInfoValue === 'reset')
                           ));

            if (matches) {
              // Check if already selected (has active class or blueRightTick icon)
              const isSelected = await option.evaluate((el) => {
                return el.classList.contains('tags-and-chips_active__37Gi0') ||
                       el.querySelector('i.icon_blueRightTick') !== null;
              }).catch(() => false);

              if (!isSelected) {
                // Use evaluate to click without Playwright's auto-scroll
                await option.evaluate((el) => el.click());
                selectedOptions.push(text.trim());
                foundAndSelected = true;
                await this.page.waitForTimeout(100); // Small wait between clicks
                break;
              } else {
                console.log(`Option "${text.trim()}" is already selected, skipping`);
                foundAndSelected = true;
                break;
              }
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Option "${optionToSelect}" not found in Washroom Types`);
        }
      }

      if (selectedOptions.length > 0) {
        console.log(`✅ Successfully selected ${selectedOptions.length} washroom type(s): ${selectedOptions.join(', ')}`);
      }
    } catch (error) {
      console.log(`⚠️ Error selecting washroom types: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Located Near options from clickable chips/tags based on comma-separated values from dataMap.LOCATED_NEAR
   * @param {string} locatedNearValue - Comma-separated values from dataMap.LOCATED_NEAR (e.g., "Entrance", "Elevator", "Stairs" or "1", "2", "3")
   */
  async selectLocatedNear(locatedNearValue) {
    try {
      if (!locatedNearValue || !locatedNearValue.trim()) {
        console.log('LOCATED_NEAR value is empty, skipping located near selection');
        return;
      }

      // Scroll container once at the beginning
      await this.locatedNearInput.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500);

      // Split comma-separated values and normalize
      const optionsToSelect = locatedNearValue.split(',').map(opt => opt.trim()).filter(opt => opt);
      
      if (optionsToSelect.length === 0) {
        console.log('No valid options found in LOCATED_NEAR value');
        return;
      }

      console.log(`Selecting Located Near options: ${optionsToSelect.join(', ')}`);

      const count = await this.locatedNearOptions.count();
      const selectedOptions = [];

      // For each option to select
      for (const optionToSelect of optionsToSelect) {
        let foundAndSelected = false;
        const normalizedOption = optionToSelect.toLowerCase().trim();

        // Try to find and click the option
        for (let i = 0; i < count; i++) {
          const option = this.locatedNearOptions.nth(i);
          try {
            // Get text and data-custominfo value
            const text = await option.locator('span').textContent();
            const normalizedText = text ? text.trim().toLowerCase() : '';
            
            // Get data-custominfo value
            const customInfoValue = await option.evaluate((el) => {
              const dataAttr = el.getAttribute('data-custominfo');
              if (dataAttr) {
                try {
                  const parsed = JSON.parse(dataAttr);
                  return parsed.custom_object?.value?.toString().toLowerCase();
                } catch {
                  return null;
                }
              }
              return null;
            }).catch(() => null);

            // Match by text content or by value (1, 2, 3)
            const matches = normalizedText === normalizedOption ||
                           (customInfoValue && (
                             ((normalizedOption === '1' || normalizedOption === 'entrance') && customInfoValue === '1') ||
                             ((normalizedOption === '2' || normalizedOption === 'elevator') && customInfoValue === '2') ||
                             ((normalizedOption === '3' || normalizedOption === 'stairs') && customInfoValue === '3')
                           ));

            if (matches) {
              // Check if already selected (has active class or blueRightTick icon)
              const isSelected = await option.evaluate((el) => {
                return el.classList.contains('tags-and-chips_active__37Gi0') ||
                       el.querySelector('i.icon_blueRightTick') !== null;
              }).catch(() => false);

              if (!isSelected) {
                // Use evaluate to click without Playwright's auto-scroll
                await option.evaluate((el) => el.click());
                selectedOptions.push(text.trim());
                foundAndSelected = true;
                await this.page.waitForTimeout(100); // Small wait between clicks
                break;
              } else {
                console.log(`Option "${text.trim()}" is already selected, skipping`);
                foundAndSelected = true;
                break;
              }
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Option "${optionToSelect}" not found in Located Near`);
        }
      }

      if (selectedOptions.length > 0) {
        console.log(`✅ Successfully selected ${selectedOptions.length} located near option(s): ${selectedOptions.join(', ')}`);
      }
    } catch (error) {
      console.log(`⚠️ Error selecting located near options: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Parking Types options from clickable chips/tags based on comma-separated values from dataMap.PARKING_TYPE
   * @param {string} parkingTypeValue - Comma-separated values from dataMap.PARKING_TYPE (e.g., "Private Parking", "Public Parking", "Multilevel Parking", "Not Available" or "1", "2", "3", "RESET")
   */
  async selectParkingTypes(parkingTypeValue) {
    try {
      if (!parkingTypeValue || !parkingTypeValue.trim()) {
        console.log('PARKING_TYPE value is empty, skipping parking types selection');
        return;
      }

      // Scroll container once at the beginning
      await this.parkingTypesInput.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500);

      // Split comma-separated values and normalize
      const optionsToSelect = parkingTypeValue.split(',').map(opt => opt.trim()).filter(opt => opt);
      
      if (optionsToSelect.length === 0) {
        console.log('No valid options found in PARKING_TYPE value');
        return;
      }

      console.log(`Selecting Parking Types options: ${optionsToSelect.join(', ')}`);

      const count = await this.parkingTypesOptions.count();
      const selectedOptions = [];

      // For each option to select
      for (const optionToSelect of optionsToSelect) {
        let foundAndSelected = false;
        const normalizedOption = optionToSelect.toLowerCase().trim();

        // Try to find and click the option
        for (let i = 0; i < count; i++) {
          const option = this.parkingTypesOptions.nth(i);
          try {
            // Get text and data-custominfo value
            const text = await option.locator('span').textContent();
            const normalizedText = text ? text.trim().toLowerCase() : '';
            
            // Get data-custominfo value
            const customInfoValue = await option.evaluate((el) => {
              const dataAttr = el.getAttribute('data-custominfo');
              if (dataAttr) {
                try {
                  const parsed = JSON.parse(dataAttr);
                  return parsed.custom_object?.value?.toString().toLowerCase();
                } catch {
                  return null;
                }
              }
              return null;
            }).catch(() => null);

            // Match by text content or by value (1, 2, 3, RESET)
            const matches = normalizedText === normalizedOption ||
                           (customInfoValue && (
                             ((normalizedOption === '1' || normalizedOption === 'private parking') && customInfoValue === '1') ||
                             ((normalizedOption === '2' || normalizedOption === 'public parking') && customInfoValue === '2') ||
                             ((normalizedOption === '3' || normalizedOption === 'multilevel parking') && customInfoValue === '3') ||
                             ((normalizedOption === 'reset' || normalizedOption === 'not available') && customInfoValue === 'reset')
                           ));

            if (matches) {
              // Check if already selected (has active class or blueRightTick icon)
              const isSelected = await option.evaluate((el) => {
                return el.classList.contains('tags-and-chips_active__37Gi0') ||
                       el.querySelector('i.icon_blueRightTick') !== null;
              }).catch(() => false);

              if (!isSelected) {
                // Use evaluate to click without Playwright's auto-scroll
                await option.evaluate((el) => el.click());
                selectedOptions.push(text.trim());
                foundAndSelected = true;
                await this.page.waitForTimeout(100); // Small wait between clicks
                break;
              } else {
                console.log(`Option "${text.trim()}" is already selected, skipping`);
                foundAndSelected = true;
                break;
              }
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Option "${optionToSelect}" not found in Parking Types`);
        }
      }

      if (selectedOptions.length > 0) {
        console.log(`✅ Successfully selected ${selectedOptions.length} parking type(s): ${selectedOptions.join(', ')}`);
      }
    } catch (error) {
      console.log(`⚠️ Error selecting parking types: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Construction Type options from clickable chips/tags based on comma-separated values from dataMap.CONSTRUCTION_ITEM
   * @param {string} constructionTypeValue - Comma-separated values from dataMap.CONSTRUCTION_ITEM (e.g., "Shed", "Room(s)", "Washroom", "Other")
   */
  async selectConstructionType(constructionTypeValue) {
    try {
      if (!constructionTypeValue || !constructionTypeValue.trim()) {
        console.log('CONSTRUCTION_ITEM value is empty, skipping construction type selection');
        return;
      }

      await this.actions.waitForVisibility(this.constructionTypeInput);

      // Split comma-separated values and normalize
      const constructionTypesToSelect = constructionTypeValue.split(',').map(type => type.trim().toLowerCase()).filter(type => type);

      if (constructionTypesToSelect.length === 0) {
        console.log('No valid construction types found in CONSTRUCTION_ITEM value');
        return;
      }

      console.log(`Selecting Construction Types: ${constructionTypesToSelect.join(', ')}`);

      const count = await this.constructionTypeOptions.count();

      // Process each construction type to select
      for (const constructionType of constructionTypesToSelect) {
        let foundAndSelected = false;

        // Try to find and click the construction type chip
        for (let i = 0; i < count; i++) {
          const option = this.constructionTypeOptions.nth(i);
          try {
            const text = await option.locator('span').textContent();
            const normalizedText = text ? text.trim().toLowerCase() : '';

            // Match construction type by text content
            if (normalizedText === constructionType ||
                (constructionType === 'shed' && normalizedText === 'shed') ||
                (constructionType === 'room(s)' && normalizedText === 'room(s)') ||
                (constructionType === 'rooms' && normalizedText === 'room(s)') ||
                (constructionType === 'washroom' && normalizedText === 'washroom') ||
                (constructionType === 'other' && normalizedText === 'other')) {

              // Check if already selected (look for active/selected state)
              const isActive = await option.locator('.tags-and-chips_active__37Gi0').count() > 0;

              if (!isActive) {
                await this.actions.clickElement(option);
                console.log(`✅ Selected construction type: ${text.trim()}`);
                await this.page.waitForTimeout(300);
              } else {
                console.log(`Construction type "${text.trim()}" is already selected`);
              }

              foundAndSelected = true;
              break;
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Construction type "${constructionType}" not found in construction type options`);
        }
      }
    } catch (error) {
      console.log(`⚠️ Error selecting construction types: ${error.message}`);
      throw error;
    }
  }

  /**
   * Check if Private Basement Parking Available checkbox is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isPrivateBasementParkingAvailableCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.privateBasementParkingAvailableCheckbox, 'Private Basement Parking Available Checkbox');
  }

  /**
   * Click Private Basement Parking Available checkbox
   */
  async clickPrivateBasementParkingAvailableCheckbox() {
    await this.actions.waitForVisibility(this.privateBasementParkingAvailableCheckbox);
    const checkbox = this.privateBasementParkingAvailableCheckbox.locator('input[type="checkbox"]').first();
    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      await this.actions.clickElement(this.privateBasementParkingAvailableCheckbox);
      console.log('✅ Clicked Private Basement Parking Available checkbox');
    } else {
      console.log('Private Basement Parking Available checkbox is already checked');
    }
    await this.page.waitForTimeout(300);
  }

  /**
   * Check if Private Outside Parking Available checkbox is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isPrivateOutsideParkingAvailableCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.privateOutsideParkingAvailableCheckbox, 'Private Outside Parking Available Checkbox');
  }

  /**
   * Click Private Outside Parking Available checkbox
   */
  async clickPrivateOutsideParkingAvailableCheckbox() {
    await this.actions.waitForVisibility(this.privateOutsideParkingAvailableCheckbox);
    const checkbox = this.privateOutsideParkingAvailableCheckbox.locator('input[type="checkbox"]').first();
    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      await this.actions.clickElement(this.privateOutsideParkingAvailableCheckbox);
      console.log('✅ Clicked Private Outside Parking Available checkbox');
    } else {
      console.log('Private Outside Parking Available checkbox is already checked');
    }
    await this.page.waitForTimeout(300);
  }

  /**
   * Check if Public Parking Available checkbox is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isPublicParkingAvailableCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.publicParkingAvailableCheckbox, 'Public Parking Available Checkbox');
  }

  /**
   * Click Public Parking Available checkbox
   */
  async clickPublicParkingAvailableCheckbox() {
    await this.actions.waitForVisibility(this.publicParkingAvailableCheckbox);
    const checkbox = this.publicParkingAvailableCheckbox.locator('input[type="checkbox"]').first();
    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      await this.actions.clickElement(this.publicParkingAvailableCheckbox);
      console.log('✅ Clicked Public Parking Available checkbox');
    } else {
      console.log('Public Parking Available checkbox is already checked');
    }
    await this.page.waitForTimeout(300);
  }

  /**
   * Check if Parking Count input is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isParkingCountInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.parkingCountInput, 'Parking Count Input');
  }

  /**
   * Fill Parking Count input field
   * @param {string|number} parkingCountValue - Value from dataMap.NO_OF_PARKING
   */
  async fillParkingCount(parkingCountValue) {
    await this.actions.waitForVisibility(this.parkingCountInput);
    await this.actions.fillInput(this.parkingCountInput, String(parkingCountValue));
    console.log(`✅ Filled Parking Count: ${parkingCountValue}`);
    await this.page.waitForTimeout(300);
  }

  /**
   * Check if Tax and Govt. charges excluded checkbox is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isTaxGovtChargesCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.taxGovtChargesCheckbox, 'Tax and Govt. charges excluded Checkbox');
  }

  /**
   * Click Tax and Govt. charges excluded checkbox
   */
  async clickTaxGovtChargesCheckbox() {
    await this.actions.waitForVisibility(this.taxGovtChargesCheckbox);
    const checkbox = this.taxGovtChargesCheckbox.locator('input[type="checkbox"]').first();
    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      await this.actions.clickElement(this.taxGovtChargesCheckbox);
      console.log('✅ Clicked Tax and Govt. charges excluded checkbox');
    } else {
      console.log('Tax and Govt. charges excluded checkbox is already checked');
    }
    await this.page.waitForTimeout(300);
  }

  /**
   * Check if DG & UPS Price Included checkbox is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isDgUpsPriceIncludedCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.dgUpsPriceIncludedCheckbox, 'DG & UPS Price Included Checkbox');
  }

  /**
   * Click DG & UPS Price Included checkbox
   */
  async clickDgUpsPriceIncludedCheckbox() {
    await this.actions.waitForVisibility(this.dgUpsPriceIncludedCheckbox);
    const checkbox = this.dgUpsPriceIncludedCheckbox.locator('input[type="checkbox"]').first();
    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      await this.actions.clickElement(this.dgUpsPriceIncludedCheckbox);
      console.log('✅ Clicked DG & UPS Price Included checkbox');
    } else {
      console.log('DG & UPS Price Included checkbox is already checked');
    }
    await this.page.waitForTimeout(300);
  }

  /**
   * Check if Price Negotiable checkbox is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isNegotiableCheckboxDisplayed() {
    return await this.actions.isVisibleWithRetry(this.negotiableCheckbox, 'Price Negotiable Checkbox');
  }

  /**
   * Click Price Negotiable checkbox
   */
  async clickNegotiableCheckbox() {
    await this.actions.waitForVisibility(this.negotiableCheckbox);
    const checkbox = this.negotiableCheckbox.locator('input[type="checkbox"]').first();
    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      await this.actions.clickElement(this.negotiableCheckbox);
      console.log('✅ Clicked Price Negotiable checkbox');
    } else {
      console.log('Price Negotiable checkbox is already checked');
    }
    await this.page.waitForTimeout(300);
  }

  /**
   * Select Pre-Leased option based on value or text from dataMap.PRE_LEASED
   * Handles boolean values (true/false) or text values ("Yes"/"No")
   * Uses exact matching only
   * @param {string|boolean} preLeasedValue - Value from dataMap.PRE_LEASED (e.g., true, false, "Yes", "No", "Y", "N")
   */
  async selectPreLeased(preLeasedValue) {
    try {
      await this.actions.waitForVisibility(this.isPreLeasedInput);
      const count = await this.isPreLeasedOptions.count();
      
      // Normalize the search value
      let searchValue = String(preLeasedValue).trim();
      
      // Convert common variations to boolean strings
      const upperValue = searchValue.toUpperCase();
      if (upperValue === 'Y' || upperValue === 'YES' || upperValue === 'TRUE' || upperValue === '1') {
        searchValue = 'true';
      } else if (upperValue === 'N' || upperValue === 'NO' || upperValue === 'FALSE' || upperValue === '0') {
        searchValue = 'false';
      }
      
      // First, try to match by boolean value in data-custominfo
      for (let i = 0; i < count; i++) {
        const option = this.isPreLeasedOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('span').textContent();
              console.log(`✅ Selected pre-leased with exact value match: ${preLeasedValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
      
      // If not found by value, try to match by text content (case-insensitive)
      for (let i = 0; i < count; i++) {
        const option = this.isPreLeasedOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          const normalizedText = text ? text.trim().toLowerCase() : '';
          const normalizedSearch = searchValue.toLowerCase();
          if (normalizedText === normalizedSearch || 
              (normalizedSearch === 'true' && normalizedText === 'yes') ||
              (normalizedSearch === 'false' && normalizedText === 'no')) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected pre-leased with text match: ${preLeasedValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          continue;
        }
      }
      
      throw new Error(`No pre-leased option found matching value: ${preLeasedValue}`);
    } catch (error) {
      console.log(`⚠️ Error selecting pre-leased: ${error.message}`);
      throw error;
    }
  }

  /**
   * Check if Add Annual Rent Increase & Leased to link is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAddAnnualRentIncreaseLinkDisplayed() {
    return await this.actions.isVisibleWithRetry(this.addAnnualRentIncreaseLink, 'Add Annual Rent Increase & Leased to Link');
  }

  /**
   * Click Add Annual Rent Increase & Leased to link
   */
  async clickAddAnnualRentIncreaseLink() {
    await this.actions.waitForVisibility(this.addAnnualRentIncreaseLink);
    await this.actions.clickElement(this.addAnnualRentIncreaseLink);
    console.log('✅ Clicked Add Annual Rent Increase & Leased to link');
    await this.page.waitForTimeout(500);
  }

  /**
   * Check if Current Monthly Rent input is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isCurrentMonthlyRentInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.currentMonthlyRentInput, 'Current Monthly Rent Input');
  }

  /**
   * Fill Current Monthly Rent input field
   * @param {string|number} rentValue - Value from dataMap.RENT_PER_MONTH
   */
  async fillCurrentMonthlyRent(rentValue) {
    await this.actions.waitForVisibility(this.currentMonthlyRentInput);
    await this.actions.fillInput(this.currentMonthlyRentInput, String(rentValue));
    console.log(`✅ Filled Current Monthly Rent: ${rentValue}`);
    await this.page.waitForTimeout(300);
  }

  /**
   * Check if Current Lease Tenure input is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isCurrentLeaseTenureInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.currentLeaseTenureInput, 'Current Lease Tenure Input');
  }

  /**
   * Fill Current Lease Tenure input field
   * @param {string|number} tenureValue - Value from dataMap.LEASE_TENURE
   */
  async fillCurrentLeaseTenure(tenureValue) {
    await this.actions.waitForVisibility(this.currentLeaseTenureInput);
    await this.actions.fillInput(this.currentLeaseTenureInput, String(tenureValue));
    console.log(`✅ Filled Current Lease Tenure: ${tenureValue}`);
    await this.page.waitForTimeout(300);
  }

  /**
   * Check if Annual Rent Increase input is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAnnualRentIncreaseInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.annualRentIncreaseInput, 'Annual Rent Increase Input');
  }

  /**
   * Fill Annual Rent Increase input field
   * @param {string|number} percentValue - Value from dataMap.ANNUAL_PERCENT
   */
  async fillAnnualRentIncrease(percentValue) {
    await this.actions.waitForVisibility(this.annualRentIncreaseInput);
    await this.actions.fillInput(this.annualRentIncreaseInput, String(percentValue));
    console.log(`✅ Filled Annual Rent Increase: ${percentValue}`);
    await this.page.waitForTimeout(300);
  }

  /**
   * Check if Lock-in Period input is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isLockInPeriodInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.lockInPeriodInput, 'Lock-in Period Input');
  }

  /**
   * Fill Lock-in Period input field
   * @param {string|number} lockInPeriodValue - Value from dataMap.LOCK_IN_PERIOD
   */
  async fillLockInPeriod(lockInPeriodValue) {
    await this.actions.waitForVisibility(this.lockInPeriodInput);
    await this.actions.fillInput(this.lockInPeriodInput, String(lockInPeriodValue));
    console.log(`✅ Filled Lock-in Period: ${lockInPeriodValue}`);
    await this.page.waitForTimeout(300);
  }

  /**
   * Check if Rent Increment input is displayed
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isRentIncrementInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.rentIncrementInput, 'Rent Increment Input');
  }

  /**
   * Fill Rent Increment input field
   * @param {string|number} rentIncrementValue - Value from dataMap.RENT_INCREASE_PERCENT
   */
  async fillRentIncrement(rentIncrementValue) {
    await this.actions.waitForVisibility(this.rentIncrementInput);
    await this.actions.fillInput(this.rentIncrementInput, String(rentIncrementValue));
    console.log(`✅ Filled Rent Increment: ${rentIncrementValue}`);
    await this.page.waitForTimeout(300);
  }

  /**
   * Fill Leased to input and select from dropdown
   * @param {string} businessTypeValue - Business type value from dataMap.BUSSINESS_TYPE
   */
  async fillAndSelectLeasedTo(businessTypeValue) {
    // Fill the leased to input
    await this.actions.waitForVisibility(this.leasedToInput);
    await this.leasedToInput.clear();
    await this.actions.fillInput(this.leasedToInput, businessTypeValue, config.elementFillTimeout);
    console.log(`✅ Filled leased to input with: ${businessTypeValue}`);
    
    // Wait for dropdown to appear
    await this.page.waitForTimeout(1500);
    
    // Try multiple selector strategies to find the dropdown option
    let dropdownSelected = false;
    
    // Strategy 1: Exact text match
    try {
      const dropdownOption = this.page.getByText(businessTypeValue, { exact: true }).first();
      await dropdownOption.waitFor({ state: 'visible', timeout: 5000 });
      await this.actions.clickElement(dropdownOption);
      console.log(`✅ Selected leased to from dropdown (exact match): ${businessTypeValue}`);
      dropdownSelected = true;
    } catch (error) {
      // Strategy 2: Partial text match
      try {
        const altOption = this.page.getByText(businessTypeValue, { exact: false }).first();
        await altOption.waitFor({ state: 'visible', timeout: 5000 });
        await this.actions.clickElement(altOption);
        console.log(`✅ Selected leased to from dropdown (partial match): ${businessTypeValue}`);
        dropdownSelected = true;
      } catch (altError) {
        // Strategy 3: Using dropdown options locator
        try {
          const count = await this.leasedToDropdownOptions.count();
          for (let i = 0; i < count; i++) {
            const option = this.leasedToDropdownOptions.nth(i);
            const text = await option.textContent();
            if (text && text.trim().toLowerCase().includes(businessTypeValue.toLowerCase())) {
              await this.actions.clickElement(option);
              console.log(`✅ Selected leased to from dropdown (locator): ${businessTypeValue}`);
              dropdownSelected = true;
              break;
            }
          }
          if (!dropdownSelected) {
            throw new Error('Option not found in dropdown');
          }
        } catch (locatorError) {
          console.error(`❌ Failed to select leased to dropdown option: ${businessTypeValue}`);
          throw new Error(`Could not find and click dropdown option for leased to: ${businessTypeValue}. All strategies failed.`);
        }
      }
    }
    
    await this.page.waitForTimeout(300);
  }

  /**
   * Select Fire NOC option from radio buttons based on value from dataMap.NOC_CERTIFIED
   * @param {string|number} nocValue - Value from dataMap.NOC_CERTIFIED (1 for "Yes", 0 for "No", or text)
   */
  async selectFireNoc(nocValue) {
    await this.actions.waitForVisibility(this.fireNocInput);
    const count = await this.fireNocOptions.count();
    
    // Normalize the search value
    let searchValue = String(nocValue).trim();
    
    // Convert text to numeric value if needed
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'YES' || upperValue === 'Y' || upperValue === 'TRUE' || upperValue === '1') {
      searchValue = '1';
    } else if (upperValue === 'NO' || upperValue === 'N' || upperValue === 'FALSE' || upperValue === '0') {
      searchValue = '0';
    }
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.fireNocOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected fire NOC with exact value match: ${nocValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.fireNocOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected fire NOC with text match: ${nocValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No fire NOC option found matching value: ${nocValue}`);
  }

  /**
   * Select Occupancy Certificate option from radio buttons based on value from dataMap.OCCUPANCY_CERTIFIED
   * @param {string|number} occupancyValue - Value from dataMap.OCCUPANCY_CERTIFIED (1 for "Yes", 0 for "No", or text)
   */
  async selectOccupancyCertificate(occupancyValue) {
    await this.actions.waitForVisibility(this.occupancyCertificateInput);
    const count = await this.occupancyCertificateOptions.count();
    
    // Normalize the search value
    let searchValue = String(occupancyValue).trim();
    
    // Convert text to numeric value if needed
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'YES' || upperValue === 'Y' || upperValue === 'TRUE' || upperValue === '1') {
      searchValue = '1';
    } else if (upperValue === 'NO' || upperValue === 'N' || upperValue === 'FALSE' || upperValue === '0') {
      searchValue = '0';
    }
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.occupancyCertificateOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected occupancy certificate with exact value match: ${occupancyValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.occupancyCertificateOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected occupancy certificate with text match: ${occupancyValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No occupancy certificate option found matching value: ${occupancyValue}`);
  }

  /**
   * Select multiple Office Used For options from multi-select dropdown based on comma-separated values
   * @param {string} officeUsedForValue - Comma-separated values from dataMap.PREVIOUS_OFFICE_USE (e.g., "IT/ITeS", "BFSI", "Manufacturing")
   */
  async selectOfficeUsedFor(officeUsedForValue) {
    try {
      if (!officeUsedForValue || !officeUsedForValue.trim()) {
        console.log('PREVIOUS_OFFICE_USE value is empty, skipping office used for selection');
        return;
      }

      // Scroll container once at the beginning
      await this.officeUsedForDropdown.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500);

      // Split comma-separated values
      const optionsToSelect = officeUsedForValue.split(',').map(opt => opt.trim()).filter(opt => opt);
      
      if (optionsToSelect.length === 0) {
        console.log('No valid options found in PREVIOUS_OFFICE_USE value');
        return;
      }

      console.log(`Selecting Office Used For options: ${optionsToSelect.join(', ')}`);

      // Click to open dropdown
      const dropdownContainer = this.officeUsedForDropdown.locator('div.multiSelectInput_custom_input_wrapper__vv0yZ').first();
      await this.actions.waitForVisibility(dropdownContainer);
      await this.actions.clickElement(dropdownContainer);
      await this.page.waitForTimeout(500);

      // Wait for dropdown options to be visible
      await this.page.waitForTimeout(300);

      // Try to find dropdown options - check multiple possible selectors
      let dropdownOptions = null;
      const possibleSelectors = [
        'div[class*="multiSelectInput_dropdownList"] div.pageComponent',
        'div.selectInput_dropdownList__AuMXU div.pageComponent',
        'div.pageComponent[data-label*="VALUE"]',
        'div.pageComponent'
      ];

      for (const selector of possibleSelectors) {
        try {
          const options = this.officeUsedForDropdown.locator(selector);
          const count = await options.count();
          if (count > 0) {
            dropdownOptions = options;
            console.log(`Found dropdown options using selector: ${selector} (${count} options)`);
            break;
          }
        } catch (error) {
          continue;
        }
      }

      if (!dropdownOptions) {
        // Fallback: try to find any pageComponent within the dropdown
        dropdownOptions = this.officeUsedForDropdown.locator('div.pageComponent').filter({ hasNotText: 'Select' });
      }

      const count = await dropdownOptions.count();
      const selectedOptions = [];

      // For each option to select
      for (const optionToSelect of optionsToSelect) {
        let foundAndSelected = false;
        const searchValue = optionToSelect.trim();
        const normalizedSearchValue = searchValue.toLowerCase().trim();

        // Try to find and click the option
        for (let i = 0; i < count; i++) {
          const option = dropdownOptions.nth(i);
          try {
            // First, try to match by label text (since that's what user provides)
            const labelText = await option.locator('label').textContent().catch(() => null);
            if (labelText && labelText.trim().toLowerCase() === normalizedSearchValue) {
              // Check if already selected
              const isSelected = await option.evaluate((el) => {
                const checkbox = el.querySelector('input[type="checkbox"]');
                return checkbox && checkbox.checked;
              }).catch(() => false);

              if (!isSelected) {
                await option.evaluate((el) => {
                  const checkbox = el.querySelector('input[type="checkbox"]');
                  if (checkbox) checkbox.click();
                });
                selectedOptions.push(labelText.trim());
                foundAndSelected = true;
                await this.page.waitForTimeout(100);
                break;
              } else {
                console.log(`Option "${labelText.trim()}" is already selected, skipping`);
                foundAndSelected = true;
                break;
              }
            }

            // If not found by label text, try to match by data-custominfo value (for numeric values)
            const customInfo = await option.getAttribute('data-custominfo');
            if (customInfo) {
              try {
                const customInfoObj = JSON.parse(customInfo);
                const customValue = customInfoObj.custom_object && String(customInfoObj.custom_object.value);
                
                if (customValue && customValue === searchValue) {
                  // Check if already selected
                  const isSelected = await option.evaluate((el) => {
                    const checkbox = el.querySelector('input[type="checkbox"]');
                    return checkbox && checkbox.checked;
                  }).catch(() => false);

                  if (!isSelected) {
                    await option.evaluate((el) => {
                      const checkbox = el.querySelector('input[type="checkbox"]');
                      if (checkbox) checkbox.click();
                    });
                    const displayText = await option.locator('label').textContent().catch(() => searchValue);
                    selectedOptions.push(displayText.trim());
                    foundAndSelected = true;
                    await this.page.waitForTimeout(100);
                    break;
                  } else {
                    const displayText = await option.locator('label').textContent().catch(() => searchValue);
                    console.log(`Option "${displayText.trim()}" is already selected, skipping`);
                    foundAndSelected = true;
                    break;
                  }
                }
              } catch (parseError) {
                continue;
              }
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Office Used For option "${optionToSelect}" not found in dropdown`);
        }
      }

      // Click outside or press Escape to close dropdown (if needed)
      try {
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(200);
      } catch (error) {
        // Ignore if Escape doesn't work
      }

      if (selectedOptions.length > 0) {
        console.log(`✅ Selected Office Used For options: ${selectedOptions.join(', ')}`);
      } else {
        console.log('No new Office Used For options were selected');
      }
    } catch (error) {
      console.log(`⚠️ Error selecting Office Used For options: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Suitable Business Type options from multi-select dropdown based on comma-separated values from dataMap.BUSSINESS_TYPE
   * @param {string} businessTypeValue - Comma-separated values from dataMap.BUSSINESS_TYPE (e.g., "CA Office", "Frontend Office", etc.)
   */
  async selectSuitableBusinessType(businessTypeValue) {
    try {
      if (!businessTypeValue || !businessTypeValue.trim()) {
        console.log('BUSSINESS_TYPE value is empty, skipping suitable business type selection');
        return;
      }

      // Scroll container once at the beginning
      await this.suitableBusinessTypeDropdown.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500);

      // Split comma-separated values
      const optionsToSelect = businessTypeValue.split(',').map(opt => opt.trim()).filter(opt => opt);
      
      if (optionsToSelect.length === 0) {
        console.log('No valid options found in BUSSINESS_TYPE value');
        return;
      }

      console.log(`Selecting Suitable Business Type options: ${optionsToSelect.join(', ')}`);

      // Click to open dropdown
      const dropdownContainer = this.suitableBusinessTypeDropdown.locator('div.multiSelectInput_custom_input_wrapper__vv0yZ').first();
      await this.actions.waitForVisibility(dropdownContainer);
      await this.actions.clickElement(dropdownContainer);
      await this.page.waitForTimeout(500);

      // Wait for dropdown options to be visible
      await this.page.waitForTimeout(300);

      // Try to find dropdown options - check multiple possible selectors
      let dropdownOptions = null;
      const possibleSelectors = [
        'div[class*="multiSelectInput_dropdownList"] div.pageComponent',
        'div.selectInput_dropdownList__AuMXU div.pageComponent',
        'div.pageComponent[data-label*="VALUE"]',
        'div.pageComponent'
      ];

      for (const selector of possibleSelectors) {
        try {
          const options = this.suitableBusinessTypeDropdown.locator(selector);
          const count = await options.count();
          if (count > 0) {
            dropdownOptions = options;
            console.log(`Found dropdown options using selector: ${selector} (${count} options)`);
            break;
          }
        } catch (error) {
          continue;
        }
      }

      if (!dropdownOptions) {
        // Fallback: try to find any pageComponent within the dropdown
        dropdownOptions = this.suitableBusinessTypeDropdown.locator('div.pageComponent').filter({ hasNotText: 'Select' });
      }

      const count = await dropdownOptions.count();
      const selectedOptions = [];

      // For each option to select
      for (const optionToSelect of optionsToSelect) {
        let foundAndSelected = false;
        const searchValue = optionToSelect.trim();
        const normalizedSearchValue = searchValue.toLowerCase().trim();

        // Try to find and click the option
        for (let i = 0; i < count; i++) {
          const option = dropdownOptions.nth(i);
          try {
            // First, try to match by label text (since that's what user provides)
            const labelText = await option.locator('label').textContent().catch(() => null);
            if (labelText && labelText.trim().toLowerCase() === normalizedSearchValue) {
              // Check if already selected
              const isSelected = await option.evaluate((el) => {
                const checkbox = el.querySelector('input[type="checkbox"]');
                return checkbox && checkbox.checked;
              }).catch(() => false);

              if (!isSelected) {
                await option.evaluate((el) => {
                  const checkbox = el.querySelector('input[type="checkbox"]');
                  if (checkbox) checkbox.click();
                });
                selectedOptions.push(labelText.trim());
                foundAndSelected = true;
                await this.page.waitForTimeout(100);
                break;
              } else {
                console.log(`Option "${labelText.trim()}" is already selected, skipping`);
                foundAndSelected = true;
                break;
              }
            }

            // If not found by label text, try to match by data-custominfo value (for numeric values)
            const customInfo = await option.getAttribute('data-custominfo');
            if (customInfo) {
              try {
                const customInfoObj = JSON.parse(customInfo);
                const customValue = customInfoObj.custom_object && String(customInfoObj.custom_object.value);
                
                if (customValue && customValue === searchValue) {
                  // Check if already selected
                  const isSelected = await option.evaluate((el) => {
                    const checkbox = el.querySelector('input[type="checkbox"]');
                    return checkbox && checkbox.checked;
                  }).catch(() => false);

                  if (!isSelected) {
                    await option.evaluate((el) => {
                      const checkbox = el.querySelector('input[type="checkbox"]');
                      if (checkbox) checkbox.click();
                    });
                    const displayText = await option.locator('label').textContent().catch(() => searchValue);
                    selectedOptions.push(displayText.trim());
                    foundAndSelected = true;
                    await this.page.waitForTimeout(100);
                    break;
                  } else {
                    const displayText = await option.locator('label').textContent().catch(() => searchValue);
                    console.log(`Option "${displayText.trim()}" is already selected, skipping`);
                    foundAndSelected = true;
                    break;
                  }
                }
              } catch (parseError) {
                continue;
              }
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Suitable Business Type option "${optionToSelect}" not found in dropdown`);
        }
      }

      // Click outside or press Escape to close dropdown (if needed)
      try {
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(200);
      } catch (error) {
        // Ignore if Escape doesn't work
      }

      if (selectedOptions.length > 0) {
        console.log(`✅ Selected Suitable Business Type options: ${selectedOptions.join(', ')}`);
      } else {
        console.log('No new Suitable Business Type options were selected');
      }
    } catch (error) {
      console.log(`⚠️ Error selecting Suitable Business Type options: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Industry Type (multi-select checkbox dropdown)
   * @param {string} industryTypeValue - Comma-separated industry type values from dataMap.INDUSTRY_TYPE
   */
  async selectIndustryType(industryTypeValue) {
    try {
      if (!industryTypeValue || !industryTypeValue.trim()) {
        console.log('INDUSTRY_TYPE value is empty, skipping industry type selection');
        return;
      }

      // Scroll container once at the beginning
      await this.approvedIndustryDropdown.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500);

      // Split comma-separated values
      const optionsToSelect = industryTypeValue.split(',').map(opt => opt.trim()).filter(opt => opt);
      
      if (optionsToSelect.length === 0) {
        console.log('No valid options found in INDUSTRY_TYPE value');
        return;
      }

      console.log(`Selecting Industry Type options: ${optionsToSelect.join(', ')}`);

      // Click to open dropdown
      const dropdownContainer = this.approvedIndustryDropdown.locator('div.multiSelectInput_custom_input_wrapper__vv0yZ').first();
      await this.actions.waitForVisibility(dropdownContainer);
      await this.actions.clickElement(dropdownContainer);
      await this.page.waitForTimeout(500);

      // Wait for dropdown options to be visible
      await this.page.waitForTimeout(300);

      // Try to find dropdown options - check multiple possible selectors
      let dropdownOptions = null;
      const possibleSelectors = [
        'div[class*="multiSelectInput_dropdownList"] div.pageComponent',
        'div.selectInput_dropdownList__AuMXU div.pageComponent',
        'div.pageComponent[data-label*="VALUE"]',
        'div.pageComponent'
      ];

      for (const selector of possibleSelectors) {
        try {
          const options = this.approvedIndustryDropdown.locator(selector);
          const count = await options.count();
          if (count > 0) {
            dropdownOptions = options;
            console.log(`Found dropdown options using selector: ${selector} (${count} options)`);
            break;
          }
        } catch (error) {
          continue;
        }
      }

      if (!dropdownOptions) {
        // Fallback: try to find any pageComponent within the dropdown
        dropdownOptions = this.approvedIndustryDropdown.locator('div.pageComponent').filter({ hasNotText: 'Select' });
      }

      const count = await dropdownOptions.count();
      const selectedOptions = [];

      // For each option to select
      for (const optionToSelect of optionsToSelect) {
        let foundAndSelected = false;
        const searchValue = optionToSelect.trim();
        const normalizedSearchValue = searchValue.toLowerCase().trim();

        // Try to find and click the option
        for (let i = 0; i < count; i++) {
          const option = dropdownOptions.nth(i);
          try {
            // First, try to match by label text (since that's what user provides)
            const labelText = await option.locator('label').textContent().catch(() => null);
            if (labelText && labelText.trim().toLowerCase() === normalizedSearchValue) {
              // Check if already selected
              const isSelected = await option.evaluate((el) => {
                const checkbox = el.querySelector('input[type="checkbox"]');
                return checkbox && checkbox.checked;
              }).catch(() => false);

              if (!isSelected) {
                await option.evaluate((el) => {
                  const checkbox = el.querySelector('input[type="checkbox"]');
                  if (checkbox) checkbox.click();
                });
                selectedOptions.push(labelText.trim());
                foundAndSelected = true;
                await this.page.waitForTimeout(100);
                break;
              } else {
                console.log(`Option "${labelText.trim()}" is already selected, skipping`);
                foundAndSelected = true;
                break;
              }
            }

            // If not found by label text, try to match by data-custominfo value (for numeric values)
            const customInfo = await option.getAttribute('data-custominfo');
            if (customInfo) {
              try {
                const customInfoObj = JSON.parse(customInfo);
                const customValue = customInfoObj.custom_object && String(customInfoObj.custom_object.value);
                
                if (customValue && customValue === searchValue) {
                  // Check if already selected
                  const isSelected = await option.evaluate((el) => {
                    const checkbox = el.querySelector('input[type="checkbox"]');
                    return checkbox && checkbox.checked;
                  }).catch(() => false);

                  if (!isSelected) {
                    await option.evaluate((el) => {
                      const checkbox = el.querySelector('input[type="checkbox"]');
                      if (checkbox) checkbox.click();
                    });
                    const displayText = await option.locator('label').textContent().catch(() => searchValue);
                    selectedOptions.push(displayText.trim());
                    foundAndSelected = true;
                    await this.page.waitForTimeout(100);
                    break;
                  } else {
                    const displayText = await option.locator('label').textContent().catch(() => searchValue);
                    console.log(`Option "${displayText.trim()}" is already selected, skipping`);
                    foundAndSelected = true;
                    break;
                  }
                }
              } catch (parseError) {
                continue;
              }
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Industry Type option "${optionToSelect}" not found in dropdown`);
        }
      }

      // Click outside or press Escape to close dropdown (if needed)
      try {
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(200);
      } catch (error) {
        // Ignore if Escape doesn't work
      }

      if (selectedOptions.length > 0) {
        console.log(`✅ Selected Industry Type options: ${selectedOptions.join(', ')}`);
      } else {
        console.log('No new Industry Type options were selected');
      }
    } catch (error) {
      console.log(`⚠️ Error selecting Industry Type options: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select Staircase Number
   * If value <= 4, clicks the corresponding radio button (1, 2, 3, or 4)
   * If value > 4, clicks "Add other", fills the number, and clicks done
   * @param {string|number} staircaseValue - Staircase value from dataMap.NO_OF_STAIRS
   */
  async selectStaircaseNum(staircaseValue) {
    await this.actions.waitForVisibility(this.staircaseNum);
    const staircaseNum = parseInt(staircaseValue);
    
    if (staircaseNum <= 4) {
      // Click the standard option (1, 2, 3, or 4)
      const count = await this.staircaseNumOptions.count();
      const searchValue = String(staircaseNum);
      
      // First, try to match by value in data-custominfo (exact match)
      for (let i = 0; i < count; i++) {
        const option = this.staircaseNumOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('span').textContent();
              console.log(`✅ Selected staircase number with exact value match: ${staircaseValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
      
      // If not found by value, try to match by text content
      for (let i = 0; i < count; i++) {
        const option = this.staircaseNumOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === searchValue) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected staircase number with text match: ${staircaseValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          continue;
        }
      }
      
      throw new Error(`No staircase number option found matching value: ${staircaseValue}`);
    } else {
      // Click "Add other" option
      await this.actions.clickElement(this.staircaseAddOtherOption);
      console.log(`✅ Clicked Add other option for staircase: ${staircaseValue}`);
      
      // Wait for input field to appear
      await this.page.waitForTimeout(1000);
      
      // Find and fill the input field using id="undefined-input"
      try {
        await this.staircaseInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.actions.fillInput(this.staircaseInput, String(staircaseValue), config.elementFillTimeout);
        console.log(`✅ Filled staircase number: ${staircaseValue}`);
      } catch (error) {
        throw new Error(`Could not find input field (#undefined-input) after clicking Add other for staircase number: ${staircaseValue}`);
      }
      
      // Find and click the "Done" button
      try {
        await this.doneButton.waitFor({ state: 'visible', timeout: 5000 });
        await this.actions.clickElement(this.doneButton);
        console.log(`✅ Clicked Done button for staircase number: ${staircaseValue}`);
      } catch (error) {
        // Fallback: Try generic Done button
        try {
          await this.altDoneButton.waitFor({ state: 'visible', timeout: 3000 });
          await this.actions.clickElement(this.altDoneButton);
          console.log(`✅ Clicked Done button (alternative) for staircase number: ${staircaseValue}`);
        } catch (altError) {
          throw new Error(`Could not find Done button after filling staircase number: ${staircaseValue}`);
        }
      }
    }
  }

  /**
   * Select Washroom Number option from radio buttons based on value from dataMap.WASHROOM_NUMBER
   * Supports: None (-1), Shared (-2), 1, 2, 3, 4, or custom values > 4
   * If value > 4, clicks "Add other", fills the number, and clicks done
   * @param {string|number} washroomNumberValue - Washroom number value from dataMap.WASHROOM_NUMBER
   */
  async selectWashroomNumber(washroomNumberValue) {
    await this.actions.waitForVisibility(this.washroomNumberInput);
    
    // Handle special values: None (-1) and Shared (-2)
    const valueStr = String(washroomNumberValue).trim().toLowerCase();
    if (valueStr === 'none' || valueStr === '-1') {
      const count = await this.washroomNumberOptions.count();
      for (let i = 0; i < count; i++) {
        const option = this.washroomNumberOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === '-1') {
              await this.actions.clickElement(option);
              console.log(`✅ Selected washroom number: None`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    if (valueStr === 'shared' || valueStr === '-2') {
      const count = await this.washroomNumberOptions.count();
      for (let i = 0; i < count; i++) {
        const option = this.washroomNumberOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === '-2') {
              await this.actions.clickElement(option);
              console.log(`✅ Selected washroom number: Shared`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    // Handle numeric values
    const washroomNum = parseInt(washroomNumberValue);
    
    if (washroomNum <= 4 && washroomNum >= 1) {
      // Click the standard option (1, 2, 3, or 4)
      const count = await this.washroomNumberOptions.count();
      const searchValue = String(washroomNum);
      
      // First, try to match by value in data-custominfo (exact match)
      for (let i = 0; i < count; i++) {
        const option = this.washroomNumberOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('span').textContent();
              console.log(`✅ Selected washroom number with exact value match: ${washroomNumberValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
      
      // If not found by value, try to match by text content
      for (let i = 0; i < count; i++) {
        const option = this.washroomNumberOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim() === searchValue) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected washroom number with text match: ${washroomNumberValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          continue;
        }
      }
      
      throw new Error(`No washroom number option found matching value: ${washroomNumberValue}`);
    } else if (washroomNum > 4) {
      // Click "Add other" option
      await this.actions.clickElement(this.washroomNumberAddOtherOption);
      console.log(`✅ Clicked Add other option for washroom number: ${washroomNumberValue}`);
      
      // Wait for input field to appear
      await this.page.waitForTimeout(1000);
      
      // Find and fill the input field using id="undefined-input"
      try {
        await this.washroomNumberCustomInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.actions.fillInput(this.washroomNumberCustomInput, String(washroomNumberValue), config.elementFillTimeout);
        console.log(`✅ Filled washroom number: ${washroomNumberValue}`);
      } catch (error) {
        throw new Error(`Could not find input field (#undefined-input) after clicking Add other for washroom number: ${washroomNumberValue}`);
      }
      
      // Find and click the "Done" button
      try {
        await this.doneButton.waitFor({ state: 'visible', timeout: 5000 });
        await this.actions.clickElement(this.doneButton);
        console.log(`✅ Clicked Done button for washroom number: ${washroomNumberValue}`);
      } catch (error) {
        // Fallback: Try generic Done button
        try {
          await this.altDoneButton.waitFor({ state: 'visible', timeout: 3000 });
          await this.actions.clickElement(this.altDoneButton);
          console.log(`✅ Clicked Done button (alternative) for washroom number: ${washroomNumberValue}`);
        } catch (altError) {
          throw new Error(`Could not find Done button after filling washroom number: ${washroomNumberValue}`);
        }
      }
    } else {
      throw new Error(`Invalid washroom number value: ${washroomNumberValue}`);
    }
  }

  /**
   * Select Reception Area option from radio buttons based on value from dataMap.RECEPTION_AREA
   * @param {string|number} receptionAreaValue - Value from dataMap.RECEPTION_AREA (1 for "Available", 0 for "Not - Available", or text)
   */
  async selectReceptionArea(receptionAreaValue) {
    await this.actions.waitForVisibility(this.receptionAreaInput);
    const count = await this.receptionAreaOptions.count();
    
    // Normalize the search value
    let searchValue = String(receptionAreaValue).trim();
    
    // Convert text to numeric value if needed
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'AVAILABLE' || upperValue === 'YES' || upperValue === 'Y') {
      searchValue = '1';
    } else if (upperValue === 'NOT AVAILABLE' || upperValue === 'NOT-AVAILABLE' || upperValue === 'NO' || upperValue === 'N') {
      searchValue = '0';
    }
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.receptionAreaOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected reception area with exact value match: ${receptionAreaValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.receptionAreaOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected reception area with text match: ${receptionAreaValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No reception area option found matching value: ${receptionAreaValue}`);
  }

  /**
   * Select Pantry Type option from radio buttons based on value from dataMap.PANTRY_TYPE
   * @param {string|number} pantryTypeValue - Value from dataMap.PANTRY_TYPE (1 for "Private", 2 for "Shared", 3 for "Not - Available", or text)
   */
  async selectPantryType(pantryTypeValue) {
    await this.actions.waitForVisibility(this.pantryTypeInput);
    const count = await this.pantryTypeOptions.count();
    
    // Normalize the search value
    let searchValue = String(pantryTypeValue).trim();
    
    // Convert text to numeric value if needed
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'PRIVATE') {
      searchValue = '1';
    } else if (upperValue === 'SHARED') {
      searchValue = '2';
    } else if (upperValue === 'NOT AVAILABLE' || upperValue === 'NOT-AVAILABLE' || upperValue === 'NO' || upperValue === 'N') {
      searchValue = '3';
    }
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.pantryTypeOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected pantry type with exact value match: ${pantryTypeValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive, normalize spaces)
    for (let i = 0; i < count; i++) {
      const option = this.pantryTypeOptions.nth(i);
      try {
        const text = await option.locator('span').textContent();
        const normalizedText = text ? text.trim().toLowerCase().replace(/\s+/g, ' ') : '';
        const normalizedSearch = searchValue.toLowerCase().replace(/\s+/g, ' ');
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected pantry type with text match: ${pantryTypeValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No pantry type option found matching value: ${pantryTypeValue}`);
  }

  /**
   * Select broker contact option based on value or text from dataMap.BROKER_CONTACT
   * Handles boolean values (true/false) or text values ("Yes"/"No")
   * Uses exact matching only
   * @param {string|boolean} brokerContactValue - Value from dataMap.BROKER_CONTACT (e.g., true, false, "Yes", "No", "Y", "N")
   */
  async selectBrokerContact(brokerContactValue) {
    try {
      await this.actions.waitForVisibility(this.isBrokerContactingTypeInput);
      const count = await this.isBrokerContactingTypeOptions.count();
      
      // Normalize the search value
      let searchValue = String(brokerContactValue).trim();
      
      // Convert common variations to boolean strings
      const upperValue = searchValue.toUpperCase();
      if (upperValue === 'Y' || upperValue === 'YES' || upperValue === 'TRUE' || upperValue === '1') {
        searchValue = 'true';
      } else if (upperValue === 'N' || upperValue === 'NO' || upperValue === 'FALSE' || upperValue === '0') {
        searchValue = 'false';
      }
      
      // First, try to match by boolean value in data-custominfo
      for (let i = 0; i < count; i++) {
        const option = this.isBrokerContactingTypeOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && customInfoObj.custom_object.value !== undefined) {
              const optionValue = String(customInfoObj.custom_object.value).toLowerCase();
              if (optionValue === searchValue.toLowerCase()) {
                await this.actions.clickElement(option);
                const text = await option.locator('span').textContent();
                console.log(`✅ Selected broker contact with exact value match: ${brokerContactValue} (${text.trim()})`);
                await this.page.waitForTimeout(300);
                return;
              }
            }
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      // If not found by value, try to match by text content (exact match only)
      for (let i = 0; i < count; i++) {
        const option = this.isBrokerContactingTypeOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected broker contact with exact text match: ${brokerContactValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      throw new Error(`No broker contact option found with exact match for value: ${brokerContactValue}`);
    } catch (error) {
      console.error(`Failed to select broker contact: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select deposit type option based on value or text from dataMap.SECURITY_DEPOSIT
   * Uses exact matching only
   * @param {string} depositValue - Value from dataMap.SECURITY_DEPOSIT (e.g., "FIXED", "MULTIPLE", "none", "Fixed", "Multiple of Rent", "None")
   */
  async selectDepositType(depositValue) {
    try {
      await this.actions.waitForVisibility(this.depositTypeInput);
      const count = await this.depositTypeOptions.count();
      
      // Convert depositValue to string for comparison
      const searchValue = String(depositValue).trim();
      
      // First, try to match by value in data-custominfo (exact match)
      for (let i = 0; i < count; i++) {
        const option = this.depositTypeOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && customInfoObj.custom_object.value) {
              const optionValue = String(customInfoObj.custom_object.value);
              if (optionValue.toUpperCase() === searchValue.toUpperCase()) {
                await this.actions.clickElement(option);
                const text = await option.locator('span').textContent();
                console.log(`✅ Selected deposit type with exact value match: ${depositValue} (${text.trim()})`);
                await this.page.waitForTimeout(300);
                return;
              }
            }
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      // If not found by value, try to match by text content (exact match only)
      for (let i = 0; i < count; i++) {
        const option = this.depositTypeOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected deposit type with exact text match: ${depositValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      throw new Error(`No deposit type option found with exact match for value: ${depositValue}`);
    } catch (error) {
      console.error(`Failed to select deposit type: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select early leaving charges type (None/Fixed/Multiple of Rent) based on value from dataMap.EARLY_LEAVE_CHARGES
   * @param {string} earlyLeaveChargesValue - Value from dataMap.EARLY_LEAVE_CHARGES ("None", "Fixed", "Multiple of Rent", "none", "FIXED", "MULTIPLE")
   */
  async selectEarlyLeavingChargesType(earlyLeaveChargesValue) {
    try {
      await this.actions.waitForVisibility(this.earlyLeavingChargesTypeInput);
      const count = await this.earlyLeavingChargesTypeOptions.count();
      
      // Normalize the search value
      let searchValue = String(earlyLeaveChargesValue).trim();
      
      // Convert text to value if needed
      const upperValue = searchValue.toUpperCase();
      if (upperValue === 'NONE') {
        searchValue = 'none';
      } else if (upperValue === 'FIXED') {
        searchValue = 'FIXED';
      } else if (upperValue === 'MULTIPLE' || upperValue === 'MULTIPLE OF RENT') {
        searchValue = 'MULTIPLE';
      }
      
      // First, try to match by value in data-custominfo (exact match)
      for (let i = 0; i < count; i++) {
        const option = this.earlyLeavingChargesTypeOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('span').textContent();
              console.log(`✅ Selected early leaving charges type with exact value match: ${earlyLeaveChargesValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      // If not found by value, try to match by text content (exact match only)
      for (let i = 0; i < count; i++) {
        const option = this.earlyLeavingChargesTypeOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected early leaving charges type with exact text match: ${earlyLeaveChargesValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      throw new Error(`No early leaving charges type option found with exact match for value: ${earlyLeaveChargesValue}`);
    } catch (error) {
      console.error(`Failed to select early leaving charges type: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select pet allowed option (Yes/No) based on value from dataMap.PETS
   * @param {string} petsValue - Value from dataMap.PETS ("Yes", "No", "Y", "N")
   */
  async selectPetAllowed(petsValue) {
    try {
      await this.actions.waitForVisibility(this.petAllowedInput);
      const count = await this.petAllowedOptions.count();
      
      // Normalize the search value
      let searchValue = String(petsValue).trim().toUpperCase();
      if (searchValue === 'YES' || searchValue === 'Y' || searchValue === 'TRUE' || searchValue === '1') {
        searchValue = 'Y';
      } else if (searchValue === 'NO' || searchValue === 'N' || searchValue === 'FALSE' || searchValue === '0') {
        searchValue = 'N';
      }
      
      // Match by value in data-custominfo
      for (let i = 0; i < count; i++) {
        const option = this.petAllowedOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('label').textContent();
              console.log(`✅ Selected pet allowed with value: ${petsValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
      
      throw new Error(`No pet allowed option found with value: ${petsValue}`);
    } catch (error) {
      console.error(`Failed to select pet allowed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select visitor allowed option (Yes/No) based on value from dataMap.VISITORS
   * @param {string} visitorsValue - Value from dataMap.VISITORS ("Yes", "No", "Y", "N")
   */
  async selectVisitorAllowed(visitorsValue) {
    try {
      await this.actions.waitForVisibility(this.visitorAllowedInput);
      const count = await this.visitorAllowedOptions.count();
      
      // Normalize the search value
      let searchValue = String(visitorsValue).trim().toUpperCase();
      if (searchValue === 'YES' || searchValue === 'Y' || searchValue === 'TRUE' || searchValue === '1') {
        searchValue = 'Y';
      } else if (searchValue === 'NO' || searchValue === 'N' || searchValue === 'FALSE' || searchValue === '0') {
        searchValue = 'N';
      }
      
      // Match by value in data-custominfo
      for (let i = 0; i < count; i++) {
        const option = this.visitorAllowedOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('label').textContent();
              console.log(`✅ Selected visitor allowed with value: ${visitorsValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
      
      throw new Error(`No visitor allowed option found with value: ${visitorsValue}`);
    } catch (error) {
      console.error(`Failed to select visitor allowed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select smoking allowed option (Yes/No) based on value from dataMap.SMOKING
   * @param {string} smokingValue - Value from dataMap.SMOKING ("Yes", "No", "Y", "N")
   */
  async selectSmokingAllowed(smokingValue) {
    try {
      await this.actions.waitForVisibility(this.smokingAllowedInput);
      const count = await this.smokingAllowedOptions.count();
      
      // Normalize the search value
      let searchValue = String(smokingValue).trim().toUpperCase();
      if (searchValue === 'YES' || searchValue === 'Y' || searchValue === 'TRUE' || searchValue === '1') {
        searchValue = 'Y';
      } else if (searchValue === 'NO' || searchValue === 'N' || searchValue === 'FALSE' || searchValue === '0') {
        searchValue = 'N';
      }
      
      // Match by value in data-custominfo
      for (let i = 0; i < count; i++) {
        const option = this.smokingAllowedOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('label').textContent();
              console.log(`✅ Selected smoking allowed with value: ${smokingValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
      
      throw new Error(`No smoking allowed option found with value: ${smokingValue}`);
    } catch (error) {
      console.error(`Failed to select smoking allowed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select drinking allowed option (Yes/No) based on value from dataMap.ALCOHOL
   * @param {string} alcoholValue - Value from dataMap.ALCOHOL ("Yes", "No", "Y", "N")
   */
  async selectDrinkingAllowed(alcoholValue) {
    try {
      await this.actions.waitForVisibility(this.drinkingAllowedInput);
      const count = await this.drinkingAllowedOptions.count();
      
      // Normalize the search value
      let searchValue = String(alcoholValue).trim().toUpperCase();
      if (searchValue === 'YES' || searchValue === 'Y' || searchValue === 'TRUE' || searchValue === '1') {
        searchValue = 'Y';
      } else if (searchValue === 'NO' || searchValue === 'N' || searchValue === 'FALSE' || searchValue === '0') {
        searchValue = 'N';
      }
      
      // Match by value in data-custominfo
      for (let i = 0; i < count; i++) {
        const option = this.drinkingAllowedOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('label').textContent();
              console.log(`✅ Selected drinking allowed with value: ${alcoholValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
      
      throw new Error(`No drinking allowed option found with value: ${alcoholValue}`);
    } catch (error) {
      console.error(`Failed to select drinking allowed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select parties allowed option (Yes/No) based on value from dataMap.PARTY
   * @param {string} partyValue - Value from dataMap.PARTY ("Yes", "No", "Y", "N")
   */
  async selectPartiesAllowed(partyValue) {
    try {
      await this.actions.waitForVisibility(this.partiesAllowedInput);
      const count = await this.partiesAllowedOptions.count();
      
      // Normalize the search value
      let searchValue = String(partyValue).trim().toUpperCase();
      if (searchValue === 'YES' || searchValue === 'Y' || searchValue === 'TRUE' || searchValue === '1') {
        searchValue = 'Y';
      } else if (searchValue === 'NO' || searchValue === 'N' || searchValue === 'FALSE' || searchValue === '0') {
        searchValue = 'N';
      }
      
      // Match by value in data-custominfo
      for (let i = 0; i < count; i++) {
        const option = this.partiesAllowedOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await this.actions.clickElement(option);
              const text = await option.locator('label').textContent();
              console.log(`✅ Selected parties allowed with value: ${partyValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
      
      throw new Error(`No parties allowed option found with value: ${partyValue}`);
    } catch (error) {
      console.error(`Failed to select parties allowed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Check if Last Entry Time Dropdown is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isLastEntryTimeDropdownDisplayed() {
    return await this.actions.isVisibleWithRetry(this.lastEntryTimeDropdown, 'Last Entry Time Dropdown');
  }

  /**
   * Select last entry time from dropdown based on value from dataMap.LAST_TIME
   * @param {string} lastTimeValue - Value from dataMap.LAST_TIME (e.g., "7 PM", "7:30 PM", "19:00:00", "19:30:00")
   */
  async selectLastEntryTime(lastTimeValue) {
    try {
      await this.actions.waitForVisibility(this.lastEntryTimeDropdown);
      
      // Click the dropdown to open it
      const dropdownWrapper = this.lastEntryTimeDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
      await this.actions.clickElement(dropdownWrapper);
      await this.page.waitForTimeout(500);
      
      const count = await this.lastEntryTimeDropdownOptions.count();
      const searchValue = String(lastTimeValue).trim();
      
      // Try to match by data-custominfo value first (time format like "19:00:00")
      for (let i = 0; i < count; i++) {
        const option = this.lastEntryTimeDropdownOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && customInfoObj.custom_object.value) {
              const optionValue = String(customInfoObj.custom_object.value);
              // Match exact time value
              if (optionValue === searchValue) {
                await this.actions.clickElement(option);
                const text = await option.locator('span').textContent();
                console.log(`✅ Selected last entry time with value match: ${lastTimeValue} (${text.trim()})`);
                await this.page.waitForTimeout(300);
                return;
              }
            }
          }
        } catch (error) {
          continue;
        }
      }
      
      // If not found by value, try to match by text content (e.g., "7 PM", "7:30 PM")
      for (let i = 0; i < count; i++) {
        const option = this.lastEntryTimeDropdownOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected last entry time with text match: ${lastTimeValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          continue;
        }
      }
      
      throw new Error(`No last entry time option found with value: ${lastTimeValue}`);
    } catch (error) {
      console.error(`Failed to select last entry time: ${error.message}`);
      throw error;
    }
  }

  /**
   * Check if Other Rules Textarea is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isOtherRulesTextareaDisplayed() {
    return await this.actions.isVisibleWithRetry(this.otherRulesTextarea, 'Other Rules Textarea');
  }

  /**
   * Fill other rules value in the textarea field
   * @param {string} rulesValue - Rules value from dataMap.RULES
   */
  async fillOtherRules(rulesValue) {
    await this.actions.waitForVisibility(this.otherRulesTextarea);
    await this.actions.fillInput(this.otherRulesTextarea, String(rulesValue), config.elementFillTimeout);
    console.log(`✅ Filled Other Rules: ${rulesValue}`);
  }

  /**
   * Check if Early Leaving Charges Input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isEarlyLeavingChargesInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.earlyLeavingChargesInput, 'Early Leaving Charges Input');
  }

  /**
   * Fill early leaving charges value in the early leaving charges input field (Enter Fixed Amount)
   * @param {string|number} chargesValue - Charges value from dataMap.CHARGES
   */
  async fillEarlyLeavingCharges(chargesValue) {
    await this.actions.waitForVisibility(this.earlyLeavingChargesInput);
    await this.actions.fillInput(this.earlyLeavingChargesInput, String(chargesValue), config.elementFillTimeout);
    console.log(`✅ Filled Early Leaving Charges: ${chargesValue}`);
  }

  /**
   * Check if Capacity Input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isCapacityInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.capacityInput, 'Capacity Input');
  }

  /**
   * Fill capacity value in the capacity input field (Total no. of beds in PG)
   * @param {string|number} capacityValue - Capacity value from dataMap.TOTAL_BEDS
   */
  async fillCapacity(capacityValue) {
    await this.actions.waitForVisibility(this.capacityInput);
    await this.actions.fillInput(this.capacityInput, String(capacityValue), config.elementFillTimeout);
    console.log(`✅ Filled Capacity: ${capacityValue}`);
  }

  /**
   * Check if Beds Num Input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isBedsNumInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.bedsNumInput, 'Beds Num Input');
  }

  /**
   * Fill beds num value in the beds num input field (No. of beds available in PG)
   * @param {string|number} bedsNumValue - Beds num value from dataMap.NUM_BEDS
   */
  async fillBedsNum(bedsNumValue) {
    await this.actions.waitForVisibility(this.bedsNumInput);
    await this.actions.fillInput(this.bedsNumInput, String(bedsNumValue), config.elementFillTimeout);
    console.log(`✅ Filled Beds Num: ${bedsNumValue}`);
  }

  /**
   * Check if Min Seats Input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isMinSeatsInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.minSeatsInput, 'Min Seats Input');
  }

  /**
   * Fill min seats value in the min seats input field (Mini. no. of Seats)
   * @param {string|number} minSeatsValue - Min seats value from dataMap.MINI_NO_SEATS
   */
  async fillMinSeats(minSeatsValue) {
    await this.actions.waitForVisibility(this.minSeatsInput);
    await this.actions.fillInput(this.minSeatsInput, String(minSeatsValue), config.elementFillTimeout);
    console.log(`✅ Filled Min Seats: ${minSeatsValue}`);
  }

  /**
   * Check if Max Seats Input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isMaxSeatsInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.maxSeatsInput, 'Max Seats Input');
  }

  /**
   * Fill max seats value in the max seats input field (Max. no. of Seats)
   * @param {string|number} maxSeatsValue - Max seats value from dataMap.MAX_NO_SEATS
   */
  async fillMaxSeats(maxSeatsValue) {
    await this.actions.waitForVisibility(this.maxSeatsInput);
    await this.actions.fillInput(this.maxSeatsInput, String(maxSeatsValue), config.elementFillTimeout);
    console.log(`✅ Filled Max Seats: ${maxSeatsValue}`);
  }

  /**
   * Check if Cabins Num Input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isCabinsNumInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.cabinsNumInput, 'Cabins Num Input');
  }

  /**
   * Fill cabins num value in the cabins num input field (No. of Cabins)
   * @param {string|number} cabinsNumValue - Cabins num value from dataMap.NUM_OF_CABINS
   */
  async fillCabinsNum(cabinsNumValue) {
    await this.actions.waitForVisibility(this.cabinsNumInput);
    await this.actions.fillInput(this.cabinsNumInput, String(cabinsNumValue), config.elementFillTimeout);
    console.log(`✅ Filled Cabins Num: ${cabinsNumValue}`);
  }

  /**
   * Check if Meeting Rooms Num Input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isMeetingRoomsNumInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.meetingRoomsNumInput, 'Meeting Rooms Num Input');
  }

  /**
   * Fill meeting rooms num value in the meeting rooms num input field (No. of Meeting Rooms)
   * @param {string|number} meetingRoomsNumValue - Meeting rooms num value from dataMap.NUM_OF_MEETING_ROOM
   */
  async fillMeetingRoomsNum(meetingRoomsNumValue) {
    await this.actions.waitForVisibility(this.meetingRoomsNumInput);
    await this.actions.fillInput(this.meetingRoomsNumInput, String(meetingRoomsNumValue), config.elementFillTimeout);
    console.log(`✅ Filled Meeting Rooms Num: ${meetingRoomsNumValue}`);
  }

  /**
   * Check if Pantry Area Input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isPantryAreaInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.pantryAreaInput, 'Pantry Area Input');
  }

  /**
   * Fill pantry area value in the pantry area input field (Pantry Size)
   * @param {string|number} pantryAreaValue - Pantry area value from dataMap.PANTRY_SIZE
   */
  async fillPantryArea(pantryAreaValue) {
    await this.actions.waitForVisibility(this.pantryAreaInput);
    await this.actions.fillInput(this.pantryAreaInput, String(pantryAreaValue), config.elementFillTimeout);
    console.log(`✅ Filled Pantry Area: ${pantryAreaValue}`);
  }

  /**
   * Check if Pantry Area Unit Dropdown is displayed
   * @returns {Promise<boolean>} - True if dropdown is displayed
   */
  async isPantryAreaUnitDropdownDisplayed() {
    return await this.actions.isVisibleWithRetry(this.pantryAreaUnitDropdown, 'Pantry Area Unit Dropdown');
  }

  /**
   * Select Pantry Area Unit from dropdown based on value from dataMap.PANTRY_MEASURE
   * @param {string|number} pantryMeasureValue - Value from dataMap.PANTRY_MEASURE (e.g., 1 for "sq.ft.", 2 for "sq.yards", 3 for "sq.m.", or text)
   */
  async selectPantryAreaUnit(pantryMeasureValue) {
    await this.actions.waitForVisibility(this.pantryAreaUnitDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.pantryAreaUnitDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(pantryMeasureValue).trim();
    
    // Try to find and click the option
    const count = await this.pantryAreaUnitDropdownOptions.count();
    let foundAndClicked = false;
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.pantryAreaUnitDropdownOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected Pantry Area Unit with exact value match: ${pantryMeasureValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive)
    if (!foundAndClicked) {
      for (let i = 0; i < count; i++) {
        const option = this.pantryAreaUnitDropdownOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected Pantry Area Unit with text match: ${pantryMeasureValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No Pantry Area Unit option found matching value: ${pantryMeasureValue}`);
    }
    await this.page.waitForTimeout(300); // Small wait after selection
  }

  /**
   * Select Furnishing Available option from radio buttons based on value from dataMap.FURNISHING
   * @param {string|boolean} furnishingValue - Value from dataMap.FURNISHING (true for "Available", false for "Not Available", or text)
   */
  async selectFurnishingAvailable(furnishingValue) {
    await this.actions.waitForVisibility(this.furnishingAvailableInput);
    const count = await this.furnishingAvailableOptions.count();
    
    // Normalize the search value
    let searchValue = String(furnishingValue).trim();
    
    // Convert common variations to boolean strings
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'AVAILABLE' || upperValue === 'YES' || upperValue === 'Y' || upperValue === 'TRUE' || upperValue === '1') {
      searchValue = 'true';
    } else if (upperValue === 'NOT AVAILABLE' || upperValue === 'NOT-AVAILABLE' || upperValue === 'NO' || upperValue === 'N' || upperValue === 'FALSE' || upperValue === '0') {
      searchValue = 'false';
    }
    
    // First, try to match by boolean value in data-custominfo
    for (let i = 0; i < count; i++) {
      const option = this.furnishingAvailableOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && customInfoObj.custom_object.value !== undefined) {
            const optionValue = String(customInfoObj.custom_object.value).toLowerCase();
            if (optionValue === searchValue.toLowerCase()) {
              await this.actions.clickElement(option);
              const text = await option.locator('label').textContent();
              console.log(`✅ Selected furnishing available with exact value match: ${furnishingValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive)
    for (let i = 0; i < count; i++) {
      const option = this.furnishingAvailableOptions.nth(i);
      try {
        const text = await option.locator('label').textContent();
        if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected furnishing available with text match: ${furnishingValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No furnishing available option found matching value: ${furnishingValue}`);
  }

  /**
   * Select Central Air Conditioning Available option from radio buttons based on value from dataMap.CENTRAL_AC
   * @param {string|boolean} centralAcValue - Value from dataMap.CENTRAL_AC (true for "Available", false for "Not Available", or text)
   */
  async selectCentralAirConditioningAvailable(centralAcValue) {
    await this.actions.waitForVisibility(this.centralAirConditioningAvailableInput);
    const count = await this.centralAirConditioningAvailableOptions.count();
    
    // Normalize the search value
    let searchValue = String(centralAcValue).trim();
    const upperValue = searchValue.toUpperCase();
    
    // Handle "Duct Only" option (value: 3)
    if (upperValue === 'DUCT ONLY' || upperValue === 'DUCT' || searchValue === '3') {
      for (let i = 0; i < count; i++) {
        const option = this.centralAirConditioningAvailableOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === '3') {
              await this.actions.clickElement(option);
              const text = await option.locator('label').textContent();
              console.log(`✅ Selected central air conditioning available: Duct Only`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
      // Fallback: try text matching for "Duct Only"
      for (let i = 0; i < count; i++) {
        const option = this.centralAirConditioningAvailableOptions.nth(i);
        try {
          const text = await option.locator('label').textContent();
          if (text && text.trim().toLowerCase() === 'duct only') {
            await this.actions.clickElement(option);
            console.log(`✅ Selected central air conditioning available: Duct Only (text match)`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    // Convert common variations to boolean strings
    if (upperValue === 'AVAILABLE' || upperValue === 'YES' || upperValue === 'Y' || upperValue === 'TRUE' || upperValue === '1') {
      searchValue = 'true';
    } else if (upperValue === 'NOT AVAILABLE' || upperValue === 'NOT-AVAILABLE' || upperValue === 'NO' || upperValue === 'N' || upperValue === 'FALSE' || upperValue === '0') {
      searchValue = 'false';
    }
    
    // First, try to match by boolean value in data-custominfo
    for (let i = 0; i < count; i++) {
      const option = this.centralAirConditioningAvailableOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && customInfoObj.custom_object.value !== undefined) {
            const optionValue = String(customInfoObj.custom_object.value).toLowerCase();
            if (optionValue === searchValue.toLowerCase()) {
              await this.actions.clickElement(option);
              const text = await option.locator('label').textContent();
              console.log(`✅ Selected central air conditioning available with exact value match: ${centralAcValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive)
    for (let i = 0; i < count; i++) {
      const option = this.centralAirConditioningAvailableOptions.nth(i);
      try {
        const text = await option.locator('label').textContent();
        const normalizedText = text ? text.trim().toLowerCase() : '';
        const normalizedSearch = searchValue.toLowerCase();
        if (normalizedText === normalizedSearch || normalizedText.includes(normalizedSearch) || normalizedSearch.includes(normalizedText)) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected central air conditioning available with text match: ${centralAcValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No central air conditioning available option found matching value: ${centralAcValue}`);
  }

  /**
   * Select Oxygen Duct Available option from radio buttons based on value from dataMap.OXYGEN_DUCT
   * @param {string|boolean} oxygenDuctValue - Value from dataMap.OXYGEN_DUCT (true for "Available", false for "Not Available", or text)
   */
  async selectOxygenDuctAvailable(oxygenDuctValue) {
    await this.actions.waitForVisibility(this.oxygenDuctAvailableInput);
    const count = await this.oxygenDuctAvailableOptions.count();
    
    // Normalize the search value
    let searchValue = String(oxygenDuctValue).trim();
    
    // Convert common variations to boolean strings
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'AVAILABLE' || upperValue === 'YES' || upperValue === 'Y' || upperValue === 'TRUE' || upperValue === '1') {
      searchValue = 'true';
    } else if (upperValue === 'NOT AVAILABLE' || upperValue === 'NOT-AVAILABLE' || upperValue === 'NO' || upperValue === 'N' || upperValue === 'FALSE' || upperValue === '0') {
      searchValue = 'false';
    }
    
    // First, try to match by boolean value in data-custominfo
    for (let i = 0; i < count; i++) {
      const option = this.oxygenDuctAvailableOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && customInfoObj.custom_object.value !== undefined) {
            const optionValue = String(customInfoObj.custom_object.value).toLowerCase();
            if (optionValue === searchValue.toLowerCase()) {
              await this.actions.clickElement(option);
              const text = await option.locator('label').textContent();
              console.log(`✅ Selected oxygen duct available with exact value match: ${oxygenDuctValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive)
    for (let i = 0; i < count; i++) {
      const option = this.oxygenDuctAvailableOptions.nth(i);
      try {
        const text = await option.locator('label').textContent();
        if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected oxygen duct available with text match: ${oxygenDuctValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No oxygen duct available option found matching value: ${oxygenDuctValue}`);
  }

  /**
   * Select UPS Available option from radio buttons based on value from dataMap.UPS
   * @param {string|boolean} upsValue - Value from dataMap.UPS (true for "Available", false for "Not Available", or text)
   */
  async selectUpsAvailable(upsValue) {
    await this.actions.waitForVisibility(this.upsAvailableInput);
    const count = await this.upsAvailableOptions.count();
    
    // Normalize the search value
    let searchValue = String(upsValue).trim();
    
    // Convert common variations to boolean strings
    const upperValue = searchValue.toUpperCase();
    if (upperValue === 'AVAILABLE' || upperValue === 'YES' || upperValue === 'Y' || upperValue === 'TRUE' || upperValue === '1') {
      searchValue = 'true';
    } else if (upperValue === 'NOT AVAILABLE' || upperValue === 'NOT-AVAILABLE' || upperValue === 'NO' || upperValue === 'N' || upperValue === 'FALSE' || upperValue === '0') {
      searchValue = 'false';
    }
    
    // First, try to match by boolean value in data-custominfo
    for (let i = 0; i < count; i++) {
      const option = this.upsAvailableOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && customInfoObj.custom_object.value !== undefined) {
            const optionValue = String(customInfoObj.custom_object.value).toLowerCase();
            if (optionValue === searchValue.toLowerCase()) {
              await this.actions.clickElement(option);
              const text = await option.locator('label').textContent();
              console.log(`✅ Selected UPS available with exact value match: ${upsValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (case-insensitive)
    for (let i = 0; i < count; i++) {
      const option = this.upsAvailableOptions.nth(i);
      try {
        const text = await option.locator('label').textContent();
        if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
          await this.actions.clickElement(option);
          console.log(`✅ Selected UPS available with text match: ${upsValue} (${text.trim()})`);
          await this.page.waitForTimeout(300);
          return;
        }
      } catch (error) {
        continue;
      }
    }
    
    throw new Error(`No UPS available option found matching value: ${upsValue}`);
  }

  /**
   * Select multiple Fire Safety Measures from tags/chips based on comma-separated values
   * @param {string} safetyMeasuresValue - Comma-separated values from dataMap.SAFETY_MEASURE (e.g., "Fire Extinguisher,Fire Sensors,Sprinklers")
   */
  async selectFireSafetyMeasures(safetyMeasuresValue) {
    try {
      if (!safetyMeasuresValue || !safetyMeasuresValue.trim()) {
        console.log('SAFETY_MEASURE value is empty, skipping fire safety measures selection');
        return;
      }

      // Scroll container once at the beginning
      await this.fireSafetyMeasuresInput.scrollIntoViewIfNeeded({ block: 'center' });
      await this.page.waitForTimeout(500);

      // Split comma-separated values
      const optionsToSelect = safetyMeasuresValue.split(',').map(opt => opt.trim()).filter(opt => opt);
      
      if (optionsToSelect.length === 0) {
        console.log('No valid options found in SAFETY_MEASURE value');
        return;
      }

      console.log(`Selecting Fire Safety Measures options: ${optionsToSelect.join(', ')}`);

      const count = await this.fireSafetyMeasuresOptions.count();
      const selectedOptions = [];

      // For each option to select
      for (const optionToSelect of optionsToSelect) {
        let foundAndSelected = false;

        // Try to find and click the option
        for (let i = 0; i < count; i++) {
          const option = this.fireSafetyMeasuresOptions.nth(i);
          try {
            const text = await option.locator('span').textContent();
            if (text && text.trim() === optionToSelect) {
              // Check if already selected (has active class or blueRightTick icon)
              const isSelected = await option.evaluate((el) => {
                return el.classList.contains('tags-and-chips_active__37Gi0') ||
                       el.querySelector('i.icon_blueRightTick') !== null;
              }).catch(() => false);

              if (!isSelected) {
                // Use evaluate to click without Playwright's auto-scroll
                await option.evaluate((el) => el.click());
                selectedOptions.push(text.trim());
                foundAndSelected = true;
                await this.page.waitForTimeout(100); // Small wait between clicks
                break;
              } else {
                console.log(`Option "${text.trim()}" is already selected, skipping`);
                foundAndSelected = true;
                break;
              }
            }
          } catch (error) {
            continue;
          }
        }

        if (!foundAndSelected) {
          console.log(`⚠️ Option "${optionToSelect}" not found in Fire Safety Measures`);
        }
      }

      if (selectedOptions.length > 0) {
        console.log(`✅ Selected Fire Safety Measures: ${selectedOptions.join(', ')}`);
      } else {
        console.log('No new Fire Safety Measures options were selected');
      }
    } catch (error) {
      console.log(`⚠️ Error selecting Fire Safety Measures: ${error.message}`);
      throw error;
    }
  }

  /**
   * Check if Deposit input is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isDepositInputDisplayed() {
    return await this.actions.isVisibleWithRetry(this.depositInput, 'Deposit Input');
  }

  /**
   * Fill deposit value in the deposit input field
   * @param {string|number} depositValue - Deposit value from dataMap.SECURITY_DEPOSIT_VALUE
   */
  async fillDeposit(depositValue) {
    await this.actions.waitForVisibility(this.depositInput);
    await this.actions.fillInput(this.depositInput, String(depositValue), config.elementFillTimeout);
    console.log(`✅ Filled Deposit: ${depositValue}`);
  }

  /**
   * Check if Rent Agreement Duration dropdown is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isRentAgreementDurationDropdownDisplayed() {
    return await this.actions.isVisibleWithRetry(this.rentAgreementDurationDropdown, 'Rent Agreement Duration Dropdown');
  }

  /**
   * Select rent agreement duration from dropdown based on value or text from dataMap.AGREEMENT_DURATION
   * Uses exact matching only
   * @param {string|number} durationValue - Duration value from dataMap.AGREEMENT_DURATION (e.g., 0, 1, 2, 3, etc. or "0 month", "1 month", "2 months", etc.)
   */
  async selectRentAgreementDuration(durationValue) {
    await this.actions.waitForVisibility(this.rentAgreementDurationDropdown);
    
    // Click to open dropdown
    const dropdownContainer = this.rentAgreementDurationDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
    await this.actions.clickElement(dropdownContainer);
    await this.page.waitForTimeout(500);
    
    // Normalize the search value
    const searchValue = String(durationValue).trim();
    
    // Try to find and click the option
    const count = await this.rentAgreementDurationDropdownOptions.count();
    let foundAndClicked = false;
    
    // First, try to match by value in data-custominfo (exact match)
    for (let i = 0; i < count; i++) {
      const option = this.rentAgreementDurationDropdownOptions.nth(i);
      try {
        const customInfo = await option.getAttribute('data-custominfo');
        if (customInfo) {
          const customInfoObj = JSON.parse(customInfo);
          if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
            await this.actions.clickElement(option);
            const text = await option.locator('span').textContent();
            console.log(`✅ Selected rent agreement duration with exact value match: ${durationValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        }
      } catch (error) {
        continue;
      }
    }
    
    // If not found by value, try to match by text content (exact match only)
    if (!foundAndClicked) {
      for (let i = 0; i < count; i++) {
        const option = this.rentAgreementDurationDropdownOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected rent agreement duration with exact text match: ${durationValue} (${text.trim()})`);
            foundAndClicked = true;
            break;
          }
        } catch (error) {
          continue;
        }
      }
    }
    
    if (!foundAndClicked) {
      throw new Error(`No rent agreement duration option found matching value: ${durationValue}`);
    }
    
    await this.page.waitForTimeout(300);
  }

  /**
   * Check if Minimum Contract Duration dropdown is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isMinimumContractDurationDropdownDisplayed() {
    return await this.actions.isVisibleWithRetry(this.minimumContractDurationDropdown, 'Minimum Contract Duration Dropdown');
  }

  /**
   * Select minimum contract duration from dropdown based on value from dataMap.CONTRACT
   * @param {string|number} contractValue - Contract duration value from dataMap.CONTRACT (e.g., "0", "1", "12", "24")
   */
  async selectMinimumContractDuration(contractValue) {
    try {
      await this.actions.waitForVisibility(this.minimumContractDurationDropdown);
      
      // Click the dropdown to open it
      const dropdownWrapper = this.minimumContractDurationDropdown.locator('div.selectInput_custom_input_wrapper__MqLE9').first();
      await dropdownWrapper.click();
      await this.page.waitForTimeout(300);
      
      const count = await this.minimumContractDurationDropdownOptions.count();
      const searchValue = String(contractValue).trim();
      
      // Find and click the option matching the value
      for (let i = 0; i < count; i++) {
        const option = this.minimumContractDurationDropdownOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && String(customInfoObj.custom_object.value) === searchValue) {
              await option.click();
              const text = await option.locator('span').textContent();
              console.log(`✅ Selected minimum contract duration with value: ${contractValue} (${text.trim()})`);
              await this.page.waitForTimeout(300);
              return;
            }
          }
        } catch (error) {
          continue;
        }
      }
      
      throw new Error(`No minimum contract duration option found with value: ${contractValue}`);
    } catch (error) {
      console.error(`Failed to select minimum contract duration: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select notice duration option based on value or text from dataMap.NOTICE
   * Uses exact matching only
   * @param {string|number} noticeValue - Value from dataMap.NOTICE (e.g., "none", 1, 2, 3, etc. or "None", "1 month", "2 months", etc.)
   */
  async selectNoticeDuration(noticeValue) {
    try {
      await this.actions.waitForVisibility(this.noticeDurationInput);
      const count = await this.noticeDurationOptions.count();
      
      // Convert noticeValue to string for comparison
      const searchValue = String(noticeValue).trim();
      
      // First, try to match by value in data-custominfo (exact match)
      for (let i = 0; i < count; i++) {
        const option = this.noticeDurationOptions.nth(i);
        try {
          const customInfo = await option.getAttribute('data-custominfo');
          if (customInfo) {
            const customInfoObj = JSON.parse(customInfo);
            if (customInfoObj.custom_object && customInfoObj.custom_object.value) {
              const optionValue = String(customInfoObj.custom_object.value);
              if (optionValue.toLowerCase() === searchValue.toLowerCase()) {
                await this.actions.clickElement(option);
                const text = await option.locator('span').textContent();
                console.log(`✅ Selected notice duration with exact value match: ${noticeValue} (${text.trim()})`);
                await this.page.waitForTimeout(300);
                return;
              }
            }
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      // If not found by value, try to match by text content (exact match only)
      for (let i = 0; i < count; i++) {
        const option = this.noticeDurationOptions.nth(i);
        try {
          const text = await option.locator('span').textContent();
          if (text && text.trim().toLowerCase() === searchValue.toLowerCase()) {
            await this.actions.clickElement(option);
            console.log(`✅ Selected notice duration with exact text match: ${noticeValue} (${text.trim()})`);
            await this.page.waitForTimeout(300);
            return;
          }
        } catch (error) {
          // Continue to next element if this one fails
          continue;
        }
      }
      
      throw new Error(`No notice duration option found with exact match for value: ${noticeValue}`);
    } catch (error) {
      console.error(`Failed to select notice duration: ${error.message}`);
      throw error;
    }
  }

  /**
   * Check if Feature Pricing Details Continue button is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isFeaturePricingDetailsButtonDisplayed() {
    return await this.actions.isVisibleWithRetry(this.featurePricingDetailsButton, 'Feature Pricing Details Continue Button');
  }

  /**
   * Click the Feature Pricing Details Continue button
   */
  async clickFeaturePricingDetailsButton() {
    await this.actions.waitForVisibility(this.featurePricingDetailsButton);
    await this.actions.clickElement(this.featurePricingDetailsButton);
    console.log(`✅ Clicked Feature Pricing Details Continue button`);
  }

  /**
   * Check if Awareness Popup button is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isAwarenessPopupButtonDisplayed() {
    return await this.actions.isVisibleWithRetry(this.awarenessPopupButton, 'Awareness Popup Button');
  }

  /**
   * Click the Awareness Popup button
   */
  async clickAwarenessPopupButton() {
    await this.actions.waitForVisibility(this.awarenessPopupButton);
    await this.actions.clickElement(this.awarenessPopupButton);
    console.log(`✅ Clicked Awareness Popup button`);
  }

  /**
   * Check if Skip Video button is displayed
   * Retries every 500ms for a maximum of 3000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isSkipVideoButtonDisplayed() {
    return await this.actions.isVisibleWithRetry(this.skipVideoButton, 'Skip Video Button');
  }

  /**
   * Click the Skip Video button
   */
  async clickSkipVideoButton() {
    // Scroll into view first
    await this.skipVideoButton.scrollIntoViewIfNeeded({ block: 'center' });
    await this.page.waitForTimeout(300);

    // Perform double click on Skip Video button
    await this.skipVideoButton.dblclick({ timeout: 10000 });

    console.log(`✅ Double clicked Skip Video button`);
  }
}

module.exports = PPFPage;


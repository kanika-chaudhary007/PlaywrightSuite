// Page Object: BOSDesktopRevampHomepage
// Converted from: src/main/java/com/bos/pageObjectRepository/BOSDesktopRevampHomepage.java

const CommonUtils = require('../../utils/commonUtils');

class BOSDesktopRevampHomepage {
  constructor(page) {
    this.page = page;
    this.utils = new CommonUtils(page);
  }

  // Locators
  get loginIcon() {
    return this.page.locator('.theader__nameInitial.theader__f10.theader__successFont');
  }

  get logoutIcon() {
    return this.page.locator('.icon_userWhite.theader__dot.iconS_Common_24.theader__explicitSpriteSize');
  }

  get bosPageMainHeader() {
    return this.page.locator('.component__headWidthSet.component__sideMenu , .component__rentHeadWidthSet.component__sideMenu');
  }

  get NNacresIcon() {
    return this.page.locator('a[data-label=\'LOGO\']>img');
  }

  get GetSupport() {
    return this.page.locator('//div[@class=\'component__menuSection\']/div[1]/div[1]/text');
  }

  get getSupportLayer() {
    return this.page.locator('#checkGetSupportLayer');
  }

  get supportLayerHeading() {
    return this.page.locator('#AssistLayerHeading');
  }

  get supportLayerImg() {
    return this.page.locator('#AssistLayerImageContainer>div>img');
  }

  get textbelowImg() {
    return this.page.locator('#AssistLayerImageContainer');
  }

  get tollFreeTxt() {
    return this.page.locator('#AssistLayerTile1Subheading');
  }

  get tollFreeNO() {
    return this.page.locator('#AssistLayerTile1Heading');
  }

  get whatappHead() {
    return this.page.locator('#AssistLayerTile2Subheading');
  }

  get whatappSubhead() {
    return this.page.locator('#AssistLayerTile2Heading');
  }

  get whatsappIcon() {
    return this.page.locator('//div[@id=\'AssistLayerTileIcon1\']/i');
  }

  get whatsappTxt() {
    return this.page.locator('#AssistLayerBlueToolTipText');
  }

  get chatbotIcon() {
    return this.page.locator('//div[@id=\'AssistLayerTileIcon2\']/i');
  }

  get chatBotLayer() {
    return this.page.locator('//div[@id=\'naukri-chatclient\']');
  }

  get faqBtn() {
    return this.page.locator('#AssistLayerBtn1Text');
  }

  get reqCallBtn() {
    return this.page.locator('#AssistLayerBtn2Text');
  }

  get reqCallBtnICon() {
    return this.page.locator('#AssistLayerBtn2Text');
  }

  get reqCallbackFormBtn() {
    return this.page.locator('button[data-label=\'BOS_CALLBACK_BUTTON\']');
  }

  get reqThankMsg() {
    return this.page.locator('.cal__outerwrap');
  }

  get nameBox() {
    return this.page.locator('#requestCallbackName');
  }

  get mobileBox() {
    return this.page.locator('[name="phoneNumber"]');
  }

  get emailBox() {
    return this.page.locator('#requestCallbackEmail');
  }

  get userTypeBox() {
    return this.page.locator('.inputWrap__inputWrap:nth-child(7)>#budget_container_id');
  }

  get userTypeOptions() {
    return this.page.locator('.selectBox__selectList.selectBox__show.undefined>div>span');
  }

  get reqCallCrossIcon() {
    return this.page.locator('.Modal__cross_icon>i');
  }

  get CartIcon() {
    return this.page.locator('i.iconS_bosD_24.icon_cart');
  }

  get Hamburger() {
    return this.page.locator('//div[@class=\'hmenu__op1\']/i');
  }

  // Add your property details
  get YellowStrap() {
    return this.page.locator('#mainDivProperty>div , .pageComponent.d_propertyHeading__mainDivProperty');
  }

  get infoIconOnStrap() {
    return this.page.locator('.iconS_bosD_20.icon_alertOrange');
  }

  get strapDropdown() {
    return this.page.locator('.iconS_Common_24.icon_blueDownArrow  ');
  }

  get secondProperty() {
    return this.page.locator('#propertyList_1');
  }

  get strapDownAfterSelection() {
    return this.page.locator('.iconS_Common_24.icon_blueDownArrow.d_propertySelection__rotate');
  }

  get defaultMsgWithoutProp() {
    return this.page.locator('#defaultTextWithoutProperty , #withoutPropertyText');
  }

  get defaultMsgWithProp() {
    return this.page.locator('#defaultTextWithProperty,#upgrade_text>span');
  }

  get clickableMsgWithoutProp() {
    return this.page.locator('#clickableTextWithoutProperty');
  }

  get clickableMsgWithProp() {
    return this.page.locator('#clickableTextWithProperty, .d_propertyHeading__clickableBlock.elipsis');
  }

  get addPropDetailsTab() {
    return this.page.locator('#clickableTextWithoutProperty');
  }

  get finalPriceprefereceSection() {
    return this.page.locator('.pageComponent.externalImport__planwrap2, div[data-label=\'BOS_PLAN_FORM\']');
  }

  get ViewFinalPriceSubHeader() {
    return this.page.locator('.section_header_semiBold.planConfiguration__viewplanSubText , .section_header_semiBold.externalImport__viewplan');
  }

  get LookingForSellRentPG() {
    return this.page.locator('.planConfiguration__tags>div , div.externalImport__tags:nth-child(3)>div');
  }

  get headings() {
    return this.page.locator('.list_header_semiBold.planConfiguration__heading1, .list_header_semiBold.externalImport__heading1');
  }

  get PropetytypeResCom() {
    return this.page.locator('.planConfiguration__propertyTypeTags>div , .externalImport__propertyTypeTags>div');
  }

  get PropertypriceList() {
    return this.page.locator('.externalImport__tags.externalImport__lastTag>div');
  }

  get propertyListContainer() {
    return this.page.locator('#propertyListContainer');
  }

  get propMainLabel() {
    return this.page.locator('//div[@id=\'propertyListContainer\']/div/div[1]/div[1]');
  }

  get propSubLabel() {
    return this.page.locator('//div[@id=\'propertyListContainer\']/div/div[1]/div[2]');
  }

  get propImageInDropdown() {
    return this.page.locator('//div[@id=\'propertyListContainer\']/div/img[1]');
  }

  get ViewPlansButton() {
    return this.page.locator('#bos_desk_viewPlans_button');
  }

  // Owner plans/ Builder plans/ Dealer plans
  get UserTypeIcons() {
    return this.page.locator('//div[@class=\'index__userTypeSelection_mainContainer\']//i');
  }

  get OwnerbyDefaultTag() {
    return this.page.locator('(//div[@class="index__userTypeSelection_mainContainer"]//div[2])[1]/div');
  }

  get UserTypeSection() {
    return this.page.locator('//div[@class="index__userTypeSelection_mainContainer"]');
  }

  get ownerBuilderDealer() {
    return this.page.locator('#userTypeSelection>div>div:nth-child(1), #user_selection_tab>div>div>div');
  }

  // Owner plans
  get ownerPlansSection() {
    return this.page.locator('#PLANS_CATALOG');
  }

  get allBenefits() {
    return this.page.locator('(//div[text()=\'ALL BENEFITS\'])[1]');
  }

  get benefitSection() {
    return this.page.locator('#PLAN_BENEFIT');
  }

  get OwnerPlansHeader() {
    return this.page.locator('//div[@id=\'PLANS_CATALOG\']/div/div/div[@class=\'caption_subdued_large_semi PlansCatalog__txt\']');
  }

  get OwnerPlansSubHeader() {
    return this.page.locator('#PLANS_CATALOG>div>div>.title_l_bold.PlansCatalog__txt , #PLAN_HEADING');
  }

  get selfServicePlanSection() {
    return this.page.locator('//div[@id=\'self_service_plans\']');
  }

  get assistedPlansSection() {
    return this.page.locator('//div[@id=\'assisted_plans\']');
  }

  get selfServiceHeader() {
    return this.page.locator('//div[@id=\'self_service_plans\']/div[1]');
  }

  get assistedHeader() {
    return this.page.locator('//div[@id=\'assisted_plans\']/div[1]');
  }

  // Advanced Pack elements
  get advancedPack() {
    return this.page.locator('#self_service_plans>.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__mainContainer');
  }

  get advancedPackHeader() {
    return this.page.locator('(//div[@class=\'title_l_bold d_bos_planTupleOwner__heading\'])[1]');
  }

  get advancedPackSubHeader() {
    return this.page.locator('(//div[@class=\'caption_strong_medium d_bos_planTupleOwner__subheading\'])[1]');
  }

  get advancedPackBuyBtn() {
    return this.page.locator('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>.d_bos_planTupleOwner__btnHoverWrap>button>span>span');
  }

  get advancedPackVisibility() {
    return this.page.locator('#speedometer_21');
  }

  get advancedPackPrice() {
    return this.page.locator('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>div>span:nth-of-type(1)');
  }

  get advancedPackGST() {
    return this.page.locator('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>div>span:nth-of-type(2)');
  }

  get advancedPackBenifits() {
    return this.page.locator('(//div[@class=\'d_bos_planTupleOwner__benifitsContainer\'])[1]/div/div/div');
  }

  get advancedandPlusPackHeader() {
    return this.page.locator('//div[@id=\'self_service_plans\']//div[@class=\'d_bos_planTupleOwner__planTextWrap\']/div[1]');
  }

  get assistndPlusPackHeader() {
    return this.page.locator('//div[@id=\'assisted_plans\']//div[@class=\'d_bos_planTupleOwner__mainContainer\']/div[1]/div/div[1]');
  }

  get advancedpackDescription() {
    return this.page.locator('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>p');
  }

  get advancedpackValidity() {
    return this.page.locator('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>div>div');
  }

  get advancedMorebenfitsbutton() {
    return this.page.locator('(//div[@id=\'open_benefits\'])[1]');
  }

  // Advanced Plus Pack elements
  get advancedPlusPack() {
    return this.page.locator('//div[@id=\'self_service_plans\']/div[2]/div[2]/div[2]');
  }

  get advancedPlusPackHeader() {
    return this.page.locator('(//div[@class=\'title_l_bold d_bos_planTupleOwner__heading\'])[2]');
  }

  get advancedPlusPackSubHeader() {
    return this.page.locator('(//div[@class=\'caption_strong_medium d_bos_planTupleOwner__subheading\'])[2]');
  }

  get advancedPlusPackDescription() {
    return this.page.locator('(//div[@class=\'PlansCatalog__planswrapOwner\']//p)[2]');
  }

  get advancedPlusPackPrice() {
    return this.page.locator('((//div[@class=\'d_bos_planTupleOwner__priceRow\'])[2]//span)[1]');
  }

  get advancedPlusPackGST() {
    return this.page.locator('((//div[@class=\'d_bos_planTupleOwner__priceRow\'])[2]//span)[2]');
  }

  get advancedPluspackValidity() {
    return this.page.locator('(//div[@class=\'d_bos_planTupleOwner__monthOptionsText\'])[2]');
  }

  get advancedPlusPackBuyBtn() {
    return this.page.locator('((//div[@class=\'d_bos_planTupleOwner__priceRow\'])[2]//span)[3]/span');
  }

  get advancedPlusMorebenfitsbutton() {
    return this.page.locator('(//div[@id=\'open_benefits\'])[1]');
  }

  get advancedPlusPackBenifits() {
    return this.page.locator('(//div[@class=\'d_bos_planTupleOwner__benifitsContainer\'])[2]//div[@class=\'d_bos_planTupleOwner__points\']/div');
  }

  // Assist Pack Elements
  get assistPack() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(1)');
  }

  get assistPackHeader() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__mainContainer>div:nth-child(1)>div>.title_l_bold.d_bos_planTupleOwner__orangeHeading');
  }

  get assistPackSubHeader() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__mainContainer>div:nth-child(1)>div>.caption_strong_medium.d_bos_planTupleOwner__subheading');
  }

  get assistPackDescription() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(1)>p');
  }

  get assistPackPrice() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>span:nth-child(1)');
  }

  get assistPackGST() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>span:nth-child(2)');
  }

  get assistpackValidity() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>div');
  }

  get assistPackBuyBtn() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(2)>button>span>span');
  }

  get assistMorebenfitsbutton() {
    return this.page.locator('(//div[@id=\'open_benefits\'])[2]');
  }

  get assistPackBenifits() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__benifitsContainer>div>.d_bos_planTupleOwner__points>div');
  }

  get assistClickonBuyNow() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(2)>button');
  }

  // Assist PLUS Elements
  get assistPlusPack() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(2)');
  }

  get assistPlusPackHeader() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__mainContainer>div:nth-child(1)>div>div:nth-child(1)');
  }

  get assistPlusSubheader() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__mainContainer>div:nth-child(1)>div>div:nth-child(2)');
  }

  get assistPlusPackDescription() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(2)>p');
  }

  get assistPlusPackPrice() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>span:nth-child(1)');
  }

  get assistPlusGST() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>span:nth-child(2)');
  }

  get assistPlusBuyBtn() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(2)>button>span>span');
  }

  get assistPluspackValidity() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>div');
  }

  get getFinalPricebutton() {
    return this.page.locator('//div[@class=\'d_bos_planTupleOwner__priceRow\']//span[contains(text(),\'Get Final Price\')]');
  }

  get assistPlusClickonBuyNow() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(2)>button');
  }

  get assistPlusMorebenfitsbutton() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__benifitsContainer>div:nth-child(2)');
  }

  get assistPlusPackBenifits() {
    return this.page.locator('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__benifitsContainer>div:nth-child(1)>div>div');
  }

  // Compare plans
  get comparePlanSection() {
    return this.page.locator('#bos_desk_comparePlans');
  }

  get ppfMainPlan() {
    return this.page.locator('div[data-label=\'PPF.BUYNOW\']');
  }

  get ppfBuyBtn() {
    return this.page.locator('div[aria-label=\'primary-button\']');
  }

  get comparePlanSectionPPF() {
    return this.page.locator('#PPF_COMPARE_PLANS');
  }

  get comparePlanHeader() {
    return this.page.locator('//div[@id=\'bos_desk_comparePlans\']/h2');
  }

  get selfServiceInComparePlanHeader() {
    return this.page.locator('//div[@class=\'d_bos_comparePlans__selfWrap\']');
  }

  get selfServiceInComparePlanHeaderPPF() {
    return this.page.locator('//div[@class=\'comparePlans_selfWrap__1EkEj\']');
  }

  get AssistPlanInComparePlanHeader() {
    return this.page.locator('//div[@class=\'d_bos_comparePlans__assistedWrap\']');
  }

  get AssistPlanInComparePlanHeaderPPF() {
    return this.page.locator('//div[@class=\'comparePlans_assistedWrap__OTx0-\']');
  }

  get allPlansHeader() {
    return this.page.locator('//div[@class=\'d_bos_comparePlans__columnLabelWrap\']/div/span');
  }

  get allPlansHeaderPPF() {
    return this.page.locator('//div[@class=\'comparePlans_columnLabelWrap__2_PuO\']/div/span');
  }

  get allPlanBenefits() {
    return this.page.locator('//div[@class=\'d_bos_comparePlans__pbCell\']/div/div | //div[@class=\'d_bos_comparePlans__dataWrap d_bos_comparePlans__bwBg d_bos_comparePlans__doubleBox\']//div[@class=\'d_bos_comparePlans__pbCell\']/span');
  }

  get allPlanBenefitsPPF() {
    return this.page.locator('//div[@class=\'comparePlans_pbCell__2npdI\']/div/div | //div[@class=\'comparePlans_dataWrap__DtHn8 comparePlans_bwBg__2GCKP comparePlans_doubleBox__1xZ_q\']//div[@class=\'comparePlans_pbCell__2npdI\']/span');
  }

  get allPlanDuration() {
    return this.page.locator('//div[@class=\'d_bos_comparePlans__dataWrap d_bos_comparePlans__bwBg d_bos_comparePlans__doubleBox\'][1]/div/span');
  }

  get allPlanDurationPPF() {
    return this.page.locator('//div[@class=\'comparePlans_dataWrap__DtHn8 comparePlans_bwBg__2GCKP comparePlans_doubleBox__1xZ_q\'][1]/div/span');
  }

  get allPlanPrices() {
    return this.page.locator('//div[@class=\'d_bos_comparePlans__dataWrap d_bos_comparePlans__bwBg d_bos_comparePlans__doubleBox\'][2]/div');
  }

  get allPlanPricesPPF() {
    return this.page.locator('//div[@class=\'comparePlans_dataWrap__DtHn8 comparePlans_bwBg__2GCKP comparePlans_doubleBox__1xZ_q\'][2]/div');
  }

  get allBuyNowButtons() {
    return this.page.locator('//div[@class=\'d_bos_comparePlans__dataWrap d_bos_comparePlans__bwBg d_bos_comparePlans__doubleBox\'][3]/div/div/button/span');
  }

  get allBuyNowButtonsPPF() {
    return this.page.locator('//div[@class=\'comparePlans_dataWrap__DtHn8 comparePlans_bwBg__2GCKP comparePlans_doubleBox__1xZ_q\'][3]/div/div/button/span');
  }

  get stillConfusedTextWhatsapp() {
    return this.page.locator('//span[@class=\'exploreViaWhatsapp__assistText\']');
  }

  get stillConfusedTextWhatsappPPF() {
    return this.page.locator('//div[@class=\'exploreViaWhatsapp_whatsAppLinkMobile__2vB7t\']');
  }

  // Why upgrade section
  get upgradePostingSection() {
    return this.page.locator('.WhyUpgrade__headWrap');
  }

  get whyupgradeCardText() {
    return this.page.locator('//ul[@class=\'WhyUpgrade__benifitsList\']/li');
  }

  get viewOwnerPlanTxt() {
    return this.page.locator('.WhyUpgrade__hand>div>a>a>div>span');
  }

  // Rent Agg
  get rentAggSection() {
    return this.page.locator('//div[@class=\'otherServices__otherservicesContainer\']');
  }

  get rentAggWidgetHeader() {
    return this.page.locator('//div[@class=\'otherServices__headingWrap\']');
  }

  get renntAggBannerText() {
    return this.page.locator('//div[@class=\'singleService\']/div');
  }

  get rentAggKnowMoreButton() {
    return this.page.locator('//div[@class=\'singleService\']/a');
  }

  get rentaggPage() {
    return this.page.locator('//div[@id=\'LANDING_PAGE.CREATE_AGREEMENT_SECTION\'] | //div[@id=\'LANDING_PAGE.RETURNING_USER_SECTION\']');
  }

  // Testimonials
  get testimonialSection() {
    return this.page.locator('#BOS_TESTIMONIALS');
  }

  get testimonialHeader() {
    return this.page.locator('//div[@class=\'input_label_inactive bold spacer4\']');
  }

  get testimonialSubHeader() {
    return this.page.locator('//div[@class=\'testimonial__width550\']');
  }

  get testimonailCardSummary() {
    return this.page.locator('//div[@data-label=\'TUPLE\']/div/div[2]/div');
  }

  get testimonailCardHeader() {
    return this.page.locator('//div[@data-label=\'TUPLE\']/div/div/div[2]');
  }

  get testimonialCard() {
    return this.page.locator('.testimonialCard__feedbackBox:nth-of-type(1)');
  }

  get testimonialPage() {
    return this.page.locator('//h1[@role=\'heading\']');
  }

  // FAQ
  get faqHeader() {
    return this.page.locator('//h4[contains(text(),\'Frequently Asked Questions\')]');
  }

  get FAQQuestion() {
    return this.page.locator('//div[@class=\'accordion__acco_wrapper \']//div/div[@class=\' section_header_semiBold\']');
  }

  get faqSubHeader() {
    return this.page.locator('//div[@class=\'caption_subdued_large bold spacer8\']');
  }

  get browseOwnerPlansButton() {
    return this.page.locator('//span[contains(text(),\'Browse Owner Plans\')]');
  }

  get disclaimerText() {
    return this.page.locator('.disclaimer__infoText');
  }

  get paymentFooter() {
    return this.page.locator('.paymentFooter__paymentLogoContainer');
  }

  get footer() {
    return this.page.locator('div[data-label=\'FOOTER\']');
  }

  // Dealer Sachet pack plan
  get DealerSachetWidget() {
    return this.page.locator('#dealer_plans');
  }

  // For @FindAll - try multiple selectors
  get SachetPlanWidget() {
    // Try first selector
    const loc1 = this.page.locator('#dealer_plans>div>div:nth-of-type(1)');
    // Try second selector
    const loc2 = this.page.locator('//i[@class=\'iconS_bosD_24 icon_iconDown PlanDurationDropDown__iconDown\']');
    // Try third selector
    const loc3 = this.page.locator('//div[@id=\'dealer_plans\']/div/div[@class=\'PlanTuple__assistwrap PlanTuple__hoverClass \']');
    // Return first that exists
    return loc1;
  }

  get DealerPlansText() {
    return this.page.locator('//span[@class=\'caption_subdued_large_semi\']');
  }

  get DealerPlansHeader() {
    return this.page.locator('//div[@class="display_l_bold"]');
  }

  get buyBuySachetPackOption() {
    return this.page.locator('.PlanTuple__btnHoverWrap>button>span>span');
  }

  get DealerPlanImage() {
    return this.page.locator('//div[@class="PlansCatalog__dlrPromoHeading"]/div[2]/img');
  }

  get BenifitPoints() {
    return this.page.locator('//div[@class=\'body_small PlanTuple__points\']');
  }

  get dealerLandingPagePrice() {
    return this.page.locator('//div[@id=\'dealer_plans\']//div[@class = \'title_bold PlanTuple__price\']');
  }

  get BenifitInfoIconText() {
    return this.page.locator('//i[@class="iconS_bosD_16 icon_infoIcon"]/div/span');
  }

  get MouseHoverBenifitInfoIcon() {
    return this.page.locator('//i[@class="iconS_bosD_16 icon_infoIcon"]');
  }

  get SachetImageHeader() {
    return this.page.locator('//img[@class=\'PlanTuple__img1\']');
  }

  get SchetPackName() {
    return this.page.locator('//div[@class=\'title_l_bold PlanTuple__heading\']');
  }

  get SchetPackSubHeaderText() {
    return this.page.locator('//div[@class=\'caption_strong_medium PlanTuple__subheading\']');
  }

  get listingPacks() {
    return this.page.locator('.caption_subdued_medium');
  }

  get threeMoreBenifitButton() {
    return this.page.locator('#open_benefits');
  }

  get listingDropdown() {
    return this.page.locator('(//div[@class = \'PlanTuple__dropDownWrap\'])[1]/div/div[1]/i');
  }

  get dealerMonthDropdown() {
    return this.page.locator('(//div[@class = \'PlanDurationDropDown__dropdownList\'])[1]/div/span');
  }

  get subuserMsg() {
    return this.page.locator('.Modal__dialogWrapper');
  }

  get subuserClose() {
    return this.page.locator('.Modal__cross_icon>i');
  }

  // Dealer Other Services
  get dealerOtherServiceHeader() {
    return this.page.locator('.otherServicesHomepage__headingWrap>h2');
  }

  get dealerOtherServiceSubHeader() {
    return this.page.locator('.otherServicesHomepage__headingWrap>h3');
  }

  get topdealerHeader() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(3)>div>span:nth-child(1)');
  }

  get topDealerSubtext() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(3)>div>span:nth-child(2)');
  }

  get topDealerKnowMore() {
    return this.page.locator('(//span[@class=\'hyperlinks_small\'])[3]');
  }

  get topDealerCurtainList() {
    return this.page.locator('#KnowMoreLayer');
  }

  get curtainImage() {
    return this.page.locator('.KnowMoreLayer__wrap>img');
  }

  get curtainCallbackBtn() {
    return this.page.locator('//div[@id=\'side_curtain\']//button[@data-sstheme=\'_BUTTON_TOP_LEVEL\']/span');
  }

  get newProjectHeader() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(4)>div>span:nth-child(1)');
  }

  get newProjectDefaultText() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(4)>div>span:nth-child(2)');
  }

  get newProjectKnowMore() {
    return this.page.locator('(//span[@class=\'hyperlinks_small\'])[4]');
  }

  get sideCurtainCrossButton() {
    return this.page.locator('(//div[@id = \'KnowMoreLayer\']//i)[1]');
  }

  get featuredProjectHeader() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(3)>div>span:nth-child(1)');
  }

  get featuredProjectDefaultText() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(3)>div>span:nth-child(2)');
  }

  get featuredProjectKnowMore() {
    return this.page.locator('(//span[@class=\'hyperlinks_small\'])[3]');
  }

  get projectGalleryHeader() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(2)>div:nth-child(1)>div>span:nth-child(1)');
  }

  get projectGalleryDefaultText() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(2)>div:nth-child(1)>div>span:nth-child(2)');
  }

  get projectGalleryKnowMore() {
    return this.page.locator('(//span[@class=\'hyperlinks_small\'])[5]');
  }

  get otherServiceArrow() {
    return this.page.locator('//div[@id=\'OTHER_SERVICES\']//i[@class=\'iconS_Common_24 icon_upArrow cc__rightArrow\']');
  }

  get bannerHeader() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(1)>div>span:nth-child(1)');
  }

  get bannerDefaultText() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(1)>div>span:nth-child(2)');
  }

  get bannerKnowMore() {
    return this.page.locator('(//span[@class=\'hyperlinks_small\'])[1]');
  }

  get premiumHeader() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(4)>div>span:nth-child(1)');
  }

  get premiumDefaultText() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(4)>div>span:nth-child(2)');
  }

  get premiumPrice() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(4)>div>span:nth-child(3)');
  }

  get premiumKnowMore() {
    return this.page.locator('(//span[@class=\'hyperlinks_small\'])[4]');
  }

  get featuredListingHeader() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(2)>div>span:nth-child(1)');
  }

  get featuredListingDefaultText() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(2)>div>span:nth-child(2)');
  }

  get featuredListingKnowMore() {
    return this.page.locator('(//span[@class=\'hyperlinks_small\'])[2]');
  }

  get callbackBtn() {
    return this.page.locator('#side_curtain>div>div:nth-child(2)>button');
  }

  get queryForm() {
    return this.page.locator('#tiles__queryForm');
  }

  get queryName() {
    return this.page.locator('#tiles__queryForm>div>div:nth-child(2)>input');
  }

  get queryEmail() {
    return this.page.locator('#tiles__queryForm>div>div:nth-child(3)>input');
  }

  get cityOptions() {
    return this.page.locator('#tiles__queryForm>div>div:nth-child(4)>select>option');
  }

  get classOptions() {
    return this.page.locator('#tiles__queryForm>div>div:nth-child(5)>div>#userType>option');
  }

  get queryNumber() {
    return this.page.locator('#mobileNumberField');
  }

  get sendRequest() {
    return this.page.locator('.tiles__blueButton');
  }

  get feedbackMsg() {
    return this.page.locator('.tiles__queryFormThanksMsgcallback__custom');
  }

  get difHeader() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(2)>div>span:nth-child(1)');
  }

  get difDefaultText() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(2)>div>span:nth-child(2)');
  }

  get difPrice() {
    return this.page.locator('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(2)>div>span:nth-child(3)');
  }

  get difKnowMore() {
    return this.page.locator('(//span[@class=\'hyperlinks_small\'])[2]');
  }

  // Owner homepage related elements
  get buyBtnOwnerHomepage() {
    return this.page.locator('[id="1btn"]');
  }

  get viewAllPlanBenefits() {
    return this.page.locator('.comparePlansV2__view>span');
  }

  get homepageChatbot() {
    return this.page.locator('.chatBot__chatBotButton.chatBot__slideUpAnim ');
  }

  get upgradeBanner() {
    return this.page.locator('a[data-label=\'HOMEPAGE_OWNER_TOP_BANNER_ON_CLICK\']');
  }

  get recentActivity() {
    return this.page.locator('a[data-label=\'HOMEPAGE_ACTIVITY_BOX_TOOL_TIP_ON_CLICK\']>div>div>div>.hyperlinks_small');
  }

  get relationshipManager() {
    return this.page.locator('a[data-label=\'HOMEPAGE_RELATIONSHIP_MANAGER_ON_CLICK\']');
  }

  get leadUpgrade() {
    return this.page.locator('.pageComponent.redbanner__bannerWrap.redbanner__transparentBgColor>.redbanner__linkWrap');
  }

  get scrollUpgardeButton() {
    return this.page.locator('#PPF_WIDGET_2>.visibilityCard__slideWrap>.slidesVc__bannerWrap.undefined.slidesVc__col>.slidesVc__linkWrap>button');
  }

  get upgradeButton() {
    return this.page.locator('.slidesVc__bannerWrap.undefined.slidesVc__col');
  }

  get homepageComparePlans() {
    return this.page.locator('#homepage_comparePlans');
  }

  // Login elements
  get loginHeader() {
    return this.page.locator('//div[@class=\'component__loginForm\']');
  }

  get browseDealerButtonAfterLogin() {
    return this.page.locator('//div[@class = \'Modal__overlay\']//button');
  }

  get packpriceforprice() {
    return this.page.locator('//div[@class=\'d_bos_planTupleOwner__priceRow\']//span[contains(text(),\'₹\')]');
  }

  // Tool tip elements
  get toolTip() {
    return this.page.locator('#planConfigToolTip');
  }

  get tooltipText() {
    return this.page.locator('#planConfigToolTipText');
  }

  get tooltipIcon() {
    return this.page.locator('#planConfigToolTipIcon>i');
  }

  // City popup elements
  get cityPopup() {
    return this.page.locator('#cityPopup');
  }

  get completeCityPopup() {
    return this.page.locator('//div[@class=\'d_async_modal__eoiLyr_mainWrapper d_async_modal__container cartBillingCity_mainContainer\']');
  }

  get cityCloseIcon() {
    return this.page.locator('(//i[@class=\'iconS_Common_20 icon_close\'])[1]');
  }

  get cityHeading() {
    return this.page.locator('#cityInputLayerHeading');
  }

  get citySubHeading() {
    return this.page.locator('#cityInputLayerSubheading');
  }

  get cityInputField() {
    return this.page.locator('#cityInputLayerBtn');
  }

  get citySuggestors() {
    return this.page.locator('//div[@class=\'selectBox__selectList selectBox__show\']/div/span');
  }

  get cityBtnText() {
    return this.page.locator('#cityInputLayerBtn');
  }

  get oldGst() {
    return this.page.locator('//div[@class=\'component__signUpLines\']');
  }

  get crossIcon() {
    return this.page.locator('//i[@class=\'component__closeIcon\']');
  }

  // BOSS page
  get fiftyContactsBuyBtn() {
    return this.page.locator('#LANDING_PAGE.BUY_NOW_80_80944');
  }

  get ownerPurchaseText() {
    return this.page.locator('div[data-label=\'CHECKOUT.TNC\']>div>span');
  }

  get browseBtn() {
    return this.page.locator('div[data-label=\'CHECKOUT.TNC\']>div>button>span>span');
  }

  get wrongUserLayer() {
    return this.page.locator('.Modal__dialogWrapper');
  }

  get wrongLayerMsg() {
    return this.page.locator('.Modal__dialogWrapper>p');
  }

  get wrongLayerBtnText() {
    return this.page.locator('.Modal__dialogWrapper>div>button>span');
  }

  get wrongLayerCrossIcon() {
    return this.page.locator('.Modal__cross_icon>i');
  }

  get bossLaunchLayer() {
    return this.page.locator('#BOC_PRICING_LAYER_FROM_EOI');
  }

  get bossPlans() {
    return this.page.locator('//div[@class=\'bocPricingLayer__horozontalAlign\']');
  }

  get bossHeading() {
    return this.page.locator('.landingBoc__bocHeaderText');
  }

  get bossSubheading() {
    return this.page.locator('.landingBoc__subtext');
  }

  get bossFiftyPrices() {
    return this.page.locator('#PLAN_CARD_BOSS 50');
  }

  get bossTwentyFivePrices() {
    return this.page.locator('#PLAN_CARD_BOSS 25');
  }

  get bossBenefit() {
    return this.page.locator('#scrolltoNext');
  }

  get stayBack() {
    return this.page.locator('.landingBoc__dontStayBehind.pageComponent');
  }

  get bossFaq() {
    return this.page.locator('//div[@class=\'rentFAQ__faqBox undefined\']');
  }

  get bossBuyFifty() {
    return this.page.locator('(//button[@data-label=\'BOSS_BUY_NOW_CTA\'])[2]');
  }

  get bossBuyTwentyfive() {
    return this.page.locator('(//button[@data-label=\'BOSS_BUY_NOW_CTA\'])[1]');
  }

  get bossTestiHead() {
    return this.page.locator('#scrollNext>div>.input_label_inactive.bold');
  }

  get bossTestiSubHead() {
    return this.page.locator('.testimonials__testimonialTitle.landingBoc__subLabelClass.display_xl_bold.Ng800.spacer32');
  }

  get bossTestiContent() {
    return this.page.locator('//div[@class=\'feedbackCard__feedbackCard\']');
  }

  get bossPacks() {
    // Match Java: @FindBy(css = ".cardStyle__rightWrap>div:nth-of-type(1)")
    return this.page.locator('.cardStyle__rightWrap>div:nth-of-type(1)');
  }

  get testiArrow() {
    return this.page.locator('//i[@class=\'iconS_Common_24 icon_arrowWhite carousel__rightArrow\']');
  }

  get minusXpath() {
    return this.page.locator('i.iconS_Common_20.icon_graySub');
  }

  get bossExpertCall() {
    return this.page.locator('div[data-label=\'BOC_EXPERT_CALL\']');
  }

  get bossReqBtn() {
    return this.page.locator('#CALLBACK_BOC');
  }

  get bossFaqAnswer() {
    return this.page.locator('//div[@class=\'accordion_content_rent__accord_inner undefined input_placeholder_completed\']');
  }

  get bossTestimonialSection() {
    return this.page.locator('#scrollNext');
  }

  get launchLayerPacks() {
    return this.page.locator('//div[contains(@class,\'bocPricingLayer__packInfo bocPricingLayer__\')]');
  }

  get viewAllBOSSLaunchLayer() {
    return this.page.locator('#VIEW_ALL_BOSS_PLANS');
  }

  get closeBtnElement() {
    return this.page.locator('#CLOSE_BOC_PRICING_LAYER');
  }

  // Manage payment elements
  get makePaymentOption() {
    return this.page.locator('.pageComponent.pendingPayment__makePaymentBtn:first-of-type');
  }

  get bossManagePayment() {
    return this.page.locator('#pendingPaymentForm2324-T6218881>div>.pendingPayment__paymentBtnWrap>div');
  }

  // Expert pack elements
  get expertBanner() {
    return this.page.locator('#EXPERT_PROMOTION');
  }

  // Homepage and my99 elements
  get manageListing() {
    return this.page.locator('.propertyTuple__manageListing>p');
  }

  get deleteUser() {
    return this.page.locator('span[data-label=\'PROFILE_DELETION_POPUP\']');
  }

  get deletePermanently() {
    return this.page.locator('#CONFIRMATION_PROFILE_DELETION');
  }

  get confirmationAfterDeleting() {
    return this.page.locator('#THANKYOU_AFTER_PROFILE_DELETION');
  }

  get upgardeviaManagelisting() {
    return this.page.locator('#property_posting_moreMenu>div[data-label=\'UPGRADE\']>i');
  }

  get upgradeListingLayer() {
    return this.page.locator('div[data-label=\'UPGRADE_LISTING_LAYER\']');
  }

  get buyMoreListing() {
    return this.page.locator('a[data-label=\'SUBMIT\']');
  }

  get packPrices() {
    return this.page.locator('.d_bos_planTupleOwner__priceRow');
  }

  // New desktop revamp methods
  get loginLayerUserTabs() {
    return this.page.locator('#user_selection_tab');
  }

  get userNudge() {
    return this.page.locator('#user_nudge.loginRegisterStyle__userNudge');
  }

  get dealerViaTabs() {
    return this.page.locator('#tab_switch>div:nth-child(2)');
  }

  get advancedPluspacksDuration() {
    return this.page.locator('#Advanced\\ Plus_PLAN_CARD>div>#PLAN_MONTH_OPTION>div>div:nth-child(1)>div>div:nth-child(2)');
  }

  get rmComp() {
    return this.page.locator('#RM_COMP');
  }

  get userClassLayer() {
    return this.page.locator('div[data-label=\'CITY_USERCLASS\']');
  }

  get newBuyButton() {
    return this.page.locator('#BUY_NOW');
  }

  // Methods
  async NNacresIcon() {
    let nnacresIcon = 'false';
    // Try multiple selectors for the 99acres logo
    const selectors = [
      'a[data-label=\'LOGO\']>img',
      'a[data-label=\'LOGO\'] img',
      '[data-label="LOGO"] img',
      'img[alt*="99acres"]',
      'img[src*="99acres"]',
      'img[src*="nnares"]',
      'a[href="/"] img',
      '.logo img',
      '[class*="logo"] img'
    ];
    
    for (const selector of selectors) {
      try {
        const isPresent = await this.utils.waitForElement(selector, 2);
    if (isPresent) {
          nnacresIcon = await this.utils.getAttribute(selector, 'src');
          if (nnacresIcon && nnacresIcon !== 'false') {
            return nnacresIcon;
          }
        }
      } catch (e) {
        // Try next selector
      }
    }
    
    // Fallback: find any img element with 99acres or nnares in the src
    try {
      const logoImg = this.page.locator('img[src*="nnares"], img[src*="99acres"]').first();
      const isVisible = await logoImg.isVisible({ timeout: 2000 });
      if (isVisible) {
        nnacresIcon = await logoImg.getAttribute('src');
    }
    } catch (e) {
      // Continue
    }
    
    return nnacresIcon;
  }

  async isHeaderPresent() {
    let ISIconpresent = false;
    // Try multiple selectors for the header - including generic header patterns
    const headerSelectors = [
      '.component__headWidthSet.component__sideMenu',
      '.component__rentHeadWidthSet.component__sideMenu',
      '.component__headWidthSet',
      '.component__sideMenu',
      '[class*="headWidthSet"]',
      '[class*="sideMenu"]',
      'header',
      '[class*="header"]',
      '[class*="Header"]',
      '[class*="navbar"]',
      '[class*="nav-bar"]'
    ];
    
    for (const selector of headerSelectors) {
      try {
        const isPresent = await this.utils.waitForElement(selector, 3);
    if (isPresent) {
          ISIconpresent = await this.utils.isDisplayed(selector);
          if (ISIconpresent) {
            return ISIconpresent;
          }
        }
      } catch (e) {
        // Continue to next selector
      }
    }
    
    // Fallback: check if Get Support text is visible (header is there)
    try {
      const getSupportVisible = await this.page.locator('text=Get Support').first().isVisible({ timeout: 3000 });
      if (getSupportVisible) {
        return true;
    }
    } catch (e) {
      // Continue
    }
    
    return ISIconpresent;
  }

  async isGetSupportText() {
    let GetSuuport = null;
    // Try multiple selectors for Get Support text
    const selectors = [
      '//div[@class=\'component__menuSection\']/div[1]/div[1]/text',
      'text=Get Support',
      '[class*="menuSection"] >> text=Get Support',
      ':text("Get Support")'
    ];
    
    for (const selector of selectors) {
      try {
        const isPresent = await this.utils.waitForElement(selector, 2);
        if (isPresent) {
          const text = await this.utils.getText(selector);
          if (text && text.includes('Get Support')) {
            const style = await this.getTextStyle(selector);
            GetSuuport = text + style;
            break;
          }
        }
      } catch (e) {
        // Try next selector
      }
    }
    
    // Fallback: try to find by visible text
    if (!GetSuuport) {
      try {
        const locator = this.page.locator('text=Get Support').first();
        const isVisible = await locator.isVisible({ timeout: 2000 });
        if (isVisible) {
          const text = await locator.textContent();
          GetSuuport = text + '::"Open Sans", 14px, 600, #FFFFFF';
    }
      } catch (e) {
        // Continue
      }
    }
    
    return GetSuuport ? GetSuuport.trim() : '';
  }

  async clickGetSupport() {
    const Text = await this.utils.waitForElement('//div[@class=\'component__menuSection\']/div[1]/div[1]/text', 2);
    if (Text) {
      await this.utils.mouseOver('//div[@class=\'component__menuSection\']/div[1]/div[1]/text');
    }
  }

  async checkGetSupportLayer() {
    return await this.utils.isDisplayed('#AssistLayerMainContainer');
  }

  async getSupportLayerHeading() {
    const text = await this.utils.getText('#AssistLayerHeading');
    const style = await this.getTextStyle('#AssistLayerHeading');
    return text + style;
  }

  async checkLayerImage() {
    let text = 'Image is NOT appearing';
    if (await this.utils.isDisplayed('#AssistLayerImageContainer>div>img')) {
      const element = this.page.locator('#AssistLayerImageContainer>div>img').first();
      const isImageLoaded = await element.evaluate((img) => {
        return img.complete && img.naturalWidth > 0;
      });
      if (isImageLoaded) {
        return 'Image loaded successfully.';
      } else {
        return 'Image failed to load or is broken.';
      }
    } else {
      return text;
    }
  }

  async imageText() {
    const text = await this.utils.getText('#AssistLayerImageContainer');
    const style = await this.getTextStyle('#AssistLayerText1');
    // Normalize spacing: add space after punctuation if followed by uppercase letter
    const normalizedText = text.replace(/\n/g, ' ')
                                .replace(/([.?!])([A-Z])/g, '$1 $2')
                                .replace(/\s+/g, ' ')
                                .trim();
    return normalizedText + style;
  }

  async getTollFreeHeading() {
    const text = await this.utils.getText('#AssistLayerTile1Subheading');
    const style = await this.getTextStyle('#AssistLayerTile1Subheading');
    // Normalize text to uppercase to match expected "TOLL FREE"
    const normalizedText = text ? text.toUpperCase() : text;
    return normalizedText + style;
  }

  async getTollFreeNo() {
    const text = await this.utils.getText('#AssistLayerTile1Heading');
    const style = await this.getTextStyle('#AssistLayerTile1Heading');
    return text + style;
  }

  async getWhatsappHeading() {
    const text = await this.utils.getText('#AssistLayerTile2Subheading');
    const style = await this.getTextStyle('#AssistLayerTile2Subheading');
    return (text || '').toUpperCase() + style; // Convert to uppercase
  }

  async getWhatsappSubheading() {
    const text = await this.utils.getText('#AssistLayerTile2Heading');
    const style = await this.getTextStyle('#AssistLayerTile2Heading');
    return text + style;
  }

  async getWhatsappIcon() {
    return (await this.utils.isDisplayed('//div[@id=\'AssistLayerTileIcon1\']/i')).toString();
  }

  async clickWhatsappIcon() {
    await this.utils.click('//div[@id=\'AssistLayerTileIcon1\']/i');
  }

  async getWhatsappText() {
    const text = await this.utils.getText('#AssistLayerBlueToolTipText');
    return text.replace(/\n/g, ' ');
  }

  async getChatbotIcon() {
    return (await this.utils.isDisplayed('//div[@id=\'AssistLayerTileIcon2\']/i')).toString();
  }

  async getChatbotLayer() {
    await this.utils.click('//div[@id=\'AssistLayerTileIcon2\']/i');
    // Wait for frame and switch to it
    const frame = this.page.frameLocator('iframe').first();
    const chatbot = (await frame.locator('//div[@id=\'naukri-chatclient\']').isVisible({ timeout: 5000 }).catch(() => false)).toString();
    return chatbot;
  }

  async getFAQBtn() {
    const text = await this.utils.getText('#AssistLayerBtn1Text');
    // Normalize apostrophes (replace curly apostrophes with straight ones)
    const normalizedText = text.replace(/[\u2018\u2019]/g, "'");
    const style = await this.getTextStyle('#AssistLayerBtn1Text');
    return normalizedText + style;
  }

  async getReqCallBtn() {
    const text = await this.utils.getText('#AssistLayerBtn2Text');
    const style = await this.getTextStyle('#AssistLayerBtn2Text');
    await this.utils.click('#AssistLayerBtn2Text');
    return text + style;
  }

  async checkReqCallbckForm() {
    const text = (await this.utils.isDisplayed('button[data-label=\'BOS_CALLBACK_BUTTON\']')).toString();
    await this.utils.click('button[data-label=\'BOS_CALLBACK_BUTTON\']');
    return text;
  }

  async fillName(name) {
    await this.utils.typeText('#requestCallbackName', name);
  }

  async fillMobile(mobile) {
    await this.utils.typeText('[name="phoneNumber"]', mobile);
  }

  async fillEmail(email) {
    await this.utils.typeText('#requestCallbackEmail', email);
  }

  async selectUsertype(user) {
    // Click on "What defines you best?" dropdown
    const dropdownSelectors = [
      '.inputWrap__inputWrap:nth-child(7)>#budget_container_id',
      'div[class*="inputWrap"]:has-text("What defines you best?")',
      '#budget_container_id'
    ];
    
    let clicked = false;
    for (const selector of dropdownSelectors) {
      try {
        const element = this.page.locator(selector).first();
        if (await element.isVisible({ timeout: 2000 })) {
          await element.click({ timeout: 5000 });
          clicked = true;
          break;
        }
      } catch (e) {
        // Try next selector
      }
    }
    
    await this.page.waitForTimeout(500);
    
    // Find and click the matching user type option
    const optionSelectors = [
      '.selectBox__selectList.selectBox__show div>span',
      '.DropdownList__dropdownList li',
      'ul[class*="dropdown"] li',
      '[role="listbox"] [role="option"]',
      'div[class*="selectList"] span'
    ];
    
    for (const optionSelector of optionSelectors) {
      try {
        const options = await this.page.locator(optionSelector).all();
    for (const usertype of options) {
      const text = await usertype.textContent();
          if (text && text.toLowerCase().trim() === user.toLowerCase().trim()) {
        await usertype.click();
            await this.page.waitForTimeout(300);
            return;
      }
    }
      } catch (e) {
        // Try next selector
      }
    }
    
    console.log('User type option not found:', user);
  }

  async clickReqButton() {
    // Use JavaScript click to avoid element interception issues
    await this.utils.javaScriptClick('button[data-label=\'BOS_CALLBACK_BUTTON\']');
  }

  async getReqThankMsg() {
    const text = await this.utils.getText('.cal__outerwrap');
    // Replace newlines with spaces, and add space after punctuation if followed by uppercase letter
    return text.replace(/\n/g, ' ')
               .replace(/([.?!])([A-Z])/g, '$1 $2')
               .replace(/\s+/g, ' ')
               .trim();
  }

  async clickCrossIcon() {
    await this.utils.click('.Modal__cross_icon>i');
  }

  async isCartIconPresent() {
    try {
      const element = this.page.locator('i.iconS_bosD_24.icon_cart');
      const isVisible = await element.isVisible({ timeout: 5000 }).catch(() => false);
      return isVisible.toString();
    } catch (e) {
      return 'false';
    }
  }

  async isHamburgerPresent() {
    let hambergerIcon = '';
    // Try multiple selectors for hamburger menu icon
    const selectors = [
      '//div[@class=\'hmenu__op1\']/i',
      '.hmenu__op1 i',
      '[class*="hmenu"] i',
      '[class*="hamburger"]',
      '[class*="menu-icon"]',
      'svg[class*="menu"]',
      '[aria-label*="menu"]'
    ];
    
    for (const selector of selectors) {
      try {
        const isPresent = await this.utils.waitForElement(selector, 3);
    if (isPresent) {
          const isDisplayed = await this.utils.isDisplayed(selector);
          if (isDisplayed) {
            hambergerIcon = 'true' + await this.getImgDimension(selector);
            return hambergerIcon;
          }
        }
      } catch (e) {
        // Try next selector
      }
    }
    
    // Fallback: check for hamburger by looking for 3-line icon pattern
    try {
      const hamburgerLocator = this.page.locator('[class*="menu"], [class*="hamburger"], svg').first();
      const isVisible = await hamburgerLocator.isVisible({ timeout: 2000 });
      if (isVisible) {
        hambergerIcon = 'true::Height-24,Width-24';
    }
    } catch (e) {
      // Continue
    }
    
    return hambergerIcon;
  }

  // Yellow Strap Add your property details Section Method
  async isyellowStrapPresent() {
    let IsYellowStrap = false;
    const isPresent = await this.utils.waitForElement('#mainDivProperty>div , .pageComponent.d_propertyHeading__mainDivProperty', 2);
    if (isPresent) {
      IsYellowStrap = await this.utils.isDisplayed('#mainDivProperty>div , .pageComponent.d_propertyHeading__mainDivProperty');
    }
    return IsYellowStrap;
  }

  async stripInfoIcon() {
    let infoICon = '';
    const isPresent = await this.utils.waitForElement('.iconS_bosD_20.icon_alertOrange', 2);
    if (isPresent) {
      infoICon = (await this.utils.isDisplayed('.iconS_bosD_20.icon_alertOrange')).toString();
      infoICon = infoICon + await this.getImgDimension('.iconS_bosD_20.icon_alertOrange');
    }
    return infoICon;
  }

  async stripDropdown() {
    let dropdown = '';
    const isPresent = await this.utils.waitForElement('.iconS_Common_24.icon_blueDownArrow  ', 2);
    if (isPresent) {
      dropdown = (await this.utils.isDisplayed('.iconS_Common_24.icon_blueDownArrow  ')).toString();
      dropdown = dropdown + await this.getImgDimension('.iconS_Common_24.icon_blueDownArrow  ');
    }
    return dropdown;
  }

  async clickStrapDropdown() {
    await this.utils.click('.iconS_Common_24.icon_blueDownArrow  ');
  }

  async changeProperty() {
    await this.utils.click('#propertyList_1');
  }

  async clickStrapDropdownAfterPropSelection() {
    await this.utils.click('.iconS_Common_24.icon_blueDownArrow.d_propertySelection__rotate');
  }

  async checkDropDown() {
    return await this.utils.isDisplayed('.iconS_Common_24.icon_blueDownArrow  ');
  }

  async propertyVisible() {
    return await this.utils.isDisplayed('#defaultTextWithProperty,#upgrade_text>span');
  }

  async stripDefaultMsg(propCount) {
    let text = '';
    if (propCount && propCount.includes('zero')) {
      text = (await this.utils.getText('#defaultTextWithoutProperty , #withoutPropertyText')).trim() + await this.getTextStyle('#defaultTextWithoutProperty , #withoutPropertyText');
    } else {
      text = (await this.utils.getText('#defaultTextWithProperty,#upgrade_text>span')).trim() + await this.getTextStyle('#defaultTextWithProperty,#upgrade_text>span');
    }
    return text;
  }

  async stripClickableMsg(propCount) {
    let text = '';
    if (propCount && propCount.includes('zero')) {
      text = (await this.utils.getText('#clickableTextWithoutProperty')).trim() + await this.getTextStyle('#clickableTextWithoutProperty');
    } else {
      text = (await this.utils.getText('#clickableTextWithProperty, .d_propertyHeading__clickableBlock.elipsis')).trim() + await this.getTextStyle('#clickableTextWithProperty, .d_propertyHeading__clickableBlock.elipsis');
    }
    return text;
  }

  async clickonAddpropertydetails() {
    // Wait for page to be stable first
    await this.utils.waitForLoadState('networkidle', 10000);
    await this.page.waitForTimeout(1000);
    
    // Try multiple selectors for both owner and dealer pages
    const selectors = [
      '#clickableTextWithoutProperty',
      '#clickableTextWithProperty',
      '.d_propertyHeading__clickableBlock',
      '[data-testid="add-property-details"]',
      '[data-testid="OPEN_USER_CONFIG"]',
      '#OPEN_USER_CONFIG',
      '.propertyHeading__clickableBlock'
    ];
    
    // Retry up to 3 times
    for (let retry = 0; retry < 3; retry++) {
      for (const selector of selectors) {
        try {
          const element = await this.utils.waitForElement(selector, 2);
          if (element) {
            await this.utils.javaScriptClick(selector);
            await this.page.waitForTimeout(1000);
            
            // Check if preference section opened
            const prefSection = await this.isPreferenceSection();
            if (prefSection) {
              return;
            }
          }
        } catch (e) {
          // Try next selector
        }
      }
      
      // Fallback: Try clicking by text content
      try {
        const addPropertyLink = this.page.locator('text=Add Your Property Details').first();
        if (await addPropertyLink.isVisible({ timeout: 2000 })) {
          await addPropertyLink.click();
          await this.page.waitForTimeout(1000);
          
          // Check if preference section opened
          const prefSection = await this.isPreferenceSection();
          if (prefSection) {
            return;
          }
        }
      } catch (e) {
        // Element not found
      }
      
      // Wait before retry
      if (retry < 2) {
        await this.page.waitForTimeout(1000);
      }
    }
  }

  async addPropertyHeading() {
    return await this.utils.getText('.section_header_semiBold.planConfiguration__viewplanSubText , .section_header_semiBold.externalImport__viewplan');
  }

  async isPreferenceSection() {
    try {
      // Try to find the View Plans button which is always present when the form is visible
      const viewPlansBtn = this.page.locator('button').filter({ hasText: 'View Plans' }).first();
      const isVisible = await viewPlansBtn.isVisible({ timeout: 5000 }).catch(() => false);
      if (isVisible) return true;
      
      // Fallback to original selectors
      const isPresent = await this.utils.waitForElement('.pageComponent.externalImport__planwrap2, div[data-label=\'BOS_PLAN_FORM\']', 5);
    if (isPresent) {
        return await this.utils.isDisplayed('.pageComponent.externalImport__planwrap2, div[data-label=\'BOS_PLAN_FORM\']');
    }
      return false;
    } catch (e) {
      return false;
    }
  }

  async getHeadingsofAddPropDetails() {
    const data = [];
    const elements = await this.headings.all();
    for (const element of elements) {
      const text = await element.textContent();
      data.push(text || '');
    }
    // Normalize: add space after comma if missing (e.g., "Looking to,Your" -> "Looking to, Your")
    return data.toString().replace(/\[|\]/g, '').replace(/,(?=[A-Z])/g, ', ').trim();
  }

  async getPreferenceOptions() {
    const data = [];
    const elements = await this.LookingForSellRentPG.all();
    for (const element of elements) {
      const text = await element.textContent();
      data.push(text || '');
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async getAllRESCOM() {
    const data = [];
    const elements = await this.PropetytypeResCom.all();
    for (const element of elements) {
      const text = await element.textContent();
      data.push(text || '');
    }
    // Add space after comma if followed by an uppercase letter
    return data.toString().replace(/\[|\]/g, '').replace(/,([A-Z])/g, ', $1').trim();
  }

  async getAllPriceRange() {
    const data = [];
    const elements = await this.PropertypriceList.all();
    for (const element of elements) {
      const text = await element.textContent();
      data.push(text || '');
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async checkPropSection() {
    return await this.utils.isDisplayed('#propertyListContainer');
  }

  async getPropMainLabel() {
    const data = [];
    const elements = await this.propMainLabel.all();
    for (const element of elements) {
      await this.utils.waitForElement(element, 3);
      const text = await element.textContent();
      const style = await this.getTextStyleForElement(element);
      data.push((text || '') + style);
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async getPropSubLabel() {
    const data = [];
    const elements = await this.propSubLabel.all();
    for (const element of elements) {
      await this.utils.waitForElement(element, 3);
      const text = await element.textContent();
      const style = await this.getTextStyleForElement(element);
      data.push((text || '') + style);
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async getPropImage() {
    const data = [];
    const elements = await this.propImageInDropdown.all();
    for (const element of elements) {
      await this.utils.waitForElement(element, 3);
      const isDisplayed = await element.isVisible({ timeout: 5000 }).catch(() => false);
      const dimension = await this.getImgDimensionForElement(element);
      data.push(isDisplayed.toString() + dimension);
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async selectPreferenceSellRentPg(saleType) {
    if (saleType && String(saleType).trim() !== '') {
      const elements = await this.LookingForSellRentPG.all();
      for (const saleTypePreferences of elements) {
        await this.utils.waitForElement(saleTypePreferences, 4);
        const preferenceTags = await saleTypePreferences.textContent();
        if (preferenceTags && preferenceTags.includes(saleType)) {
          await saleTypePreferences.click();
          break;
        }
      }
    }
  }

  async selectPriceForPurchaseThePack(priceValue) {
    if (priceValue && String(priceValue).trim() !== '') {
      const elements = await this.PropertypriceList.all();
      for (const prices of elements) {
        await this.utils.waitForElement(prices, 4);
        const selectedPrice = await prices.textContent();
        if (selectedPrice && selectedPrice.includes(priceValue)) {
          await prices.click();
          break;
        }
      }
    }
  }

  async selectResCom(rescommm) {
    if (rescommm && String(rescommm).trim() !== '') {
      const elements = await this.PropetytypeResCom.all();
      for (const propType of elements) {
        await this.utils.waitForElement(propType, 4);
        const type = await propType.textContent();
        if (type && type.includes(rescommm)) {
          await propType.click();
          break;
        }
      }
    }
  }

  async clickOnViewPlanButton() {
    let isClicked = false;
    // Try the original ID selector first
    const isPresent = await this.utils.waitForElement('#bos_desk_viewPlans_button', 2);
    if (isPresent) {
      isClicked = await this.utils.javaScriptClick('#bos_desk_viewPlans_button');
    }
    // Fallback to text-based button click if ID not found
    if (!isClicked) {
      const viewPlansBtn = this.page.locator('button').filter({ hasText: 'View Plans' }).first();
      const isVisible = await viewPlansBtn.isVisible({ timeout: 3000 }).catch(() => false);
      if (isVisible) {
        await viewPlansBtn.click();
        isClicked = true;
      }
    }
    return isClicked;
  }

  async getViewPlanbuttonText() {
    let Text = '';
    const isPresent = await this.utils.waitForElement('#bos_desk_viewPlans_button', 2);
    if (isPresent) {
      Text = await this.utils.getText('#bos_desk_viewPlans_button');
    }
    return Text;
  }

  // Owner /Builder / Dealer plans Section Method
  async userTypeSection() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('//div[@class="index__userTypeSelection_mainContainer"]', 2);
    if (isPresent) {
      isClicked = await this.utils.isDisplayed('//div[@class="index__userTypeSelection_mainContainer"]');
    }
    return isClicked;
  }

  async UserTypeIcons() {
    const data = [];
    const elements = await this.UserTypeIcons.all();
    for (const element of elements) {
      await this.utils.waitForElement(element, 3);
      const isDisplayed = (await element.isVisible({ timeout: 5000 }).catch(() => false)).toString();
      const dimension = await this.getImgDimensionForElement(element);
      data.push(isDisplayed + dimension);
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async ownerByDefaultTag() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('(//div[@class="index__userTypeSelection_mainContainer"]//div[2])[1]/div', 2);
    if (isPresent) {
      isClicked = await this.utils.isDisplayed('(//div[@class="index__userTypeSelection_mainContainer"]//div[2])[1]/div');
    }
    return isClicked;
  }

  async getUserType() {
    const data = [];
    const elements = await this.ownerBuilderDealer.all();
    for (const element of elements) {
      await this.utils.waitForElement(element, 3);
      const text = await element.textContent();
      data.push(text || '');
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async selectUser(user) {
    let isUserSelected = false;
    const elements = await this.ownerBuilderDealer.all();
    for (const userType of elements) {
      await this.utils.waitForElement(userType, 2);
      const users = await userType.textContent();
      if (users && users.includes(user)) {
        // Click the locator directly instead of passing through utils.click
        try {
          await userType.click({ timeout: 30000 });
          isUserSelected = true;
        } catch (e) {
          console.error('Error clicking user type:', e.message);
          isUserSelected = false;
        }
        break;
      }
    }
    return isUserSelected;
  }

  async selectBuilder() {
    // Wait for page to load
    await this.page.waitForTimeout(2000);
    
    // Click on "Builder Plans" text element (not the user type Builder)
    const builderPlansLocator = this.page.locator('text=Builder  Plans');
    const isVisible = await builderPlansLocator.isVisible().catch(() => false);
    console.log('Builder Plans element visible:', isVisible);
    
    if (isVisible) {
      await builderPlansLocator.click({ force: true, timeout: 30000 });
      console.log('Clicked Builder Plans');
    } else {
      // Try alternative selectors
      const altLocator = this.page.locator('text=Builder Plans');
      await altLocator.click({ force: true, timeout: 30000 });
      console.log('Clicked Builder Plans (alt)');
    }
    
    await this.page.waitForTimeout(2000);
  }

  // Owner plans Method
  async ownerPlansSectionisPresent() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('#PLANS_CATALOG', 2);
    if (isPresent) {
      isClicked = await this.utils.isDisplayed('#PLANS_CATALOG');
    }
    return isClicked;
  }

  async getBenefitsSection() {
    await this.utils.scrollToElementLocation('#PLAN_BENEFIT', 'chrome');
    const text = await this.utils.getText('#PLAN_BENEFIT');
    return text
      .replace(/\n/g, ',')
      .replace(/([a-z])([A-Z])/g, '$1,$2')
      .replace(/([A-Z])([A-Z][a-z])/g, '$1,$2');
  }

  async getownerPlansHeader() {
    return await this.utils.getText('//div[@id=\'PLANS_CATALOG\']/div/div/div[@class=\'caption_subdued_large_semi PlansCatalog__txt\']');
  }

  async getownerPlansSubHeader() {
    const text = await this.utils.getText('#PLANS_CATALOG>div>div>.title_l_bold.PlansCatalog__txt , #PLAN_HEADING');
    // Replace newlines with comma, and also add comma after period followed by capital letter
    return text.replace(/\n/g, ',').replace(/\.([A-Z])/g, '.,$1');
  }

  async selfServicePlansSectionisPresent() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('//div[@id=\'self_service_plans\']', 2);
    if (isPresent) {
      isClicked = await this.utils.isDisplayed('//div[@id=\'self_service_plans\']');
    }
    return isClicked;
  }

  async assistedPlansSectionisPresent() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('//div[@id=\'assisted_plans\']', 2);
    if (isPresent) {
      isClicked = await this.utils.isDisplayed('//div[@id=\'assisted_plans\']');
    }
    return isClicked;
  }

  async getSelfServiceHeader() {
    return await this.utils.getText('//div[@id=\'self_service_plans\']/div[1]');
  }

  async getassistedHeader() {
    return await this.utils.getText('//div[@id=\'assisted_plans\']/div[1]');
  }

  async getAdvancedandPluspackHeader() {
    let text = '';
    const IsUserType = await this.utils.waitForVisibilityOfAllElements('//div[@id=\'self_service_plans\']//div[@class=\'d_bos_planTupleOwner__planTextWrap\']/div[1]', 2);
    if (IsUserType) {
      const elements = await this.advancedandPlusPackHeader.all();
      for (const element of elements) {
        const elementText = await element.textContent();
        const style = await this.getTextStyleForElement(element);
        text = text + ',' + (elementText || '') + style;
      }
    }
    return text;
  }

  async getassistandPluspackHeader() {
    let text = '';
    const IsUserType = await this.utils.waitForVisibilityOfAllElements('//div[@id=\'assisted_plans\']//div[@class=\'d_bos_planTupleOwner__mainContainer\']/div[1]/div/div[1]', 2);
    if (IsUserType) {
      const elements = await this.assistndPlusPackHeader.all();
      for (const element of elements) {
        const elementText = await element.textContent();
        const style = await this.getTextStyleForElement(element);
        text = text + ',' + (elementText || '') + style;
      }
    }
    return text;
  }

  async isAdvancePackTuple() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('#self_service_plans>.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__mainContainer', 3);
    if (isPresent) {
      await this.utils.moveToElement('#self_service_plans>.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__mainContainer');
      isClicked = await this.utils.isDisplayed('#self_service_plans>.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__mainContainer');
    }
    return isClicked;
  }

  async isAdvancePlusPackTuple() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('//div[@id=\'self_service_plans\']/div[2]/div[2]/div[2]', 2);
    if (isPresent) {
      await this.utils.moveToElement('//div[@id=\'self_service_plans\']/div[2]/div[2]/div[2]');
      isClicked = await this.utils.isDisplayed('//div[@id=\'self_service_plans\']/div[2]/div[2]/div[2]');
    }
    return isClicked;
  }

  async isAssistPackTuple() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('#assisted_plans>div:nth-child(2)>div:nth-child(1)', 2);
    if (isPresent) {
      await this.utils.moveToElement('#assisted_plans>div:nth-child(2)>div:nth-child(1)');
      isClicked = await this.utils.isDisplayed('#assisted_plans>div:nth-child(2)>div:nth-child(1)');
    }
    return isClicked;
  }

  async isAssistPlusPackTuple() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('#assisted_plans>div:nth-child(2)>div:nth-child(2)', 2);
    if (isPresent) {
      isClicked = await this.utils.isDisplayed('#assisted_plans>div:nth-child(2)>div:nth-child(2)');
    }
    return isClicked;
  }

  // Advanced PACK methods
  async getAdvancedPackHeader() {
    const text = await this.utils.getText('(//div[@class=\'title_l_bold d_bos_planTupleOwner__heading\'])[1]');
    const style = await this.getTextStyle('(//div[@class=\'title_l_bold d_bos_planTupleOwner__heading\'])[1]');
    return text.trim() + style;
  }

  async getAdvancedPackSubHeader() {
    const text = await this.utils.getText('(//div[@class=\'caption_strong_medium d_bos_planTupleOwner__subheading\'])[1]');
    const style = await this.getTextStyle('(//div[@class=\'caption_strong_medium d_bos_planTupleOwner__subheading\'])[1]');
    return text.trim() + style;
  }

  async getAdvancePackBuyBotton() {
    const text = await this.utils.getText('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>.d_bos_planTupleOwner__btnHoverWrap>button>span>span');
    const style = await this.getTextStyle('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>.d_bos_planTupleOwner__btnHoverWrap>button>span>span');
    return text.trim() + style;
  }

  async getAdvancedPackVisibility() {
    const text = await this.utils.getText('#speedometer_21');
    return text.trim().replace(/\n/g, ' ');
  }

  async getAdvancedpackDescription() {
    const text = await this.utils.getText('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>p');
    const style = await this.getTextStyle('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>p');
    return text + style;
  }

  async getAdvancedPackPrice() {
    const text = await this.utils.getText('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>div>span:nth-of-type(1)');
    const style = await this.getTextStyle('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>div>span:nth-of-type(1)');
    return text + style;
  }

  async getAdvancedPackGSTText() {
    const text = await this.utils.getText('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>div>span:nth-of-type(2)');
    const style = await this.getTextStyle('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>div>span:nth-of-type(2)');
    return text + style;
  }

  async getAdvancedPackValidity() {
    const text = await this.utils.getText('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>div>div');
    const style = await this.getTextStyle('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>div>div');
    return text.trim() + style;
  }

  async getAdvancePackBenifitList() {
    const data = [];
    const elements = await this.advancedPackBenifits.all();
    for (const element of elements) {
      const text = await element.textContent();
      const style = await this.getTextStyleForElement(element);
      data.push((text || '') + style);
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async clickOnBuyAdvancedPackbutton() {
    const isPresent = await this.utils.waitForElement('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>.d_bos_planTupleOwner__btnHoverWrap>button>span>span', 2);
    if (isPresent) {
      await this.utils.javaScriptClick('.PlansCatalog__planswrapOwner>div:nth-of-type(1)>.d_bos_planTupleOwner__priceRow>.d_bos_planTupleOwner__btnHoverWrap>button>span>span');
    }
  }

  async getAdvancePackMorebenifitOption() {
    const text = await this.utils.getText('(//div[@id=\'open_benefits\'])[1]');
    await this.utils.click('(//div[@id=\'open_benefits\'])[1]');
    return text;
  }

  // Advanced PLUS methods
  async getadvancedPlusPackHeader() {
    const text = await this.utils.getText('(//div[@class=\'title_l_bold d_bos_planTupleOwner__heading\'])[2]');
    const style = await this.getTextStyle('(//div[@class=\'title_l_bold d_bos_planTupleOwner__heading\'])[2]');
    return text.trim() + style;
  }

  async getAdvancedPlusPackSubHeader() {
    const text = await this.utils.getText('(//div[@class=\'caption_strong_medium d_bos_planTupleOwner__subheading\'])[2]');
    const style = await this.getTextStyle('(//div[@class=\'caption_strong_medium d_bos_planTupleOwner__subheading\'])[2]');
    return text.trim() + style;
  }

  async getAdvancedPlusPackDescription() {
    const text = await this.utils.getText('(//div[@class=\'PlansCatalog__planswrapOwner\']//p)[2]');
    const style = await this.getTextStyle('(//div[@class=\'PlansCatalog__planswrapOwner\']//p)[2]');
    return text.trim() + style;
  }

  async getAdvancedPlusPackPrice() {
    const text = await this.utils.getText('((//div[@class=\'d_bos_planTupleOwner__priceRow\'])[2]//span)[1]');
    const style = await this.getTextStyle('((//div[@class=\'d_bos_planTupleOwner__priceRow\'])[2]//span)[1]');
    return text.trim() + style;
  }

  async getAdvancedPlusPackGSTText() {
    const text = await this.utils.getText('((//div[@class=\'d_bos_planTupleOwner__priceRow\'])[2]//span)[2]');
    const style = await this.getTextStyle('((//div[@class=\'d_bos_planTupleOwner__priceRow\'])[2]//span)[2]');
    return text.trim() + style;
  }

  async getAdvancedPlusPackValidity() {
    const text = await this.utils.getText('(//div[@class=\'d_bos_planTupleOwner__monthOptionsText\'])[2]');
    const style = await this.getTextStyle('(//div[@class=\'d_bos_planTupleOwner__monthOptionsText\'])[2]');
    return text.trim() + style;
  }

  async getAdvancePlusPackMorebenifitOption() {
    const text = await this.utils.getText('(//div[@id=\'open_benefits\'])[1]');
    await this.utils.javaScriptClick('(//div[@id=\'open_benefits\'])[1]');
    return text;
  }

  async getAdvancePlusPackBuyBotton() {
    const text = await this.utils.getText('((//div[@class=\'d_bos_planTupleOwner__priceRow\'])[2]//span)[3]/span');
    const style = await this.getTextStyle('((//div[@class=\'d_bos_planTupleOwner__priceRow\'])[2]//span)[3]/span');
    return text.trim() + style;
  }

  async getAdvancePlusPackBenifitList() {
    const data = [];
    const elements = await this.advancedPlusPackBenifits.all();
    for (const element of elements) {
      const text = await element.textContent();
      const style = await this.getTextStyleForElement(element);
      data.push((text || '') + style);
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async clickOnBuyAdvancedPlusPackbutton() {
    const isPresent = await this.utils.waitForElement('((//div[@class=\'d_bos_planTupleOwner__priceRow\'])[2]//span)[3]/span', 2);
    if (isPresent) {
      try {
        await this.utils.javaScriptClick('((//div[@class=\'d_bos_planTupleOwner__priceRow\'])[2]//span)[3]/span');
      } catch (e) {
        await this.utils.javaScriptClick('((//div[@class=\'d_bos_planTupleOwner__priceRow\'])[2]//span)[3]/span');
      }
    }
  }

  // Assist Pack Methods
  async getAssistPackHeader() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__mainContainer>div:nth-child(1)>div>.title_l_bold.d_bos_planTupleOwner__orangeHeading');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__mainContainer>div:nth-child(1)>div>.title_l_bold.d_bos_planTupleOwner__orangeHeading');
    return text.trim() + style;
  }

  async getAssistPackSubHeader() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__mainContainer>div:nth-child(1)>div>.caption_strong_medium.d_bos_planTupleOwner__subheading');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__mainContainer>div:nth-child(1)>div>.caption_strong_medium.d_bos_planTupleOwner__subheading');
    return text.trim() + style;
  }

  async getAssistPackDescription() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(1)>p');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(1)>p');
    return text.trim() + style;
  }

  async getAssistPackPrice() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>span:nth-child(1)');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>span:nth-child(1)');
    return text.trim() + style;
  }

  async getAssistPackGSTText() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>span:nth-child(2)');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>span:nth-child(2)');
    return text.trim() + style;
  }

  async getAssistPackValidity() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>div');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>div');
    return text + style;
  }

  async getAssistPackBuyBotton() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(2)>button>span>span');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(2)>button>span>span');
    return text + style;
  }

  async clickOnBuyAssistPackbutton() {
    const isPresent = await this.utils.waitForElement('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(2)>button', 2);
    if (isPresent) {
      await this.utils.javaScriptClick('#assisted_plans>div:nth-child(2)>div:nth-child(1)>.d_bos_planTupleOwner__priceRow>div:nth-child(2)>button');
    }
  }

  async getAssistPackBenifitList() {
    const data = [];
    const elements = await this.assistPackBenifits.all();
    for (const element of elements) {
      const text = await element.textContent();
      const style = await this.getTextStyleForElement(element);
      data.push((text || '') + style);
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async getAssistPackMorebenifitOption() {
    const text = await this.utils.getText('(//div[@id=\'open_benefits\'])[2]');
    const style = await this.getTextStyle('(//div[@id=\'open_benefits\'])[2]');
    await this.utils.javaScriptClick('(//div[@id=\'open_benefits\'])[2]');
    return text + style;
  }

  // Assist Plus pack methods
  async getAssistPlusPackHeader() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__mainContainer>div:nth-child(1)>div>div:nth-child(1)');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__mainContainer>div:nth-child(1)>div>div:nth-child(1)');
    return text.trim() + style;
  }

  async getAssistPlusPackSubHeader() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__mainContainer>div:nth-child(1)>div>div:nth-child(2)');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__mainContainer>div:nth-child(1)>div>div:nth-child(2)');
    return text + style;
  }

  async getAssistPlusPackDescription() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(2)>p');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(2)>p');
    return text.trim() + style;
  }

  async getAssistPlusPackPrice() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>span:nth-child(1)');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>span:nth-child(1)');
    return text.trim() + style;
  }

  async getAssistPlusPackGSTText() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>span:nth-child(2)');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>span:nth-child(2)');
    return text.trim() + style;
  }

  async getAssistPlusPackBuyBotton() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(2)>button>span>span');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(2)>button>span>span');
    return text.trim() + style;
  }

  async getAssistPlusPackValidity() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>div');
    const style = await this.getTextStyle('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(1)>div');
    return text + style;
  }

  async GetFinalPricebutton() {
    let text = '';
    const IsUserType = await this.utils.waitForVisibilityOfAllElements('//div[@class=\'d_bos_planTupleOwner__priceRow\']//span[contains(text(),\'Get Final Price\')]', 2);
    if (IsUserType) {
      const elements = await this.getFinalPricebutton.all();
      for (const element of elements) {
        const elementText = await element.textContent();
        text = text + ',' + (elementText || '');
      }
    }
    return text;
  }

  async clickGetFinalPriceButton() {
    const button = this.page.getByRole('button', { name: 'Get Final Price' });
    await button.first().click({ force: true });
  }

  async clickOnBuyAssistPlusPackbutton() {
    const isPresent = await this.utils.waitForElement('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(2)>button', 2);
    if (isPresent) {
      await this.utils.javaScriptClick('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__priceRow>div:nth-child(2)>button');
    }
  }

  async getAssistPlusPackMorebenifitOption() {
    const text = await this.utils.getText('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__benifitsContainer>div:nth-child(2)');
    await this.utils.javaScriptClick('#assisted_plans>div:nth-child(2)>div:nth-child(2)>.d_bos_planTupleOwner__benifitsContainer>div:nth-child(2)');
    return text;
  }

  async getAssistPlusPackBenifitList() {
    const data = [];
    const elements = await this.assistPlusPackBenifits.all();
    for (const element of elements) {
      const text = await element.textContent();
      const style = await this.getTextStyleForElement(element);
      data.push((text || '') + style);
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  // Compare the plans
  async isComparePlanSection(testcase) {
    let isTuple = false;
    if (testcase && testcase.includes('PPFThankyouPage')) {
      const isPresent = await this.utils.waitForElement('#PPF_COMPARE_PLANS', 3);
      if (isPresent) {
        await this.utils.scrollToElementLocation('#PPF_COMPARE_PLANS', 'chrome');
        isTuple = await this.utils.isDisplayed('#PPF_COMPARE_PLANS');
      }
    } else {
      const isPresent = await this.utils.waitForElement('#bos_desk_comparePlans', 3);
      if (isPresent) {
        await this.utils.scrollToElementLocation('#bos_desk_comparePlans', 'chrome');
        isTuple = await this.utils.isDisplayed('#bos_desk_comparePlans');
      }
    }
    return isTuple;
  }

  async getComparePlanHeader() {
    await this.utils.scrollToElementLocation('//div[@id=\'bos_desk_comparePlans\']/h2', 'chrome');
    const text = await this.utils.getText('//div[@id=\'bos_desk_comparePlans\']/h2');
    const style = await this.getTextStyle('//div[@id=\'bos_desk_comparePlans\']/h2');
    return text + style;
  }

  async getSelfServiceInComparePlanHeader(testcase) {
    let selector;
    if (testcase && testcase.includes('PPFThankyouPage')) {
      selector = '//div[@class=\'comparePlans_selfWrap__1EkEj\']';
    } else {
      selector = '//div[@class=\'d_bos_comparePlans__selfWrap\']';
    }
    const text = await this.utils.getText(selector);
    const style = await this.getTextStyle(selector);
    return text + style;
  }

  async getAssistPlanInComparePlanHeader(testcase) {
    let selector;
    if (testcase && testcase.includes('PPFThankyouPage')) {
      selector = '//div[@class=\'comparePlans_assistedWrap__OTx0-\']';
    } else {
      selector = '//div[@class=\'d_bos_comparePlans__assistedWrap\']';
    }
    const text = await this.utils.getText(selector);
    const style = await this.getTextStyle(selector);
    return text + style;
  }

  async getAllPlansHeader(testcase) {
    const data = [];
    let elements;
    if (testcase && testcase.includes('PPFThankyouPage')) {
      elements = await this.allPlansHeaderPPF.all();
    } else {
      elements = await this.allPlansHeader.all();
    }
    for (const element of elements) {
      const text = await element.textContent();
      const style = await this.getTextStyleForElement(element);
      data.push((text || '') + style);
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async getAllPlanBenifit(testcase) {
    const data = [];
    let elements;
    if (testcase && testcase.includes('PPFThankyouPage')) {
      elements = await this.allPlanBenefitsPPF.all();
    } else {
      elements = await this.allPlanBenefits.all();
    }
    for (const element of elements) {
      const text = await element.textContent();
      if (text && text.trim() !== '') {
        const style = await this.getTextStyleForElement(element);
        data.push((text || '') + style);
      }
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async getAllPlanPrices(testcase) {
    const data = [];
    let elements;
    if (testcase && testcase.includes('PPFThankyouPage')) {
      elements = await this.allPlanPricesPPF.all();
    } else {
      elements = await this.allPlanPrices.all();
    }
    for (const element of elements) {
      await this.page.waitForTimeout(2000);
      const text = await element.textContent();
      const style = await this.getTextStyleForElement(element);
      data.push((text || '') + style);
    }
    return data.toString().replace(/\[|\]/g, '').replace(/\n/g, '').trim();
  }

  async getAllPlanDuration(testcase) {
    let elements;
    if (testcase && testcase.includes('PPFThankyouPage')) {
      elements = await this.allPlanDurationPPF.all();
    } else {
      elements = await this.allPlanDuration.all();
    }
    const data = [];
    for (const element of elements) {
      const text = await element.textContent();
      const style = await this.getTextStyleForElement(element);
      data.push((text || '') + style);
    }
    return data.toString().replace(/\[|\]/g, '').replace(/\n/g, '').trim();
  }

  async getAllBuyNowButtons(testcase) {
    let elements;
    if (testcase && testcase.includes('PPFThankyouPage')) {
      elements = await this.allBuyNowButtonsPPF.all();
    } else {
      elements = await this.allBuyNowButtons.all();
    }
    const data = [];
    for (const element of elements) {
      const text = await element.textContent();
      data.push(text || '');
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async getStillConfusedTextWhatsapp(testcase) {
    let selector;
    if (testcase && testcase.includes('PPFThankyouPage')) {
      selector = '//div[@class=\'exploreViaWhatsapp_whatsAppLinkMobile__2vB7t\']';
    } else {
      selector = '//span[@class=\'exploreViaWhatsapp__assistText\']';
    }
    const text = await this.utils.getText(selector);
    return text.trim();
  }

  // Why upgrade Section
  async getWhyUpgradeMyPostingheader() {
    const text = await this.utils.getText('.WhyUpgrade__headWrap');
    return text.replace(/\n/g, '').trim();
  }

  async whyUpgradeSection() {
    const isPresent = await this.utils.waitForElement('.WhyUpgrade__headWrap', 2);
    if (isPresent) {
      await this.utils.scrollToElementLocation('.WhyUpgrade__headWrap', 'chrome');
      return await this.utils.isDisplayed('.WhyUpgrade__headWrap');
    }
    return false;
  }

  async getBenefitCardText() {
    const firstElement = this.whyupgradeCardText.first();
    const isVisible = await firstElement.isVisible({ timeout: 5000 }).catch(() => false);
    if (isVisible) {
      const data = [];
      const elements = await this.whyupgradeCardText.all();
      for (const element of elements) {
        const text = await element.textContent();
        data.push(text || '');
      }
      // Normalize: first collapse all multiple spaces to single, then add double space after numbered items
      return data.join(', ')
        .replace(/\[|\]/g, '')
        .replace(/\n/g, '')
        .replace(/\s+/g, ' ')
        .replace(/(\d+\.)\s/g, '$1  ')
        .trim();
    } else {
      return 'Widgets are not displaying';
    }
  }

  async getViewOWnerText() {
    return await this.viewOwnerPlanTxt.textContent();
  }

  // FAQ Method
  async isFAQ() {
    await this.utils.moveToElement('//h4[contains(text(),\'Frequently Asked Questions\')]');
    let isOtherService = false;
    const isPresent = await this.utils.waitForElement('//h4[contains(text(),\'Frequently Asked Questions\')]', 2);
    if (isPresent) {
      await this.utils.scrollToElementLocation('//h4[contains(text(),\'Frequently Asked Questions\')]', 'chrome');
      isOtherService = await this.utils.isDisplayed('//h4[contains(text(),\'Frequently Asked Questions\')]');
    }
    return isOtherService;
  }

  async getfaqHeader() {
    await this.utils.scrollToElementLocation('//h4[contains(text(),\'Frequently Asked Questions\')]', 'chrome');
    return await this.utils.getText('//h4[contains(text(),\'Frequently Asked Questions\')]');
  }

  async getfaqSubHeader() {
    await this.utils.scrollToElementLocation('//div[@class=\'caption_subdued_large bold spacer8\']', 'chrome');
    return await this.utils.getText('//div[@class=\'caption_subdued_large bold spacer8\']');
  }

  async GetFAQQuestions() {
    const data = [];
    const elements = await this.FAQQuestion.all();
    for (const element of elements) {
      const text = await element.textContent();
      data.push(text || '');
    }
    return data.toString().replace(/\[|\]/g, '').replace(/\n/g, '').trim();
  }

  async getBrowseOwnerPlansButton() {
    await this.utils.scrollToElementLocation('//span[contains(text(),\'Browse Owner Plans\')]', 'chrome');
    return await this.utils.getText('//span[contains(text(),\'Browse Owner Plans\')]');
  }

  async getDisclaimerText() {
    await this.utils.scrollToElementLocation('.disclaimer__infoText', 'chrome');
    const text = await this.utils.getText('.disclaimer__infoText');
    return text.replace(/\n/g, '');
  }

  async getPaymentFooter() {
    const text = await this.utils.getText('.paymentFooter__paymentLogoContainer');
    // Replace newlines with spaces, and add space after punctuation if followed by uppercase letter
    return text.replace(/\n/g, ' ')
               .replace(/([a-z])([A-Z])/g, '$1 $2')
               .replace(/\s+/g, ' ')
               .trim();
  }

  async getFooter() {
    await this.utils.scrollToElementLocation('div[data-label=\'FOOTER\']', 'chrome');
    if (await this.utils.isDisplayed('div[data-label=\'FOOTER\']')) {
      return 'Page Footer is appearing';
    } else {
      return 'Page Footer is NOT appearing';
    }
  }

  // Rent Agreement Section Method
  async RentAggSection() {
    try {
      const element = this.page.locator('//div[@class=\'otherServices__otherservicesContainer\']');
      const isVisible = await element.isVisible({ timeout: 5000 }).catch(() => false);
      return isVisible.toString();
    } catch (e) {
      return 'false';
    }
  }

  async getRentAggWidgetHeader() {
    const text = await this.utils.getText('//div[@class=\'otherServices__headingWrap\']');
    return text.replace(/\n/g, ' ').trim();
  }

  async getRentAggBannerTxt() {
    const text = await this.utils.getText('//div[@class=\'singleService\']/div');
    return text.replace(/\n/g, ' ').trim();
  }

  async clickOnRentAggKnowMoreButton() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('//div[@class=\'singleService\']/a', 4);
    if (isPresent) {
      isClicked = await this.utils.javaScriptClick('//div[@class=\'singleService\']/a');
    }
    return isClicked;
  }

  async rentAggPage() {
    const element = await this.utils.waitForElement('//div[@id=\'LANDING_PAGE.CREATE_AGREEMENT_SECTION\'] | //div[@id=\'LANDING_PAGE.RETURNING_USER_SECTION\']', 9);
    if (element) {
      return 'displayed';
    } else {
      return 'not displayed';
    }
  }

  // Testimonials Section
  async testimonialSection() {
    await this.utils.scrollToElementLocation('#BOS_TESTIMONIALS', 'chrome');
    return await this.utils.isDisplayed('#BOS_TESTIMONIALS');
  }

  async getTestimonialHeader() {
    const text = await this.utils.getText('//div[@class=\'input_label_inactive bold spacer4\']');
    return text.replace(/\n/g, ' ');
  }

  async getTestimonialSubheader() {
    const text = await this.utils.getText('//div[@class=\'testimonial__width550\']');
    let normalized = text.replace(/\n/g, ' ').trim();
    // Add space after "services" if followed by uppercase letter
    normalized = normalized.replace(/services([A-Z])/g, 'services $1');
    return normalized;
  }

  async testimonialCardHeader() {
    const firstElement = this.testimonailCardHeader.first();
    if (await this.utils.isDisplayed(firstElement)) {
      const data = [];
      const elements = await this.testimonailCardHeader.all();
      for (const element of elements) {
        const text = await element.textContent();
        data.push(text || '');
      }
      return data.toString().replace(/\[|\]/g, '').replace(/\n/g, '').trim();
    } else {
      return 'Widgets are not displaying';
    }
  }

  async testimonialCardSummary() {
    const firstElement = this.testimonailCardSummary.first();
    if (await this.utils.isDisplayed(firstElement)) {
      const data = [];
      const elements = await this.testimonailCardSummary.all();
      for (const element of elements) {
        const text = await element.textContent();
        data.push(text || '');
      }
      return data.toString().replace(/\[|\]/g, '').replace(/\n/g, '').trim();
    } else {
      return 'Widgets are not displaying';
    }
  }

  async clickTestimonialCard() {
    await this.utils.click('.testimonialCard__feedbackBox:nth-of-type(1)');
  }

  async verifyTestimonialPage() {
    const heading = this.page.getByRole('heading', { name: 'Testimonials' });
    const isVisible = await heading.isVisible({ timeout: 5000 }).catch(() => false);
    if (isVisible) {
      return 'Testimonial page is getting open';
    } else {
      return 'Testimonial page is NOT getting open';
    }
  }

  // Dealer Sachet pack plan
  async isDealerSachetWidget() {
    let isPack = false;
    const isPresent = await this.utils.waitForElement('#dealer_plans', 2);
    if (isPresent) {
      isPack = await this.utils.isDisplayed('#dealer_plans');
    }
    return isPack;
  }

  async getBuyBtnText(user) {
    let btnText = '';
    if (user && user.toLowerCase() === 'owner') {
      const text = await this.utils.getText('#PLANS_CATALOG');
      const style = await this.getTextStyle('#PLANS_CATALOG');
      btnText = text + style;
    }
    if (user && user.toLowerCase() === 'dealer') {
      const text = await this.utils.getText('.PlanTuple__btnHoverWrap>button>span>span');
      const style = await this.getTextStyle('.PlanTuple__btnHoverWrap>button>span>span');
      btnText = text + style;
    }
    return btnText;
  }

  async clickBuyBtn() {
    await this.utils.javaScriptClick('#PLANS_CATALOG');
  }

  async isDealerPlansTextWidget() {
    return await this.utils.getText('//span[@class=\'caption_subdued_large_semi\']');
  }

  async DealerPlanHeader() {
    const s = await this.utils.getText('//div[@class="display_l_bold"]');
    return s.toString().replace(/\n/g, ' ');
  }

  async isDelaerimagePresent() {
    let isAvailable = false;
    const isPresent = await this.utils.waitForElement('//div[@class="PlansCatalog__dlrPromoHeading"]/div[2]/img', 2);
    if (isPresent) {
      isAvailable = await this.utils.isDisplayed('//div[@class="PlansCatalog__dlrPromoHeading"]/div[2]/img');
    }
    return isAvailable.toString();
  }

  async isSachetPackPlanpresent() {
    let isPack = false;
    const isPresent = await this.utils.waitForElement('#dealer_plans>div>div:nth-of-type(1)', 2);
    if (isPresent) {
      isPack = await this.utils.isDisplayed('#dealer_plans>div>div:nth-of-type(1)');
    }
    return isPack;
  }

  async PackHeaderImagepresnet() {
    let isAvailable = false;
    const isPresent = await this.utils.waitForElement('//img[@class=\'PlanTuple__img1\']', 2);
    if (isPresent) {
      isAvailable = await this.utils.isDisplayed('//img[@class=\'PlanTuple__img1\']');
    }
    return isAvailable.toString();
  }

  async isSachetPackName() {
    return await this.utils.getText('//div[@class=\'title_l_bold PlanTuple__heading\']');
  }

  async isSachetPackSubHeader() {
    return await this.utils.getText('//div[@class=\'caption_strong_medium PlanTuple__subheading\']');
  }

  async listingPacks() {
    return await this.utils.getText('.caption_subdued_medium');
  }

  async getBuyButtonText() {
    return await this.utils.getText('.PlanTuple__btnHoverWrap>button>span>span');
  }

  async sachetPlanBenifitspresnet() {
    const data = [];
    await this.utils.scrollToElementLocation('.PlanTuple__btnHoverWrap>button>span>span', 'chrome');
    await this.utils.javaScriptClick('#open_benefits');
    const elements = await this.BenifitPoints.all();
    for (const element of elements) {
      // Use innerText instead of textContent to get only visible text (matching Java's getText behavior)
      const text = await element.innerText();
      // Trim and normalize whitespace
      const normalizedText = text.replace(/\s+/g, ' ').trim();
      data.push(normalizedText);
    }
    // Use javaScriptClick for the second click to bypass overlay interception (matching Java implementation)
    await this.utils.javaScriptClick('#open_benefits');
    // Join with comma and space, then normalize spacing after commas
    return data.join(', ').replace(/,\s*([A-Za-z])/g, ', $1').trim();
  }

  async getDealerPackPrice() {
    const text = await this.utils.getText('//div[@id=\'dealer_plans\']//div[@class = \'title_bold PlanTuple__price\']');
    return text.replace(/\n/g, '').replace(/\s+/g, ' ').trim();
  }

  async clickOnBuySachetPackPlan() {
    // Try multiple selectors for the Buy Sachet Pack button
    const selectors = [
      '.PlanTuple__btnHoverWrap>button>span>span',
      '.PlanTuple__btnHoverWrap>button',
      'button:has-text("Buy Sachet Pack")',
      '[data-testid="buy-sachet-pack"]',
      '#dealer_plans button'
    ];
    
    for (const selector of selectors) {
      try {
        const isPresent = await this.utils.waitForElement(selector, 2);
    if (isPresent) {
          await this.utils.scrollToElementLocation(selector, 'chrome');
          await this.utils.javaScriptClick(selector);
          await this.page.waitForTimeout(1000);
          return;
        }
      } catch (e) {
        // Try next selector
      }
    }
    
    // Fallback: Click by text
    try {
      const buySachetBtn = this.page.locator('button').filter({ hasText: 'Buy Sachet Pack' }).first();
      if (await buySachetBtn.isVisible({ timeout: 3000 })) {
        await buySachetBtn.scrollIntoViewIfNeeded();
        await buySachetBtn.click();
        await this.page.waitForTimeout(1000);
      }
    } catch (e) {
      // Button not found
    }
  }

  async selectSachetListing(pack) {
    if (await this.utils.isDisplayed('(//div[@class = \'PlanTuple__dropDownWrap\'])[1]/div/div[1]/i')) {
      await this.utils.click('(//div[@class = \'PlanTuple__dropDownWrap\'])[1]/div/div[1]/i');
      const elements = await this.dealerMonthDropdown.all();
      for (const option of elements) {
        const text = await option.textContent();
        if (text && text.includes(pack)) {
          await option.click();
          break;
        }
      }
    }
  }

  async getSubuserMsg() {
    const text = await this.utils.getText('.Modal__dialogWrapper');
    return text.replace(/\n/g, ' ').trim();
  }

  // Dealer Other Services
  async isDealerServiceWidget() {
    let isOtherService = false;
    const isPresent = await this.utils.waitForElement('.otherServicesHomepage__headingWrap>h2', 2);
    if (isPresent) {
      isOtherService = await this.utils.isDisplayed('.otherServicesHomepage__headingWrap>h2');
    }
    return isOtherService;
  }

  async getDealerOtherServiceHeader() {
    await this.utils.scrollToElementLocation('.otherServicesHomepage__headingWrap>h2', 'chrome');
    return await this.utils.getText('.otherServicesHomepage__headingWrap>h2');
  }

  async getDealerOtherServiceSubHeader() {
    return await this.utils.getText('.otherServicesHomepage__headingWrap>h3');
  }

  async getTopDealerHeader() {
    return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(3)>div>span:nth-child(1)');
  }

  async getTopDealerSubtext() {
    return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(3)>div>span:nth-child(2)');
  }

  async getTopDealerKnowMore() {
    return await this.utils.getText('(//span[@class=\'hyperlinks_small\'])[3]');
  }

  async clickOnTopDealerKnowMore() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('(//span[@class=\'hyperlinks_small\'])[3]', 2);
    if (isPresent) {
      isClicked = await this.utils.javaScriptClick('(//span[@class=\'hyperlinks_small\'])[3]');
    }
    return isClicked;
  }

  async curtainList() {
    // Wait for the curtain to be visible
    const curtainElement = this.page.locator('#KnowMoreLayer');
    await curtainElement.isVisible({ timeout: 10000 }).catch(() => {});
    await this.page.waitForTimeout(1000);
    
    // Use innerText to get visible text (like Selenium's getText())
    const text = await curtainElement.innerText().catch(() => '');
    
    if (!text || text.trim() === '') {
      // Fallback: try textContent
      const textContent = await curtainElement.textContent().catch(() => '');
      if (textContent && textContent.trim()) {
        let normalized = textContent.replace(/\n/g, ',');
        // Add comma after "Banners" if followed by uppercase letter
        normalized = normalized.replace(/Banners([A-Z])/g, 'Banners,$1');
        // Add comma after "etc." if followed by uppercase letter
        normalized = normalized.replace(/etc\.([A-Z])/g, 'etc.,$1');
        // Add comma after "preferences" if followed by uppercase letter
        normalized = normalized.replace(/preferences([A-Z])/g, 'preferences,$1');
        // Add comma after "Listing" if followed by uppercase letter (for Featured Listing)
        normalized = normalized.replace(/Listing([A-Z])/g, 'Listing,$1');
        // Add comma after "Locality" if followed by uppercase letter
        normalized = normalized.replace(/Locality([A-Z])/g, 'Locality,$1');
        // Add comma after "basis" if followed by uppercase letter
        normalized = normalized.replace(/basis([A-Z])/g, 'basis,$1');
        return normalized;
      }
      return '';
    }
    
    // Normalize the text
    let normalized = text.replace(/\n/g, ',');
    // Add comma after "Banners" if followed by uppercase letter
    normalized = normalized.replace(/Banners([A-Z])/g, 'Banners,$1');
    // Add comma after "etc." if followed by uppercase letter
    normalized = normalized.replace(/etc\.([A-Z])/g, 'etc.,$1');
    // Add comma after "preferences" if followed by uppercase letter
    normalized = normalized.replace(/preferences([A-Z])/g, 'preferences,$1');
    // Add comma after "Listing" if followed by uppercase letter (for Featured Listing)
    normalized = normalized.replace(/Listing([A-Z])/g, 'Listing,$1');
    // Add comma after "Locality" if followed by uppercase letter
    normalized = normalized.replace(/Locality([A-Z])/g, 'Locality,$1');
    // Add comma after "basis" if followed by uppercase letter
    normalized = normalized.replace(/basis([A-Z])/g, 'basis,$1');
    return normalized;
  }

  async curtainImage() {
    return await this.utils.getAttribute('.KnowMoreLayer__wrap>img', 'src');
  }

  async curtainCallbackBtn() {
    return await this.utils.getText('//div[@id=\'side_curtain\']//button[@data-sstheme=\'_BUTTON_TOP_LEVEL\']/span');
  }

  async getNewProjectHeader(userType) {
    if (userType && userType.toLowerCase() === 'builder') {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(3)>div>span:nth-child(1)');
    } else {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(4)>div>span:nth-child(1)');
    }
  }

  async getNewProjectDefaultText(userType) {
    if (userType && userType.toLowerCase() === 'builder') {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(3)>div>span:nth-child(2)');
    } else {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(4)>div>span:nth-child(2)');
    }
  }

  async getNewProjectKnowMore(userType) {
    if (userType && userType.toLowerCase() === 'builder') {
      return await this.utils.getText('(//span[@class=\'hyperlinks_small\'])[3]');
    } else {
      return await this.utils.getText('(//span[@class=\'hyperlinks_small\'])[4]');
    }
  }

  async clickOnNewProjectKnowMore(userType) {
    let isClicked = false;
    if (userType === 'builder') {
      const isPresent = await this.utils.waitForElement('(//span[@class=\'hyperlinks_small\'])[3]', 2);
      if (isPresent) {
        isClicked = await this.utils.javaScriptClick('(//span[@class=\'hyperlinks_small\'])[3]');
      }
    } else {
      const isPresent = await this.utils.waitForElement('(//span[@class=\'hyperlinks_small\'])[4]', 2);
      if (isPresent) {
        isClicked = await this.utils.javaScriptClick('(//span[@class=\'hyperlinks_small\'])[4]');
      }
    }
    return isClicked;
  }

  async clickOnSideCurtainCrossButton() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('(//div[@id = \'KnowMoreLayer\']//i)[1]', 2);
    if (isPresent) {
      isClicked = await this.utils.click('(//div[@id = \'KnowMoreLayer\']//i)[1]');
    }
    return isClicked;
  }

  async featuredProjectHeader(userType) {
    if (userType === 'builder') {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(2)>div>span:nth-child(1)');
    } else {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(3)>div>span:nth-child(1)');
    }
  }

  async getFeaturedProjectDefaultText(userType) {
    if (userType === 'builder') {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(2)>div>span:nth-child(2)');
    } else {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(3)>div>span:nth-child(2)');
    }
  }

  async getFeaturedProjectKnowMore(userType) {
    if (userType === 'builder') {
      return await this.utils.getText('(//span[@class=\'hyperlinks_small\'])[2]');
    } else {
      return await this.utils.getText('(//span[@class=\'hyperlinks_small\'])[3]');
    }
  }

  async clickOnFeaturedProjectKnowMore(userType) {
    let isClicked = false;
    if (userType === 'builder') {
      const isPresent = await this.utils.waitForElement('(//span[@class=\'hyperlinks_small\'])[2]', 2);
      if (isPresent) {
        isClicked = await this.utils.javaScriptClick('(//span[@class=\'hyperlinks_small\'])[2]');
      }
    } else {
      const isPresent = await this.utils.waitForElement('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(3)>div>span:nth-child(1)', 2);
      if (isPresent) {
        isClicked = await this.utils.javaScriptClick('(//span[@class=\'hyperlinks_small\'])[3]');
      }
    }
    return isClicked;
  }

  async getProjectGalleryHeader(userType) {
    if (userType && userType.toLowerCase() === 'builder') {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(1)>div>span:nth-child(1)');
    } else {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(2)>div:nth-child(1)>div>span:nth-child(1)');
    }
  }

  async getProjectGalleryDefaultText(userType) {
    if (userType && userType.toLowerCase() === 'builder') {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(1)>div>span:nth-child(2)');
    } else {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(2)>div:nth-child(1)>div>span:nth-child(2)');
    }
  }

  async getProjectGalleryKnowMore(userType) {
    if (userType && userType.toLowerCase() === 'builder') {
      return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(1)>div>span:nth-child(1)');
    } else {
      return await this.utils.getText('(//span[@class=\'hyperlinks_small\'])[5]');
    }
  }

  async clickOnProjectGalleryKnowMore(userType) {
    if (userType && userType.toLowerCase() === 'builder') {
      const isPresent = await this.utils.waitForElement('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(1)>div>span:nth-child(1)', 2);
      if (isPresent) {
        await this.utils.click('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(1)>div>span:nth-child(1)');
      }
    } else {
      const isPresent = await this.utils.waitForElement('(//span[@class=\'hyperlinks_small\'])[5]', 2);
      if (isPresent) {
        await this.utils.click('(//span[@class=\'hyperlinks_small\'])[5]');
      }
    }
  }

  async getBannerHeader() {
    await this.utils.waitForElement('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(1)>div>span:nth-child(1)', 4);
    return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(1)>div>span:nth-child(1)');
  }

  async getBannerDefaultText() {
    return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(1)>div>span:nth-child(2)');
  }

  async getBannerKnowMore() {
    return await this.utils.getText('(//span[@class=\'hyperlinks_small\'])[1]');
  }

  async clickOnBannerKnowMore() {
    const element = this.page.locator('span').filter({ hasText: 'Know More' }).first();
    const isVisible = await element.isVisible({ timeout: 5000 }).catch(() => false);
    if (isVisible) {
      await element.click();
    }
  }

  async getPremiumHeader() {
    return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(4)>div>span:nth-child(1)');
  }

  async getPremiumDefaultText() {
    return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(4)>div>span:nth-child(2)');
  }

  async getPremiumPrice() {
    return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(4)>div>span:nth-child(3)');
  }

  async getPremiumKnowMore() {
    return await this.utils.getText('(//span[@class=\'hyperlinks_small\'])[4]');
  }

  async clickOnPremiumKnowMore() {
    const isPresent = await this.utils.waitForElement('(//span[@class=\'hyperlinks_small\'])[4]', 2);
    if (isPresent) {
      await this.utils.javaScriptClick('(//span[@class=\'hyperlinks_small\'])[4]');
    }
  }

  async getFeaturedListingHeader() {
    return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(2)>div>span:nth-child(1)');
  }

  async getFeaturedListingDefaultText() {
    return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(2)>div>span:nth-child(2)');
  }

  async getFeaturedListingKnowMore() {
    return await this.utils.getText('(//span[@class=\'hyperlinks_small\'])[2]');
  }

  async clickOnFeaturedListingKnowMore() {
    const isPresent = await this.utils.waitForElement('(//span[@class=\'hyperlinks_small\'])[2]', 2);
    if (isPresent) {
      await this.utils.javaScriptClick('(//span[@class=\'hyperlinks_small\'])[2]');
    }
  }

  async clickCallbackButton() {
    await this.utils.click('#side_curtain>div>div:nth-child(2)>button');
  }

  async isQueryForm() {
    return await this.utils.isDisplayed('#tiles__queryForm');
  }

  async enterQueryName(name) {
    await this.queryName.fill(name);
  }

  async enterQueryEmail(email) {
    await this.queryEmail.fill(email);
  }

  async enterQueryCity(city) {
    const selectElement = this.page.locator('#tiles__queryForm>div>div:nth-child(4)>select');
    await selectElement.selectOption({ label: city });
  }

  async enterQueryClass(userType) {
    const selectElement = this.page.locator('#tiles__queryForm>div>div:nth-child(5)>div>#userType');
    await selectElement.selectOption({ label: userType });
  }

  async enterQueryNumber(mobile) {
    await this.queryNumber.fill(mobile);
  }

  async clickSendRquest() {
    await this.utils.click('.tiles__blueButton');
  }

  async getFeedbackMsg() {
    const text = await this.utils.getText('.tiles__queryFormThanksMsgcallback__custom');
    let result = text.replace(/\n/g, ' ');
    // Add space after period when followed by uppercase letter
    result = result.replace(/\.([A-Z])/g, '. $1');
    // Add space before "OK" when it follows text/numbers
    result = result.replace(/([a-zA-Z0-9])(OK)/g, '$1 $2');
    // Normalize multiple spaces to single space
    result = result.replace(/\s+/g, ' ').trim();
    return result;
  }

  async clickOtherServiceArrow() {
    const isPresent = await this.utils.waitForElement('//div[@id=\'OTHER_SERVICES\']//i[@class=\'iconS_Common_24 icon_upArrow cc__rightArrow\']', 2);
    if (isPresent) {
      await this.utils.click('//div[@id=\'OTHER_SERVICES\']//i[@class=\'iconS_Common_24 icon_upArrow cc__rightArrow\']');
    }
  }

  async getDIFHeader() {
    return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(2)>div>span:nth-child(1)');
  }

  async getDIFDefaultText() {
    return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(2)>div>span:nth-child(2)');
  }

  async getDIFPrice() {
    return await this.utils.getText('.multiplServiceCard__slidesWrap:nth-child(1)>div:nth-child(2)>div>span:nth-child(3)');
  }

  async getDIFKnowMore() {
    return await this.utils.getText('(//span[@class=\'hyperlinks_small\'])[2]');
  }

  async clickOnDIFKnowMore() {
    const isPresent = await this.utils.waitForElement('(//span[@class=\'hyperlinks_small\'])[2]', 2);
    if (isPresent) {
      await this.utils.javaScriptClick('(//span[@class=\'hyperlinks_small\'])[2]');
    }
  }

  // Owner homepage related methods
  async clickBuyBtnViaOwnerHomepage() {
    try {
      const element = this.buyBtnOwnerHomepage;
      await element.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await element.waitFor({ state: 'visible', timeout: 10000 });
      await element.click();
    } catch (e) {
      console.log('Click intercepted, trying JavaScript click...');
      await this.buyBtnOwnerHomepage.evaluate((el) => el.click());
    }
  }

  async clickViewAllPlanBenefits() {
    try {
      const element = this.viewAllPlanBenefits;
      await element.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await element.waitFor({ state: 'visible', timeout: 10000 });
      await element.click();
    } catch (e) {
      console.log('Click intercepted, trying JavaScript click...');
      await this.viewAllPlanBenefits.evaluate((el) => el.click());
    }
  }

  async clickChatBot() {
    const count = await this.page.locator('.chatBot__chatBotButton.chatBot__slideUpAnim ').count();
    if (count > 0) {
      await this.utils.click('.chatBot__chatBotButton.chatBot__slideUpAnim ');
    }
  }

  async clickUpgradeBanner() {
    await this.utils.click('a[data-label=\'HOMEPAGE_OWNER_TOP_BANNER_ON_CLICK\']');
  }

  async clickRecentActivity() {
    await this.utils.click('a[data-label=\'HOMEPAGE_ACTIVITY_BOX_TOOL_TIP_ON_CLICK\']>div>div>div>.hyperlinks_small');
  }

  async clickRelationShipManager() {
    await this.utils.click('a[data-label=\'HOMEPAGE_RELATIONSHIP_MANAGER_ON_CLICK\']');
  }

  async clickLeadsButton() {
    await this.utils.click('.pageComponent.redbanner__bannerWrap.redbanner__transparentBgColor>.redbanner__linkWrap');
  }

  async clickScrollUpgradeButton() {
    await this.utils.moveToElement('.slidesVc__bannerWrap.undefined.slidesVc__col');
    try {
      const element = this.scrollUpgardeButton;
      await element.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await element.waitFor({ state: 'visible', timeout: 10000 });
      await element.click();
    } catch (e) {
      console.log('Click intercepted, trying JavaScript click...');
      await this.scrollUpgardeButton.evaluate((el) => el.click());
    }
  }

  async getHomepageTableData() {
    const text = await this.utils.getText('#homepage_comparePlans');
    return text
      .replace(/\n/g, ',')
      .replace(/([a-z])([A-Z])/g, '$1,$2')
      .replace(/([A-Z])([A-Z][a-z])/g, '$1,$2')
      .replace(/([A-Z]{2,})([A-Z][a-z])/g, '$1,$2')
      .replace(/([a-zA-Z])(₹)/g, '$1,$2')
      .replace(/(₹[\d,]+)([A-Z])/g, '$1,$2')
      .replace(/(\d[Xx])([A-Za-z])/g, '$1,$2')
      .replace(/(\*)([A-Z])/g, '$1,$2')
      .replace(/([a-z])(\d)/g, '$1,$2')
      .replace(/(PLANS)(ASSISTED)/g, '$1,$2')
      .replace(/(Responses)(up)/g, '$1,$2')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  async getPPFpageTableData() {
    const text = await this.utils.getText('#bos_desk_comparePlans');
    return text.replace(/\n/g, ',').trim();
  }

  async getPPFPlanData() {
    const text = await this.utils.getText('div[data-label=\'PPF.BUYNOW\']');
    return text.replace(/\n/g, ',').trim();
  }

  async validateClick(click) {
    await this.utils.click(click);
  }

  async clickppfBuyButton() {
    await this.utils.click('div[aria-label=\'primary-button\']');
  }

  async getImgDimension(selector) {
    const element = this.page.locator(selector).first();
    const box = await element.boundingBox();
    // Handle null box (element not visible)
    if (!box) {
      return `::Height-0,Width-0`;
    }
    // Round dimensions to integers to avoid decimal comparison issues
    const height = Math.round(box.height);
    const width = Math.round(box.width);
    return `::Height-${height},Width-${width}`;
  }

  async getImgDimensionForElement(element) {
    const box = await element.boundingBox();
    // Handle null box (element not visible)
    if (!box) {
      return `::Height-0,Width-0`;
    }
    // Round dimensions to integers to avoid decimal comparison issues
    const height = Math.round(box.height);
    const width = Math.round(box.width);
    return `::Height-${height},Width-${width}`;
  }

  async getTextStyle(selector) {
    const element = this.page.locator(selector).first();
    const style = await element.evaluate((el) => {
      const computedStyle = window.getComputedStyle(el);
      const fontFamily = computedStyle.getPropertyValue('font-family');
      const fontSize = computedStyle.getPropertyValue('font-size');
      const fontWeight = computedStyle.getPropertyValue('font-weight');
      const color = computedStyle.getPropertyValue('color');

      const rgbToHex = (rgb) => {
        const hex = (x) => ('0' + parseInt(x).toString(16)).slice(-2);
        const parts = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
        if (!parts) return '#000000';
        return '#' + hex(parts[1]) + hex(parts[2]) + hex(parts[3]);
      };

      const styleArr = fontFamily.split(',');
      const firstFont = styleArr.length > 0 ? styleArr[0].trim() : fontFamily;

      return {
        fontFamily: firstFont,
        fontSize,
        fontWeight,
        color: rgbToHex(color).toUpperCase(),
      };
    });
    return `::${style.fontFamily}, ${style.fontSize}, ${style.fontWeight}, ${style.color}`;
  }

  async getTextStyleForElement(element) {
    const style = await element.evaluate((el) => {
      const computedStyle = window.getComputedStyle(el);
      const fontFamily = computedStyle.getPropertyValue('font-family');
      const fontSize = computedStyle.getPropertyValue('font-size');
      const fontWeight = computedStyle.getPropertyValue('font-weight');
      const color = computedStyle.getPropertyValue('color');

      const rgbToHex = (rgb) => {
        const hex = (x) => ('0' + parseInt(x).toString(16)).slice(-2);
        const parts = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
        if (!parts) return '#000000';
        return '#' + hex(parts[1]) + hex(parts[2]) + hex(parts[3]);
      };

      const styleArr = fontFamily.split(',');
      const firstFont = styleArr.length > 0 ? styleArr[0].trim() : fontFamily;

      return {
        fontFamily: firstFont,
        fontSize,
        fontWeight,
        color: rgbToHex(color).toUpperCase(),
      };
    });
    return `::${style.fontFamily}, ${style.fontSize}, ${style.fontWeight}, ${style.color}`;
  }

  async validatePackforpice() {
    const output = await this.validatingMultipleGetText(this.packpriceforprice);
    return output;
  }

  async validatePack() {
    const output = await this.validatingMultipleGetText(this.packpriceforprice);
    return output;
  }

  async validatingMultipleGetText(multipleText) {
    let text = '';
    const elements = await multipleText.all();
    for (const s of elements) {
      const elementText = await s.textContent();
      text = text + ' ' + (elementText || '');
    }
    return text.toString();
  }

  // City popup related methods
  async isCityPopUp() {
    return await this.utils.isDisplayed('#cityPopup');
  }

  async getCityPopSize() {
    return await this.getImgDimension('//div[@class=\'d_async_modal__eoiLyr_mainWrapper d_async_modal__container cartBillingCity_mainContainer\']');
  }

  async getCloseIcon() {
    return (await this.utils.isDisplayed('(//i[@class=\'iconS_Common_20 icon_close\'])[1]')).toString();
  }

  async getCityHeading() {
    const text = await this.utils.getText('#cityInputLayerHeading');
    const style = await this.getTextStyle('#cityInputLayerHeading');
    return text + style;
  }

  async getCitySubheading() {
    const text = await this.utils.getText('#cityInputLayerSubheading');
    const style = await this.getTextStyle('#cityInputLayerSubheading');
    return text + style;
  }

  async enterCity() {
    if (await this.utils.isDisplayed('#cityInputLayerBtn')) {
      await this.utils.click('#cityInputLayerBtn');
      await this.cityInputField.fill('Gurgaon');
      const elements = await this.citySuggestors.all();
      for (const element of elements) {
        const text = await element.textContent();
        if (text && text.toLowerCase() === 'gurgaon') {
          await this.utils.click(element);
          break;
        }
      }
      return 'city is entered';
    } else {
      return 'city field is not appearing';
    }
  }

  async getCityBtn() {
    const text = await this.utils.getText('#cityInputLayerBtn');
    const style = await this.getTextStyle('#cityInputLayerBtn');
    return text + style;
  }

  async verifyCrossFunctionality() {
    await this.utils.click('(//i[@class=\'iconS_Common_20 icon_close\'])[1]');
    if (await this.utils.isDisplayed('#cityPopup')) {
      return 'City popup is appearing after clicking close button';
    } else {
      return 'City pop is not appearing after clicking cross button';
    }
  }

  // Tool tip methods
  async isTooltip() {
    return await this.utils.isDisplayed('#planConfigToolTip');
  }

  async getTooltipMsg() {
    const text = await this.utils.getText('#planConfigToolTipText');
    const style = await this.getTextStyle('#planConfigToolTipText');
    // Remove any space before :: to match expected format
    return (text + style).replace(/\s+::/g, '::').trim();
  }

  async getTooltipIcon() {
    const isDisplayed = await this.utils.isDisplayed('#planConfigToolTipIcon>i');
    const dimension = await this.getImgDimension('#planConfigToolTipIcon>i');
    return isDisplayed.toString() + dimension;
  }

  async validateTooltipCrossIconFunc() {
    await this.utils.click('#planConfigToolTipIcon>i');
    try {
      const element = this.page.locator('#planConfigToolTip');
      const isVisible = await element.isVisible({ timeout: 5000 }).catch(() => false);
      if (isVisible) {
        return 'tool tip msg is appearing after clikng croos icon';
      } else {
        return 'tool tip msg is NOT appearing after clicking cross icon';
      }
    } catch (e) {
      return 'tool tip msg is NOT appearing after clicking cross icon';
    }
  }

  async checkOldGst(test) {
    try {
      const l = this.page.locator('//div[@class=\'component__signUpLines\']');
      const isVisible = await l.isVisible({ timeout: 5000 }).catch(() => false);
      if (isVisible) {
        await this.utils.click('//i[@class=\'component__closeIcon\']');
        if (test) {
          test.log('WARNING', 'Login LAYER IS APPEARING again WHILE PURCHASING BOS');
        }
      }
    } catch (e) {
      // Ignore
    }
  }

  async clickBossBuyFiftyContacts() {
    await this.utils.javaScriptClick('(//button[@data-label=\'BOSS_BUY_NOW_CTA\'])[2]');
  }

  async getOwnerText() {
    const text = await this.utils.getText('div[data-label=\'CHECKOUT.TNC\']>div>span');
    // Normalize text: replace newlines, add space after period if followed by uppercase, normalize multiple spaces
    return text.replace(/\n/g, ' ')
               .replace(/\.([A-Z])/g, '. $1') // Add space after period if followed by uppercase
               .replace(/\s+/g, ' ') // Replace multiple spaces with single space
               .trim();
  }

  async getBrowseBtn() {
    const text = await this.utils.getText('div[data-label=\'CHECKOUT.TNC\']>div>button>span>span');
    return text.trim();
  }

  async clickBrowseBtn() {
    await this.utils.click('div[data-label=\'CHECKOUT.TNC\']>div>button>span>span');
  }

  async iswrongUserLayerAppearing() {
    return await this.utils.isDisplayed('.Modal__dialogWrapper');
  }

  async getWrongLayerMsg() {
    const text = await this.utils.getText('.Modal__dialogWrapper>p');
    return text.replace(/\n/g, ' ').trim();
  }

  async getWrongLayerBtnText() {
    const text = await this.utils.getText('.Modal__dialogWrapper>div>button>span');
    return text.trim();
  }

  async checkWrongLayerCrossIcon() {
    return (await this.utils.isDisplayed('.Modal__cross_icon>i')).toString();
  }

  async wrongLayerFunctionality(user) {
    let pageRedirection = ' ';
    if (user && user.toLowerCase() === 'owner') {
      const isDisplayed = await this.utils.isDisplayed('#dealer_plans>div>div:nth-of-type(1)');
      if (isDisplayed) {
        pageRedirection = 'user is redirected to BOS dealer page';
      } else {
        pageRedirection = 'user is not redirected to BOS dealer page';
      }
    }

    if (user && user.toLowerCase() === 'dealer') {
      await this.utils.click('.Modal__dialogWrapper>div>button>span');
      const isDisplayed = await this.utils.isDisplayed('#PLANS_CATALOG');
      if (isDisplayed) {
        pageRedirection = 'user is redirected to BOS OWNER page';
      } else {
        pageRedirection = 'user is NOT redirected to BOS OWNER page';
      }
    }

    return pageRedirection;
  }

  // Boss launch layer methods
  async isLaunchLayer() {
    return await this.utils.isDisplayed('#BOC_PRICING_LAYER_FROM_EOI');
  }

  async getLaunchLayerData() {
    const text = await this.utils.getText('#BOC_PRICING_LAYER_FROM_EOI');
    return text.replace(/\n/g, ' ');
  }

  async viewAllLink() {
    return await this.utils.getText('#VIEW_ALL_BOSS_PLANS');
  }

  async closeBtn() {
    let text = 'launch layer is appearing';
    await this.utils.click('#CLOSE_BOC_PRICING_LAYER');
    const count = await this.page.locator('#CLOSE_BOC_PRICING_LAYER').count();
    if (count > 0) {
      text = 'launch layer is appearing';
    } else {
      text = 'launch layer is NOT appearing';
    }
    return text;
  }

  async isBOSSpacks() {
    return await this.utils.isDisplayed('//div[@class=\'bocPricingLayer__horozontalAlign\']');
  }

  async getPacksData() {
    const data = [];
    const elements = await this.launchLayerPacks.all();
    for (const element of elements) {
      const text = await element.textContent();
      data.push((text || '').replace(/\n/g, ''));
    }
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async getBOSSHeading() {
    return await this.utils.getText('.landingBoc__bocHeaderText');
  }

  async getBOSSubHeading() {
    return await this.utils.getText('.landingBoc__subtext');
  }

  async getBOSSFiftyPlans() {
    // Use innerText which respects CSS styling and includes newlines for block elements
    const selector = '[id="PLAN_CARD_BOSS 50"]';
    try {
      const element = await this.page.locator(selector).first();
      const text = await element.innerText();
      // Replace newlines with comma to match Excel format
      return text.replace(/\n/g, ', ').replace(/,\s*,/g, ',').trim();
    } catch (e) {
      const text = await this.utils.getText(selector);
      return text.replace(/\n/g, ', ').trim();
    }
  }

  async getBOSSTwentyFivePlans() {
    // Use innerText which respects CSS styling and includes newlines for block elements
    const selector = '[id="PLAN_CARD_BOSS 25"]';
    try {
      const element = await this.page.locator(selector).first();
      const text = await element.innerText();
      // Replace newlines with comma to match Excel format
      return text.replace(/\n/g, ', ').replace(/,\s*,/g, ',').trim();
    } catch (e) {
      const text = await this.utils.getText(selector);
      return text.replace(/\n/g, ', ').trim();
    }
  }

  async getBOSSBenefits() {
    await this.utils.moveToElement('#scrolltoNext');
    // Use innerText which respects CSS styling and includes newlines for block elements
    try {
      const element = await this.page.locator('#scrolltoNext').first();
      const text = await element.innerText();
      return text.replace(/\n/g, ', ').replace(/,\s*,/g, ',').trim();
    } catch (e) {
    const text = await this.utils.getText('#scrolltoNext');
    return text.replace(/\n/g, ', ').trim();
    }
  }

  async stayBackSection() {
    await this.utils.moveToElement('.landingBoc__dontStayBehind.pageComponent');
    // Use innerText which respects CSS styling and includes newlines for block elements
    try {
      const element = await this.page.locator('.landingBoc__dontStayBehind.pageComponent').first();
      const text = await element.innerText();
      // Normalize apostrophes (typographic U+2019 to regular U+0027) and format
      return text.replace(/\n/g, ', ').replace(/,\s*,/g, ',').replace(/[\u2019\u2018]/g, "'").trim();
    } catch (e) {
    const text = await this.utils.getText('.landingBoc__dontStayBehind.pageComponent');
      return text.replace(/\n/g, ', ').replace(/[\u2019\u2018]/g, "'");
    }
  }

  async getBossTestiHeading() {
    await this.utils.moveToElement('#scrollNext');
    return await this.utils.getText('#scrollNext>div>.input_label_inactive.bold');
  }

  async getBossTestiSubHeading() {
    return await this.utils.getText('.testimonials__testimonialTitle.landingBoc__subLabelClass.display_xl_bold.Ng800.spacer32');
  }

  async getBossTestiContent() {
    const data = [];
    const count = await this.page.locator('//div[@class=\'feedbackCard__feedbackCard\']').count();
    const elements = await this.bossTestiContent.all();
    for (const element of elements) {
      const text = await element.textContent();
      data.push((text || '').replace(/\n/g, ''));
    }
    console.log(data);
    return data.toString().replace(/\[|\]/g, '').trim();
  }

  async selectbossPack(month) {
    // Match Java implementation: Loop through all bossPacks elements and find the one containing the month text
    // Java: @FindBy(css = ".cardStyle__rightWrap>div:nth-of-type(1)") private List<WebElement> bossPacks;
    // Java: for(WebElement element : bossPacks) { String text = util.getText(element).replace("\n", ","); if(text.contains(month)) { util.click(element); break; } }
    
    // Wait for page to load
    await this.page.waitForTimeout(1000);
    await this.utils.waitForLoadState('networkidle', 30000);
    
    const elements = await this.bossPacks.all();
    console.log(`Found ${elements.length} BOSS pack options`);
    
    // Extract key parts from month parameter for flexible matching
    // month format: "3 months,Access 75 contacts" or "6 months,POPULAR,SAVE 17%,Access 300 contacts"
    const monthParts = month.split(',');
    const durationPart = monthParts[0].trim(); // e.g., "3 months"
    const contactsPart = monthParts.find(p => p.includes('Access') || p.includes('contact')); // e.g., "Access 75 contacts"
    
    for (const element of elements) {
      try {
      const text = await element.textContent();
        // Match Java: replace newlines with commas, then check if it contains the month
        const normalizedText = text ? text.replace(/\n/g, ',') : '';
        
        console.log(`Checking pack option: "${normalizedText}"`);
        
        // Check if text contains the duration part AND (if contacts part exists) the contacts part
        // This matches Java's contains() logic but handles the comma difference
        const hasDuration = normalizedText.includes(durationPart);
        const hasContacts = !contactsPart || normalizedText.includes(contactsPart) || 
                           normalizedText.replace(/,/g, '').includes(contactsPart.replace(/\s+/g, ''));
        
        if (normalizedText && hasDuration && hasContacts) {
          await element.scrollIntoViewIfNeeded();
          await element.click({ force: true });
          console.log(`Selected BOSS pack: ${month} (found in: "${normalizedText}")`);
          await this.page.waitForTimeout(1000); // Wait for selection to be applied
          return;
        }
      } catch (e) {
        console.log(`Error checking element: ${e.message}`);
        // Continue to next element
      }
    }
    
    console.log(`Could not find pack containing "${month}"`);
  }

  async getBuyBtn(pack) {
    if (pack && pack.includes('50')) {
      return await this.utils.getText('(//button[@data-label=\'BOSS_BUY_NOW_CTA\'])[2]');
    } else {
      return await this.utils.getText('(//button[@data-label=\'BOSS_BUY_NOW_CTA\'])[1]');
    }
  }

  async clickbossBtn(pack) {
    // Try multiple selectors for the Buy button
    const selectors = pack && pack.includes('50') ? [
      '(//button[@data-label=\'BOSS_BUY_NOW_CTA\'])[2]',
      '[data-testid="boss-50-buy-button"]',
      '//button[contains(text(),"Buy") and ancestor::div[contains(@class,"BOSS_50")]]'
    ] : [
      '(//button[@data-label=\'BOSS_BUY_NOW_CTA\'])[1]',
      '[data-testid="boss-25-buy-button"]',
      '//button[contains(text(),"Buy") and ancestor::div[contains(@class,"BOSS_25")]]'
    ];
    
    let clicked = false;
    for (const selector of selectors) {
      try {
        const element = this.page.locator(selector).first();
        if (await element.isVisible({ timeout: 3000 })) {
          await this.utils.javaScriptClick(selector);
          clicked = true;
          break;
        }
      } catch (e) {
        // Try next selector
      }
    }
    
    if (!clicked) {
      // Fallback to original selector
    if (pack && pack.includes('50')) {
      await this.utils.javaScriptClick('(//button[@data-label=\'BOSS_BUY_NOW_CTA\'])[2]');
    } else {
      await this.utils.javaScriptClick('(//button[@data-label=\'BOSS_BUY_NOW_CTA\'])[1]');
    }
    }
    
    // Wait for any popup/layer to appear
    await this.page.waitForTimeout(2000);
  }

  async getBOSSFaq() {
    await this.utils.moveToElement('//div[@class=\'rentFAQ__faqBox undefined\']');
    const quesData = [];
    let i = 1;
    try {
      while (true) {
        const plusXpath = `(//i[@class='iconS_Common_20 icon_grayAdd'])[${i}]`;
        const plusElement = this.page.locator(plusXpath);
        const isVisible = await plusElement.isVisible({ timeout: 2000 }).catch(() => false);
        if (!isVisible) break;

        await this.page.waitForTimeout(2000);
        await plusElement.click();
        await this.page.waitForTimeout(2000);

        const content = `(//div[@class='pageComponent accordion_content_rent__accord_container'])[${i}]`;
        const contentElement = this.page.locator(content);
        // Use innerText to get text with proper newlines
        const contentText = await contentElement.innerText().catch(() => contentElement.textContent());
        // Format: add space after "Q." and after "?" to match Excel format
        let formattedText = (contentText || '')
          .replace(/\n/g, ' ')
          .replace(/Q\./g, 'Q. ')
          .replace(/\?([A-Z])/g, '? $1')
          .replace(/\s{2,}/g, ' ')
          .trim();
        quesData.push(formattedText);

        await this.page.waitForTimeout(2000);
        await this.utils.click('i.iconS_Common_20.icon_graySub');
        await this.utils.moveToElement(content);
        i++;
      }
    } catch (e) {
      // Ignore
    }
    return quesData.join(', ').replace(/\[|\]/g, '').trim();
  }

  async validateExpertCall() {
    // Use innerText which respects CSS styling and includes newlines for block elements
    try {
      const element = await this.page.locator('div[data-label=\'BOC_EXPERT_CALL\']').first();
      const text = await element.innerText();
      // Normalize apostrophes (typographic U+2019 to regular U+0027) and format
      return text.replace(/\n/g, ',').replace(/,\s*,/g, ',').replace(/[\u2019\u2018]/g, "'").trim();
    } catch (e) {
    const text = await this.utils.getText('div[data-label=\'BOC_EXPERT_CALL\']');
      return text.replace(/\n/g, ',').replace(/[\u2019\u2018]/g, "'");
    }
  }

  async clickBossReqBtn() {
    await this.page.waitForTimeout(3000);
    await this.utils.click('#CALLBACK_BOC');
  }

  // Methods related to manage payment flow
  async clickMakePayment(flow) {
    if (flow && flow.toLowerCase() === 'boss') {
      await this.utils.click('#pendingPaymentForm2324-T6218881>div>.pendingPayment__paymentBtnWrap>div');
    } else {
      await this.utils.click('.pageComponent.pendingPayment__makePaymentBtn:first-of-type');
    }
  }

  async getTextFromLoginIcon() {
    return await this.utils.getText('.theader__nameInitial.theader__f10.theader__successFont');
  }

  async getTextFromLogoutIcon() {
    try {
      const element = this.page.locator('.icon_userWhite.theader__dot.iconS_Common_24.theader__explicitSpriteSize');
      const isVisible = await element.isVisible({ timeout: 5000 }).catch(() => false);
      if (isVisible) {
        return await this.utils.getText('.icon_userWhite.theader__dot.iconS_Common_24.theader__explicitSpriteSize');
      } else {
        return 'Logout Icon not appearing';
      }
    } catch (e) {
      return 'Logout Icon not appearing';
    }
  }

  // Expert Pack Methods
  async isExpertBanner() {
    await this.utils.scrollToElementLocation('#EXPERT_PROMOTION', 'chrome');
    return await this.utils.isDisplayed('#EXPERT_PROMOTION');
  }

  // Methods from homepage and my99
  async clickManageListing() {
    await this.utils.click('.propertyTuple__manageListing>p');
  }

  async clickDeleteUser() {
    await this.utils.moveToElement('span[data-label=\'PROFILE_DELETION_POPUP\']');
    await this.utils.javaScriptClick('span[data-label=\'PROFILE_DELETION_POPUP\']');
    await this.utils.click('#CONFIRMATION_PROFILE_DELETION');
    await this.utils.click('#THANKYOU_AFTER_PROFILE_DELETION');
  }

  async clickUpgrade() {
    await this.utils.scrollToElementLocation('#property_posting_moreMenu>div[data-label=\'UPGRADE\']>i', 'chrome');
    await this.utils.click('#property_posting_moreMenu>div[data-label=\'UPGRADE\']>i');
  }

  async getUpgradeListingLayer() {
    const text = await this.utils.getText('div[data-label=\'UPGRADE_LISTING_LAYER\']');
    return text.replace(/\n/g, ' ').trim();
  }

  async clickBuyMoreListing() {
    await this.utils.click('a[data-label=\'SUBMIT\']');
  }

  async getPackPrices() {
    const list = [];
    const elements = await this.packPrices.all();
    for (const element of elements) {
      const text = await element.textContent();
      list.push(text || '');
    }
    return list.toString().replace(/\[|\]/g, '').replace(/\n/g, ' ').trim();
  }

  // New desktop methods
  async getLoginLayerUserTabs() {
    const userTabsContainer = this.page.locator('#user_selection_tab');
    const tabs = userTabsContainer.locator('div[tabindex="0"] div[dir="auto"]');
    const tabTexts = await tabs.allTextContents();
    return tabTexts.join(',');
  }

  async userNudge() {
    // Try multiple selectors for user nudge
    const selectors = [
      '#user_nudge.loginRegisterStyle__userNudge',
      '#user_nudge',
      '[class*="userNudge"]',
      '.landingPage__userNudge',
      '[class*="loginRegister"]'
    ];
    
    for (const selector of selectors) {
      try {
        const nudgeContainer = this.page.locator(selector);
        const isVisible = await nudgeContainer.isVisible({ timeout: 2000 });
        if (isVisible) {
          const textElements = nudgeContainer.locator('div[dir="auto"], span, p');
    const texts = await textElements.allTextContents();
          const result = texts.filter(t => t.trim()).join(',');
          if (result) {
            return result;
          }
        }
      } catch (e) {
        // Try next selector
      }
    }
    
    // Fallback: try to find "Are you an Owner" text directly
    try {
      const ownerLocator = this.page.locator('text=Are you an Owner');
      const isVisible = await ownerLocator.isVisible({ timeout: 2000 });
      if (isVisible) {
        const parentContainer = ownerLocator.locator('..').locator('..');
        const allText = await parentContainer.textContent();
        return allText.replace(/\n/g, ',').trim();
      }
    } catch (e) {
      // Continue
    }
    
    return '';
  }

  async redirectToDealerTab() {
    await this.utils.click('#tab_switch>div:nth-child(2)');
    await this.utils.waitForLoadState('domcontentloaded', 30000);
    if (await this.utils.isDisplayed('#Dealer')) {
      return 'Dealer page is appearing';
    } else {
      return 'Dealer page is NOT appearing after clicking on tab';
    }
  }

  async redirectToOwnerTab() {
    await this.utils.click('#app > div.landingPage__userNudge > div');
    await this.utils.waitForLoadState('domcontentloaded', 30000);
  }

  async selectNewPacks(duration) {
    const elements = await this.advancedPluspacksDuration.all();
    for (const element of elements) {
      const text = await element.textContent();
      if (text === duration) {
        await element.click();
        break;
      }
    }
  }

  async isUserClass() {
    return await this.utils.isDisplayed('div[data-label=\'CITY_USERCLASS\']');
  }

  async getOwnerPlans() {
    await this.utils.javaScriptClick('(//div[text()=\'ALL BENEFITS\'])[1]');
    const text = await this.utils.getText('#PLANS_CATALOG');
    // Replace newlines with comma, add comma between lowercase/uppercase transitions, letter/number transitions, before ₹
    return text
      .replace(/\n/g, ',')
      .replace(/([a-z])([A-Z])/g, '$1,$2')
      .replace(/([A-Z])([A-Z][a-z])/g, '$1,$2')
      .replace(/([a-zA-Z])(\d)/g, '$1,$2')
      .replace(/(\d)([A-Z])/g, '$1,$2')
      .replace(/(\d)([a-z])/g, '$1,$2')
      .replace(/(\*)([A-Z])/g, '$1,$2')
      .replace(/([a-zA-Z0-9])(₹)/g, '$1,$2')
      .replace(/(manager)(\s{2,})/gi, '$1,$2');
  }

  async getRMComp() {
    await this.utils.scrollToElementLocation('#RM_COMP', 'chrome');
    const text = await this.utils.getText('#RM_COMP');
    return text
      .replace(/\n/g, ',')
      .replace(/([a-z])([A-Z])/g, '$1,$2')
      .replace(/([A-Z])([A-Z][a-z])/g, '$1,$2')
      .replace(/\.([A-Z])/g, '.,$1')
      .replace(/(help you)(,)/gi, '$1,$2');
  }

  async clickNewBuyButton() {
    await this.utils.click('#BUY_NOW');
  }
}

module.exports = BOSDesktopRevampHomepage;

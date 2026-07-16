const { expect } = require('@playwright/test');
const { CommonActions } = require('../../utils/CommonActions.js');
const { config } = require('../../utils/config.js');
const { WaitUtils } = require('../../utils/waitUtils.js');

class AllResponsesPage {
    constructor(page) {
        this.page = page;
        this.actions = new CommonActions(page);
        this.waitUtils = new WaitUtils(page);

        // Generic locators with placeholders
        this.txt_generic = "//span[text()='${txt}']";
        this.Link_generic = "(//div[@class='component__responceTupple'])[${txt}]//a[@class='component__activefilter']";
        this.email_generic = "(//div[@class='component__responceTupple'])[${txt}]//span[@id='emailVerificationStatus']";
        this.mobile_generic = "(//div[@class='component__responceTupple'])[${txt}]//span[@id='phoneVerificationStatus']";
        this.name_generic = "(//div[@id='identity'])[${txt}]";
        this.reportAsBrokerLink_generic = "(//div[@id='reportBroker'])[${txt}]";

        // List locators
        this.section_allocation = page.locator("//div[@class='component__responceTupple']");
        this.reportAsBrokerLinkEle = page.locator("#reportBroker a");
        this.EmailIDonResponse = page.locator("//span[@id=\"emailVerificationStatus\"]");
        this.PhoneNumberonResponse = page.locator("//span[@id=\"phoneVerificationStatus\"]");
        this.RawBtnOn_downloadPopup = page.locator("//span[text()=' Download Raw File']");
        this.UserBehaviourText_OnUserBehaviourPopup = page.locator("//h1[text()='User Behaviour']");
        this.HeadlinePresentOnPopup = page.locator("//h5[text()=' Report as Broker']");

        // Single element locators
        this.brokerReportedEl = page.locator(".//div[text()=' Broker Reported']");
        this.allResponses = page.locator("//li[@id='0']");
        this.allRespondents = page.locator("//li[@id='6']");
        this.emailRemovalBanner = page.locator("//div[@class='optionalEmail__emailOptionalWrapp']");
        this.okGotIt = page.locator("//span[contains(text(),'Okay, got it')]");
        this.downloadBtn = page.locator("//div[@id='downldResponse']/span");
        this.downloadPopup = page.locator("//div[@class='component__downldLayer']");
        this.downloadRawFileBtn = page.locator("//span[text()=' Download Raw File']");
        this.downloadResponsesBtn = page.locator("//span[text()=' Download Responses']");
        this.noteonDownloadPopup = page.locator("//*[contains(text(),'Please note that report will have responses')]");
        this.crossBtn_OnDownloadpopup = page.locator("//div[@class='component__icon_cross']");
        this.nameEle = page.locator("//div[@id='identity']");
        this.startIcons = page.locator("//i[@class='component__icon component__iconStar ']");
        this.viewBehaviourEle = page.locator("//a[text()='View Behaviour']");
        this.listingStatusEle = page.locator("//div[@id='campaignLabel']");
        this.interestedInEle = page.locator("(//td[@class=\"component__vAlignTop\"])[1]");
        this.downArrowonResponse = page.locator("(//i[@class=\"iconS_Common_24 icon_blueDownArrow \"])[1]");
        this.PlanningToBuyWithin = page.locator("//tr[@id='questionnaire']");
        this.focusAreaEle = page.locator("//td[@id='focusArea']");
        this.activityDetailsEle = page.locator("//td[@id='activityDetails']");
        this.emailidEle = page.locator("//span[@id='emailVerificationStatus']");
        this.phoneNoEle = page.locator("//span[@id='phoneVerificationStatus']");
        this.userBehaviourPopup = page.locator("//h1[text()='User Behaviour']");
        this.emailIdUserBehaviourPopup = page.locator("(//div[@class='component__userBehDetail']//span)[1]");
        this.mobileNoUserBehaviourPopup = page.locator("(//div[@class='component__userBehDetail']//span)[2]");
        this.CrossViewBehavioutPopup = page.locator("//div[@class=\"component__mw_heading_wrap\"]/div");
        this.crossIcon_OnUserBehaviourPopup = page.locator("//h1[text()='User Behaviour']/following-sibling::div/div");
        this.updateStatusLink = page.locator("//td[@id='updateStatus']//span[3]");
        this.loadingIcon = page.locator("//img[@alt='loader']");
        this.suggestionPopupCrossBtn = page.locator(".component__hideGuide");
        this.changeStatusTo = page.locator(".component__changeStatus select");
        this.changeStatusBtn = page.locator(".component__bluebutton");
        this.changeStatusSuccessPopup = page.locator(".component__overFlowClass");
        this.ContinueBtn = page.locator(".component__bluebutton");
        this.Status = page.locator("//span[contains(text(),'Update Status')]//parent::div//span[2]");
        this.Headline1 = page.locator("//h5[text()=' Report as Broker']");
        this.Headline2 = page.locator("//p[contains(@class,'component__txt_aling_center component_')]");
        this.confirmBtn = page.locator("//span[@data-label='CONFIRMED_AS_A_DEALER']");
        this.cancelBtn = page.locator("//span[@data-label='CANCEL_AS_A_DEALER_LAYER']");
        this.reportedLinkToBeClicked = page.locator("(//a[text()=' Report as Broker'])[1]");
        this.updateStatusSelect = page.locator("select[name='status']");
        this.msgBoxEle = page.locator(".component__textMsg");
        this.dateInput = page.locator("input[name='remindDate']");
        this.startdateInput = page.locator("input[name='startDate']");
        this.enddateInput = page.locator("input[name='endDate']");
        this.emailRplyEle = page.locator("//h5[text()='Email Reply Sent']");
        this.BOSS_PopUp = page.locator("//div[@id=\"BOC_PRICING_LAYER_FROM_EOI\"]");
        this.DoNotwantBOSS_popup = page.locator("//span[@data-sstheme=\"CLOSE_BOC_PRICING_LAYER_BUTTON_SPAN\"]");
        this.ExpertRecomendationBanner = page.locator("//div[@class=\"ExpertRecommand__recommHeader\"]");
        this.CrossButtonofExpertRecomendationBanner = page.locator("//div[@class=\"premiumPopupHoc__crossBg pageComponent\"]");
        this.NOResponseScreen = page.locator("//div[@class=\"fslBooking__noResult\"]");
    }

    // Navigation methods
    async navigateAllResponsesPage() {
        try {
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot navigate');
                return;
            }

            await this.page.goto('https://www.99acres.com/my99acres/all_responses/ALL', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });

            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to All Responses page: ' + error.message);
            throw error;
        }
    }

    async navigateAllListingsResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.page.goto('https://www.99acres.com/my99acres/all_responses/LP', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to All Listings Responses page: ' + error.message);
            throw error;
        }
    }

    async navigateBasicListingsResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.page.goto('https://www.99acres.com/my99acres/all_responses/LP-B', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to Basic Listings Responses page: ' + error.message);
            throw error;
        }
    }

    async navigatePlainListingsResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.page.goto('https://www.99acres.com/my99acres/all_responses/LP-F', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to Plain Listings Responses page: ' + error.message);
            throw error;
        }
    }

    async navigatePlatinumListingsResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.page.goto('https://www.99acres.com/my99acres/all_responses/LP-P', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to Platinum Listings Responses page: ' + error.message);
            throw error;
        }
    }

    async navigatePremiumListingsResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.page.goto('https://www.99acres.com/my99acres/all_responses/LP-R', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to Premium Listings Responses page: ' + error.message);
            throw error;
        }
    }

    async navigateInfinityListingsResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.page.goto('https://www.99acres.com/my99acres/all_responses/LP-I', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to Infinity Listings Responses page: ' + error.message);
            throw error;
        }
    }

    async navigateAiListingsResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.page.goto('https://www.99acres.com/my99acres/all_responses/LP-T', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to AI Listings Responses page: ' + error.message);
            throw error;
        }
    }

    async navigateAllProductsResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.page.goto('https://www.99acres.com/my99acres/all_responses/', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to All Products Responses page: ' + error.message);
            throw error;
        }
    }

    async navigateSuperCampaignResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.dismissPopups();
            await this.page.goto('http://99acres.com/my99acres/all_responses/CMT', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to Super Campaign Responses page: ' + error.message);
            throw error;
        }
    }

    async navigateBBCResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.dismissPopups();
            await this.page.goto('http://99acres.com/my99acres/all_responses/BBC', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to BBC Responses page: ' + error.message);
            throw error;
        }
    }

    async navigateSABResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.dismissPopups();
            await this.page.goto('http://99acres.com/my99acres/all_responses/SAB', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to SAB Responses page: ' + error.message);
            throw error;
        }
    }

    async navigateNPFPPGResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.dismissPopups();
            await this.page.goto('http://99acres.com/my99acres/all_responses/ALLNP', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to NPFPPG Responses page: ' + error.message);
            throw error;
        }
    }

    async navigateEmailersResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.dismissPopups();
            await this.page.goto('http://99acres.com/my99acres/all_responses/MM', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to Emailers Responses page: ' + error.message);
            throw error;
        }
    }

    async navigateOmniAdsResponsesPage() {
        try {
            if (this.page.isClosed()) return;
            await this.dismissPopups();
            await this.page.goto('http://99acres.com/my99acres/all_responses/OA', { 
                waitUntil: 'domcontentloaded', 
                timeout: config.navigationTimeout 
            });
            await this.dismissPopups();
        } catch (error) {
            console.log('Error navigating to OmniAds Responses page: ' + error.message);
            throw error;
        }
    }

    // Helper method to convert date format from MM/DD/YYYY to YYYY-MM-DD
    convertDateFormat(dateString) {
        try {
            // If already in YYYY-MM-DD format, return as is
            if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
                return dateString;
            }
            
            // Parse MM/DD/YYYY format
            const parts = dateString.split('/');
            if (parts.length === 3) {
                const month = parts[0].padStart(2, '0');
                const day = parts[1].padStart(2, '0');
                const year = parts[2];
                return `${year}-${month}-${day}`;
            }
            
            // If parsing fails, try to parse as Date object
            const date = new Date(dateString);
            if (!isNaN(date.getTime())) {
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const day = String(date.getDate()).padStart(2, '0');
                return `${year}-${month}-${day}`;
            }
            
            return dateString; // Return original if all parsing fails
        } catch (error) {
            console.log('Error converting date format: ' + error.message);
            return dateString;
        }
    }

    // Helper method to dismiss popups
    async dismissPopups() {
        try {
            if (this.page.isClosed()) return;

            // Dismiss email removal banner
            try {
                const emailBannerVisible = await this.emailRemovalBanner.isVisible({ timeout: config.overlayDismissTimeout });
                if (emailBannerVisible) {
                    await this.okGotIt.click({ timeout: config.overlayClickTimeout });
                    await new Promise(resolve => setTimeout(resolve, config.overlayDismissTimeout));
                }
            } catch (e) {
                // Banner not present, continue
            }

            // Dismiss BOSS popup
            try {
                const bossPopupVisible = await this.BOSS_PopUp.isVisible({ timeout: config.overlayDismissTimeout });
                if (bossPopupVisible) {
                    await this.DoNotwantBOSS_popup.click({ timeout: config.overlayClickTimeout });
                    await new Promise(resolve => setTimeout(resolve, config.overlayDismissTimeout));
                }
            } catch (e) {
                // Popup not present, continue
            }

            // Dismiss Expert Recommendation Banner
            try {
                const expertBannerVisible = await this.ExpertRecomendationBanner.isVisible({ timeout: config.overlayDismissTimeout });
                if (expertBannerVisible) {
                    await this.CrossButtonofExpertRecomendationBanner.click({ timeout: config.overlayClickTimeout });
                    await new Promise(resolve => setTimeout(resolve, config.overlayDismissTimeout));
                }
            } catch (e) {
                // Banner not present, continue
            }
        } catch (error) {
            console.log('Error dismissing popups: ' + error.message);
            // Don't throw - continue execution
        }
    }

    // Verification methods
    async verifyTextAndCount() {
        try {
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot verify text and count');
                return false;
            }

            // Wait for elements to be visible
            await this.allResponses.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout }).catch(() => {
                console.log('All Responses element not found');
            });

            if (this.page.isClosed()) {
                console.log('Page was closed during wait');
                return false;
            }

            const allResponsesText = await this.allResponses.textContent();
            console.log('All Responses text: ' + allResponsesText);

            const actualResponsestext = allResponsesText.substring(0, 13);
            const actualResponsesCount = allResponsesText.substring(14, allResponsesText.length).replace(')', '');

            console.log('All Responses text: ' + actualResponsestext);
            console.log('All Responses count: ' + actualResponsesCount);

            if (this.page.isClosed()) {
                console.log('Page was closed after getting responses text');
                return false;
            }

            await this.allRespondents.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout }).catch(() => {
                console.log('All Respondents element not found');
            });

            if (this.page.isClosed()) {
                console.log('Page was closed during wait for respondents');
                return false;
            }

            const allRespondentsText = await this.allRespondents.textContent();
            console.log('All Respondents text: ' + allRespondentsText);

            const actualRespondentstext = allRespondentsText.substring(0, 15);
            const actualRespondentsCount = allRespondentsText.substring(17, allRespondentsText.length).replace(')', '');

            console.log('All Respondents text: ' + actualRespondentstext);
            console.log('All Respondents count: ' + actualRespondentsCount);

            expect(actualResponsestext).toBe('All Responses');
            expect(actualRespondentstext).toBe('All Respondents');

            const ResponsesNum = parseInt(actualResponsesCount);
            const RespondentsNum = parseInt(actualRespondentsCount);

            console.log('Responses: ' + ResponsesNum + ' | Respondents: ' + RespondentsNum);

            return (ResponsesNum === RespondentsNum) || ResponsesNum > RespondentsNum;
        } catch (error) {
            console.log('Error in verifyTextAndCount: ' + error.message);
            return false;
        }
    }

    async clickAndVerifyDownloadPopup() {
        try {
            if (this.page.isClosed()) return;

            await this.downloadBtn.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
            await this.downloadBtn.click();
            await new Promise(resolve => setTimeout(resolve, config.actionDelay));

            const popupVisible = await this.downloadPopup.isVisible({ timeout: config.elementVisibilityTimeout });
            const crossBtnVisible = await this.crossBtn_OnDownloadpopup.isVisible({ timeout: config.elementVisibilityTimeout });

            return popupVisible && crossBtnVisible;
        } catch (error) {
            console.log('Error in clickAndVerifyDownloadPopup: ' + error.message);
            return false;
        }
    }

    async verifyElementOnDownloadPopup(startDate, endDate) {
        try {
            if (this.page.isClosed()) return;

            await this.downloadRawFileBtn.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
            const rawFileText = await this.downloadRawFileBtn.textContent();
            expect(rawFileText).toContain('Download Raw File');

            await this.downloadResponsesBtn.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
            const responsesText = await this.downloadResponsesBtn.textContent();
            expect(responsesText).toContain('Download Responses');

            await this.noteonDownloadPopup.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
            const noteText = await this.noteonDownloadPopup.textContent();
            expect(noteText).toContain('Please note that report will have responses');

            if (startDate) {
                // Convert date format from MM/DD/YYYY to YYYY-MM-DD for HTML date input
                const formattedStartDate = this.convertDateFormat(startDate);
                await this.startdateInput.fill(formattedStartDate);
            }

            if (endDate) {
                // Convert date format from MM/DD/YYYY to YYYY-MM-DD for HTML date input
                const formattedEndDate = this.convertDateFormat(endDate);
                await this.enddateInput.fill(formattedEndDate);
            }

            await this.downloadRawFileBtn.click();
            await new Promise(resolve => setTimeout(resolve, config.actionDelay));
        } catch (error) {
            console.log('Error in verifyElementOnDownloadPopup: ' + error.message);
            throw error;
        }
    }

    async verifyDownload_PopupDisappears() {
        try {
            if (this.page.isClosed()) return false;

            await this.crossBtn_OnDownloadpopup.click();
            await new Promise(resolve => setTimeout(resolve, config.actionDelay));

            const elements = await this.RawBtnOn_downloadPopup.count();
            return elements === 0;
        } catch (error) {
            console.log('Error in verifyDownload_PopupDisappears: ' + error.message);
            return false;
        }
    }

    async verifyName() {
        try {
            if (this.page.isClosed()) return false;

            // Use .first() to handle multiple elements with same id
            const nameOnPage = await this.nameEle.first().textContent();
            console.log('Complete Name with Tag: ' + nameOnPage);

            const arr = nameOnPage.split(/\s/);
            const nameTagOnResponsePage = arr[arr.length - 1].replace('(', '').replace(')', '');

            console.log('Name Tag: ' + nameTagOnResponsePage);

            return nameTagOnResponsePage === 'Individual' || nameTagOnResponsePage === 'Dealer';
        } catch (error) {
            console.log('Error in verifyName: ' + error.message);
            return false;
        }
    }

    async verifyListingStatus() {
        try {
            if (this.page.isClosed()) return false;

            const listingStatus = await this.listingStatusEle.textContent();
            console.log('Listing status with ID: ' + listingStatus);

            const arr = listingStatus.split(/\s/);
            const lisStatus = arr[arr.length - 1];

            return lisStatus === 'Active' || lisStatus === 'Deleted' || lisStatus === 'Expired';
        } catch (error) {
            console.log('Error in verifyListingStatus: ' + error.message);
            return false;
        }
    }

    async interestedInOption() {
        try {
            if (this.page.isClosed()) return false;

            const downArrowVisible = await this.downArrowonResponse.isVisible({ timeout: config.elementVisibilityTimeout });
            if (downArrowVisible) {
                await this.downArrowonResponse.click();
                await new Promise(resolve => setTimeout(resolve, config.actionDelay));
            }

            const str = await this.interestedInEle.textContent();
            console.log('Interested in: ' + str);

            const actualInterestedInString = str.substring(0, 13);
            console.log('Actual Interested in String: ' + actualInterestedInString);

            return actualInterestedInString === 'Interested in: NA';
        } catch (error) {
            console.log('Error in interestedInOption: ' + error.message);
            return false;
        }
    }

    async planningToBuyWithin() {
        try {
            if (this.page.isClosed()) return false;

            const str = await this.PlanningToBuyWithin.textContent();
            console.log('Planning to Buy within text: ' + str);

            const actualPlanningToBuyWithinString = str.substring(0, 56);
            console.log('Actual Planning to Buy within String: ' + actualPlanningToBuyWithinString);

            return actualPlanningToBuyWithinString === 'Planning to Buy within: NA Interested in Site Visit?: NA';
        } catch (error) {
            console.log('Error in planningToBuyWithin: ' + error.message);
            return false;
        }
    }

    async focusAreaOption() {
        try {
            if (this.page.isClosed()) return false;

            const str = await this.focusAreaEle.textContent();
            return str.includes('Focus Area');
        } catch (error) {
            console.log('Error in focusAreaOption: ' + error.message);
            return false;
        }
    }

    async activityDetailsOption() {
        try {
            if (this.page.isClosed()) return false;

            const str = await this.activityDetailsEle.textContent();
            return str.includes('Activity Details');
        } catch (error) {
            console.log('Error in activityDetailsOption: ' + error.message);
            return false;
        }
    }

    async checkEmailAndMobileNo() {
        try {
            if (this.page.isClosed()) return;

            const listCount = await this.section_allocation.count();
            console.log('List Size: ' + listCount);

            for (let i = 1; i <= listCount; i++) {
                const index = String(i);
                const emailLocator = this.page.locator(this.email_generic.replace('${txt}', index));
                const mobileLocator = this.page.locator(this.mobile_generic.replace('${txt}', index));

                try {
                    const emailText = await emailLocator.textContent({ timeout: config.elementVisibilityTimeout });
                    console.log('Email id on Page: ' + emailText);
                } catch (e) {
                    console.log('Could not get email at index ' + index);
                }

                try {
                    const mobileText = await mobileLocator.textContent({ timeout: config.elementVisibilityTimeout });
                    console.log('Mobile Number on Page: ' + mobileText);
                } catch (e) {
                    console.log('Could not get mobile at index ' + index);
                }
            }
        } catch (error) {
            console.log('Error in checkEmailAndMobileNo: ' + error.message);
        }
    }

    async verifyAndCloseViewBehaviourPopup() {
        try {
            if (this.page.isClosed()) return false;

            // Dismiss any overlays first
            await this.dismissPopups();

            // Check if view behaviour link exists
            const viewBehaviourVisible = await this.viewBehaviourEle.isVisible({ timeout: config.elementVisibilityTimeout }).catch(() => false);
            if (!viewBehaviourVisible) {
                console.log('View Behaviour link not found, skipping popup verification');
                return false;
            }

            await this.viewBehaviourEle.click();
            await new Promise(resolve => setTimeout(resolve, config.actionDelay));

            if (this.page.isClosed()) return false;

            await this.checkEmailAndMobileNo();

            if (this.page.isClosed()) return false;

            const crossIconVisible = await this.crossIcon_OnUserBehaviourPopup.isVisible({ timeout: config.elementVisibilityTimeout }).catch(() => false);
            if (crossIconVisible) {
                await this.crossIcon_OnUserBehaviourPopup.click();
                await new Promise(resolve => setTimeout(resolve, config.actionDelay * 2));

                if (!this.page.isClosed()) {
                    const elements = await this.UserBehaviourText_OnUserBehaviourPopup.count();
                    return elements === 0;
                }
            }

            return false;
        } catch (error) {
            console.log('Error in verifyAndCloseViewBehaviourPopup: ' + error.message);
            return false;
        }
    }

    async waitForLoaderIconToDisappear() {
        try {
            if (this.page.isClosed()) return;

            let attempts = 0;
            const maxAttempts = 30;

            while (attempts < maxAttempts) {
                try {
                    const isVisible = await this.loadingIcon.isVisible({ timeout: config.overlayDismissTimeout });
                    if (!isVisible) {
                        break;
                    }
                    await new Promise(resolve => setTimeout(resolve, config.overlayDismissTimeout));
                    attempts++;
                } catch (e) {
                    // Element not found or stale, assume it's gone
                    break;
                }
            }
        } catch (error) {
            console.log('Error in waitForLoaderIconToDisappear: ' + error.message);
        }
    }

    async selectStatus() {
        try {
            if (this.page.isClosed()) return null;

            const updateStatusVisible = await this.updateStatusLink.isVisible({ timeout: config.elementVisibilityTimeout });
            if (updateStatusVisible) {
                await this.updateStatusLink.click();
            }

            await this.waitForLoaderIconToDisappear();

            await this.updateStatusSelect.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
            const options = await this.updateStatusSelect.locator('option').all();

            if (options.length > 1) {
                const randomIndex = Math.floor(Math.random() * (options.length - 1)) + 1;
                const value = await options[randomIndex].getAttribute('value');
                await this.updateStatusSelect.selectOption({ value });
                const selectedText = await options[randomIndex].textContent();
                return selectedText.trim();
            }

            return null;
        } catch (error) {
            console.log('Error in selectStatus: ' + error.message);
            return null;
        }
    }

    async fillDescription() {
        try {
            if (this.page.isClosed()) return null;

            await this.msgBoxEle.fill('Status updated by automation!');
            await this.changeStatusBtn.click();
            await new Promise(resolve => setTimeout(resolve, config.actionDelay));
            await this.ContinueBtn.click();
            await new Promise(resolve => setTimeout(resolve, config.actionDelay));

            const statusIs = await this.Status.textContent();
            return statusIs.trim();
        } catch (error) {
            console.log('Error in fillDescription: ' + error.message);
            return null;
        }
    }

    async checkStatusAndFillRemindDate(selectedStatus) {
        try {
            if (this.page.isClosed()) return;

            const statusUpper = selectedStatus.toUpperCase();
            if (statusUpper === 'FOLLOW UP' || statusUpper === 'SITE VISIT') {
                const date = new Date().toLocaleDateString('en-US', { 
                    month: '2-digit', 
                    day: '2-digit', 
                    year: 'numeric' 
                });
                await this.dateInput.fill(date);
            }
        } catch (error) {
            console.log('Error in checkStatusAndFillRemindDate: ' + error.message);
        }
    }

    async clickOnReportAsBrokerLink() {
        try {
            if (this.page.isClosed()) return;

            // Dismiss any overlays first
            await this.dismissPopups();

            // Check if the link exists and is visible
            const linkVisible = await this.reportedLinkToBeClicked.isVisible({ timeout: config.elementVisibilityTimeout }).catch(() => false);
            
            if (!linkVisible) {
                // Try alternative locator
                const altLink = this.page.locator("//a[contains(text(),'Report as Broker')]").first();
                const altVisible = await altLink.isVisible({ timeout: config.elementVisibilityTimeout }).catch(() => false);
                
                if (altVisible) {
                    await altLink.click();
                    return;
                } else {
                    throw new Error('Report as Broker link not found or not visible');
                }
            }

            await this.reportedLinkToBeClicked.click();
        } catch (error) {
            console.log('Error in clickOnReportAsBrokerLink: ' + error.message);
            throw error;
        }
    }

    async clickOnDownArrowonResponse() {
        try {
            if (this.page.isClosed()) return;

            // Dismiss any overlays first
            await this.dismissPopups();
            
            await this.downArrowonResponse.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
            
            // Try standard click first
            try {
                await this.downArrowonResponse.click({ timeout: config.elementVisibilityTimeout });
            } catch (clickErr) {
                // If standard click fails, try force click
                console.log('Standard click failed, trying force click: ' + clickErr.message);
                try {
                    await this.downArrowonResponse.click({ force: true, timeout: config.elementVisibilityTimeout });
                } catch (forceErr) {
                    console.log('Force click also failed: ' + forceErr.message);
                    // Try pressing Escape to dismiss any overlay
                    try {
                        await this.page.keyboard.press('Escape');
                        await new Promise(resolve => setTimeout(resolve, config.actionDelay));
                        await this.downArrowonResponse.click({ force: true, timeout: config.elementVisibilityTimeout });
                    } catch (escapeErr) {
                        throw clickErr;
                    }
                }
            }
        } catch (error) {
            console.log('Error in clickOnDownArrowonResponse: ' + error.message);
            throw error;
        }
    }

    async headlineOne(expectedMsg, fieldName) {
        try {
            if (this.page.isClosed()) return;

            const actualMsg = await this.Headline1.textContent();
            expect(actualMsg.trim()).toBe(expectedMsg);
            console.log(fieldName + ' verified: ' + actualMsg);
        } catch (error) {
            console.log('Error in headlineOne: ' + error.message);
            throw error;
        }
    }

    async headlineTwo(expectedMsg, fieldName) {
        try {
            if (this.page.isClosed()) return;

            const actualMsg = await this.Headline2.textContent();
            expect(actualMsg.trim()).toContain(expectedMsg);
            console.log(fieldName + ' verified: ' + actualMsg);
        } catch (error) {
            console.log('Error in headlineTwo: ' + error.message);
            throw error;
        }
    }

    async cancelBtn(expectedMsg, fieldName) {
        try {
            if (this.page.isClosed()) return;

            const actualMsg = await this.cancelBtn.textContent();
            expect(actualMsg.trim()).toBe(expectedMsg);
            console.log(fieldName + ' verified: ' + actualMsg);
        } catch (error) {
            console.log('Error in cancelBtn: ' + error.message);
            throw error;
        }
    }

    async confirmBtn(expectedMsg, fieldName) {
        try {
            if (this.page.isClosed()) return;

            const actualMsg = await this.confirmBtn.textContent();
            expect(actualMsg.trim()).toBe(expectedMsg);
            console.log(fieldName + ' verified: ' + actualMsg);
        } catch (error) {
            console.log('Error in confirmBtn: ' + error.message);
            throw error;
        }
    }

    async closeReportAsBrokerPopup() {
        try {
            if (this.page.isClosed()) return false;

            await this.cancelBtn.click();
            await new Promise(resolve => setTimeout(resolve, config.actionDelay * 2));

            const elements = await this.HeadlinePresentOnPopup.count();
            return elements === 0;
        } catch (error) {
            console.log('Error in closeReportAsBrokerPopup: ' + error.message);
            return false;
        }
    }

    async verifyReportAsBrokerFlow() {
        try {
            if (this.page.isClosed()) return;

            const listCount = await this.reportAsBrokerLinkEle.count();
            console.log('Report as Broker links count: ' + listCount);

            for (let i = 0; i < listCount; i++) {
                const index = String(i + 1);
                const link = this.reportAsBrokerLinkEle.nth(i);

                try {
                    const getBrokerTextbeforeClick = await link.textContent();
                    console.log('Before click: ' + getBrokerTextbeforeClick);

                    const emailLocator = this.page.locator(this.email_generic.replace('${txt}', index));
                    const getEmailbeforeClick = await emailLocator.textContent({ timeout: config.elementVisibilityTimeout });
                    console.log('Email before click: ' + getEmailbeforeClick);

                    if (getBrokerTextbeforeClick.trim() === 'Report as Broker') {
                        await this.reportedLinkToBeClicked.click();
                        await this.confirmBtn.click();
                        await this.ContinueBtn.click();
                        await new Promise(resolve => setTimeout(resolve, config.actionDelay * 2));
                        await this.page.reload();
                        await this.waitForLoaderIconToDisappear();

                        const getBrokerTextafterClick = await this.brokerReportedEl.textContent();
                        console.log('After click: ' + getBrokerTextafterClick);

                        if (getBrokerTextafterClick.trim() === 'Broker Reported') {
                            console.log('Report as Broker flow verified successfully');
                        }

                        break;
                    }
                } catch (e) {
                    console.log('Error processing link at index ' + index + ': ' + e.message);
                    continue;
                }
            }
        } catch (error) {
            console.log('Error in verifyReportAsBrokerFlow: ' + error.message);
        }
    }

    async emailReply() {
        try {
            if (this.page.isClosed()) return;

            const listCount = await this.reportAsBrokerLinkEle.count();
            console.log('Report as Broker links count: ' + listCount);

            for (let i = 0; i < listCount; i++) {
                const index = String(i + 1);
                const emailLocator = this.page.locator(this.email_generic.replace('${txt}', index));

                try {
                    const emailId = await emailLocator.textContent({ timeout: config.elementVisibilityTimeout });
                    console.log('Email ID: ' + emailId);

                    await emailLocator.click();
                    await this.waitForLoaderIconToDisappear();

                    await this.msgBoxEle.fill('Status updated by automation Script!!');
                    await this.changeStatusBtn.click();
                    await new Promise(resolve => setTimeout(resolve, config.actionDelay * 2));

                    const actualText = await this.emailRplyEle.textContent();
                    expect(actualText.trim()).toBe('Email Reply Sent');
                    console.log('Email Reply Sent verified');

                    await this.ContinueBtn.click();
                    break;
                } catch (e) {
                    console.log('Error processing email at index ' + index + ': ' + e.message);
                    continue;
                }
            }
        } catch (error) {
            console.log('Error in emailReply: ' + error.message);
        }
    }

    // Generic locator helper methods
    getGenericLinkLocator(index) {
        return this.page.locator(this.Link_generic.replace('${txt}', index));
    }

    getGenericEmailLocator(index) {
        return this.page.locator(this.email_generic.replace('${txt}', index));
    }

    getGenericMobileLocator(index) {
        return this.page.locator(this.mobile_generic.replace('${txt}', index));
    }

    getGenericNameLocator(index) {
        return this.page.locator(this.name_generic.replace('${txt}', index));
    }

    getGenericReportAsBrokerLocator(index) {
        return this.page.locator(this.reportAsBrokerLink_generic.replace('${txt}', index));
    }
}

module.exports = { AllResponsesPage };


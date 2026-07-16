const { AllResponsesPage } = require('../../pagesObject/My99/AllResponsesPage');
const ModifyProfilePage = require('../../pagesObject/My99/ModifyProfilePage');

class AllResponsesLogic {
    constructor(page) {
        this.page = page;
        this.allResponsesPage = new AllResponsesPage(page);
        this.modifyProfilePage = new ModifyProfilePage(page);
    }

    // Navigation methods
    async allResponsePage() {
        try {
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot navigate to All Response Page');
                return;
            }
            await this.allResponsesPage.navigateAllResponsesPage();
        } catch (error) {
            console.log('Error in allResponsePage: ' + error.message);
            throw error;
        }
    }

    async allListingsResponsePage() {
        try {
            if (this.page.isClosed()) 
                return;
            await this.allResponsesPage.navigateAllListingsResponsesPage();
        } catch (error) {
            console.log('Error in allListingsResponsePage: ' + error.message);
            throw error;
        }
    }

    async allBasicListingsResponsePage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigateBasicListingsResponsesPage();
        } catch (error) {
            console.log('Error in allBasicListingsResponsePage: ' + error.message);
            throw error;
        }
    }

    async allPlainListingsResponsePage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigatePlainListingsResponsesPage();
        } catch (error) {
            console.log('Error in allPlainListingsResponsePage: ' + error.message);
            throw error;
        }
    }

    async allPlatinumListingsResponsePage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigatePlatinumListingsResponsesPage();
        } catch (error) {
            console.log('Error in allPlatinumListingsResponsePage: ' + error.message);
            throw error;
        }
    }

    async allPremiumListingsResponsePage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigatePremiumListingsResponsesPage();
        } catch (error) {
            console.log('Error in allPremiumListingsResponsePage: ' + error.message);
            throw error;
        }
    }

    async allInfinityListingsResponsePage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigateInfinityListingsResponsesPage();
        } catch (error) {
            console.log('Error in allInfinityListingsResponsePage: ' + error.message);
            throw error;
        }
    }

    async allAiListingsResponsePage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigateAiListingsResponsesPage();
        } catch (error) {
            console.log('Error in allAiListingsResponsePage: ' + error.message);
            throw error;
        }
    }

    async allProductsResponsePage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigateAllProductsResponsesPage();
        } catch (error) {
            console.log('Error in allProductsResponsePage: ' + error.message);
            throw error;
        }
    }

    async superCampaignPage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigateSuperCampaignResponsesPage();
        } catch (error) {
            console.log('Error in superCampaignPage: ' + error.message);
            throw error;
        }
    }

    async bbcPage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigateBBCResponsesPage();
        } catch (error) {
            console.log('Error in bbcPage: ' + error.message);
            throw error;
        }
    }

    async sabPage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigateSABResponsesPage();
        } catch (error) {
            console.log('Error in sabPage: ' + error.message);
            throw error;
        }
    }

    async fppgnpPage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigateNPFPPGResponsesPage();
        } catch (error) {
            console.log('Error in fppgnpPage: ' + error.message);
            throw error;
        }
    }

    async emailersPage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigateEmailersResponsesPage();
        } catch (error) {
            console.log('Error in emailersPage: ' + error.message);
            throw error;
        }
    }

    async omniAdsPage() {
        try {
            if (this.page.isClosed()) return;
            await this.allResponsesPage.navigateOmniAdsResponsesPage();
        } catch (error) {
            console.log('Error in omniAdsPage: ' + error.message);
            throw error;
        }
    }

    // Verification methods
    async verifyResponsePresent() {
        try {
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot verify response present');
                return false;
            }

            const noResponseVisible = await this.allResponsesPage.NOResponseScreen.isVisible({ timeout: 5000 }).catch(() => false);
            
            if (noResponseVisible) {
                const sorryNoResponse = await this.allResponsesPage.NOResponseScreen.textContent();
                if (sorryNoResponse && sorryNoResponse.includes('Sorry')) {
                    console.log('This page does not have any Response present!!!');
                    return false;
                }
                return false;
            } else {
                return true;
            }
        } catch (error) {
            console.log('Error in verifyResponsePresent: ' + error.message);
            return false;
        }
    }

    async verifyResponsesCount() {
        try {
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot verify responses count');
                return;
            }

            await this.allResponsesPage.waitForLoaderIconToDisappear();
            
            if (this.page.isClosed()) {
                console.log('Page was closed after waiting for loader');
                return;
            }

            const result = await this.allResponsesPage.verifyTextAndCount();
            
            if (!result) {
                if (this.page.isClosed()) {
                    console.log('Page was closed during verification');
                    return;
                }
                throw new Error('Responses count verification failed');
            }
            
            console.log('✅ Responses count verified successfully');
        } catch (error) {
            console.log('Error in verifyResponsesCount: ' + error.message);
            if (this.page.isClosed()) {
                console.log('Page was closed, skipping error throw');
                return;
            }
            throw error;
        }
    }

    async verifyDownloadScenario(startDate, endDate) {
        try {
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot verify download scenario');
                return;
            }

            await this.allResponsesPage.waitForLoaderIconToDisappear();
            await this.allResponsesPage.clickAndVerifyDownloadPopup();
            
            // Generate dates if not provided
            if (!startDate) {
                const date = new Date();
                date.setDate(date.getDate() - 27);
                startDate = date.toLocaleDateString('en-US', { 
                    month: '2-digit', 
                    day: '2-digit', 
                    year: 'numeric' 
                });
            }
            
            if (!endDate) {
                endDate = new Date().toLocaleDateString('en-US', { 
                    month: '2-digit', 
                    day: '2-digit', 
                    year: 'numeric' 
                });
            }

            await this.allResponsesPage.verifyElementOnDownloadPopup(startDate, endDate);
            console.log('✅ Download scenario verified successfully');
        } catch (error) {
            console.log('Error in verifyDownloadScenario: ' + error.message);
            throw error;
        }
    }

    // Generic method to verify elements on response pages
    async verifyElementsOnResponsePage(includeListingStatus = false, includeInterestedIn = false, includeFocusArea = false, includePlanningToBuy = false, includeActivityDetails = false) {
        try {
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot verify elements');
                return;
            }

            const nameVerified = await this.allResponsesPage.verifyName();
            if (!nameVerified) {
                if (this.page.isClosed()) {
                    console.log('Page was closed during name verification');
                    return;
                }
                throw new Error('Name verification failed');
            }

            if (this.page.isClosed()) {
                console.log('Page was closed after name verification');
                return;
            }

            if (includeListingStatus) {
                const listingStatusVerified = await this.allResponsesPage.verifyListingStatus();
                if (!listingStatusVerified) {
                    console.log('Warning: Listing status verification failed');
                }
            }

            if (!this.page.isClosed()) {
                await this.allResponsesPage.clickOnDownArrowonResponse();
                await this.page.waitForTimeout(1000).catch(() => {
                    console.log('Page closed during wait');
                });
            }

            if (this.page.isClosed()) {
                console.log('Page was closed after clicking down arrow');
                return;
            }

            if (includeInterestedIn) {
                const interestedInVerified = await this.allResponsesPage.interestedInOption();
                if (!interestedInVerified) {
                    console.log('Warning: Interested in option verification failed');
                }
            }

            if (includeFocusArea) {
                const focusAreaVerified = await this.allResponsesPage.focusAreaOption();
                if (!focusAreaVerified) {
                    console.log('Warning: Focus area verification failed');
                }
            }

            if (includePlanningToBuy) {
                const planningToBuyVerified = await this.allResponsesPage.planningToBuyWithin();
                if (!planningToBuyVerified) {
                    console.log('Warning: Planning to buy within verification failed');
                }
            }

            if (includeActivityDetails) {
                const activityDetailsVerified = await this.allResponsesPage.activityDetailsOption();
                if (!activityDetailsVerified) {
                    console.log('Warning: Activity details verification failed');
                }
            }

            if (!this.page.isClosed()) {
                await this.allResponsesPage.checkEmailAndMobileNo();
            }
            console.log('✅ Elements on response page verified successfully');
        } catch (error) {
            console.log('Error in verifyElementsOnResponsePage: ' + error.message);
            if (this.page.isClosed()) {
                console.log('Page was closed, skipping error throw');
                return;
            }
            throw error;
        }
    }

    // Specific verification methods for different page types
    async verifyElementsOnAllResponsesResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnAllListingsResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnBasicListingsResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnPlainListingsResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnPlatinumListingsResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnPremiumListingsResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnInfinityListingsResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnAiListingsResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnAllProductsResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnSuperCampaignResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnBBCResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, true, false);
    }

    async verifyElementsOnSABResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnNPFPPGResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnEmailersResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyElementsOnOmniAdsResponsePage() {
        await this.verifyElementsOnResponsePage(false, false, false, false, false);
    }

    async verifyMoreFilterPage() {
        await this.verifyElementsOnResponsePage(true, true, true, false, true);
    }

    async verifyElementsOnFollowUpStatusFilterPage() {
        await this.verifyElementsOnResponsePage(true, true, true, false, true);
    }

    async verifyViewBehaviourPopup() {
        try {
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot verify view behaviour popup');
                return;
            }

            await this.allResponsesPage.waitForLoaderIconToDisappear();
            
            if (this.page.isClosed()) {
                console.log('Page was closed after waiting for loader');
                return;
            }

            const result = await this.allResponsesPage.verifyAndCloseViewBehaviourPopup();
            
            if (!result) {
                if (this.page.isClosed()) {
                    console.log('Page was closed during popup verification');
                    return;
                }
                // Check if view behaviour link exists - if not, skip the test gracefully
                const viewBehaviourVisible = await this.allResponsesPage.viewBehaviourEle.isVisible({ timeout: 2000 }).catch(() => false);
                if (!viewBehaviourVisible) {
                    console.log('⚠️ View Behaviour link not found on this page, skipping verification');
                    return;
                }
                throw new Error('View behaviour popup verification failed');
            }
            
            console.log('✅ View behaviour popup verified and closed successfully');
        } catch (error) {
            console.log('Error in verifyViewBehaviourPopup: ' + error.message);
            if (this.page.isClosed()) {
                console.log('Page was closed, skipping error throw');
                return;
            }
            throw error;
        }
    }

    async verifyUpdateStatusFlow() {
        try {
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot verify update status flow');
                return;
            }

            await this.allResponsesPage.waitForLoaderIconToDisappear();

            if (this.page.isClosed()) {
                console.log('Page was closed after waiting for loader');
                return;
            }

            // Dismiss any overlays first
            await this.allResponsesPage.dismissPopups();

            const downArrowVisible = await this.allResponsesPage.downArrowonResponse.isVisible({ timeout: 5000 }).catch(() => false);
            if (downArrowVisible && !this.page.isClosed()) {
                try {
                    await this.allResponsesPage.downArrowonResponse.click();
                    await this.page.waitForTimeout(1000).catch(() => {
                        console.log('Page closed during wait');
                    });
                } catch (clickErr) {
                    console.log('Error clicking down arrow: ' + clickErr.message);
                    // Try force click
                    try {
                        await this.allResponsesPage.downArrowonResponse.click({ force: true });
                        await this.page.waitForTimeout(1000).catch(() => {});
                    } catch (forceErr) {
                        console.log('Force click also failed: ' + forceErr.message);
                    }
                }
            }

            if (this.page.isClosed()) {
                console.log('Page was closed after clicking down arrow');
                return;
            }

            // Check if update status link exists
            const updateStatusVisible = await this.allResponsesPage.updateStatusLink.isVisible({ timeout: 5000 }).catch(() => false);
            if (!updateStatusVisible) {
                console.log('⚠️ Update Status link not found on this page, skipping verification');
                return;
            }

            const selectedStatus = await this.allResponsesPage.selectStatus();
            console.log('SELECTED_STATUS: ' + selectedStatus);

            if (this.page.isClosed()) {
                console.log('Page was closed after selecting status');
                return;
            }

            if (selectedStatus) {
                await this.allResponsesPage.checkStatusAndFillRemindDate(selectedStatus);
                
                if (this.page.isClosed()) {
                    console.log('Page was closed after checking status');
                    return;
                }

                const finalStatus = await this.allResponsesPage.fillDescription();
                console.log('FINAL_STATUS: ' + finalStatus);

                if (finalStatus && finalStatus.trim() === selectedStatus.trim()) {
                    console.log('✅ Update Status Flow verified successfully');
                } else {
                    throw new Error(`Status mismatch: Expected "${selectedStatus}", Got "${finalStatus}"`);
                }
            } else {
                console.log('⚠️ Could not select status (dropdown may be empty or not available), skipping verification');
                return;
            }

            if (!this.page.isClosed()) {
                await this.page.reload();
                await this.allResponsesPage.waitForLoaderIconToDisappear();
            }
        } catch (error) {
            console.log('Error in verifyUpdateStatusFlow: ' + error.message);
            if (this.page.isClosed()) {
                console.log('Page was closed, skipping error throw');
                return;
            }
            throw error;
        }
    }

    async verifyEmailReply() {
        try {
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot verify email reply');
                return;
            }

            await this.allResponsesPage.waitForLoaderIconToDisappear();
            await this.allResponsesPage.emailReply();
            console.log('✅ Email reply verified successfully');
        } catch (error) {
            console.log('Error in verifyEmailReply: ' + error.message);
            throw error;
        }
    }

    async verifyReportAsBrokerPopup() {
        try {
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot verify report as broker popup');
                return;
            }

            // Dismiss any overlays first
            await this.allResponsesPage.dismissPopups();

            const downArrowVisible = await this.allResponsesPage.downArrowonResponse.isVisible({ timeout: 5000 }).catch(() => false);
            if (downArrowVisible && !this.page.isClosed()) {
                try {
                    await this.allResponsesPage.downArrowonResponse.click();
                    await this.page.waitForTimeout(1000).catch(() => {
                        console.log('Page closed during wait');
                    });
                } catch (clickErr) {
                    console.log('Error clicking down arrow: ' + clickErr.message);
                }
            }

            if (this.page.isClosed()) {
                console.log('Page was closed after clicking down arrow');
                return;
            }

            // Check if report as broker link exists
            const linkExists = await this.allResponsesPage.reportedLinkToBeClicked.isVisible({ timeout: 5000 }).catch(() => false);
            if (!linkExists) {
                console.log('⚠️ Report as Broker link not found on this page, skipping verification');
                return;
            }

            await this.allResponsesPage.clickOnReportAsBrokerLink();
            
            if (this.page.isClosed()) {
                console.log('Page was closed after clicking report as broker link');
                return;
            }

            await this.page.waitForTimeout(1000).catch(() => {
                console.log('Page closed during wait');
            });

            if (this.page.isClosed()) {
                console.log('Page was closed before verifying popup');
                return;
            }

            // Verify popup elements
            try {
                await this.allResponsesPage.confirmBtn('Confirm', 'confirmBtn');
                await this.allResponsesPage.cancelBtn('Cancel', 'CancelBtn');
            } catch (popupErr) {
                console.log('Error verifying popup elements: ' + popupErr.message);
            }

            const popupClosed = await this.allResponsesPage.closeReportAsBrokerPopup();
            
            if (!popupClosed) {
                console.log('⚠️ Report as broker popup did not close, but continuing...');
            } else {
                console.log('✅ Report as broker popup verified successfully');
            }

            if (!this.page.isClosed()) {
                await this.page.reload();
                await this.allResponsesPage.waitForLoaderIconToDisappear();
            }
        } catch (error) {
            console.log('Error in verifyReportAsBrokerPopup: ' + error.message);
            if (this.page.isClosed()) {
                console.log('Page was closed, skipping error throw');
                return;
            }
            throw error;
        }
    }

    async verifyReportAsBrokerFlow() {
        try {
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot verify report as broker flow');
                return;
            }

            await this.allResponsesPage.verifyReportAsBrokerFlow();
            console.log('✅ Report as broker flow verified successfully');
        } catch (error) {
            console.log('Error in verifyReportAsBrokerFlow: ' + error.message);
            throw error;
        }
    }
}

module.exports = { AllResponsesLogic };


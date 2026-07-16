// Page Object: PropadminPage
// Converted from: src/main/java/com/bos/pageObjectRepository/PropadminPage.java

const CommonUtils = require('../../utils/commonUtils');

class PropadminPage {
  constructor(page) {
    this.page = page;
    this.utils = new CommonUtils(page);
  }

  async enterPropdminUsername() {
    await this.page.locator('#username').fill('tech99');
  }

  async enterPropadminPassword() {
    await this.page.locator('#password').fill('1234');
  }

  async clickPropadminLogin() {
    await this.page.locator('name=login').click();
  }

  async clickProfileLink() {
    await this.page.locator('link=Search Property/ Profile/ Login Details').click();
  }

  async enterMobile(mobile) {
    await this.page.locator('name=optionid').fill(mobile);
    await this.page.locator('name=Search').click();
  }

  async deleteUsers(mobile) {
    let count = 0;
    const viewDetailsLinkLocator = this.page.locator('partialLink=View Details');
    let viewDetailsSize = await viewDetailsLinkLocator.count();
    while (viewDetailsSize > 1) {
      await viewDetailsLinkLocator.first().click();
      const deleteLinkLocator = this.page.locator('name=Delete');
      await deleteLinkLocator.first().click();
      await deleteLinkLocator.first().click();
      await this.page.locator('partialLink=Continue').click();
      await this.page.locator('name=optionid').fill(mobile);
      await this.page.locator('name=Search').click();
      viewDetailsSize--;
      count++;
    }
    const deleteLinkLocator = this.page.locator('name=Delete');
    const deleteLinkSize = await deleteLinkLocator.count();
    if (deleteLinkSize > 0) {
      await deleteLinkLocator.first().click();
      await deleteLinkLocator.first().click();
      count++;
    }
    return count;
  }

  async verifyUserDeletion() {
    let msg = 'USERS are NOT Deleted';
    try {
      const continueLinkLocator = this.page.locator('partialLink=Continue');
      if (await continueLinkLocator.isVisible().catch(() => false)) {
        msg = 'USERS are Deleted';
      }
    } catch (e) {
      // Exception handled
    }
    return msg;
  }
}

module.exports = PropadminPage;

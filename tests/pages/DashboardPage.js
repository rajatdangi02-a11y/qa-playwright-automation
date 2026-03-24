const BasePage = require('./BasePage');

class DashboardPage extends BasePage {
    constructor(page) {
        super(page);

        this.logoutButton = page.locator('a[href="/logout"]');
        this.flashMessage = page.locator('#flash');
    }

    async logout() {
        await this.logoutButton.click();
    }

    async getFlashMessage() {
        return this.flashMessage;
    }
}

module.exports = DashboardPage;
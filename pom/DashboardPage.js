import BasePage from "./BasePage.js";

export default class DashboardPage extends BasePage {
    constructor(page) {
        super(page);
        this.url = '/';

        this.successRegistrationMessage = this.page.locator('.flash-success>p', { hasText: 'Account was successfully created. Welcome!' });
        this.navBarUserName = this.page.locator('.gt-ellipsis').first();
        this.createNewRepoButton = this.page.locator('[aria-label="New Repository"]');

        this.OrganizationTab = this.page.locator('#dashboard-repo-list a.item', { hasText: 'Organization' });
        this.AddOrganizationLink = this.page.locator('[aria-label="New Organization"]');
    }

    async clickCreateNewRepoButton() {
        await this.createNewRepoButton.click();
    }

    async clickOrganizationTab() {
        await this.OrganizationTab.click();
    }

    async clickAddOrganizationLink() {
        await this.AddOrganizationLink.click();
    }
}
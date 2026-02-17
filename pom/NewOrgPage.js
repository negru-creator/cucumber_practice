import BasePage from "./BasePage.js";
export default class NewOrgPage extends BasePage {
    constructor(page) {
        super(page);
        this.url = '/org/create';
        this.orgNameInput = this.page.locator('#org_name');
        this.repoAdminCheckbox = this.page.locator('#_aria_label_input_3');
        this.createOrgButton = this.page.locator('button', { hasText: 'Create organization' });
    }

    async fillOrgName(orgName) {
        await this.orgNameInput.fill(orgName);
    }

    async selectVisibility(option) {
        await this.page.locator(`label:has-text("${option}")`).click();
    }

    async selectRepoAdminCheckbox() {
        await this.repoAdminCheckbox.click();
    }

    async clickCreateOrgButton() {
        await this.createOrgButton.click();
    }
}
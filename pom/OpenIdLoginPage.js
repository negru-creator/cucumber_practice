import BasePage from "./BasePage.js";

export default class OpenIdLoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.url = 'user/login/openid';

        this.openIdField = this.page.locator('#openid');
        this.openIdHeader = this.page.locator('.attached.header.center', { hasText: 'OpenID' });
    }


}
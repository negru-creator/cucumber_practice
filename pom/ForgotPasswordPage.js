import BasePage from "./BasePage.js";

export default class ForgotPasswordPage extends BasePage {
    constructor(page) {
        super(page);
        this.url = 'user/forgot_password';

        this.forgotPasswordHeader = this.page.locator('.attached.header', { hasText: 'Forgot Password' });
    }

}
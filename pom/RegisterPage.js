import BasePage from "./BasePage.js";

export default class RegisterPage extends BasePage {
    constructor(page) {
        super(page);
        this.url = '/user/sign_up';

        this.usernameField = this.page.locator('#user_name');
        this.emailField = this.page.locator('#email');
        this.passwordField = this.page.locator('#password');
        this.confirmPasswordField = this.page.locator('#retype');
        this.registerButton = this.page.locator('.ui.primary.button');
        this.notMatchingPasswordError = this.page.locator('div.negative.message>p', { hasText: 'The passwords do not match.' });
    }

    async enterUserName(userName) {
        await this.usernameField.fill(userName);
    }

    async enterEmail(email) {
        await this.emailField.fill(email);

    }

    async enterPassword(password) {
        await this.passwordField.fill(password);

    }


    async confirmPassword(confirmedPassword) {
        await this.confirmPasswordField.fill(confirmedPassword);

    }


    async clickRegisterButton() {
        await this.registerButton.click()
    }

    async register(userName, email, password, confirmedPassword) {
        await this.enterUserName(userName);
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.confirmPassword(confirmedPassword);
        await this.clickRegisterButton();
    }


}
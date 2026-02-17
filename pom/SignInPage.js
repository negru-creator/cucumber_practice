import { expect } from "@playwright/test";
import BasePage from "./BasePage.js";

export default class SignInPage extends BasePage {
    constructor(page) {
        super(page);
        this.url = '/user/login';
        this.usernameOrEmailField = this.page.locator('#user_name');
        this.passwordField = this.page.locator('#password');
        this.signInButton = this.page.locator('.ui.primary.button');
        this.rememberDeviceCheckbox = this.page.locator('input[name="remember"]');
        this.signInWithOpenIDButton = this.page.locator('.openid');
        this.incorrectCredsError = this.page.locator('div.negative.message>p', { hasText: 'Username or password is incorrect.' });
        this.forgotPasswordLink = this.page.locator('text=Forgot password?');
    }


    async enterCredentials(usernameOrEmail, password) {
        await this.usernameOrEmailField.fill(usernameOrEmail);
        await this.passwordField.fill(password);
    }

    async clickSignInButton() {
        await this.signInButton.click();
    }

    async clickSignInWithOpenIDButton() {
        await this.signInWithOpenIDButton.click();
    }
    async clickForgotPasswordLink() {
        await this.forgotPasswordLink.click();
    }

    async signIn(usernameOrEmail, password, rememberDevice = false) {
        await this.enterCredentials(usernameOrEmail, password);
        if (rememberDevice) {
            await this.rememberDeviceCheckbox.check();
            await expect(this.rememberDeviceCheckbox).toBeChecked();
        }
        await this.clickSignInButton();
    }
}

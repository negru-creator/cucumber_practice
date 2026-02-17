import { expect } from "@playwright/test";
import { Given, When, Then } from "@cucumber/cucumber";
import { page, signinPage, dashboardPage, forgotPasswordPage, openIdPage } from "./hooks.step.js";
import ErrorMessages from "../../test-data/messages/ErrorMessages.js";


Given("User navigates to the Gitea sign in page", async () => {
    await signinPage.navigateTo();
});

When("User signs in with login {string} and password {string}", async (login, password) => {
    await signinPage.signIn(login, password);
});

When("User clicks on {string} link", async (linkName) => {
    await signinPage.clickForgotPasswordLink();
});

When("User clicks on {string} button", async (buttonName) => {
    await signinPage.clickSignInWithOpenIDButton();
});

Then("User should be signed in successfully and redirected to the dashboard", async () => {
    await expect(dashboardPage.navBarUserName).toHaveText("test");
    await expect(page).toHaveURL(dashboardPage.url);
});

Then("Incorrect credentials error should be visible", async () => {
    await expect(signinPage.incorrectCredsError).toBeVisible();
});

Then("{string} field should show required field validation", async (fieldName) => {
    const locator = fieldName === "Username" ? signinPage.usernameOrEmailField : signinPage.passwordField;
    await expect(locator).toHaveJSProperty('validity.valueMissing', true);
    await expect(locator).toHaveJSProperty('validationMessage', ErrorMessages.FIELD_EMPTY_MESSAGE);
});

Then("User should remain on the Sign In page", async () => {
    await expect(page).toHaveURL(signinPage.url);
});

Then("User should be redirected to the Forgot Password page", async () => {
    await expect(page).toHaveURL(forgotPasswordPage.url);
});

Then("User should be redirected to the OpenID Login page", async () => {
    await expect(page).toHaveURL(openIdPage.url);
});


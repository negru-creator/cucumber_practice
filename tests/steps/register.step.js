import { expect } from "@playwright/test";
import { Given, When, Then } from "@cucumber/cucumber";
import { page, dashboardPage, registerPage } from "./hooks.step.js";
let uniqueUsername;


Given("User navigates to the Gitea registration page", async () => {
    await registerPage.navigateTo();
});

When("User registers with unique credentials", async function () {
    uniqueUsername = `user_${Date.now()}`;
    const email = `${uniqueUsername}@test.com`;
    const password = "Password123!";

    await registerPage.register(uniqueUsername, email, password, password);
});

When("User registers with username {string}, email {string}, password {string} and confirm {string}", async function (username, email, password, confirmPassword) {
    await registerPage.register(username, email, password, confirmPassword);
});

Then("User should see the username in the nav bar", async function () {
    await expect(dashboardPage.navBarUserName).toHaveText(uniqueUsername);
});

Then("{string} field should show {string} validation", async function (fieldName, errorType) {
    let locator;
    if (fieldName === "Username") locator = registerPage.usernameField;
    else if (fieldName === "Email") locator = registerPage.emailField;
    else if (fieldName === "Password") locator = registerPage.passwordField;
    else if (fieldName === "Confirm Password") locator = registerPage.confirmPasswordField;

    if (errorType === "required") {
        await expect(locator).toHaveJSProperty('validity.valueMissing', true);
    } else if (errorType === "invalid") {
        await expect(locator).toHaveJSProperty('validity.typeMismatch', true);
    }
});

Then("Not matching passwords error should be visible", async function () {
    await expect(registerPage.notMatchingPasswordError).toBeVisible();
});

Then("User should remain on the Registration page", async function () {
    await expect(page).toHaveURL(registerPage.url);
});


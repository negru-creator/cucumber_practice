import { expect } from "@playwright/test";
import { Given, When, Then } from "@cucumber/cucumber";
import { page, signinPage, dashboardPage, orgPage } from "./hooks.step.js";

let dynamicOrgName;

Given("User is signed in", async () => {
    await signinPage.navigateTo();
    await signinPage.signIn("test", "bquest1bquest1");
    await expect(page).toHaveURL(dashboardPage.url);
});

Given("User navigates to the {string} page", async (pageName) => {
    if (pageName === 'New Organization') {
        await dashboardPage.clickOrganizationTab();
        await dashboardPage.clickAddOrganizationLink();
    }
});


When("User fills in the organization name {string}", async (orgName) => {
    dynamicOrgName = `${orgName}_${Date.now()}`;
    await orgPage.fillOrgName(dynamicOrgName);
});

When("User selects {string} visibility option", async (visibility) => {
    await orgPage.selectVisibility(visibility);
});

When("User sets {string} permission to {string}", async (permissionName, state) => {
    if (state === "checked") {
        await orgPage.selectRepoAdminCheckbox();
    }
});
When("User clicks on {string} button to create the organization", async (buttonText) => {
    if (buttonText === 'Create Organization') {
        await orgPage.clickCreateOrgButton();
    }
});

Then("User should be redirected to the organization {string} dashboard", async (orgName) => {
    await expect(page).toHaveURL(new RegExp(`/org/${dynamicOrgName}/dashboard`));
});

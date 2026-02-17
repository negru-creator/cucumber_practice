import { chromium } from "@playwright/test";
import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import SigninPage from "../../pom/SignInPage.js";
import DashboardPage from "../../pom/DashboardPage.js";
import RegisterPage from "../../pom/RegisterPage.js";
import NewOrgPage from "../../pom/NewOrgPage.js";
import OpenIdPage from "../../pom/OpenIdLoginPage.js";
import ForgotPasswordPage from "../../pom/ForgotPasswordPage.js";
import dotenv from "dotenv";

dotenv.config();
setDefaultTimeout(60 * 1000);

export let page, browser, signinPage, dashboardPage, registerPage, orgPage, openIdPage, forgotPasswordPage;

Before(async function () {
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({ baseURL: process.env.BASE_URL });
    page = await context.newPage();

    signinPage = new SigninPage(page);
    dashboardPage = new DashboardPage(page);
    registerPage = new RegisterPage(page);
    orgPage = new NewOrgPage(page);
    openIdPage = new OpenIdPage(page);
    forgotPasswordPage = new ForgotPasswordPage(page);
});

After(async function () {
    await page.close();
    await browser.close();
});
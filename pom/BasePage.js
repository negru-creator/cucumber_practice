export default class BasePage {
    page;
    url;

    constructor(page) {
        this.page = page;
        this.url = '/';
    }
    async navigateTo() {
        await this.page.goto(this.url);
    }
}
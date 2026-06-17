import { Locator, Page } from "@playwright/test";


export class LeftNavigationPage {
    readonly page: Page;
    readonly pimlink: Locator;
    readonly orangeHrmLogo: Locator;
    readonly leftNavigation: Locator;
    constructor(page: Page) {
        this.page = page;
        this.pimlink = page.getByRole('link', { name: 'PIM' });
        this.orangeHrmLogo = page.getByAltText('client brand banner');
        this.leftNavigation = page.locator('.oxd-sidepanel-body');
    }
    async openPimModule() {
        await this.pimlink.click();
    }
}
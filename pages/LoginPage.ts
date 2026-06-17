import { Page, Locator } from "@playwright/test";

export class LoginPage {
    readonly page: Page;
    readonly userNameInput: Locator;
    readonly passWordInput: Locator;
    readonly loginButton: Locator;
    readonly invalidCredentialsErrorpopup: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userNameInput = page.getByRole('textbox', { name: 'Username' });
        this.passWordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.invalidCredentialsErrorpopup = page.getByText('Invalid credentials');
    }
    //To Open URL into Browser
    async gotoOrangeHrm() {
        // await this.page.goto(`${process.env.BASE_URL}/web/index.php/auth/login`);
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }

    //To perform login action
    /**
     * Logs in to the OrangeHRM application
     * @param username 
     * @param password 
     */

    async loginOrangeHrm(username: string, password: string) {
        await this.userNameInput.fill(username);
        await this.passWordInput.fill(password);
        await this.loginButton.click();
    }
}
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    private readonly userNameInput = '#username';
    private readonly passwordInput = '#password';
    private readonly signInButton = '#signInBtn';

    constructor(page: Page) {
        super(page);
    }

    async login(username: string, password: string) {
        await this.page.waitForSelector(this.userNameInput);
        await this.page.fill(this.userNameInput, username);
        await this.page.fill(this.passwordInput, password);
        await Promise.all([
            this.page.waitForNavigation(),
            this.page.click(this.signInButton)
        ]);
        await this.waitForPageLoad();
    }
}
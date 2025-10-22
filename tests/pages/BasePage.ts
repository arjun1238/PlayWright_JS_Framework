import { Page } from '@playwright/test';

export class BasePage {
    constructor(protected page: Page) {}

    /**
     * Navigate to a URL or a path. If `url` starts with '/' it will be resolved
     * relative to Playwright's configured baseURL. Otherwise it will be treated
     * as an absolute URL.
     */
    async navigateTo(url: string) {
        if (url.startsWith('/')) {
            await this.page.goto(url);
        } else if (/^https?:\/\//i.test(url)) {
            await this.page.goto(url);
        } else {
            // treat as path
            await this.page.goto('/' + url);
        }
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }

    async getTitle(): Promise<string> {
        return await this.page.title();
    }
}
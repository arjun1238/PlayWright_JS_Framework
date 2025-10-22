import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async getProductPrice(productName: string): Promise<string> {
        // Wait for products to be visible
        await this.page.waitForSelector('.card-title');
        
        const productCard = await this.page.locator('.card', {
            has: this.page.locator('.card-title', { hasText: productName })
        });
        const priceElement = await productCard.locator('.card-body h5');
        return (await priceElement.textContent() || '').trim();
    }

    async addProductToCart(productName: string) {
        // Wait for products to be visible
        await this.page.waitForSelector('.card-title');
        
        const productCard = await this.page.locator('.card', {
            has: this.page.locator('.card-title', { hasText: productName })
        });
        await productCard.locator('.card-footer button').click();
    }

    async clickOnCart() {
        await this.page.waitForSelector('*css=a.nav-link.btn.btn-primary');
        await Promise.all([
            this.page.waitForNavigation(),
            this.page.click('*css=a.nav-link.btn.btn-primary')
        ]);
        await this.page.waitForSelector('.table');
    }

    async getCartProductDetails(productName: string): Promise<{ name: string; price: string }> {
        await this.page.waitForSelector('.table');
        
        const productRow = await this.page.locator('.table tbody tr', {
            has: this.page.locator('h4', { hasText: productName })
        }).first();
        
        const price = await productRow.locator('.text-center').textContent() || '';
        return {
            name: productName,
            price: price.trim()
        };
    }
}
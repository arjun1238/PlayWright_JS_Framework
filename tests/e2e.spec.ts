import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { LoginPage } from './pages/LoginPage';
import { ProductPage } from './pages/ProductPage';

test.describe('E-commerce Product Purchase Flow', () => {
    test('should be able to add iPhone X to cart and verify details', async ({ page }) => {
        // Allure labels
        allure.epic('E-commerce');
        allure.feature('Product Purchase');
        allure.story('Add product to cart and verify details');
        await allure.severity('Critical');
        allure.label('environment', process.env.ENV || 'QA');
        const loginPage = new LoginPage(page);
        const productPage = new ProductPage(page);
        const productName = 'iphone X';

    // Navigate to the login page (relative path uses baseURL from config)
    await loginPage.navigateTo('/loginpagePractise/');
        
        // Login with credentials (as mentioned in the login page)
        await loginPage.login('rahulshettyacademy', 'learning');

        // Wait for navigation and get the product price
        await page.waitForURL('**/angularpractice/shop');
        const productPrice = await productPage.getProductPrice(productName);
        console.log(`Product price in list: ${productPrice}`);

        // Add iPhone X to cart
        await productPage.addProductToCart(productName);
        
        // Navigate to cart
        await productPage.clickOnCart();

        // Get product details from cart
        const cartDetails = await productPage.getCartProductDetails(productName);
        console.log(`Product price in cart: ${cartDetails.price}`);

        // Verify product name and price
        expect(cartDetails.name.toLowerCase()).toBe(productName.toLowerCase());
        expect(cartDetails.price).toBe(productPrice);
    });
});
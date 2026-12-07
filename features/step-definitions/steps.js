import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';

import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js';

Given('I am logged in as a standard user', async () => {
    await browser.deleteCookies();
    await LoginPage.open();
    await LoginPage.login('standard_user', 'secret_sauce');
    await expect(browser).toHaveUrl(
        'https://www.saucedemo.com/inventory.html'
    );
});

When('I sort products by price from low to high', async () => {
    await InventoryPage.sortByPrice();
});

Then('all product prices should be sorted in ascending order', async () => {
    const prices = await InventoryPage.getPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices.length).toBeGreaterThan(1);
    expect(prices).toEqual(sortedPrices);
});

When('I add {string} to the cart', async (item) => {
    await InventoryPage.addItem(item);
});

When('I remove {string} from the inventory page', async (item) => {
    await InventoryPage.removeItem(item);
});

Then('the cart badge should show {string}', async (count) => {
    await expect(InventoryPage.cartBadge).toHaveText(count);
});
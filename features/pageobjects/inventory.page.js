import Page from './page.js';

class InventoryPage extends Page {
    get sortDropdown() {
        return $('//select[@class="product_sort_container"]');
    }

    get prices() {
        return $$('//div[@class="inventory_item_price"]');
    }

    get cartBadge() {
        return $('//span[@class="shopping_cart_badge"]');
    }

    async sortByPrice() {
        await this.sortDropdown.selectByVisibleText('Price (low to high)');
    }

    async getPrices() {
        const prices = [];

        for (const item of await this.prices) {
            const text = await item.getText();
            prices.push(Number(text.replace('$', '')));
        }

        return prices;
    }

    async addItem(name) {
        await $(`//div[@class="inventory_item"][.//div[text()="${name}"]]//button[text()="Add to cart"]`).click();
    }

    async removeItem(name) {
        await $(`//div[@class="inventory_item"][.//div[text()="${name}"]]//button[text()="Remove"]`).click();
    }
}

export default new InventoryPage();

class ProductsPage {

  constructor(page) {
    this.page = page;

    this.productList = page.locator('.inventory_list');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
  }

  async addBackpackToCart() {
    await this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  }

  async addBikeLightToCart() {
    await this.page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  }

  async sortProductsLowToHigh() {
    await this.sortDropdown.selectOption('lohi');
  }

  async openCart() {
    await this.cartIcon.click();
  }
}

module.exports = { ProductsPage };


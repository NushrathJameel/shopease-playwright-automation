
class CartPage {

  constructor(page) {
    this.page = page;

    this.cartItems = page.locator('.cart_item');
    this.productNames = page.locator('.inventory_item_name');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async getProductName() {
    return await this.productNames.first().textContent();
  }

  async removeBackpack() {
    await this.page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  }
}

module.exports = { CartPage };


const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('User should complete the entire shopping journey', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Step 1: Login
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  // Step 2: Add product to cart
  await productsPage.addBackpackToCart();

  // Step 3: Open cart
  await productsPage.openCart();

  // Step 4: Proceed to checkout
  await cartPage.proceedToCheckout();

  // Step 5: Enter checkout details
  await checkoutPage.fillCheckoutDetails('Nusrath', 'Jameel', '10100');

  // Step 6: Continue checkout
  await checkoutPage.continueCheckout();

  // Step 7: Finish order
  await checkoutPage.finishOrder();

  // Step 8: Verify order confirmation
  await expect(checkoutPage.confirmationMessage)
    .toHaveText('Thank you for your order!');
});


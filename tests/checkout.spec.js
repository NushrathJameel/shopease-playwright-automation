const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

// Test 1: User should proceed to checkout
test('User should proceed to checkout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await productsPage.addBackpackToCart();
  await productsPage.openCart();
  await cartPage.proceedToCheckout();

  await expect(checkoutPage.firstName).toBeVisible();
});

// Test 2: Valid checkout details should be accepted
test('Valid checkout details should be accepted', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await productsPage.addBackpackToCart();
  await productsPage.openCart();
  await cartPage.proceedToCheckout();

  await checkoutPage.fillCheckoutDetails('Nusrath', 'Jameel', '10100');
  await checkoutPage.continueCheckout();

  await expect(page).toHaveURL(/checkout-step-two.html/);
});

// Test 3: Empty checkout fields should show an error
test('Empty checkout fields should show an error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await productsPage.addBackpackToCart();
  await productsPage.openCart();
  await cartPage.proceedToCheckout();
  await checkoutPage.continueCheckout();

  await expect(checkoutPage.errorMessage)
    .toHaveText('Error: First Name is required');
});

// Test 4: Order overview should display the selected product
test('Order overview should display the selected product', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await productsPage.addBackpackToCart();
  await productsPage.openCart();
  await cartPage.proceedToCheckout();

  await checkoutPage.fillCheckoutDetails('Nusrath', 'Jameel', '10100');
  await checkoutPage.continueCheckout();

  await expect(checkoutPage.summaryItems.first()).toBeVisible();
});

// Test 5: User should complete the order successfully
test('User should complete the order successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await productsPage.addBackpackToCart();
  await productsPage.openCart();
  await cartPage.proceedToCheckout();

  await checkoutPage.fillCheckoutDetails('Nusrath', 'Jameel', '10100');
  await checkoutPage.continueCheckout();
  await checkoutPage.finishOrder();

  await expect(checkoutPage.confirmationMessage)
    .toHaveText('Thank you for your order!');
});


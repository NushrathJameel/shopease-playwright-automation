const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');

// Test 1: User should add a product to the cart
test('User should add a product to the cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await productsPage.addBackpackToCart();
  await productsPage.openCart();

  await expect(cartPage.productNames.first())
    .toHaveText('Sauce Labs Backpack');
});

// Test 2: Cart should display the correct item count
test('Cart should display the correct item count', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await productsPage.addBackpackToCart();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

// Test 3: Cart should display the selected product
test('Cart should display the selected product', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await productsPage.addBackpackToCart();
  await productsPage.openCart();

  await expect(cartPage.productNames.first())
    .toHaveText('Sauce Labs Backpack');
});

// Test 4: User should remove a product from the cart
test('User should remove a product from the cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await productsPage.addBackpackToCart();
  await productsPage.openCart();
  await cartPage.removeBackpack();

  await expect(cartPage.cartItems).toHaveCount(0);
});


const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');

// Test 1: Product page should load successfully
test('Product page should load successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(productsPage.productList).toBeVisible();
});

// Test 2: Product names should be visible
test('Product names should be visible', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(productsPage.productNames.first()).toBeVisible();
});

// Test 3: Product prices should be visible
test('Product prices should be visible', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(productsPage.productPrices.first()).toBeVisible();
});

// Test 4: Products should be sorted by price (low to high)
test('Products should be sorted by price low to high', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await productsPage.sortProductsLowToHigh();

  const prices = await productsPage.productPrices.allTextContents();
  const numericPrices = prices.map(price => Number(price.replace('$', '')));

  expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));
});

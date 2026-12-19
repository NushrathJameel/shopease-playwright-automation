
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

// Test 1: Login page should open successfully
test('Login page should open successfully', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.open();

  await expect(loginPage.username).toBeVisible();
  await expect(loginPage.password).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();

});


// Test 2: User should login successfully
test('User should login successfully', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory.html/);

});


// Test 3: User should not login with incorrect password
test('User should not login with incorrect password', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'wrong_password');

  await expect(loginPage.errorMessage)
    .toHaveText('Epic sadface: Username and password do not match any user in this service');

});


// Test 4: User should not login with incorrect username
test('User should not login with incorrect username', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login('wrong_user', 'secret_sauce');

  await expect(loginPage.errorMessage)
    .toHaveText('Epic sadface: Username and password do not match any user in this service');

});


// Test 5: User should not login with empty fields
test('User should not login with empty fields', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.loginButton.click();

  await expect(loginPage.errorMessage)
    .toHaveText('Epic sadface: Username is required');

});

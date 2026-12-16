const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test.describe('Sauce Demo login', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test('standard user can login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  test('shows error when username is missing', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('', 'secret_sauce');

    await expect(loginPage.error).toContainText('Username is required');
  });

  test('shows error when password is missing', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', '');

    await expect(loginPage.error).toContainText('Password is required');
  });

  test('shows error for invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'wrong_password');

    await expect(loginPage.error).toContainText(
      'Username and password do not match any user in this service'
    );
  });

  test('shows error for locked out user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(loginPage.error).toContainText(
      'Sorry, this user has been locked out'
    );
  });
});
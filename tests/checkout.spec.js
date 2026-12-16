const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CheckoutPage = require('../pages/CheckoutPage');

test.describe('Checkout', () => {
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addBackpackToCart();
    await checkoutPage.startCheckout();
  });

  test('user can complete an order', async ({ page }) => {
    await checkoutPage.fillDetails('Umer', 'Jadoon', '12345');
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(page).toHaveURL(/checkout-complete/);
  });

  test('shows error when first name is missing', async () => {
    await checkoutPage.fillDetails('', 'Jadoon', '12345');

    await expect(checkoutPage.error).toContainText('First Name is required');
  });
});

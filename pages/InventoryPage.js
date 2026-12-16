class InventoryPage {
  constructor(page) {
    this.page = page;
    this.addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.removeBackpack = page.locator('[data-test="remove-sauce-labs-backpack"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async addBackpackToCart() {
    await this.addBackpack.click();
  }

  async removeBackpackFromCart() {
    await this.removeBackpack.click();
  }
}

module.exports = InventoryPage;

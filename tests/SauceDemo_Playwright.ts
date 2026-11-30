import { test, expect } from '@playwright/test';

test('Artikel in den Warenkorb legen und Preis prüfen', async ({ page }) => {
  // Login
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Artikel in den Warenkorb
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.locator('.shopping_cart_link').click();

  // Prüfen
  await expect(page.locator('.cart_item')).toHaveCount(1);
  await expect(page.locator('.inventory_item_price')).toHaveText('$29.99');
});
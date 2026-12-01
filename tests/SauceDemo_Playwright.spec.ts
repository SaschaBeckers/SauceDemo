import { test, expect } from '@playwright/test';

test('Artikel in den Warenkorb legen, Preis prüfen, Checkout durchführen und Verifikation', async ({ page }) => {
  // Login
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Artikel in den Warenkorb
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.locator('.shopping_cart_link').click();

  // Preis prüfen
  await expect(page.locator('.cart_item')).toHaveCount(1);
  await expect(page.locator('.inventory_item_price')).toHaveText('$29.99');

  // Checkout durchführen
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('Max');
  await page.getByPlaceholder('Last Name').fill('Mustermann');
  await page.getByPlaceholder('Zip/Postal Code').fill('12345');
  await page.getByRole('button', { name: 'Continue' }).click();

  // Gesamtbetrag prüfen
  await expect(page.locator('.summary_total_label')).toHaveText('Total: $32.39');

  // Bestellung abschließen
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

});
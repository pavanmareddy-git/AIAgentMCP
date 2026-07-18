import { test, expect } from '@playwright/test';

test('login, add iphone x to cart, and proceed to checkout', async ({ page }) => {
  await page.goto('https://www.rahulshettyacademy.com/loginpagepractice/');

  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  await page.check('#terms');
  await page.click('#signInBtn');

  await page.waitForURL('**/shop', { timeout: 15000 });
  await expect(page).toHaveTitle(/ProtoCommerce/);

  const iphoneCard = page.locator('div.card:has-text("iphone X")');
  await expect(iphoneCard).toBeVisible();
  await iphoneCard.locator('button:has-text("Add")').click();

  const checkoutLink = page.locator('a:has-text("Checkout")').first();
  await expect(checkoutLink).toContainText('1');
  await checkoutLink.click({ force: true });

  await page.waitForURL('**/checkout', { timeout: 15000 });
  await expect(page).toHaveURL(/.*checkout/);
});
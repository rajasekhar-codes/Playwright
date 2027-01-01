import { test, expect } from '@playwright/test';

test('verify screenshots', async ({ page }, testInfo) => {
  await page.goto('https://demowebshop.tricentis.com/');

  const products = page.locator('.product-grid.home-page-product-grid');
  await expect(products).toBeVisible();
  await products.screenshot({ path: testInfo.outputPath('products.png') });
});

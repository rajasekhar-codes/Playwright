
import { expect, test, type Locator } from '@playwright/test';

test('Verify XPath locators on the Simple Computer page', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/simple-computer');

  // Absolute XPath: product image
  const absoluteProductImage: Locator = page.locator(
    'xpath=/html/body/div[@class="master-wrapper-page"]/div[@class="master-wrapper-content"]/div[@class="master-wrapper-main"]/div[@class="center-2"]/div[@class="page product-details-page"]/div[@class="page-body"]/form[@id="product-details-form"]/div/div[@class="product-essential"]/div[@class="gallery"]/div[@class="picture"]/img[@id="main-product-img-75"]'
  );
  await expect(absoluteProductImage).toBeVisible();

  // Relative XPath: product image by ID
  const relativeProductImage: Locator = page.locator(
    'xpath=//img[@id="main-product-img-75"]'
  );
  await expect(relativeProductImage).toBeVisible();

  // XPath using contains(): find matching product images
  const productImages: Locator = page.locator(
    'xpath=//img[contains(@alt, "Simple Computer")]'
  );
  await expect(productImages.first()).toBeVisible();

  const productImageCount = await productImages.count();
  expect(productImageCount).toBeGreaterThan(1);
  console.log('Number of matching product images:', productImageCount);

  console.log('First image alt:', await productImages.first().getAttribute('alt'));
  console.log('Last image alt:', await productImages.last().getAttribute('alt'));
  console.log('First image src:', await productImages.first().getAttribute('src'));

  const imageAttributes = await productImages.first().evaluate((element) =>
    Object.fromEntries(
      Array.from(element.attributes, (attribute) => [
        attribute.name,
        attribute.value,
      ])
    )
  );
  console.log('First image attributes:', imageAttributes);

  // XPath using starts-with(): find related products with links beginning /build
  const buildingProducts: Locator = page.locator(
    'xpath=//h2/a[starts-with(@href, "/build")]'
  );
  const buildingProductCount = await buildingProducts.count();
  expect(buildingProductCount).toBeGreaterThan(0);

  // XPath using text(): find the Register link
  const registerLink: Locator = page.locator(
    'xpath=//a[text()="Register"]'
  );
  await expect(registerLink).toBeVisible();

  // Product title
  const productTitle: Locator = page.locator(
    'xpath=//h1[normalize-space()="Simple Computer"]'
  );
  await expect(productTitle).toBeVisible();

  // Free shipping message
  const freeShipping: Locator = page.locator(
    'xpath=//div[contains(@class, "free-shipping") and normalize-space()="Free shipping"]'
  );
  await expect(freeShipping).toBeVisible();

  // Add-to-cart button
  const addToCartButton: Locator = page.locator(
    'xpath=//input[@id="add-to-cart-button-75"]'
  );
  await expect(addToCartButton).toBeVisible();
});

test('Handle dynamic elements using XPath', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Click the currently visible STOP or START button five times
  for (let i = 1; i <= 5; i++) {
    const button: Locator = page.locator(
      'xpath=//button[normalize-space(.)="STOP" or normalize-space(.)="START"]'
    );

    await button.click();
    await page.waitForTimeout(2000);
  }
});

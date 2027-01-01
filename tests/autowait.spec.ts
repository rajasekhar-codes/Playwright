import { test, expect } from '@playwright/test';

test('Autowaiting and forcing', async ({ page }) => {

   // test.setTimeout(50000)
   test.slow() //90 seconds default 30 seconds

   // global levevel
   //
   // local level
   //

    await page.goto('https://demowebshop.tricentis.com/');

    await expect(page).toHaveURL("https://demowebshop.tricentis.com/",{ timeout: 10_000 });
    await expect(page.locator('text=Welcome to our store')).toBeVisible({ timeout: 10_000 });

    await page.locator('#small-searchterms').fill("Laptop",{force:true}); //search box - Force action
    await page.locator('.button-1.search-box-button').click({force:true}); // clicking on search button -Force action

});


//Actions and Assetions - auto wating works

// 100000
// 99000


//import { test, expect } from '@playwright/test';

test('Playwright Assertions Demo', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');

  // 1. Auto-retrying assertion (automatically retries until it passes or times out)
  await expect(page).toHaveURL('https://demowebshop.tricentis.com/'); // waits for correct URL

  // Auto-retry: waits for the element to be visible and have the expected text
  await expect(page.locator('text=Welcome to our store')).toBeVisible();
  await expect(page.locator("div[class='product-grid home-page-product-grid'] strong")).toHaveText('Featured products');

  // 2. Non-retrying assertion (executes immediately, no retry)
  const title = await page.title();
  expect(title.includes('Demo Web Shop')).toBeTruthy(); // no auto-retry

  const welcometext = await page.locator('text=Welcome to our store').textContent();
  expect(welcometext).toContain('Welcome'); // non-retrying

  // 3. Negating matcher
  await expect(page.locator('text=Welcome to our store')).not.toBeVisible(); // auto-retry
  expect(welcometext).not.toContain('Welcome'); // no auto-retry

  await page.waitForTimeout(5000);


});


test('hard vs soft', async ({ page }) => {

    await page.goto('https://demowebshop.tricentis.com/');

    //Hard assertions
    /*await expect(page).toHaveTitle('Demo Web Shop2'); //failed
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');

    const logo= page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();
    */

    //Soft assertions
    await expect.soft(page).toHaveTitle('Demo Web Shop2'); //failed
    await expect.soft(page).toHaveURL('https://demowebshop.tricentis.com/');

    const logo= page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect.soft(logo).toBeVisible();

    await page.waitForTimeout(5000);

});
    
    
    





//absolutive css locators

//relative css locators

// tag with id. 

// tag with class

//tag with any other attribute

// tag with combination of class and attribute



//tag #id

//tag .class

//tag[attr=value]

//tag.class[attr=value]

//tag[attr=value].class


//page.locator('css/xpath')


import { test, expect ,Locator} from '@playwright/test';
test('Verify CSS Locators - check all elements', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/')

  const searchbox: Locator = page.locator("input#small-searchterms");

    // await expect(searchbox).toBeVisible();

    // await searchbox.fill("Germany");

    // await page.waitForTimeout(5000);

    // await page.locator("input#small-searchterms").fill("Russia");
    // await page.waitForTimeout(5000);

    // //input.search-box-text

    //  await page.locator("input[name='q']").fill("Goa");
    // await page.waitForTimeout(5000);


    // await page.locator(".search-box-text[value='Search store']").fill("India");
    //await page.waitForTimeout(5000);

         //await page.locator("input.search-box-text").fill("Bangladesh");
         await page.locator("[name='q']").fill("Hyderabad");
             await page.waitForTimeout(5000);





});

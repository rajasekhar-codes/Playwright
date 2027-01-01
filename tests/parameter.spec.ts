import { test, expect } from '@playwright/test';


const searchItems :string[] = ['laptop','Giftcard','smartphone','monitor'];


// using for of loop 


// for  (const item of searchItems) {

//     test(`search test ${item}`, async ({ page }) => {
//     await page.goto('https://demowebshop.tricentis.com/');
//     await page.locator('#small-searchterms').fill(item); // fill teh text in search box
//     await page.locator("input[value='Search']").click(); // click on the button
//     await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true }); 
//     await page.waitForTimeout(3000)// check if result
// });

// }

//using for each function......



//describe
test.describe("searching items" , async() => {


    searchItems.forEach((item)=>  {


    test(`search test ${item}`, async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await page.locator('#small-searchterms').fill(item); // fill teh text in search box
    await page.locator("input[value='Search']").click(); // click on the button
    await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true }); 
    await page.waitForTimeout(3000)// check if result


    })
})





})






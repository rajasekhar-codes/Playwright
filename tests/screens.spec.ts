import { test, expect } from '@playwright/test';

// test('screenshots demo', async ({page})=>{
//     //element screenshot
//     //const logo=page.locator("img[alt='Tricentis Demo Web Shop']");
//     //logo.screenshot({path:'screenshots/'+'logo'+timestamp+'.png'})

//     //await page.locator("img[alt='Tricentis Demo Web Shop']").screenshot({path:'screenshots/'+'logo'+timestamp+'

//     await page.locator('.product-grid.home-page-product-grid').screenshot({path:'screenshots/'+'featuredproducts'-

// })

test('screenshots from config', async ({page})=>{
    await page.goto('https://www.demoblaze.com/index.html');
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').fill('test@123X'); //password incorrect
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');
})
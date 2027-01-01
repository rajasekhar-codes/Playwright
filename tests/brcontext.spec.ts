// import { expect, test,Page,chromium,firefox } from '@playwright/test';

// test('Browser context demo', async ({}) => {


//    const browser = await chromium.launch();  //creaate browser
//     const context = await browser.newContext() // cresate context

//     // creating 2 pages

//     const page1 = await context.newPage() //
//     const page2 = await context.newPage()

//   await page1.goto('https://playwright.dev/');
//   await expect (page1).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright')
// await page2.goto('https://www.selenium.dev/');
//   await expect (page2).toHaveTitle('Selenium')



//     await page1.waitForTimeout(5000)
//    await page2.waitForTimeout(5000)


//     console.log("no of pages created",context.pages().length);


//  // expect await.(page).waittimeout(5000)




// //   // Login to the application
// //   await page.locator("input[name='username']").fill('Admin');
// //   await page.locator("input[name='password']").fill('admin123');

// });


//   //page -- new tab , popup , window , multiple windows


//    // default brower and own browser
//   //config.ts
//   //default context
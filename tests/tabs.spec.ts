// import { expect, test,Page,chromium,firefox, Locator } from '@playwright/test';
// import console from 'node:console';

// test('Handle tabs', async ({}) => {


//    const browser = await chromium.launch();  //creaate browser
//     const context = await browser.newContext() // cresate context

//     // creating 2 pages

//     const page1 = await context.newPage() //
//     //const page2 = await context.newPage()




//   await page1.goto('https://testautomationpractice.blogspot.com/');


//  const [page2] = await Promise.all([context.waitForEvent('page'), page1.locator("button:has-text('New Tab')").click()]);

//  const pages = context.pages()
//  console.log(pages.length)
//  console.log(await pages[0].title())
//  console.log( await pages[1].title())
//  console.log(await page1.title())
//  console.log(await page2.title())





//   //context.waitForEvent('page')
//  // page1.locator('button:has-text("New Tab")').click();


//   //await expect (page1).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright')



// //await page2.goto('https://www.selenium.dev/');
//   //await expect (page2).toHaveTitle('Selenium')



//     await page1.waitForTimeout(5000)
//    //await page2.waitForTimeout(5000)


//    // console.log("no of pages created",context.pages().length);


//  // expect await.(page).waittimeout(5000)




// //   // Login to the application
// //   await page.locator("input[name='username']").fill('Admin');
// //   await page.locator("input[name='password']").fill('admin123');

// });


//   //page -- new tab , popup , window , multiple windows


//    // default brower and own browser
//   //config.ts
//   //default context
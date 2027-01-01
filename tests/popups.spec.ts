import { expect, test,Page,chromium,firefox, Locator } from '@playwright/test';
import console from 'node:console';

test('Handle popups', async ({}) => {


   const browser = await chromium.launch();  //creaate browser

    const context = await browser.newContext() // cresate context

    // creating 2 pages

    
    const page1 = await context.newPage() //
    //const page2 = await context.newPage()




  await page1.goto('https://testautomationpractice.blogspot.com/');


 //const [page2] =
  await Promise.all([page1.waitForEvent('popup'), await page1.locator("#PopUp").click()]);



 const allPopupWindows = context.pages()


//  console.log(allpopupwindows.length)


//  console.log(await allpopupwindows[0].url())
//   console.log(await allpopupwindows[1].url())



   console.log("Number of pages/windows:", allPopupWindows.length); //3

    console.log(allPopupWindows[0].url()); // returns url of main page/parent
    console.log(allPopupWindows[1].url()); //https://www.selenium.dev/
    console.log(allPopupWindows[2].url()); //https://playwright.dev/


    for(const pw of allPopupWindows)
    {
        const title=await pw.title();
        if(title.includes('Playwright')){
            await pw.locator('.getStarted_Sjon').click();
            //Perform any other actions....
            await pw.close(); // This will close playwrigt popup window
        }
    }

    await page1.waitForTimeout(5000);


//   for (const pw of allpopupwindows) 
//   {
//   const title = await.pw

//   }

 //console.log( await pages[1].title())


 


 //console.log(await page1.title())
 //console.log(await page2.title())





  //context.waitForEvent('page')
 // page1.locator('button:has-text("New Tab")').click();


  //await expect (page1).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright')



//await page2.goto('https://www.selenium.dev/');
  //await expect (page2).toHaveTitle('Selenium')



    await page1.waitForTimeout(5000)
   //await page2.waitForTimeout(5000)


   // console.log("no of pages created",context.pages().length);


 // expect await.(page).waittimeout(5000)




//   // Login to the application
//   await page.locator("input[name='username']").fill('Admin');
//   await page.locator("input[name='password']").fill('admin123');

});


  //page -- new tab , popup , window , multiple windows


   // default brower and own browser
  //config.ts
  //default context
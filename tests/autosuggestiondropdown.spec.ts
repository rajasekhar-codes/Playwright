import { expect, test, Locator } from '@playwright/test';
import { text } from 'stream/iter';

test('autosuggestion dropdown', async ({ page }) => {


   await page.locator("form[class='lilxh_ header-form-search'] input[placeholder='Search for Products, Brands and More']").fill('smart');
      await page.waitForTimeout(5000);

      //await profileCard.waitFor({ state: 'visible', timeout: 5000 });


   const options:Locator = page.locator("ul>li");

   const count = await options.count();

   console.log('Number of options:', count); //8

   //console.log('5th option text:', await options.nth(4).textContent()); //5th option text: smart watches
    



  // await page.waitForTimeout(5000);

  for (let i = 0; i < count; i++) {

       const text = await options.nth(i).innerText();
if ( text==='smart watches') {
    options.nth(i).click(); 
        
        break;
      }
  }

});

   




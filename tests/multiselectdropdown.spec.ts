import {expect, test,Locator} from '@playwright/test';

test('multi select dropdown actions', async ({page}) => {
  await page.goto('https://testautomationpractice.blogspot.com/') 

  //await page.locator('#colors').selectOption(['Red', 'Blue', 'Green']); // Fill the input box with text
    //await page.locator('#colors').selectOption(['red', 'blue', 'green']); // Fill the input box with text
   // await page.locator('#colors').selectOption(['red', 'blue', 'white']); // Fill the input box with text
    //await page.locator('#colors').selectOption([{label: 'Red'}, {label: 'Yellow'}, {label: 'Green'}]); // Fill the input box with text
        await page.locator('#colors').selectOption([{index: 0}, {index: 4}, {index: 2}]); // Fill the input box with text


const dropdownOptions : Locator = page.locator('#colors>option');
await expect(dropdownOptions).toHaveCount(7); // Assert that there are 11 options in the dropdown


 const optionsText : string[] = await (await dropdownOptions.allTextContents()).map(option => option.trim()); // Get the text of all options in the dropdown
console.log('Dropdown options:', optionsText); // Log the text of all options in the dropdown



for (const option of optionsText) {
  console.log(option); // Log the option element }
}

// //await page.waitForTimeout(5000)

// const dropdownOptions : Locator = page.locator('#colors>option');



// expect(optionsText).toContain('Japan'); // Assert that the options in the dropdown are as expected






// }
await page.waitForTimeout(5000)

});
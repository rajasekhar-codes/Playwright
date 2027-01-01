import {expect, test,Locator} from '@playwright/test';

test('single select dropdown actions', async ({page}) => {
  await page.goto('https://testautomationpractice.blogspot.com/') 

 // await page.locator('#country').selectOption('India'); // Fill the input box with text
  //await page.locator('#country').selectOption({ value: 'india' }); // Fill the input box with text
// await page.locator('#country').selectOption({ label: 'India' }); // Fill the input box with text
   await page.locator('#country').selectOption({ index: 3 }); // Fill the input box with text

//await page.waitForTimeout(5000)

const dropdownOptions : Locator = page.locator('#country>option');
await expect(dropdownOptions).toHaveCount(10); // Assert that there are 11 options in the dropdown

const optionsText : string[] = await (await dropdownOptions.allTextContents()).map(option => option.trim()); // Get the text of all options in the dropdown
//console.log('Dropdown options:', optionsText); // Log the text of all options in the dropdown
expect(optionsText).toContain('Japan'); // Assert that the options in the dropdown are as expected


for (const option of optionsText) {
  console.log(option); // Log the option element




}
});
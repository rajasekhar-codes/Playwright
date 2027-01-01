import {expect, test,Locator} from '@playwright/test';

test('sorted dropdown', async ({page}) => {
  await page.goto('https://testautomationpractice.blogspot.com/') 


const dropdownOptions : Locator = page.locator('#animals>option');

//console.log('Dropdown options:', await dropdownOptions.allTextContents()); // Log the text of all options in the dropdown
const optionsText : string[] = await (await dropdownOptions.allTextContents()).map(option => option.trim()); // Get the text of all options in the dropdown

const originalOptionsText : string[] = [...optionsText]; // Create a copy of the original options text
const sortedOptionsText : string[] = [...optionsText].sort(); // Create a sorted copy of the options text
expect(originalOptionsText).toEqual(sortedOptionsText); // Assert that the original options text is equal to the sorted options text

// }
//await page.waitForTimeout(5000)



});
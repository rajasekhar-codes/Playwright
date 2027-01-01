import {expect, test,Locator} from '@playwright/test';

test('Comparing methods', async ({page}) => {
  await page.goto('https://demowebshop.tricentis.com/') 

  const products: Locator = page.locator('.product-title');

  await page.waitForTimeout(3000);

  console.log(await products.nth(1).innerText());

  console.log(await products.nth(1).textContent());

  const count = await products.count();

// for (let i = 0; i < count; i++) {

//     const innerText = await products.nth(i).innerText();
//     console.log('Inner Text of product', i + 1, ':', innerText);
//     const textContent = await products.nth(i).textContent();
//     //console.log(textContent).trim());
// }

const allInnerText = await products.allInnerTexts();
console.log('All Inner Texts:', allInnerText);

const allTextContent = await (await products.allTextContents()).map(option => option.trim());
console.log('All Text Contents:', allTextContent);

const productLocators = await products.all(); // Get all product locators

for (const productLocator of productLocators) {

    const innerText = await productLocator.innerText();

}





// allinnerText() returns the visible text of an element, while textContent() returns the text content of an element, including
// alltextContent hidden text. In most cases, innerText() is preferred for getting the visible text of an element, while textContent() is used for getting the raw text content of an element.



}); 
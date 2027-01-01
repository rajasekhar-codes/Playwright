import { test, expect } from '@playwright/test';
test('Test XPath Axis - check all elements', async ({ page }) => {
  await page.goto('https://www.w3schools.com/html/html_tables.asp');

  //self

  const germany = page.locator("//td[text()='Germany']/self::td");
  await expect(germany).toHaveText('Germany');

//parent
  const parent = page.locator("//td[text()='Germany']/parent::tr");
  await expect(parent).toContainText('Alfreds Futterkiste	Maria Anders	Germany');

  await expect(parent).toContainText('Alfreds Futterkiste	Maria Anders	Germany');
  await expect(parent).toContainText('Germany');
  console.log(await parent.textContent());

  //second row cells
  const secondRowCells = page.locator("//table[@id='customers']//tr[2]/child::td");
  await expect(secondRowCells).toHaveCount(3);
  await expect(secondRowCells.nth(0)).toHaveText('Alfreds Futterkiste');
  await expect(secondRowCells.nth(1)).toHaveText('Maria Anders');
  await expect(secondRowCells.nth(2)).toHaveText('Germany');

  //ancestor
  const ancestor = page.locator("//td[text()='Germany']/ancestor::table");
  await expect(ancestor).toHaveAttribute('id', 'customers');

  //following
  const following = page.locator("//td[text()='Germany']/following::td");
  await expect(following).toHaveCount(35);
 
  //following-sibling
  const followingSibling = page.locator("//td[text()='Germany']/following-sibling::td");
  await expect(followingSibling).toHaveCount(0);
  // await expect(followingSibling.nth(0)).toHaveText('Island Trading');
  // await expect(followingSibling.nth(1)).toHaveText('UK');

//following-sibling with parent
  const followingSiblingWithParent = page.locator("//td[text()='Germany']/parent::tr/following-sibling::tr");
  await expect(followingSiblingWithParent).toHaveCount(5);
  await expect(followingSiblingWithParent.nth(0)).toContainText('Island Trading');

  //preceding
  const preceding = page.locator("//td[text()='Germany']/preceding::td");
  await expect(preceding).toHaveCount(2);
  
  //preceding-sibling
  const precedingSibling = page.locator("//td[text()='Germany']/preceding-sibling::td");
  await expect(precedingSibling).toHaveCount(2);
  await expect(precedingSibling.nth(0)).toHaveText('Alfreds Futterkiste');
  await expect(precedingSibling.nth(1)).toHaveText('Maria Anders');








});
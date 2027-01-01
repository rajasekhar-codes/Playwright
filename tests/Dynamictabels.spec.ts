import { expect, test, Locator } from '@playwright/test';

test('Dynamic tables', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/dynamic-table/');

  const tableLocator: Locator = page.locator('table.table tbody');
  await expect(tableLocator).toBeVisible();

  const rows: Locator[] = await tableLocator.locator('tr').all();
  console.log('Total rows:', rows.length);
  expect(rows).toHaveLength(4);


  let cpuload = "";

  for (const row of rows) {
    const Proceesname :string = await row.locator("td").nth(0).innerText();

    if (Proceesname === "Chrome") {

      cpuload =  await row.locator('td:has-text("%")').innerText();
    // cpuload =  await row.locator("td",{hasText:"%"}).innerText()
   // cpuload = await row.locator('td', { hasText: '%' }).innerText();

    console.log(cpuload)
    break;

    }

}
await page.waitForTimeout(5000)

    const yellowboxtext :string = await page.locator("#chrome-cpu").innerText();

    if (yellowboxtext.includes('cpuload')) 
    {
      console.log("cpu load of chrome is equl");
    }
    else {
       console.log("cpu load of chrome is not equal");
    }
    



//step no 2 



});



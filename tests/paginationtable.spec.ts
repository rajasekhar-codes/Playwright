import { expect, test, Locator } from '@playwright/test';

test('Dynamic tables pagination', async ({ page }) => {
  await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');


  const searchbox = page.locator('#dt-search-0');
  await searchbox.fill("Zorita Serrano")
  await page.waitForTimeout(5000)


const rows = await page.locator("#example tbody tr").all();


    if(rows.length>=1)
    {
        let matchFound = false;
        for(let row of rows)
        {
            const text=await row.innerText();
            if(text.includes('Zorita Serrano'))
            {
                console.log("Record exists -found")
                matchFound = true;
                break;
            }
        }
        expect (matchFound).toBeTruthy()
    }
    else{
        console.log("No Rows found with search text")
    }


});





   



//     //const rowsLocator = page.locator('#example tbody tr');






//   const rowsLocator = page.locator('#example tbody tr');
//   await expect(rowsLocator.first()).toBeVisible();

//   let hasMorePages = true;

//   while (hasMorePages) {
//     // Re-fetch rows for the current page inside the loop
//     const rows: Locator[] = await rowsLocator.all();

//     for (const row of rows) {
//       console.log(await row.innerText());
//     }

//     const nextButton: Locator = page.locator("button[aria-label='Next']");
//     const className = await nextButton.getAttribute('class');
//     const isDisabled = (await nextButton.isDisabled()) || className?.includes('disabled');

//     if (isDisabled) {
//       hasMorePages = false;
//     } else {
//       await nextButton.click();
//       // Wait for table rows to update after clicking Next
//       await page.waitForTimeout(500);
//     }
//   }


// //aproach #1
//      const dropdown: Locator = page.locator('#dt-length-0');
//       await dropdown.selectOption({label:'25'});


//       const rows = await page.locator("#example tbody tr").all();

//       expect (rows.length).toBe(25)

//       //aproach #2

//       const rows2 = await page.locator("#example tbody tr")
//       expect (rows2).toHaveCount(25);



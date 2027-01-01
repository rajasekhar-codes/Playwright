

      import { test, expect, Locator } from '@playwright/test';
import console, { count } from 'node:console';

test("all tables", async ({ page }) => {
    // 1. Properly await navigation
    await page.goto("https://testautomationpractice.blogspot.com/");

    const table:Locator = page.locator("table[name='BookTable']>tbody");
    await expect (table).toBeVisible

    // all the rows  

   const rows: Locator =  page.locator("table[name='BookTable']  tbody tr")
    await expect (rows).toHaveCount(7); //aproach1



    

    const rowcount: number = await rows.count();
    console.log("Number of rows in table ",rowcount) // apraoch 2
    expect (rowcount).toBe(7);


     const rows2: Locator =  table.locator("tr")


    //count of headers or columns

     const columns: Locator =  rows.locator("th");
    const columnscount: number = await columns.count();
          expect (columnscount).toBe(4);
        console.log("Number of columns in table ",columnscount) // apraoch 3


        const secondrowcell:Locator = rows.nth(2).locator('td')
      const secondrowcelltext: string[] = await secondrowcell.allTextContents()
      await expect(secondrowcell).toContainText(['Java']);
      console.log(secondrowcelltext)


      for (let text of secondrowcelltext) {

        console.log(text)
      }

      const allRowdata = await rows.all();

       for (let row of allRowdata.slice(1)) {

        
            const cell = await row.locator('td').allInnerTexts();
       }


  const mukeshBooks:string[]=[];
   let totalPrice:number = 0;

for(let row of allRowdata.slice(1))  // slice(1) --> skip header row
{
    const cells=await row.locator('td').allInnerTexts();
    const author=cells[1];
    const price=cells[3];

    //const price=cells[3];

        totalPrice=totalPrice+parseInt(price);
    }
    console.log("Total price: ",totalPrice)
    expect (totalPrice).toBe(7100); //assertion



//     const book=cells[0];

//     if(author === 'Mukesh')
//     {
//         console.log(`${author} \t ${book}`)
//         mukeshBooks.push(book);
//     }
// }
//       expect(mukeshBooks).toHaveLength(2);

      





    });

 


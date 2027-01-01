
import { expect, test, type Locator } from '@playwright/test';

test('Text box actions', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const textbox: Locator = page.locator('#name');
    await expect (textbox).toBeVisible();
    await expect (textbox).toBeEnabled();
       // await  (textbox).fill('Raja Sekhar');





      const maxlength : string | null = await textbox.getAttribute('maxlength'); // Get the value of the 'maxlength' attribute
      expect(maxlength).toBe('15'); // Assert that the 'maxlength' attribute is '15'

     await  (textbox).fill('Raja Sekhar');
     const textContent = await textbox.textContent();
     const enteredText : string = await  textbox.inputValue(); 

     console.log('Text content:',enteredText); // Log the text content of the textbox
     expect(enteredText).toBe('Raja Sekhar'); // Assert that the entered text is 'Raja Sekhar'
             await page.waitForTimeout(5000);

});




             test('Radio Button actions', async ({page}) => {
  await page.goto('https://testautomationpractice.blogspot.com/')

  const radioButton : Locator = page.locator('#male');
    await expect (radioButton).toBeVisible();
    await expect (radioButton).toBeEnabled();
   expect (await (radioButton).isChecked()).toBe(false); // Assert that the radio button is not checked initially
       await  radioButton.check(); // Check the radio button
       expect(await (radioButton).isChecked()).toBe(true)
              await expect (radioButton).toBeChecked()

              await page.waitForTimeout(5000)

             });


             ////

             test('checkbox actions', async ({page}) => {
  await page.goto('https://testautomationpractice.blogspot.com/')

  const SundayCheckbox : Locator = page.getByLabel('Sunday');
  await SundayCheckbox.check();
                await expect (SundayCheckbox).toBeChecked()
                              await page.waitForTimeout(5000)

 const days : string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];    
 const checkboxes : Locator[] = days.map(day => page.getByLabel(day));
  expect(checkboxes.length).toBe(7); // Assert that there are 7 checkboxes



  //////


 for (const checkbox of checkboxes) {
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }


for (const checkbox of checkboxes.slice(-3)) {
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  }
  //await page.waitForTimeout(6000)




for (const checkbox of checkboxes) {
   
  if (await checkbox.isChecked()) {

    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  }
    else {

    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }}
  await page.waitForTimeout(6000)




const indexes:number[] = [1, 3, 6]; // Indexes of checkboxes to be checked

for (const index of indexes) { 

checkboxes[index].check();
await expect(checkboxes[index]).toBeChecked();

  await page.waitForTimeout(3000)
}

const weekname:string = 'Wednesday'; // Name of the checkbox to be checkeed
for (const label of days) {

  if (label.toLocaleLowerCase() === weekname.toLocaleLowerCase()) {
    const checkbox = page.getByLabel(label);
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }


}




});


  //await page.waitForTimeout(6000)



          









  


import { expect, test, Locator } from '@playwright/test';

test('Simple dialog', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  //const tableLocator: Locator =

  // register dialog handler

  page.on('dialog', dialog => {

    console.log("Dialog type is:", dialog.type())
    expect (dialog.type()).toContain('alert')
    console.log("Dialog Text:", dialog.message()); 
     expect (dialog.message()).toContain('I am an alert box!')

    dialog.accept()});

   await page.locator('#alertBtn').click();
  //await expect(tableLocator).click();
  await page.waitForTimeout(5000)

});



test('confirm dialog', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  //const tableLocator: Locator =

  // register dialog handler

  page.on('dialog', dialog => {

    console.log("Dialog type is:", dialog.type())
    expect (dialog.type()).toContain('confirm')
    console.log("Dialog Text:", dialog.message()); 
     expect (dialog.message()).toContain('Press a button!')

    //dialog.accept()
    dialog.dismiss()

});

   await page.locator('#confirmBtn').click();
      const text : String = await page.locator('#demo').innerText();
      console.log(text)
      await expect (text).toContain("You pressed Cancel!")

  //await expect(tableLocator).click();
  await page.waitForTimeout(5000)

});



test('Prompt alert', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  //const tableLocator: Locator =

  // register dialog handler

  page.on('dialog', dialog => {

    console.log("Dialog type is:", dialog.type())
    expect (dialog.type()).toContain('prompt')
    console.log("Dialog Text:", dialog.message()); 
     expect (dialog.message()).toContain('Please enter your name:')
     expect (dialog.defaultValue()).toContain("Harry Potter")

    dialog.accept("SN")
    //dialog.dismiss()

});

   await page.locator('#promptBtn').click();
      const text : String = await page.locator('#demo').innerText();
      console.log(text)
      await expect (text).toContain( "Hello SN! How are you today?")

  //await expect(tableLocator).click();
  await page.waitForTimeout(5000)

});




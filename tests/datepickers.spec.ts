import { expect, test, Page,Locator } from '@playwright/test';

async function selectDate(
  targetYear: string,
  targetMonth: string,
  targetDate: string,
  page: Page,
  isFuture = false
) {
  while (true) {
    const currentMonth = (await page.locator('.ui-datepicker-month').textContent())?.trim();
    const currentYear = (await page.locator('.ui-datepicker-year').textContent())?.trim();

    if (currentMonth === targetMonth && currentYear === targetYear) {
      break;
    }

    if (isFuture) {
      await page.locator('.ui-datepicker-next').click();
    } else {
      await page.locator('.ui-datepicker-prev').click();
    }
  }

  const allDates = await page.locator('.ui-datepicker-calendar td').all();

  for (const dt of allDates) {
    const dateText = (await dt.innerText()).trim();
    if (dateText === targetDate) {
      await dt.click();
      break;
    }
  }
}

test('j-query date pickers', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const dateInput = page.locator('#datepicker');
  await expect(dateInput).toBeVisible();
  await dateInput.fill('06/20/2025');
  await dateInput.click();

  //await selectDate('1969', 'March', '14', page, false);

    await selectDate('2070', 'March', '14', page, true);


  //await expect(dateInput).toHaveValue('03/14/1969');


});

import { test, expect, Locator } from '@playwright/test';

function parseMonthYear(text: string): Date {
  return new Date(`${text} 1`);
}

async function selectBookingDate(
  calendarPanel: Locator,
  targetMonth: string,
  targetYear: string,
  targetDay: string
) {
  const calendarHeader = calendarPanel.getByRole('heading', { level: 3 }).first();
  const nextBtn = calendarPanel.getByRole('button', { name: 'Next month' });
  const prevBtn = calendarPanel.getByRole('button', { name: 'Previous month' });

  const targetDate = parseMonthYear(`${targetMonth} ${targetYear}`);
  const targetGrid = calendarPanel.getByRole('grid', { name: `${targetMonth} ${targetYear}` });

  while (!(await targetGrid.isVisible())) {
    const currentMonthYear = (await calendarHeader.innerText()).trim();
    const currentDate = parseMonthYear(currentMonthYear);

    if (targetDate > currentDate) {
      if (!(await nextBtn.isVisible())) {
        throw new Error(`Date ${targetMonth} ${targetDay}, ${targetYear} is beyond the available booking range.`);
      }
      await nextBtn.click();
    } else if (targetDate < currentDate) {
      if (!(await prevBtn.isVisible())) {
        throw new Error(`Cannot select past date ${targetMonth} ${targetDay}, ${targetYear} on Booking.com.`);
      }
      await prevBtn.click();
    } else {
      break;
    }
  }

  const dayCell = targetGrid.getByRole('checkbox', {
    name: new RegExp(`${targetMonth} ${targetDay}, ${targetYear}`, 'i'),
  });

  if (await dayCell.isDisabled()) {
    throw new Error(`Date ${targetMonth} ${targetDay}, ${targetYear} is disabled and cannot be selected.`);
  }

  await dayCell.click();
}

test('Booking.com Date Picker Test - Check-in and Check-out', async ({ page }) => {
  await page.addLocatorHandler(
    page.getByRole('button', { name: 'Dismiss sign-in info.' }),
    async (button) => {
      await button.click();
    }
  );

  await page.goto('https://www.booking.com/');

  const datePickerBtn = page.getByRole('button', { name: /Select dates/i });
  const calendarPanel = page.getByRole('tabpanel', { name: 'Calendar' });

  // Open the calendar if it isn't already expanded
  await expect(async () => {
    if (!(await calendarPanel.isVisible())) {
      await datePickerBtn.click();
    }
    await expect(calendarPanel).toBeVisible({ timeout: 2000 });
  }).toPass({ timeout: 15000 });

  // ==== Check-in Date Selection ====
  await selectBookingDate(calendarPanel, 'June', '2027', '1');

  // ==== Check-out Date Selection ====
  await selectBookingDate(calendarPanel, 'June', '2027', '5');

  // Verify both dates are reflected on the trigger button
  await expect(datePickerBtn).toContainText(/Jun 1/);
  await expect(datePickerBtn).toContainText(/Jun 5/);
});

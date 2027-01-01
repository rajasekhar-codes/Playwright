import { expect, test } from '@playwright/test';

test('bootstrap hidden dropdown', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Login to the application
  await page.locator("input[name='username']").fill('Admin');
  await page.locator("input[name='password']").fill('admin123');
  await page.locator("button[type='submit']").click();

  // Wait for dashboard to load before navigating
  await expect(page).toHaveURL(/dashboard/);

  // Navigate to PIM and open the Job Title custom dropdown
  await page.getByRole('link', { name: 'PIM' }).click();
  await page.locator('form i').nth(2).click();

  await page.waitForTimeout(2000); // Wait for the dropdown to be fully rendered

  // Wait for the hidden listbox options to become visible
  const dropdownOptions = page.locator("div[role='listbox'] span");

  console.log('Dropdown options:', await dropdownOptions.allTextContents()); // Log the text of all options in the dropdown

  const count = await dropdownOptions.count();
  console.log('Number of options:', count);

  for (let i = 0; i < count; i++) {
    const optionText = await dropdownOptions.nth(i).textContent();
    console.log(`Option ${i + 1}: ${optionText}`);
    if (optionText === 'Software Engineer') {
      await dropdownOptions.nth(i).click();
        await page.waitForTimeout(2000); // Wait for the dropdown to be fully rendered

      break;
    }
  }

  // Assert that the first option is visible
 // await expect(dropdownOptions.first()).toBeVisible();
});

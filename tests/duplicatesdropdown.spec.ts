import { expect, test, Locator } from '@playwright/test';

test('duplicates dropdown', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const dropdownOptions: Locator = page.locator('#animals > option');
  const optionsText: string[] = (await dropdownOptions.allTextContents()).map(option => option.trim());

  const myset = new Set<string>();
  const duplicates: string[] = [];

  for (const option of optionsText) {
    if (myset.has(option)) {
      duplicates.push(option);

    } else {
      myset.add(option); // Fixed: add 'option' (string), not 'duplicates' (string[])
    }
  }


  if (duplicates.length > 0) {
    console.log('Duplicates found:', duplicates);
  } else {
    console.log('No duplicates found');
  }

  // Fails the test if any duplicate dropdown options exist
  expect(duplicates, `Unexpected duplicate options: ${duplicates.join(', ')}`).toHaveLength(0);
});



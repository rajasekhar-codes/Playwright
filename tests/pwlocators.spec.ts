import { test, expect } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

test('Verify playwright locators', async ({ page, context }, testInfo) => {
  await page.goto(pathToFileURL(path.resolve(__dirname, 'Pratice.html')).href);

  await context.tracing.start({
    screenshots : true,
    snapshots : true

  });
  // getByRole()
  await expect(
    page.getByRole('heading', {
      name: 'Playwright Locator Practice',
      exact: true
    })
  ).toBeVisible();

  await page.getByRole('button', { name: 'Save Changes' }).click();

  await expect(
    page.getByRole('status', { name: 'Action result' })
  ).toHaveText('Demo: changes saved.');

  // getByText()
  await expect(
    page.getByText('Practice locating this visible message by its text.', {
      exact: true
    })
  ).toBeVisible();

  // getByLabel() and getByPlaceholder()
  await expect(page.getByLabel('Full Name')).toBeVisible();
  await page.getByPlaceholder('Enter your full name...').fill('John Doe');
  await page.getByLabel('Email Address').fill('john@example.com');

  await page.getByRole('button', { name: 'Submit Profile' }).click();

  await expect(
    page.getByRole('status', { name: 'Profile submission result' })
  ).toHaveText('Demo: profile submitted for John Doe.');

  // getByAltText()
  await expect(
    page.getByAltText('Smart Watch Wearable Image')
  ).toBeVisible();

  await expect(
    page.getByAltText('iPhone Smartphone Image')
  ).toBeVisible();


  const helpButton = page.getByTitle('Show help tips');

await expect(helpButton).toHaveText('Help');
await helpButton.click();

await expect(
  page.getByText('Use the form to practice label and placeholder locators.')
).toBeVisible();
  // getByTestId()
  await expect(page.getByTestId('card-admin')).toBeVisible();


  await expect(page.getByTitle('Show help tips')).toHaveText('Help');

    await expect(page.getByTestId('card-admin')).toBeVisible();


  // CSS and XPath using locator()
  await expect(page.locator('#css-example')).toBeVisible();
  await expect(
    page.locator('//button[@id="xpath-example"]')
  ).toBeVisible();

  await context.tracing.stop({ path: testInfo.outputPath('trace.zip') });
});

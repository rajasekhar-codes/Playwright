import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.eenadu.net/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('link', { name: 'తాజా వార్తలు' }).first().click();
  await page.getByRole('button', { name: 'మరిన్ని' }).click();
  await page.getByRole('button', { name: 'మరిన్ని' }).click();

  await page.getByRole('navigation').getByText('ఆంధ్రప్రదేశ్').click();
  await page.getByRole('link', { name: 'రాష్ట్ర వార్తలు' }).click();

  await expect(page.getByRole('heading', { name: 'ఆంధ్రప్రదేశ్ వార్తలు' })).toBeVisible();
  await page.getByRole('button', { name: 'మరిన్ని' }).click();
});

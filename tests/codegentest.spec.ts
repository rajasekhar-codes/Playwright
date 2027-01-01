import { test, expect } from '@playwright/test';

test('sakshi portal navigation and media test', async ({ page }) => {
  // 1. Block ad networks so dynamic overlays never block interactions
  await page.route('**/*{doubleclick,googlesyndication,googleadservices,adservice,taboola}**', (route) =>
    route.abort()
  );

  // 2. Navigate with 'domcontentloaded' for fast initial load
  await page.goto('https://www.sakshi.com/', { waitUntil: 'domcontentloaded' });

  // 3. Open the navigation drawer and click the top-level 'ఫొటోలు' link
  await page.getByRole('button', { name: '' }).click();
  await page
    .getByRole('dialog')
    .locator('> ul > li > a')
    .filter({ hasText: /^ఫొటోలు$/ })
    .click();
  await expect(page).toHaveURL(/\/photos/);

  // 4. Return to Home via the visible header logo and wait for homepage content to settle
  await page.getByRole('link', { name: 'Sakshi Home page', exact: true }).click();
  await expect(page).toHaveURL('https://www.sakshi.com/');
  await expect(page.getByRole('tab', { name: 'Latest News' })).toBeVisible();

  // 5. Click the inner Login button and verify navigation to /user/login
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/\/user\/login/);
  await page.goBack({ waitUntil: 'domcontentloaded' });

  // 6. Verify key navigation link and Latest News tab
  await expect(page.getByRole('link', { name: 'సినిమా' }).first()).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Latest News' })).toBeVisible();

  // 7. Handle the Facebook social link (opens in a new tab/popup)
  const [facebookPage] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('navigation', { name: 'custom menu' }).getByLabel('Click to go to our Facebook').click(),
  ]);
  await facebookPage.close();

  // 8. Interact with the embedded YouTube player cleanly
  const youtubeIframe = page.locator('iframe[src*="youtube.com/embed"]').first();
  await expect(youtubeIframe).toBeVisible();
  await youtubeIframe.hover();

  const youtubeFrame = youtubeIframe.contentFrame();
  await youtubeFrame.locator('.html5-video-player').click();
});

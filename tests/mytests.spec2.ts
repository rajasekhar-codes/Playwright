import { test, expect } from '@playwright/test';


test("verify page URL", async ({ page }) => {
    // 1. Properly await navigation
    await page.goto("https://www.flipkart.com/");

    let url: string = await page.url();
    console.log("URL:", url);

    // 2. Fix the expected URL to match Flipkart's actual URL
    await expect(page).toHaveURL("https://www.flipkart.com/");
});
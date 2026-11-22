import { test, expect } from '@playwright/test';

test("verify page title", async ({ page }) => {
    // 1. Properly await navigation
    await page.goto("https://www.flipkart.com/");

    let title: string = await page.title();
    console.log(title);

    // 2. Fix the expected title to match Flipkart's actual title
    await expect(page).toHaveTitle("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!");
});





test("verify page URL", async ({ page }) => {
    // 1. Properly await navigation
    await page.goto("https://www.flipkart.com/");

    let url: string = await page.url();
    console.log("URL:", url);

    // 2. Fix the expected URL to match Flipkart's actual URL
    await expect(page).toHaveURL("https://www.flipkart.com/");
});
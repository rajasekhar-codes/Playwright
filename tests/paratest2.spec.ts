import { test, expect } from '@playwright/test';

const loginTestData: string[][] = [
    ["laura.taylor1234@example.com", "test123", "valid"],
    ["invaliduser@example.com", "test321", "invalid"],
    ["validuser@example.com", "testxyz", "invalid"],
    ["", "", "invalid"],
];











test.describe("Login valid and invalid data", () => {

    for (const [email, password, validity] of loginTestData) {

        // 1. Dynamic test title so every iteration is unique
        test(`Login test with ${validity} data: "${email}"`, async ({ page }) => {

            await page.goto('https://demowebshop.tricentis.com/login');

            // 2. Use loop variables instead of hardcoded strings
            await page.locator('#Email').fill(email);
            await page.locator('#Password').fill(password);
            await page.locator('input[value="Log in"]').click();

            if (validity.toLowerCase() === 'valid') {
                // Assert logout link is visible - indicates successful login
                const logoutLink = page.locator('a[href="/logout"]');
                await expect(logoutLink).toBeVisible({ timeout: 5000 });
            } else {
                // Assert either summary error or field-level error (for blank email) is visible
                const errorMessage = page.locator('.validation-summary-errors, .field-validation-error').first();
                await expect(errorMessage).toBeVisible({ timeout: 5000 });

                // Assert user is still on the login page
                await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
            }
        });
    }
});

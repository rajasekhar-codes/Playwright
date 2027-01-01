import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

// Resolves path relative to this spec file (assuming this file is inside tests/)
const jsonPath = path.resolve(__dirname, 'testdata/data.json');

interface LoginData {
    email: string;
    password: string;
    validity: string;
}

const loginTestData: LoginData[] = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));





test.describe("Login valid and invalid data", () => {

    loginTestData.forEach(({ email, password, validity }, index) => {

        test(`#${index + 1} Login test with ${validity} data: "${email}"`, async ({ page }) => {

            await page.goto('https://demowebshop.tricentis.com/login');

            await page.locator('#Email').fill(email);
            await page.locator('#Password').fill(password);
            await page.locator('input[value="Log in"]').click();

            if (validity.toLowerCase() === 'valid') {
                const logoutLink = page.locator('a[href="/logout"]');
                await expect(logoutLink).toBeVisible({ timeout: 5000 });
            } else {
                const errorMessage = page.locator('.validation-summary-errors, .field-validation-error').first();
                await expect(errorMessage).toBeVisible({ timeout: 5000 });
                await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
            }
        });
    });
});

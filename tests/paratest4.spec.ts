import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

interface LoginData {
    email: string;
    password: string;
    validity: string;
}

// Resolves path relative to this spec file (assuming this file is inside tests/)
const csvPath = path.resolve(__dirname, 'testdata/login_test_data.csv');
const fileContent = fs.readFileSync(csvPath, 'utf-8');

const records: LoginData[] = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
});

test.describe("Login valid and invalid data", () => {

    for (const data of records) {

        test(`Login test with "${data.validity}" data: "${data.email}"`, async ({ page }) => {

            await page.goto('https://demowebshop.tricentis.com/login');

            await page.locator('#Email').fill(data.email);
            await page.locator('#Password').fill(data.password);
            await page.locator('input[value="Log in"]').click();

            if (data.validity.toLowerCase() === 'valid') {
                const logoutLink = page.locator('a[href="/logout"]');
                await expect(logoutLink).toBeVisible({ timeout: 5000 });
            } else {
                const errorMessage = page.locator('.validation-summary-errors, .field-validation-error').first();
                await expect(errorMessage).toBeVisible({ timeout: 5000 });
                await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
            }
        });
    }
});

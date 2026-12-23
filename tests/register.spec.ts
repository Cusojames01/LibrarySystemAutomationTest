import {test , expect } from '@playwright/test';

test('Registration Testing', async ({page})=>{

await page.goto('http://127.0.0.1:8000/register');



await page.locator('#name').fill("jimmy cuso");

await page.locator('#email').fill("cusojimmy@gmail.com");

await page.locator('#password').fill("jimmy122");

await page.locator('#password_confirmation').fill("jimmy122");

await page.locator('button[type="submit"]').click();

await expect(page).toHaveURL(/\/login$/);
await expect(page.getByText('Registration successful!')).toBeVisible();

});


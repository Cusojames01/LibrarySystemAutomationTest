import {test, expect} from '@playwright/test';

test('Admin_Librarian login', async({page})=>{

 await page.goto('http://127.0.0.1:8000/login');

await page.locator('input[name="email"]').fill("librarian@library.test");
await page.locator('input[name="password"]').fill("Librarian1217319");

await page.getByRole('button',{name:'Login'}).click();
await expect(page).toHaveURL(/\/librarian\/dashboard$/);
await expect(page.getByText('Hello Librarian')).toBeVisible();
console.log("Succesfully log in ");

//logout
await page.getByRole('button', { name: 'Logout' }).click();

  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByText('Welcome back! Please login to your account')).toBeVisible();
  console.log('Successfully logged out');
});


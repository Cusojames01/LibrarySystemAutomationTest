import {test ,expect } from '@playwright/test';

test('Login Test', async({page})=>{
 
    await page.goto('http://127.0.0.1:8000/login');
    
    await page.locator('input[name="email"]').fill("jamesolandriacuso@gmail.com");
     
    await page.locator('input[name="password"]').fill("James1217319");

    await page.locator('button[type="submit"]').click();
    
    await expect(page).toHaveURL(/\/dashboard$/);

    await expect(page.getByText('Dashboard')).toBeVisible();
    console.log("Succesfully logged in and your in dashboard");
});


//npx playwright test tests/login.spec.ts pag mag test for certain file 
//passed


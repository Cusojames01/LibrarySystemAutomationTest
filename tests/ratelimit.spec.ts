import {test , expect} from '@playwright/test';

test('Rate Limiter Testing ', async({page})=>{
 await page.goto('http://127.0.0.1:8000/login');

 for(let i = 1; i<=3;i++){
 await page.locator('input[name="email"]').fill("jamesolandriacuso@gmail.com");
     
    await page.locator('input[name="password"]').fill("James1217");

    await page.locator('button[type="submit"]').click();
    await expect(page.locator('input[name="password"]')).toHaveValue(''); // hintay mag-reload
  }

  await expect(page.locator('#countdown')).toBeVisible();
 
});
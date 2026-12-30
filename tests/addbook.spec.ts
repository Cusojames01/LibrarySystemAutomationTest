import { test, expect} from '@playwright/test';

test('Add Book ', async({page})=>{


const newdata= Date.now();
const title = `Winnie the Pooh ${newdata}`;
const isbn = `092-${newdata}`;

await page.goto('http://127.0.0.1:8000/login');
await page.locator('input[name="email"]').fill("librarian@library.test");
await page.locator('input[name="password"]').fill("Librarian1217319");

await page.getByRole('button',{name:'Login'}).click();
await expect(page).toHaveURL(/\/librarian\/dashboard$/);
await expect(page.getByText('Hello Librarian')).toBeVisible();
console.log("Succesfully log in ");

await page.getByRole('button', { name: '+ Add Book' }).click();
const modal = page.locator('#addBook');
 await expect(modal).toBeVisible();


await modal.locator('input[name="title"]').fill(title);
await modal.locator('input[name="author"]').fill("Unknown");
await modal.locator('input[name="isbn"]').fill(isbn);
await modal.locator('input[name="category"]').fill("Fictions");
await modal.locator('input[name="published_year"]').fill("1980");
await modal.locator('#quantity').fill("2");
await modal.getByRole('button', {name:'Save'}).click();


});
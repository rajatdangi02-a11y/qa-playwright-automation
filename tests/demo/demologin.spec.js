import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://freenft.com/');
  await page.getByRole('button', { name: 'LOG IN' }).first().click();
  await page.getByRole('textbox', { name: 'Email' }).fill('rajatdangi02@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('P@ssw0rd@123');
  await page.getByRole('button', { name: 'SIGN IN', exact: true }).click();
});
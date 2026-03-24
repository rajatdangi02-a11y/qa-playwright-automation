const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');

test.setTimeout(60000);

test.describe('Herokuapp Login Tests', () => {

  test('Valid login should succeed and logout should work @smoke', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.navigate();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  await expect(await dashboardPage.getFlashMessage())
    .toContainText('You logged into a secure area!');

  await dashboardPage.logout();

  await expect(await loginPage.getFlashMessage())
    .toContainText('You logged out of the secure area!');
});


 test('Invalid login should show error message @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('wronguser', 'wrongpassword');

    const message = await loginPage.getFlashMessage();
    await expect(message).toContainText('Your username is invalid!');

    await expect(await loginPage.isErrorVisible()).toBeTruthy();

  });

});

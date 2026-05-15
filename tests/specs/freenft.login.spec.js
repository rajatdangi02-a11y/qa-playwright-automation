const { test, expect } = require('@playwright/test');
const LoginModalPage = require('../pages/LoginModalPage');

test.describe('@freenft @login FreeNFT Email Login', () => {

  test('@smoke Invalid email/password shows error message', async ({ page }) => {
    const loginModal = new LoginModalPage(page);

    await page.goto('https://freenft.com');

    await loginModal.openLoginModal();
    await loginModal.loginWithEmail(
      'invaliduser@test.com',
      'wrongpassword'
    );

    await expect(
      loginModal.invalidCredentialsError
    ).toBeVisible();
  });

  test('@smoke Valid email/password logs user in', async ({ page }) => {
  const loginModal = new LoginModalPage(page);

  await page.goto('https://freenft.com');
  await loginModal.openLoginModal();
  await loginModal.loginWithEmail(
    process.env.FREENFT_EMAIL,
    process.env.FREENFT_PASSWORD
  );

  await page.waitForTimeout(6000);

  const isLoggedIn = await page.evaluate(() => {
    return Object.keys(localStorage).some(key => key.includes('fnft'));
  });

  expect(isLoggedIn).toBeTruthy();
});
});

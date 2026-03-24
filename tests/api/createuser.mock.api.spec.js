const { test, expect } = require('@playwright/test');

test('@api Mocked POST create user returns success', async ({ page }) => {

  // 1️⃣ REGISTER MOCK FIRST
  await page.route('**/api/users', async route => {
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({
        name: 'Rajat',
        job: 'QA Engineer',
        id: '123',
        createdAt: new Date().toISOString()
      })
    });
  });

  // 2️⃣ THEN SEND REQUEST
  const response = await page.request.post('https://reqres.in/api/users', {
    data: {
      name: 'Rajat',
      job: 'QA Engineer'
    }
  });

  // 3️⃣ ASSERTIONS
  expect(response.status()).toBe(201);

  const responseBody = await response.json();
  expect(responseBody.name).toBe('Rajat');
  expect(responseBody.job).toBe('QA Engineer');
  expect(responseBody.id).toBeDefined();
});

const { test, expect } = require('@playwright/test');

test('@api Mocked POST create user returns success', async ({ page }) => {

  // Register mock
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

  // Browser request (this WILL be intercepted)
  const response = await page.evaluate(async () => {

    const res = await fetch('https://reqres.in/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: 'Rajat',
        job: 'QA Engineer'
      })
    });

    return {
      status: res.status,
      body: await res.json()
    };
  });

  // Assertions
  expect(response.status).toBe(201);

  expect(response.body.name).toBe('Rajat');

  expect(response.body.job).toBe('QA Engineer');

  expect(response.body.id).toBeDefined();

});
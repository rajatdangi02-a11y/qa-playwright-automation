const { test, expect } = require('@playwright/test');

test.skip('@api POST create user should succeed', async ({ request }) => {
  const response = await request.post('https://reqres.in/api/users', {
    data: {
      name: 'Rajat',
      job: 'QA Engineer'
    }
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.name).toBe('Rajat');
  expect(responseBody.job).toBe('QA Engineer');
  expect(responseBody.id).toBeDefined();
  expect(responseBody.createdAt).toBeDefined();
});

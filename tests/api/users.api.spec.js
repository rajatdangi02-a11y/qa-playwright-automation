const { test, expect } = require('@playwright/test');

test('GET /users should return list of users @api', async ({ request }) => {

  const response = await request.get(
    'https://jsonplaceholder.typicode.com/users'
  );

  // Status code validation
  expect(response.status()).toBe(200);

  // Response body
  const body = await response.json();

  // Assertions
  expect(body.length).toBeGreaterThan(0);
  expect(body[0]).toHaveProperty('id');
  expect(body[0]).toHaveProperty('email');
});

const { test, expect } = require('@playwright/test');

test.skip('@smoke @api GET users list should return success', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users?page=2');

  await expect(response).toBeOK();

  const responseBody = await response.json();
  expect(responseBody.data.length).toBeGreaterThan(0);
});

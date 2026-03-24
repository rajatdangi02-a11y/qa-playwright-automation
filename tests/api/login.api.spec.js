const { test, expect } = require('@playwright/test');

test('Login API should return success @api', async ({ request }) => {
  const response = await request.post(
    'https://the-internet.herokuapp.com/authenticate',
    {
      data: {
        username: 'tomsmith',
        password: 'SuperSecretPassword!'
      }
    }
  );

  expect(response.status()).toBe(200);
});

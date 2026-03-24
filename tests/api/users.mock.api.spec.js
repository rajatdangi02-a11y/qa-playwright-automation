const { test, expect } = require('@playwright/test');

test.describe('@api Mocked Users API', () => {

  test('GET users list returns mocked response', async ({ page }) => {

    await page.route('**/api/users?page=2', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          page: 2,
          data: [
            { id: 1, email: 'test1@test.com', first_name: 'John', last_name: 'Doe' },
            { id: 2, email: 'test2@test.com', first_name: 'Jane', last_name: 'Smith' }
          ]
        })
      });
    });

    const response = await page.evaluate(async () => {
      const res = await fetch('https://reqres.in/api/users?page=2');
      return res.json();
    });

    expect(response.data.length).toBe(2);
    expect(response.data[0].first_name).toBe('John');
  });

});

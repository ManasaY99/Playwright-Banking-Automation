import { test, expect } from '../fixtures/testfixtures';
import { loginData } from '../test-data/loginData';

test.beforeAll(async () => {
    console.log('Starting ParaBank authentication tests');
});

test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
});

test.afterEach(async () => {
    console.log('Authentication test completed');
});

test.afterAll(async () => {
    console.log('ParaBank authentication tests completed');
});

test('Verify successful ParaBank login using custom fixture', async ({ loginPage, page }) => {

    // Perform login
    await loginPage.login(
        loginData.validUser.username,
        loginData.validUser.password
    );

    // Verify successful navigation
    await expect(page).toHaveURL(/overview\.htm/);

    // Verify Accounts Overview heading
    await expect(
        page.getByRole('heading', { name: 'Accounts Overview' })
    ).toBeVisible();

});
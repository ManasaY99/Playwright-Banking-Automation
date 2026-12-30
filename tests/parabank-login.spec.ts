import { test, expect } from '../fixtures/testfixtures';

test('Verify ParaBank login page elements', async ({ loginPage }) => {

    // Navigate to ParaBank login page
    await loginPage.navigate();

    // Verify username field
    await expect(loginPage.usernameInput).toBeVisible();

    // Verify password field
    await expect(loginPage.passwordInput).toBeVisible();

    // Verify login button
    await expect(loginPage.loginButton).toBeVisible();

});
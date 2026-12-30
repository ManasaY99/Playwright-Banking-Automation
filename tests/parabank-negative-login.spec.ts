import { test, expect } from '../fixtures/testfixtures';
import { loginData } from '../test-data/loginData';

test('Verify ParaBank login with invalid credentials', async ({ loginPage, page }) => {

    await loginPage.navigate();

    await loginPage.login(
        loginData.invalidUser.username,
        loginData.invalidUser.password
    );

    await expect(page).toHaveURL(/login\.htm/);

    await expect(page.locator('.error')).toBeVisible();

});
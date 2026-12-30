import { test, expect } from '../fixtures/testfixtures';
import { loginData } from '../test-data/loginData';

test('Verify successful ParaBank login using custom fixture', async ({ loginPage, page }) => {

    // Navigate to ParaBank
    await loginPage.navigate();

    // Perform login
    await loginPage.login(loginData.validUser.username, loginData.validUser.password);

    // Verify successful navigation
    await expect(page).toHaveURL(/overview\.htm/);

    // Verify Accounts Overview heading
    await expect(
        page.getByRole('heading', { name: 'Accounts Overview' })
    ).toBeVisible();

});
import { test, expect } from '../fixtures/testfixtures';
import { loginData } from '../test-data/loginData';
import { transferData } from '../test-data/transferData';

test('Verify successful fund transfer', async ({ loginPage, transferFundsPage }) => {

    // Step 1: Login
    await loginPage.navigate();

    await loginPage.login(
        loginData.validUser.username,
        loginData.validUser.password
    );

    // Step 2: Navigate to Transfer Funds
    await transferFundsPage.navigate();

    // Step 3: Perform transfer using dynamically selected accounts
    const { fromAccount, toAccount } =
        await transferFundsPage.transferFunds(
            transferData.validTransfer.amount
        );

    // Step 4: Verify successful transfer
    await expect(transferFundsPage.successMessage)
        .toHaveText('Transfer Complete!');

    await expect(transferFundsPage.amountResult)
        .toContainText(transferData.validTransfer.amount);

    await expect(transferFundsPage.fromAccountResult)
        .toHaveText(fromAccount);

    await expect(transferFundsPage.toAccountResult)
        .toHaveText(toAccount);
});
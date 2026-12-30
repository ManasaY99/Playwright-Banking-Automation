
import { Page, Locator } from '@playwright/test';

export class TransferFundsPage {

    // Page reference
    readonly page: Page;

    // Transfer form locators
    readonly amountInput: Locator;
    readonly fromAccountDropdown: Locator;
    readonly toAccountDropdown: Locator;
    readonly transferButton: Locator;

    // Transfer confirmation locators
    readonly successMessage: Locator;
    readonly amountResult: Locator;
    readonly fromAccountResult: Locator;
    readonly toAccountResult: Locator;

    // Constructor
    constructor(page: Page) {
        this.page = page;

        this.amountInput = page.locator('#amount');
        this.fromAccountDropdown = page.locator('#fromAccountId');
        this.toAccountDropdown = page.locator('#toAccountId');
        this.transferButton = page.getByRole('button', { name: 'Transfer' });

        this.successMessage = page.locator('#showResult h1.title');
        this.amountResult = page.locator('#amountResult');
        this.fromAccountResult = page.locator('#fromAccountIdResult');
        this.toAccountResult = page.locator('#toAccountIdResult');
    }

    // Navigate to Transfer Funds page
    async navigate() {
        await this.page.getByRole('link', { name: 'Transfer Funds' }).click();
    }

    // Get available account IDs dynamically
   async getAvailableAccountIds(): Promise<string[]> {

    const options = this.fromAccountDropdown.locator('option');

    // Wait until at least two accounts are available
    await options.nth(1).waitFor({ state: 'attached' });

    return await options.evaluateAll(
        options => options.map(option => (option as HTMLOptionElement).value)
    );
}

    // Get two distinct account IDs
    async getDistinctAccountIds(): Promise<string[]> {
        const accountIds = await this.getAvailableAccountIds();

        if (new Set(accountIds).size < 2) {
            throw new Error('At least two distinct accounts are required.');
        }

        return [accountIds[0], accountIds[1]];
    }

    // Perform fund transfer using dynamically selected accounts
    async transferFunds(
        amount: string
    ): Promise<{ fromAccount: string; toAccount: string }> {

        const [fromAccount, toAccount] = await this.getDistinctAccountIds();

        await this.amountInput.fill(amount);
        await this.fromAccountDropdown.selectOption(fromAccount);
        await this.toAccountDropdown.selectOption(toAccount);
        await this.transferButton.click();

        return { fromAccount, toAccount };
    }
}

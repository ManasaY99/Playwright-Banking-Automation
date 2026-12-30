import { test as base, expect } from '@playwright/test';
import { Loginpage } from '../pages/Loginpage';
import { TransferFundsPage } from '../pages/TransferFundsPage';

export const test = base.extend<{
    loginPage: Loginpage;
    transferFundsPage: TransferFundsPage;
}>({
    loginPage: async ({ page }, use) => {
        const loginPage = new Loginpage(page);
        await use(loginPage);
    },

    transferFundsPage: async ({ page }, use) => {
        const transferFundsPage = new TransferFundsPage(page);
        await use(transferFundsPage);
    },
});

export { expect };
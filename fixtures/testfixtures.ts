import { test as base, expect } from '@playwright/test';
import { Loginpage } from '../pages/Loginpage';

export const test = base.extend<{
    loginPage: Loginpage;
}>({
    loginPage: async ({ page }, use) => {

        const loginpage = new Loginpage(page);

        await use(loginpage);

    },
});

export { expect };
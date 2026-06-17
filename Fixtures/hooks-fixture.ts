import { test as baseTest } from './common-fixtures';
import { LoginPage } from '../pages/LoginPage';
import { UserPage } from '../pages/UserPage';

type HooksFixtureType = {
    // Define any additional properties or methods you want to add to the test context here
    gotoUrl: any;
    logout: any;
};

export const test = baseTest.extend<HooksFixtureType>({
    gotoUrl: async ({ loginPage }: { loginPage: LoginPage }, use: (value?: void) => Promise<void>) => {
        await loginPage.gotoOrangeHrm();
        await use();

    },
    logout: async ({ userPage }: { userPage: UserPage }, use: (value?: void) => Promise<void>) => {
        await use();
        await userPage.logoutOrangeHrm();

    }
});

export {expect} from '@playwright/test';

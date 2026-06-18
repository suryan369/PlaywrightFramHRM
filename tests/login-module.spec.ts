import { test, expect } from '../Fixtures/hooks-fixture';
import loginData from '../data/login-module-data.json';


test.use({
    storageState: {
        /**
         * This is the storage state which will be used for all the tests in this file. 
         * We can also create a separate storage state file for each module and use it in the respective test files.
         * 
         */
        cookies: [],
        origins: []
    }
})


test('[Login] verify thet the user cannot login with invalid password', {
    tag: ['@UI', '@UAT'],
    annotation: {
        type: 'TestCase link',
        description: 'This is a test case to verify that the user cannot login with invalid password',
    }
}, async ({ gotoUrl, loginPage, commonUtils }) => {
    const userName = commonUtils.decryptData(process.env.USER_NAME!);
    /**
     * This test is to verify that the user cannot login with invalid credentials. 
     * We are using the wrong password from the login-module-data.json file.
     * We can also add more test data in the login-module-data.json file and use it in the test.
     * We can also create a separate test data file for each module and use it in the respective test files.
     * This way we can keep our test data organized and maintainable.
     */
    await loginPage.loginOrangeHrm(userName, loginData.wrong_password);
    await expect(loginPage.invalidCredentialsErrorpopup).toHaveText('Invalid credentials');
    // await expect(loginPage.invalidCredentialsErrorpopup).toHaveText('hhhjkkjjh');,,,,
    await expect(loginPage.userNameInput).toBeVisible();

})

test.describe("Login module invalid credentials", {
    tag: '@InvalidCredentials',
    annotation: {
        type: 'TestCase link',
        description: 'This is a test suite to verify that the user cannot login with invalid credentials'
    }
}, () => {

    test('[Login] verify thet the user cannot login with invalid username', {
        tag: ['@UI', '@UAT'],
        annotation: {
            type: 'TestCase link',
            description: 'This is a test case to verify that the user cannot login with invalid username',
        }
    }, async ({ gotoUrl, loginPage, commonUtils }) => {
        const password = commonUtils.decryptData(process.env.PASSWORD!);
        await loginPage.loginOrangeHrm(loginData.wrong_username, password);
        await expect(loginPage.invalidCredentialsErrorpopup).toHaveText('Invalid credentials');
        await expect(loginPage.userNameInput).toBeVisible();

    })

    test('[Login] verify thet the user cannot login with invalid username and password', {
        tag: ['@UI', '@Dev'],
        annotation: {
            type: 'TestCase link',
            description: 'This is a test case to verify that the user cannot login with invalid username and password',
        }
    }, async ({ gotoUrl, loginPage, commonUtils }) => {
        const password = commonUtils.decryptData(process.env.PASSWORD!);
        await loginPage.loginOrangeHrm(loginData.wrong_username, loginData.wrong_password);
        await expect(loginPage.invalidCredentialsErrorpopup).toHaveText('Invalid credentials');
        await expect(loginPage.userNameInput).toBeVisible();
    })
})

test('[Login] verify thet the user can login with valid credentials', {
    tag: ['@VISUAL', '@UAT'],
    annotation: {
        type: 'TestCase link',
        description: 'This is a test case to verify that the user can login with valid credentials',
    }
}, async ({ gotoUrl, loginPage, commonUtils, dashboardPage, leftNavigationPage }) => {
    const userName = commonUtils.decryptData(process.env.USER_NAME!);
    const password = commonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginOrangeHrm(userName, password);
    await expect(leftNavigationPage.orangeHrmLogo).toHaveScreenshot('orangeHrmLogo.png');
    //await expect(leftNavigationPage.leftNavigation).toHaveScreenshot('leftNavigationPanel.png');

})

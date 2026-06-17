
import { expect } from '@playwright/test';
import {test} from '../Fixtures/hooks-fixture';

/**
 * 
 this a beforeEach and afterEach test hooks for all the tests in this file.
 
test.beforeEach('Before login', async ({ loginPage}) => {
    await loginPage.gotoOrangeHrm();
})

test.afterEach('After each test', async ({ userPage }) => {
    await userPage.logoutOrangeHrm();
})

*/
test('Temp test', async ({ page }) => {

    // console.log(process.env.BASE_URL);

    //   commonUtilsobj.encryptData('admin123')
    // const decryptedUserName = commonUtils.decryptData(process.env.USER_NAME!);
    // const decryptedPassword = commonUtils.decryptData(process.env.PASSWORD!);
    // console.log(decryptedUserName);
    // console.log(decryptedPassword);


    console.log(await page.title())
    //await loginPage.loginOrangeHrm(decryptedUserName, decryptedPassword);
})

test('Temp test 2', async ({ page, gotoUrl }) => {

    console.log(await page.title())
    expect(await page.title()).toBe('OrangeHRM');
    //await loginPage.loginOrangeHrm(decryptedUserName, decryptedPassword);
})

test('Temp test 3', async ({ page, gotoUrl, logout }) => {

    console.log(await page.title())
    expect(await page.title()).toBe('OrangeHRM');
    //await loginPage.loginOrangeHrm(decryptedUserName, decryptedPassword);
})

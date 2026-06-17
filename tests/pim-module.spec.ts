import { test, expect } from '../Fixtures/hooks-fixture';

import pimData from '../data/pim-module-data.json';
test('[PIM] verify that the user can add a new employee', {
    tag: ['@smoke'],
    annotation: {
        type: 'TestCase link',
        description: 'This is a test case to verify that the user can add a new employee',
    }
}, async ({ gotoUrl, loginPage, commonUtils, leftNavigationPage, pimPage }) => {

    /**
     * This is a step to easily identify by the non technical personal who are working.
     * This is a optional one we are adding.
     */
    await test.step('Open PIM module', async () => {
        await leftNavigationPage.openPimModule();
    });

    await test.step('Add a new employee', async () => {
        await pimPage.addNewEmployee(pimData.first_name, pimData.middle_name, pimData.last_name);
    });     
    await test.step('Verify that the new employee is added successfully', async () => {
        await expect(pimPage.newEmployeeNameHeading).toHaveText(`${pimData.first_name} ${pimData.last_name}`);
    });     
//     await leftNavigationPage.openPimModule();
//     await pimPage.addNewEmployee(pimData.first_name, pimData.middle_name, pimData.last_name);
//     await expect(pimPage.newEmployeeNameHeading).toHaveText(`${pimData.first_name} ${pimData.last_name}`);
// }
});

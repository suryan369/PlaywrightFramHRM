import { Locator, Page } from "@playwright/test";
export class PimPage{
     readonly page:Page;
     readonly addpimButton:Locator;
     readonly firstNameTextbox:Locator;
     readonly middleNameTextbox:Locator;
     readonly lastNameTextbox:Locator;
     readonly saveButton:Locator;
     readonly newEmployeeNameHeading:Locator;

     constructor(page:Page){
        this.page=page;
        this.addpimButton=page.getByRole('button', { name: 'Add' });
        this.firstNameTextbox=page.getByRole('textbox', { name: 'First Name' });
        this.middleNameTextbox=page.getByRole('textbox', { name: 'Middle Name' });
        this.lastNameTextbox=page.getByRole('textbox', { name: 'Last Name' });
        this.saveButton=page.getByRole('button', { name: 'Save' });
        this.newEmployeeNameHeading=page.locator('.orangehrm-edit-employee-name');
     }   
     async addNewEmployee(firstName:string,middleName:string,lastName:string){
        await this.addpimButton.click();
        await this.firstNameTextbox.fill(firstName);
        await this.middleNameTextbox.fill(middleName);
        await this.lastNameTextbox.fill(lastName);
        await this.saveButton.click();
     }
}
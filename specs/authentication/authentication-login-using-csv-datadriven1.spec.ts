
import { test,expect } from '../../src/fixtures/page-fixtures';
//import { LoginPage } from '../../src/pages/LoginPage.po';
import { MyAccountPage } from '../../src/pages/MyAccountPage.po';





test('Login with InValid credentials test',async ({loginPage,testData})=>{

   
    for(let row of testData){
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErrorMessageDisplayed()).toBeTruthy();

    }

    

});

import { test,expect } from '../../src/fixtures/page-fixtures';
//import { LoginPage } from '../../src/pages/LoginPage.po';
import { MyAccountPage } from '../../src/pages/MyAccountPage.po';
import { ExcelHelper } from '../../src/utils/ExcelHelper';



let testData=ExcelHelper.readExcel('src/data/opencarttestdata.xlsx','login');

for(let row of testData){
        
    test(`Login with InValid credentials test ${row.username} and ${row.password}`,async ({loginPage,testData})=>{

   
    
    await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErrorMessageDisplayed()).toBeTruthy();

    

});

    }

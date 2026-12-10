
import { test,expect } from '../../src/fixtures/page-fixtures';
//import { LoginPage } from '../../src/pages/LoginPage.po';
import { MyAccountPage } from '../../src/pages/MyAccountPage.po';
import { CsvHelper } from '../../src/utils/CsvHelper';


let testData=CsvHelper.readCsv('src/data/logindata.csv');

for(let row of testData){
        
    test(`Login with InValid credentials test ${row.username} and ${row.password}`,async ({loginPage,testData})=>{

   
    
    await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErrorMessageDisplayed()).toBeTruthy();

    

});

    }

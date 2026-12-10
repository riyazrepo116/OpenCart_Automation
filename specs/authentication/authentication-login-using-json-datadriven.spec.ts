
import { test,expect } from '../../src/fixtures/page-fixtures';

import { JsonHelper } from '../../src/utils/JsonHelper';



let testData=JsonHelper.readJson('src/data/logindata.json');

for(let row of testData){
        
    test(`Login with InValid credentials test ${row.username} and ${row.password}`,async ({loginPage,testData})=>{

   
    
    await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErrorMessageDisplayed()).toBeTruthy();

    

});

    }

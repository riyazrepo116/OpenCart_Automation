
import { test,expect } from '../../src/fixtures/page-fixtures';
//import { LoginPage } from '../../src/pages/LoginPage.po';
import { MyAccountPage } from '../../src/pages/MyAccountPage.po';


test('Login with valid credentials test',async ({loginPage,accountPage})=>{

  
    await loginPage.doLogin('riseitacademy@gmail.com', 'Pass1234!')
    
    expect(await accountPage.getPageTitle()).toBe('My Account')


});


test('Login with InValid credentials test',async ({loginPage,accountPage})=>{

   

    
    await loginPage.doLogin('riseitacademy@gmail.com', 'Pass1234@')
    

});
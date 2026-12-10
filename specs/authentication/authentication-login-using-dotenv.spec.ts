
import { test,expect } from '../../src/fixtures/page-fixtures';
//import { LoginPage } from '../../src/pages/LoginPage.po';
import { MyAccountPage } from '../../src/pages/MyAccountPage.po';


test('Login with valid credentials test',async ({loginPage,accountPage})=>{

  
    //await loginPage.doLogin('riseitacademy@gmail.com', 'Pass1234!')
    await loginPage.doLogin(process.env.USER_NAME!, process.env.PASSWORD!);
    
    expect(await accountPage.getPageTitle()).toBe('My Account')


});


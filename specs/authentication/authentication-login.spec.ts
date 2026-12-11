import {expect, test} from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.po';
import { MyAccountPage } from '../../src/pages/MyAccountPage.po';


test('Login with valid credentials test',async ({page})=>{

   //await page.goto('?route=account/login');

    let loginPage= new LoginPage(page);
    await loginPage.doLogin('riseitacademy@gmail.com', 'Pass1234!')
    //await page.waitForTimeout(5000);
    let accountPage=new MyAccountPage(page);
    expect(await accountPage.getPageTitle()).toBe('My Account')

   //await page.waitForTimeout(5000);

});


test('Login with InValid credentials test',async ({page})=>{

   //await page.goto('?route=account/login');

    let loginPage= new LoginPage(page);
    await loginPage.doLogin('riseitacademy@gmail.com', 'Pass1234@')
    //await page.waitForTimeout(5000);
    //let accountPage=new MyAccountPage(page);
    //expect(await accountPage.getPageTitle()).toBe('My Account')

   //await page.waitForTimeout(5000);

});


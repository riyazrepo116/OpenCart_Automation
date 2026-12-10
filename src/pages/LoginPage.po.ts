//Locators and Action on Locators

import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.po";


export class LoginPage extends BasePage{

   // page:Page;

//1. private locators

private readonly emailIdTextbox:Locator;
private readonly passwordTextbox:Locator;
private readonly forgotPasswordLink:Locator;
private readonly loginButton:Locator;
private readonly invalidLoginErrorMessage;

//constructor : initialize locators
constructor(page:Page){
    super(page);
    page.goto('?route=account/login');
    this.emailIdTextbox=page.getByRole("textbox",{name:'E-Mail Address'});
    this.passwordTextbox=page.getByRole("textbox",{name:'Password'});
    this.forgotPasswordLink=page.getByRole('link', { name: 'Forgotten Password' }).first();
    this.loginButton=page.getByRole("button",{name:'Login'});
    this.invalidLoginErrorMessage=page.locator("div.alert.alert-danger.alert-dismissible");
    this.page=page;
                   
}



async doLogin(username:string,password:string){

    console.log(`user credentials ${username} : ${password}`);
    await this.emailIdTextbox.fill(username);
    await this.passwordTextbox.fill(password);
    await this.loginButton.click();


}


async isInvalidLoginErrorMessageDisplayed():Promise<boolean>{
    return await this.invalidLoginErrorMessage.isVisible();
}



}


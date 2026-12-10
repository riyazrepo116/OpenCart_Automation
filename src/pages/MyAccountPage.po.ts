import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.po";


export class MyAccountPage extends BasePage{

//page:Page;

constructor(page:Page){
    super(page);

    this.page=page;


}


}
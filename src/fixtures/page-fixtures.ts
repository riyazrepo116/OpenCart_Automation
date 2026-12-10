import  {test as base} from '@playwright/test';
import { LoginPage } from "../pages/LoginPage.po";
import { MyAccountPage } from "../pages/MyAccountPage.po";
import { CsvHelper } from '../utils/CsvHelper';

type pageFixture = {
    loginPage:LoginPage;
    accountPage:MyAccountPage;
    testData:Record<string,string>[]
};


export let test=base.extend<pageFixture>({

    loginPage:async({page},use)=>{
        let loginPage=new LoginPage(page);
        await use(loginPage);

    },
    accountPage:async({page},use)=>{
        let loginPage=new MyAccountPage(page);
        await use(loginPage);

    },
     testData:async({},use)=>{
        let testData=CsvHelper.readCsv('src/data/logindata.csv');
        await use(testData);

    }

});

export {expect} from '@playwright/test';
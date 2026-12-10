import  {test as base} from '@playwright/test';
import { ApiHelper} from '../api/ApiHelper';

type ApiFixture = {
    apiHelper:ApiHelper
};


export let test=base.extend<ApiFixture>({

    apiHelper:async({request},use)=>{
        let apiHelper=new ApiHelper(request,process.env.API_BASE_URL!);
        await use(apiHelper);

    }
});


export {expect} from '@playwright/test';
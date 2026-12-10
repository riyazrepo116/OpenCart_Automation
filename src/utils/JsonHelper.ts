//no need to install any dependecnies

import fs from 'fs';

export class JsonHelper{

    //JSON to JSObject 

    static readJson(filepath:string):Record<string, string>[]{
        return JSON.parse(fs.readFileSync(filepath, "utf-8"));
    }
}
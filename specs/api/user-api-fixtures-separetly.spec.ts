import { test,expect } from '../../src/fixtures/api-fixture';


//POST 
//GET -> POST 
//UPdATE -> POST , GET -> Update
//Delete -> POST, GET, Delete
// AAA - Arrange Act Assert 

//let AUTH_TOKEN={Authorization: 'Bearer gorest_AMq9pjXntIdToAVowZ4dFmauJXZM7TtGhEeTcPsGB2l4Cy4SS'};
const TOKEN=process.env.API_TOKEN;
let AUTH_TOKEN={Authorization: `Bearer ${TOKEN}`};
let userId:number;

//some generic funtion /util function to create a user
async function createUser(apiHelper:any) {

  let userData={
        name:'mani',
        email:`mani_${Date.now()}@example.com`,
        gender:'male',
        status:'active'
    };

     let response=await apiHelper.post('/public/v2/users',userData,AUTH_TOKEN);
     expect(response.status).toBe(201);
     return response.body;
  
};

//POST
test('Create User API test',async ({apiHelper})=>{

  let userReponse=await createUser(apiHelper);
   
  let response=await apiHelper.get(`/public/v2/users/${userReponse.id}`,AUTH_TOKEN);
  
  expect(response.status).toBe(200);

});


//Update
test('Update User API test',async ({apiHelper})=>{

  let userReponse=await createUser(apiHelper);

   let updateUSerData={
        name:'manikanta',
        status: 'inactive'
    };
   
  let response=await apiHelper.patch(`/public/v2/users/${userReponse.id}`,updateUSerData,AUTH_TOKEN);
  
  expect(response.status).toBe(200);
  expect(response.body.name).toBe(updateUSerData.name);

});

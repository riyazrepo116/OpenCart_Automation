import { test,expect } from '../../src/fixtures/api-fixture';


//let AUTH_TOKEN={Authorization: 'Bearer gorest_AMq9pjXntIdToAVowZ4dFmauJXZM7TtGhEeTcPsGB2l4Cy4SS'};
const TOKEN=process.env.API_TOKEN;
let AUTH_TOKEN={Authorization: `Bearer ${TOKEN}`};
let userId:number;

test.describe.serial('running e2e user api tests',()=>{
  test('Get All Users API test',async ({apiHelper})=>{

  let response=await apiHelper.get('/public/v2/users');
  //console.log(response);
  //console.log(response.status);
  expect(response.status).toBe(200);

});

//POST
test('Create User API test',async ({apiHelper})=>{

    let userData={
        name:'mani',
        email:`mani_${Date.now()}@example.com`,
        gender:'male',
        status:'active'
    };

  let response=await apiHelper.post('/public/v2/users',userData,AUTH_TOKEN);
  userId=response.body.id;
  console.log(userId);
  expect(response.status).toBe(201);

});

//Update API


test('Update User API test',async ({apiHelper})=>{

    let userData={
        status: 'inactive',
    };

  let response=await apiHelper.patch(`/public/v2/users/${userId}`,userData,AUTH_TOKEN);
  expect(response.status).toBe(200);
  expect(response.body.status).toBe('inactive');
 
});

//Get a particular user

test('Get User API test',async ({apiHelper})=>{


  let response=await apiHelper.get(`/public/v2/users/${userId}`,AUTH_TOKEN);
   

  expect(response.status).toBe(200);




});

//Delete user

test('Delete User API test',async ({apiHelper})=>{


  let response=await apiHelper.delete(`/public/v2/users/${userId}`,AUTH_TOKEN);

  expect(response.status).toBe(204);




});


});

import {test,expect} from '@playwright/test';
import { json } from 'node:stream/consumers';
//get users

let AUTH_TOKEN={Authorization: 'Bearer gorest_l2kBC5LejSInQzbJFiYZiUKZzZU0gx8M7qoMp8wmCFN4frvQQ'};

test('Get All Users API test',async ({request})=>{

  let response=await request.get('https://gorest.co.in/public/v3/users');
  console.log(response);
  let jsonBody=await response.json();
  console.log(jsonBody);
    
  console.log(response.status());
  console.log(response.statusText());


});


test('Create User API test',async ({request})=>{

    let userData={
        name:'mani',
        email:`mani_${Date.now()}@example.com`
    };

  let response=await request.post('https://gorest.co.in/public/v3/users',{
     headers: AUTH_TOKEN,
    data : userData
  });
   
  console.log(response);
  let jsonBody=await response.json();
  console.log(jsonBody);
    
  console.log(response.status());
  console.log(response.statusText());



});

// {
//   created_at: '2026-12-03T02:33:24.46107Z',
//   email: 'mani123d@example.com',
//   id: '01a239bf-daed-7b72-8c89-92a2d61dcf9a',
//   name: 'mani',
//   read_only: false,
//   status: 'active',
//   updated_at: '2026-12-03T02:33:24.46107Z'
// }

//Update API


test('Update User API test',async ({request})=>{

    let userData={
        status: 'inactive',
    };

  let response=await request.patch('https://gorest.co.in/public/v3/users/01a239bf-daed-7b72-8c89-92a2d61dcf9a',{
     headers: AUTH_TOKEN,
    data : userData
  });
   
  console.log(response);
  let jsonBody=await response.json();
  console.log(jsonBody);
    
  console.log(response.status());
  console.log(response.statusText());




});

//Get a particular user

test('Get User API test',async ({request})=>{


  let response=await request.get('https://gorest.co.in/public/v3/users/01a239bf-daed-7b72-8c89-92a2d61dcf9a',{
     headers: AUTH_TOKEN,

  });
   
  console.log(response);
  let jsonBody=await response.json();
  console.log(jsonBody);
    
  console.log(response.status());
  console.log(response.statusText());




});


//Delete user

test('Delete User API test',async ({request})=>{


  let response=await request.delete('https://gorest.co.in/public/v3/users/01a239c7-3835-74db-94f3-0221d135af10',{
     headers: AUTH_TOKEN,

  });
   
  console.log(response);
  // let jsonBody=await response.json();
  // console.log(jsonBody);
    
  console.log(response.status());
  console.log(response.statusText());




});
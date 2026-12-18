const { test, expect } = require('@playwright/test');
const validLoginPayload = {email:"steve.rogers102@outlook.com",password:"steveRogers1#"};
const invalidLoginPayload = {email:"kbiswasguitar14@gmail.com",password:"admin1"};
const emptyPayload = {};

test('Login is successful with valid credentials', async ({request})=>{

    const loginResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",{
        data: validLoginPayload,
        headers:{
            "Content-type": "application/json"
        }
    });
    
    expect(loginResponse.status()).toBe(200);
    const loginResponseJson = await loginResponse.json();
    console.log(loginResponseJson);
    expect(await loginResponseJson.success).toBe(true);
});

test('Login fails with invalid credentials' , async({request})=>{

    const loginResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",{
        data: invalidLoginPayload,
        headers:{
            "Content-type": "application/json"
        }
    });
    
    expect(loginResponse.status()).toEqual(400);
    const loginResponseJson = await loginResponse.json();
    console.log(loginResponseJson);
    expect(await loginResponseJson.success).toBe(false);
    expect(await loginResponseJson.error).toBe("Invalid email or password");
});

test('Login fails without payload' , async({request})=>{

    const loginResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",{
        data: emptyPayload,
        headers:{
            "Content-type": "application/json"
        }
    });
    
    expect(loginResponse.status()).toEqual(400);
    const loginResponseJson = await loginResponse.json();
    console.log(loginResponseJson);
    expect(await loginResponseJson.success).toBe(false);
    expect(await loginResponseJson.error).toBe("Validation failed");
    expect(loginResponseJson).toHaveProperty('details[0].field','email');
    expect(loginResponseJson).toHaveProperty('details[0].message','A valid email is required');
    expect(loginResponseJson).toHaveProperty('details[1].field','password');
    expect(loginResponseJson).toHaveProperty('details[1].message','Password must be at least 6 characters');
});
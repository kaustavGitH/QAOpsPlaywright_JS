const { test, expect } = require('@playwright/test');
const { ApiUtils } = require('../../utils/ApiUtils');
const validLoginPayload = { email: "steve.rogers102@outlook.com", password: "steveRogers1#" };
const creatEventPayload = {
    "title": "Tech Summit 2026",
    "description": "A premier technology conference.",
    "category": "Conference",
    "venue": "Bangalore International Centre",
    "city": "Bangalore",
    "eventDate": "2026-06-15T09:00:00.000Z",
    "price": 1500,
    "totalSeats": 500,
    "imageUrl": "https://example.com/banner.jpg"
};
let authenticationToken;
let eventId;

test.beforeAll(async ({ request }) => {
    const loginResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", {
        data: validLoginPayload,
        headers: {
            "Content-type": "application/json"
        }
    });

    expect(loginResponse.status()).toBe(200);
    const loginResponseJson = await loginResponse.json();
    authenticationToken = await loginResponseJson.token;
});

test('List all events for a user', async ({ request }) => {

    const limit = 6;

    const eventResponse = await request.get("https://api.eventhub.rahulshettyacademy.com/api/events",
        {
            params: {
                "limit": limit
            },
            headers: {
                "Authorization": 'Bearer ' + authenticationToken
            }
        }
    );

    expect(eventResponse.status()).toBe(200);
    const eventResponseJson = await eventResponse.json();
    console.log(eventResponseJson);
    expect(eventResponseJson.data).toHaveLength(limit);
});

test('List events based on category', async ({ request }) => {

    const category = "Conference";

    const eventResponse = await request.get("https://api.eventhub.rahulshettyacademy.com/api/events",
        {
            params: {
                "category": category
            },
            headers: {
                "Authorization": 'Bearer ' + authenticationToken
            }
        }
    );

    expect(eventResponse.status()).toBe(200);
    const eventResponseJson = await eventResponse.json();
    console.log(eventResponseJson);
    expect(eventResponseJson.data.every(event => event.category === category)).toBe(true);
});

test('Create a new event', async ({ request }) => {

    creatEventPayload.eventDate = new Date().toISOString();

    const createResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/events",
        {
            data: creatEventPayload,
            headers: {
                "Authorization": 'Bearer ' + authenticationToken,
                "Content-type": "application/json"
            }
        }
    );

    expect(createResponse.status()).toBe(201);
    const createResponseJson = await createResponse.json();
    expect(createResponseJson).toHaveProperty("success", true);
});

test('Update an event', async ({ request }) => {

    creatEventPayload.totalSeats = 600;

    const updateResponse = await request.put(`https://api.eventhub.rahulshettyacademy.com/api/events/${eventId}`,
        {
            data: creatEventPayload,
            headers: {
                "Authorization": 'Bearer ' + authenticationToken,
                "Content-type": "application/json"
            }
        }
    );

    expect(updateResponse.status()).toBe(200);
    const updateResponseJson = await updateResponse.json();
    console.log(updateResponseJson);
    expect(updateResponseJson).toHaveProperty("success", true);
    expect(updateResponseJson.data.totalSeats).toEqual(creatEventPayload.totalSeats);
    expect(updateResponseJson).toHaveProperty("message", "Event updated successfully");
});

test('Delete an event', async ({ request }) => {

    const deleteResponse = await request.delete(`https://api.eventhub.rahulshettyacademy.com/api/events/${eventId}`,
        {
            headers: {
                "Authorization": 'Bearer ' + authenticationToken,
                "Content-type": "application/json"
            }
        }
    );

    expect(deleteResponse.status()).toBe(200);
});
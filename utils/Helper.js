class Helper {

    constructor(request, creatEventPayload, authenticationToken) {
        this.request = request;
        this.payload = creatEventPayload;
        this.authenticationToken = authenticationToken;
    }

    async createOrder() {
        this.payload.eventDate = new Date().toISOString();

        const createResponse = await this.request.post("https://api.eventhub.rahulshettyacademy.com/api/events",
            {
                data: this.payload,
                headers: {
                    "Authorization": 'Bearer ' + this.authenticationToken,
                    "Content-type": "application/json"
                }
            }
        );

        expect(createResponse.status()).toBe(201);
        const createResponseJson = await createResponse.json();
        expect(createResponseJson).toHaveProperty("success", true);
        return createResponse;
    }
}

module.exports = {Helper};
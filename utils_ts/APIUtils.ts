export class APIUtils
{
    apiContext:any;
    loginPayLoad:String
    constructor(apiContext:any,loginPayLoad:String)
    {
        this.apiContext = apiContext;
        this.loginPayLoad = loginPayLoad;
    }

    async getToken()
    {
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: this.loginPayLoad
        })
    const resbody =await loginResponse.json();
    const token = resbody.token;
    return token;
    }

    async createOrder(orderPayLoad:String)
    {
        let response ={token:String,orderID:String};
        response.token = await this.getToken()
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: orderPayLoad,
                headers:{
                    'Authorization': response.token,
                    'Content-Type':'application/json'
                },
            })

        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);
        const orderID =orderResponseJson.orders[0];
        response.orderID =orderID;

        return response;
    }
}

module.exports = {APIUtils};
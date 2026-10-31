const {test,expect,request} = require('@playwright/test');
const {APIUtils} = require('../utils/APIUtils');
const loginPayLoad = {userEmail: "olint@gmail.com", userPassword: "Test@123"};
const orderPayLoad = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let response;

test.beforeAll(async()=>
{   
    const apiContext=await request.newContext()
    const apiUtils = new APIUtils(apiContext,loginPayLoad)
    response=await apiUtils.createOrder(orderPayLoad)
    
})

test('Place an order ', async ({page})=>
{
    page.addInitScript(value =>{window.localStorage.setItem('token',value)},response.token);

    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();

    const rows=page.locator("tbody tr");
    const rowscount=await rows.count();

    for(let i=0;i<rowscount;i++)
    {
        const rowOrderID=await rows.nth(i).locator("th").textContent();
        if(response.orderID.includes(rowOrderID));
        {
            await rows.locator("button").first().click();
            break;
        }
    }

    const actualOrderID=await page.locator(".col-text").textContent();
    expect(response.orderID.includes(actualOrderID)).toBeTruthy();
})
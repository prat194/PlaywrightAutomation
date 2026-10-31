const base = require('@playwright/test');
const {APIUtils} =require('./APIUtils.js');
const {request} = require('@playwright/test');

const loginPayLoad = {userEmail: "olint@gmail.com", userPassword: "Test@123"};
const orderPayLoad = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};


exports.customtest = base.test.extend(
    {
        loginfixture:async({page},use)=>
        {
            const email='olint@gmail.com'
            const username = page.locator("#userEmail")
            const password = page.locator("#userPassword")
            const signInButton= page.locator("#login")
            await page.goto("https://rahulshettyacademy.com/client/")
            await username.fill(email)
            await password.fill("Test@123")
            await signInButton.click()
            await use(page)

        },

        createorder:async({},use)=>
        {
            const apiContext=await request.newContext()
            const apiUtils = new APIUtils(apiContext,loginPayLoad)
            const response=await apiUtils.createOrder(orderPayLoad)
            await use(response)
        }
    }
)
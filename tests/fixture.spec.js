const {expect} = require('@playwright/test')
const{customtest} =require('../utils/fixtures.js')

customtest('Fixture test', async ({loginfixture,createorder})=>
{
    await loginfixture.goto("https://rahulshettyacademy.com/client/")
    await loginfixture.locator("button[routerlink*='myorders']").click()
    await loginfixture.locator("tbody").waitFor()
    await expect(loginfixture.getByText(createorder.orderID)).toBeVisible()
})
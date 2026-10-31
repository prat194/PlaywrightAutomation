import {expect} from '@playwright/test'
import { POManager } from '../pageobjects_ts/POManager'
import {customtest} from '../utils_ts/fixtures.ts'

customtest('Place an order ', async ({page,logindatafixture})=>
{
    const poManager =new POManager(page)
    const loginpage=poManager.getLoginPage()
    await loginpage.goto()
    await loginpage.validlogin(logindatafixture.username,logindatafixture.password)

    const dashboardPage=poManager.getDashboardPage()
    await dashboardPage.searchProduct(logindatafixture.productName)
    await dashboardPage.navigatetocart()

    const cartPage=poManager.getCartPage()
    await cartPage.verifyProdcutIsDisplayed(logindatafixture.productName)
    await cartPage.checkOut();

    const orderreviewPage =poManager.getOrderReviewPage()
    await orderreviewPage.searchCountryAndSelect("ind","India")

    let orderID:any
    orderID=await orderreviewPage.submitAndGetOrderId()
    console.log(orderID)

    await dashboardPage.navigatetoorders()

    const orderHistoryPage = poManager.getOrderHistoryPage()
    await orderHistoryPage.searchAndGetOrderId(orderID)
    expect(orderID.includes(await orderHistoryPage.getOrderID())).toBeTruthy()

})
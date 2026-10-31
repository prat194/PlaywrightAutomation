const {test,expect} = require('@playwright/test')
const { POManager } = require('../pageobjects/POManager')
const dataset = JSON.parse(JSON.stringify(require('../testdata/placeorder.json')))

test('Place an order ', async ({page})=>
{
    const poManager =new POManager(page)
    const loginpage=poManager.getLoginPage()
    await loginpage.goto()
    await loginpage.validlogin(dataset.username,dataset.password)

    const dashboardPage=poManager.getDashboardPage()
    await dashboardPage.searchProduct(dataset.productName)
    await dashboardPage.navigatetocart()

    const cartPage=poManager.getCartPage()
    await cartPage.verifyProdcutIsDisplayed(dataset.productName)
    await cartPage.checkOut();

    const orderreviewPage =poManager.getOrderReviewPage()
    await orderreviewPage.searchCountryAndSelect("ind","India")

    const orderID=await orderreviewPage.submitAndGetOrderId()
    console.log(orderID)

    await dashboardPage.navigatetoorders()

    const orderHistoryPage = poManager.getOrderHistoryPage()
    await orderHistoryPage.searchAndGetOrderId(orderID)
    expect(orderID.includes(await orderHistoryPage.getOrderID())).toBeTruthy()

})
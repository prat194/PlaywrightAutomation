const {test,expect} = require('@playwright/test')

test('Place an order ', async ({page})=>
{
    const email='olint@gmail.com'
    const username = page.locator("#userEmail")
    const password = page.locator("#userPassword")
    const signInButton= page.locator("#login")
    const productTitle = page.locator(".card-body b")
    await page.goto("https://rahulshettyacademy.com/client/")

    await username.fill(email)
    await password.fill("Test@123")
    await signInButton.click()

    await productTitle.first().waitFor()

    await page.locator("button[routerlink*='myorders']").click()
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6adddb7da90a419aa828a4f0'})
    )
    await page.locator("button:has-texy('View')").first().click()
    expect(page.locator("p").last()).toHaveText("You are not authorized for this order")

})
const {test,expect} = require('@playwright/test');
let webContext;

test.beforeAll(async({browser})=>
{   
    const email='olint@gmail.com'
    const context = await browser.newContext()
    const page= await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client/")
    const username = page.locator("#userEmail")
    const password = page.locator("#userPassword")
    const signInButton= page.locator("#login")
    await username.fill(email)
    await password.fill("Test@123")
    await signInButton.click()
    await page.waitForLoadState('networkidle')
    await context.storageState({path: 'state.json'})
    webContext=await browser.newContext({storageState:'state.json'})
})

test('Place an order ', async ()=>
{
    const productName = "ZARA COAT 3"
    const email='olint@gmail.com'
    const page=await webContext.newPage()
    const productTitle = page.locator(".card-body b")
    const product = page.locator(".card-body")
    await page.goto("https://rahulshettyacademy.com/client/")

    await productTitle.first().waitFor()
    const titles = await productTitle.allTextContents()
    console.log(titles)

    const count= await product.count()

    for(let i=0;i<count;++i)
    {
        if(await product.nth(i).locator("b").textContent() === productName)
        {
            await product.nth(i).locator("text= Add To Cart").click()
            break;
        }   
    }    
    await page.locator("[routerlink*='cart']").click()
    await page.locator("div ul").first().waitFor()
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible()
    expect(bool).toBeTruthy()
    await page.locator("text=Checkout").click()

    await page.locator("[placeholder*=Country]").pressSequentially("Ind")

    const dropdown= page.locator(".ta-results")
    await dropdown.waitFor()
    const optionscount = await dropdown.locator("button").count()

    for(let i=0;i<optionscount;i++)
    {
        const text = await dropdown.locator("button").nth(i).textContent()
        if(text === " India")
        {
            await dropdown.locator("button").nth(i).click()
            break;
        }
    }
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email)
    await page.locator(".action__submit").click()
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
    const orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent()
    console.log(orderID)

    await page.locator("button[routerlink*='myorders']").click()
    await page.locator("tbody").waitFor()

    const rows=page.locator("tbody tr")
    const rowscount=await rows.count()

    for(let i=0;i<rowscount;i++)
    {
        const rowOrderID=await rows.nth(i).locator("th").textContent()
        if(orderID.includes(rowOrderID))
        {
            await rows.locator("button").first().click()
            break;
        }
    }

    const actualOrderID=await page.locator(".col-text").textContent()
    expect(orderID.includes(actualOrderID)).toBeTruthy()

})

test('Verify titles ', async ()=>
{
    const page=await webContext.newPage()
    const productTitle = page.locator(".card-body b")
    await page.goto("https://rahulshettyacademy.com/client/")

    await productTitle.first().waitFor()
    const titles = await productTitle.allTextContents()
    console.log(titles)

})
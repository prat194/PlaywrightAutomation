const {test,expect} = require('@playwright/test')

test('Browser Context', async ({browser})=>
{
    const context = await  browser.newContext()
    const page= await context.newPage()
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    console.log(await page.title())
    await page.locator("#username").fill("rahulshettyacademyy")
    await page.locator("#password").fill("Learning@830$3mK2")
    await page.locator("#signInBtn").click()
    console.log(await page.locator("[style*='block']").textContent())
    await expect(page.locator("[style*='block']")).toContainText("Incorrect")
})

test("Page Context", async ({page})=>
{
   await page.goto("https://www.google.com")
   console.log(await page.title())
   await expect(page).toHaveTitle("Google")
})

test.only("find Mobile Name Title", async({page})=>
{
    const userName = page.locator("#username")
    const passWord = page.locator("#password")
    const signInButton = page.locator("#signInBtn")
    const productname = page.locator(".card-body a")
    page.route('**/*.css',route=>route.abort())    //to abort request
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    
    await userName.fill("rahulshettyacademy")
    await passWord.fill("Learning@830$3mK2")
    await signInButton.click()

    console.log(await productname.first().textContent())
    console.log(await productname.allTextContents())

})
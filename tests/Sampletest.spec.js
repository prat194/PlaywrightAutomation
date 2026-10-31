const {test,expect} = require('@playwright/test')

test.only('fetch all title ', async ({page})=>
{
    const username = page.locator("#userEmail")
    const password = page.locator("#userPassword")
    const signInButton= page.locator("#login")
    const producttitle = page.locator(".card-body b")
    await page.goto("https://rahulshettyacademy.com/client/")

    await username.fill("olint@gmail.com")
    await password.fill("Test@123")
    await signInButton.click()

    await producttitle.first().waitFor()
    const titles = await producttitle.allTextContents()
    console.log(titles)

})
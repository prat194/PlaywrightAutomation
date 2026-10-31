const {test,expect} = require('@playwright/test')

test.only('dropdown handling ', async ({browser})=>
{
    const context=await browser.newContext();
    const page = await context.newPage();
    const doclink = page.locator("[href*='documents-request']")
    const username = page.locator("#username")
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

    const [newpage]= await Promise.all(
        [
            context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
            doclink.click(),
        ]
    )
    const text = await newpage.locator(".red").textContent()
    console.log(text)

    const splittext = text.split('@')
    const finaltext = splittext[1].split(" ")[0]
    await username.fill(finaltext)
    console.log(await username.inputValue())
})
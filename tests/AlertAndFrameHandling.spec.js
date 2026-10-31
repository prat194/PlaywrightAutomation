const {test,expect} = require('@playwright/test')

test.only('Alert handling', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")

    await expect(page.locator("#displayed-text")).toBeVisible()
    await page.locator("#hide-textbox").click()
    await expect(page.locator("#displayed-text")).toBeHidden()
    page.on('dialog',dialog => dialog.accept())
    await page.locator("#confirmbtn").click()

    //handling frame
    const framePage = page.frameLocator("#courses-iframe")
    await framePage.locator("li a[href*='access']:visible").click()
    const textcheck =await framePage.locator(".text h2").textContent()
    console.log(textcheck.split(" ")[1])
})
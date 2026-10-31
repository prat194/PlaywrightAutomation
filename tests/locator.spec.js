const {test,expect} = require('@playwright/test')

test('different locator', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/angularpractice/")
    await page.getByLabel("Check me out if you Love IceCreams!").click()
    await page.getByLabel("Employed").check()
    await page.getByLabel("Gender").selectOption("Female")
    await page.getByPlaceholder("Password").fill("Test@123")
    await page.getByRole("button",{name:'Submit'}).click()
    const successText = await page.getByText("Success! The Form has been submitted successfully!.").textContent()
    console.log(successText)

    await page.getByRole("link",{name:'Shop'}).click()
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click()
})

test('timeout at test level', async({page})=>
{
    //override test timeout
    test.setTimeout(60000)

    //override expect timeout at test level
    const overrideexpecttimeout = expect.configure({timeout:10000})

    //override action timeout at test level
    page.setDefaultTimeout(10000)
    await page.goto("https://rahulshettyacademy.com/angularpractice/")
    await page.getByLabel("Check me out if you Love IceCreams!").click()
    await page.getByLabel("Employed").check()
    await page.getByLabel("Gender").selectOption("Female")
    await page.getByPlaceholder("Password").fill("Test@123")
    await page.getByRole("button",{name:'Submit'}).click()
    const successText = await page.getByText("Success! The Form has been submitted successfully!.").textContent()
    console.log(successText)

    await overrideexpecttimeout(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible()

    await page.getByRole("link",{name:'Shop'}).click()
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click()
})
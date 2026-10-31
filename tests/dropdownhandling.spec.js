const {test} = require('@playwright/test')

test.only('dropdown handling ', async ({page})=>
{
    const dropdown = page.locator("select.form-control")
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

    //using value
    await dropdown.selectOption("consult")

    //using index
    await dropdown.selectOption({index:2})

    //using label
    await dropdown.selectOption({label:"Consultant"})

})
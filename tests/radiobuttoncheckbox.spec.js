const {test,expect} = require('@playwright/test')

test.only('dropdown handling ', async ({page})=>
{
    const admincheckbox = page.locator(".radiotextsty").last()
    const okaybutton = page.locator("#okayBtn")
    const termscheckbox= page.locator("#terms")
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

    //await admincheckbox.click()
    await admincheckbox.check()
    await okaybutton.click()
    await expect(admincheckbox).toBeChecked()

    await termscheckbox.check()
    expect(await termscheckbox.isChecked()).toBeTruthy()
   
    await termscheckbox.uncheck()
    expect(await termscheckbox.isChecked()).toBeFalsy()
})
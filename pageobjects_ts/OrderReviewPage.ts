import {expect,Locator,Page} from '@playwright/test'

export class OrderReviewPage
{
    page:Page;
    country:Locator;
    dropdown:Locator;
    submit:Locator;
    successmessage:Locator;
    orderId:Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.country = page.locator("[placeholder*='Country']")
        this.dropdown = page.locator(".ta-results")
        this.submit =page.locator(".action__submit")
        this.successmessage =page.locator(".hero-primary")
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted")
    }

    async searchCountryAndSelect(country:string,countryName:string)
    {
            await this.country.pressSequentially(country)
            await this.dropdown.waitFor()
            const optionscount = await this.dropdown.locator("button").count()
        
            for(let i=0;i<optionscount;i++)
            {
                let text:any;
                text = await this.dropdown.locator("button").nth(i).textContent()
                if(text.trim() === countryName)
                {
                    await this.dropdown.locator("button").nth(i).click()
                    break;
                }
            }
    }

    async submitAndGetOrderId()
    {
        await this.submit.click()
        await expect(this.successmessage).toHaveText(" Thankyou for the order. ")
        return await this.orderId.textContent()
    }
}

module.exports ={OrderReviewPage}
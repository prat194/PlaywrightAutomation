import {expect,Locator,Page} from '@playwright/test'

export class CartPage{

    page:Page;
    product:Locator;
    producttitle:Locator;
    checkout:Locator;   

        constructor(page:Page)
        {
            this.page =page;
            this.product = page.locator("div ul").first()
            this.producttitle = page.locator("h3:has-text('ZARA COAT 3')")
            this.checkout = page.locator("text=Checkout")
        }

async verifyProdcutIsDisplayed(productName:string)
{
    await this.product.waitFor()
    const bool = await this.getProductLocator(productName).isVisible()
    expect(bool).toBeTruthy()
    
}

async checkOut()
{
    await this.checkout.click()
}

getProductLocator(productName:string)
{
    return this.page.locator("h3:has-text('"+productName+"')")
}
}

module.exports ={CartPage}
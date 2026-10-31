const {expect} =require('@playwright/test')

class CartPage{

        constructor(page)
        {
            this.page =page;
            this.product = page.locator("div ul").first()
            this.producttitle = page.locator("h3:has-text('ZARA COAT 3')")
            this.checkout = page.locator("text=Checkout")
        }

async verifyProdcutIsDisplayed(productName)
{
    await this.product.waitFor()
    const bool = await this.getProductLocator(productName).isVisible()
    expect(bool).toBeTruthy()
    
}

async checkOut()
{
    await this.checkout.click()
}

getProductLocator(productName)
{
    return this.page.locator("h3:has-text('"+productName+"')")
}
}

module.exports ={CartPage}
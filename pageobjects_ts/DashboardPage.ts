import {expect,Locator,Page} from '@playwright/test'
export class DashboardPage
{
    page:Page;
    productTitle:Locator;
    product:Locator;
    cart:Locator;
    order:Locator;
    ordertable:Locator;

    constructor(page:Page)
    {
        this.page=page
        this.productTitle = page.locator(".card-body b")
        this.product = page.locator(".card-body")
        this.cart = page.locator("[routerlink*='cart']")
        this.order = page.locator("button[routerlink*='myorders']")
        this.ordertable = page.locator("tbody")
    }


async searchProduct(productName:string)
{
        const titles = await this.productTitle.allTextContents()
        console.log(titles)
    
        const count= await this.product.count()
    
        for(let i=0;i<count;++i)
        {
            if(await this.product.nth(i).locator("b").textContent() === productName)
            {
                await this.product.nth(i).locator("text= Add To Cart").click()
                break;
            }   
        }    

    }

 async navigatetocart()
 {
        await this.cart.click()
 }   

 async navigatetoorders()
 {
    await this.order.click()
 }   
}

module.exports ={DashboardPage}
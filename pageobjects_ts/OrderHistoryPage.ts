import {Locator,Page} from '@playwright/test'

export class OrderHistoryPage
{
    page:Page;
    ordersTable:Locator;
    rows:Locator;
    orderiddetails:Locator;
    constructor(page:Page)
    {
        this.page = page
        this.ordersTable = page.locator("tbody")
        this.rows = page.locator("tbody tr")
        this.orderiddetails = page.locator(".col-text")
    }

    async searchAndGetOrderId(orderID:any)
    {
            await this.ordersTable.waitFor()
            const rowscount=await this.rows.count()
            for(let i=0;i<rowscount;i++)
            {
                const rowOrderID=await this.rows.nth(i).locator("th").textContent()
                if(orderID.includes(rowOrderID))
                {
                    await this.rows.nth(i).locator("button").first().click()
                    break;
                }
            }
        
        }

    async getOrderID()
    {
        const actualOrderID=await this.orderiddetails.textContent()
        return actualOrderID
    }

}

module.exports={OrderHistoryPage}
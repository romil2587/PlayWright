const {test, expect} = require('@playwright/test');

class OrderSummaryPage{
    constructor(page)
    {
        this.page=page;
        this.OrderSummaryID = page.locator("div[class*='main']");
    
    
    }

    
    async VerifyOrderID(orderID)
    {

    const orderIDSummary  = await this.OrderSummaryID.textContent();
    console.log(orderIDSummary);
    expect(orderID.includes(orderIDSummary)).toBeTruthy();
    }
    
    }
    module.exports={OrderSummaryPage};

const {test, expect} = require('@playwright/test');

class ThankYouPage
{

    
constructor(page)
{
    this.page=page;
    this.Message = page.locator('.hero-primary');
    this.OrderId = page.locator("[class*='spacer'] [class*='star']");
    this.MyOrder = page.locator("[routerlink*='myorders']");


}


async MessageVerification()
{
    const thankYou = this.Message;
    console.log(await thankYou.textContent());
    await expect(thankYou).toContainText("Thankyou for the order.");

   
}

async CaptureOrderID()
{
    const orderID = await this.OrderId.textContent();
    console.log(orderID);
    return orderID;

}

async NavigateYourOrder()
{
    await this.MyOrder.nth(1).click();
}

}
module.exports={ThankYouPage};


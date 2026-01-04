const {test, expect} = require('@playwright/test');

class AddToCartPage
{
constructor(page)
{
    this.page=page;
    //this.WaitForFirst=page.locator("[class*='items']");
    this.Adidas= page.locator("//h3[normalize-space()='ADIDAS ORIGINAL']");
    this.Checkout=page.locator("text=Checkout");

}

async Checkoutbutton()
{
    await this.page.locator("[class*='items']").first().waitFor();
    const boolean = await this.Adidas.isVisible();
    expect(boolean).toBeTruthy();
    await this.Checkout.click();
}


}
module.exports={AddToCartPage};
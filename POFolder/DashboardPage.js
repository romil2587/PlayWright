class DashboardPage{

    constructor(page)
    {
        this.page=page;
        this.product=page.locator("[class='card-body'] b");
        this.productText= page.locator("[class='card-body'] b");
        this.cart= page.locator("[routerlink='/dashboard/cart']");
    }

async SearchProduct(productName)
{
    await this.product.first().waitFor()
    console.log(await this.productText.allTextContents());
    
    const count = await this.product.count();
    console.log(count);
    for(let i=0; i<count; i++)
    {
        if(await this.product.nth(i).textContent()===productName)
        {
            await this.page.locator("[class*='btn w-10 rounded']").nth(i).click();
            break;
        }
    }
   
}
async NavigateToCart()
{
    await this.cart.click();
}

}
module.exports={DashboardPage};
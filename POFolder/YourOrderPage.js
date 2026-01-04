class YourOrderPage
{
constructor(page)
{
    this.page=page;
    this.firstElement= page.locator("[scope='row']");
    this.ProductList=page.locator("[scope='row']");

}

async ViewButtonClick(orderID)
{
 
    
    await this.firstElement.first().waitFor();

    const productlist = this.ProductList;
    
    
   console.log(await productlist.allTextContents());
   const countOrder = await productlist.count();
   console.log(countOrder);



    for(let i=0;i<countOrder;i++)
    {
        if(orderID.includes(await productlist.nth(i).textContent()))
        {
            await this.page.locator('button:has-text("View")').nth(i).click();
            break;
        }

    }
}


}
module.exports={YourOrderPage};

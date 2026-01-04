const {test, expect} = require('@playwright/test');
const {POManager} = require('../POFolder/POManager');
const DataSet = JSON.parse(JSON.stringify(require('../utils/TestData.json')));

for(const data of DataSet)
{
test(`End to End testcase for ${data.email}`, async ({page})=>
{
    const PO =new POManager(page); 
    const lp= PO.getLoginPage();
    const db =PO.getDashboardPage();
    const ac=PO.getAddToCartPage();
    const pp=PO.getPaymentPage();
    const ty=PO.getThankYouPage();
    const yop=PO.getYourOrderPage();
    const osp=PO.getOrderSummaryPage();

    await lp.goTO();
    await lp.validLogin(data.email,data.password);
    await db.SearchProduct(data.productName);
    await db.NavigateToCart();       
    await ac.Checkoutbutton();
    await pp.SelectCountry();
    await pp.validateEmail(data.email);
    await pp.Submit();
    await ty.MessageVerification();
    const orderID = await ty.CaptureOrderID();
    await ty.NavigateYourOrder();
    await yop.ViewButtonClick(orderID);
    await osp.VerifyOrderID(orderID);
    
});

}
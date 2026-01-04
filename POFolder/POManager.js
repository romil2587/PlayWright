const {LoginPage}=require('./LoginPage');
const {DashboardPage}=require('./DashboardPage');
const {AddToCartPage} = require('./AddToCartPage');
const {PaymentPage} = require('./PaymentPage');
const {ThankYouPage} = require('./ThankYouPage');
const {YourOrderPage} = require('./YourOrderPage');
const {OrderSummaryPage} = require('./OrderSummaryPage');


class POManager
{

constructor(page)

{
    this.page=page;
    this.lp= new LoginPage(this.page);
    this.db= new DashboardPage(this.page);
    this.ac = new AddToCartPage(this.page);
    this.pp = new PaymentPage(this.page);
    this.ty = new ThankYouPage(this.page);
    this.yop = new YourOrderPage(this.page);
    this.osp = new OrderSummaryPage(this.page);

}

getLoginPage()
{
    return this.lp;
}

getDashboardPage()
{
    return this.db;
}

getAddToCartPage()
{
    return this.ac;
}

getPaymentPage()
{
    return this.pp;
}

getThankYouPage()
{
    return this.ty;
}

getYourOrderPage()
{
    return this.yop;
}
getOrderSummaryPage()
{
    return this.osp;
}
}
module.exports={POManager};
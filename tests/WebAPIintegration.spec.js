const {test, expect, request} = require('@playwright/test');
//const { json } = require('stream/consumers');
const LoginPayload = {userEmail: "romils@gmail.com", userPassword: "Romil@2587"};
let token;
let orderID;
const OrderPayLoad = {orders: [{country: "Cuba", productOrderedId: "68a961959320a140fe1ca57e"}]}; 

test.beforeAll( async ()=>
{
    const apiContext = await request.newContext();
    const LoginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
{
    data:LoginPayload

})
expect(LoginResponse.ok()).toBeTruthy();
const responseJson = await LoginResponse.json();
token= responseJson.token;
console.log(token);

const OrderResponse =await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
        data:OrderPayLoad,
        headers:{
            'Authorization':token,
            'Content-Type':'application/json'
        }, 
    }
)

const OrderResponsejson = await OrderResponse.json();
console.log(OrderResponsejson);
orderID = OrderResponsejson.orders[0];
});


test('API Testing', async({page})=>
{
    await page.addInitScript( value =>
    {
        window.localStorage.setItem('token',value)
    },token);
    await page.goto("https://rahulshettyacademy.com/client");

    await page.locator("[routerlink*='myorders']").click();
    await page.locator("[scope='row']").first().waitFor();

    const productlist = page.locator("[scope='row']");
    
    
   console.log(await productlist.allTextContents());
   const countOrder = await productlist.count();
   console.log(countOrder);



    for(let i=0;i<countOrder;i++)
    {
        if(orderID.includes(await productlist.nth(i).textContent()))
        {
            await page.locator('button:has-text("View")').nth(i).click();
            break;
        }

    }
    const orderIDSummary  = await page.locator("div[class*='main']").textContent();
    console.log(orderIDSummary);
    expect(orderID.includes(orderIDSummary)).toBeTruthy();
});
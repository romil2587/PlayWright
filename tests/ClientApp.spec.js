const {test, expect} = require('@playwright/test');
//test.describe.configure({mode:'parallel'});
//test.describe.configure({mode:'serial'});
test('Browser Context Playwright test1', async ({page})=>
{

    
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("[id='userEmail']").fill("romils@gmail.com");
    await page.locator("[id='userPassword']").fill("Romil@2587");
    await page.locator("[id='login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator("[class='card-body'] b").first().waitFor();
    console.log(await page.locator("[class='card-body'] b").allTextContents());
   // console.log(await page.locator("[class='card-body'] b").nth(1).textContent());

});
test('Browser Context Playwright test2', async ({page})=>
{
const blink = page.locator("[target='_blank']");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator("[type='text']").fill("rahulshettyacademy1");
await page.locator("[type='password']").fill("learning");
await page.locator("[data-style='btn-info']").selectOption("Consultant");

await page.locator("[class='customradio']").last().click();
await page.locator("[id='okayBtn']").click();
console.log(await page.locator("[class='customradio']").last().isChecked());
await expect(page.locator("[class='customradio']").last()).toBeChecked();

await page.locator("[id='terms']").click();
await expect(page.locator("[id='terms']")).toBeChecked();
await page.locator("[id='terms']").uncheck();
expect(await page.locator("[id='terms']").isChecked()).toBeFalsy();
await expect(blink).toHaveAttribute("class","blinkingText");

});

test('Child window handling', async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

const [newPage] = await Promise.all([
context.waitForEvent('page'),
await page.locator("[target='_blank']").click(),

])
const text = await newPage.locator("[class*='red']").textContent();
const text1 = text.split("@")
const text2 = text1[1].split(" ")
const realdomain = text2[0]
console.log(realdomain);

await page.locator("[type='text']").fill(realdomain);

});

test('End to End testcase 1', async ({page})=>
{
    const email = "romils@gmail.com";
    const products = page.locator("[class='card-body'] b");
    const productName = "ADIDAS ORIGINAL";
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("[id='userEmail']").fill(email);
    await page.locator("[id='userPassword']").fill("Romil@2587");
    await page.locator("[id='login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator("[class='card-body'] b").first().waitFor()
    console.log(await page.locator("[class='card-body'] b").allTextContents());
   // console.log(await page.locator("[class='card-body'] b").nth(1).textContent());
    const count = await products.count();
    console.log(count);
    for(let i=0; i<count; i++)
    {
        if(await products.nth(i).textContent()===productName)
        {
            await page.locator("[class*='btn w-10 rounded']").nth(i).click();
            break;
        }
    }
    await page.locator("[routerlink='/dashboard/cart']").click();
    await page.locator("[class*='items']").first().waitFor();
    const boolean = await page.locator("//h3[normalize-space()='ADIDAS ORIGINAL']").isVisible();
    expect(boolean).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder='Select Country']").pressSequentially("ind", { delay: 150 });
    const countries  = page.locator("button.ta-item.list-group-item.ng-star-inserted");
    await countries.first().waitFor();
    const counts =await countries.count();
    console.log(await countries.allTextContents());
    console.log(counts);
    for(let i=0;i<count;i++)
    {
        if(await countries.nth(i).textContent()===" India")
        {
            await countries.nth(i).click();
            break;
        }
    }
    const dullEmail = page.locator("[class='details__user'] label");
    console.log(await dullEmail.textContent());
    await expect(dullEmail).toHaveText(email);

    await page.locator("[class*='submit']").click();

   
 
    const thankYou = page.locator('.hero-primary');
    console.log(await thankYou.textContent());
    await expect(thankYou).toContainText("Thankyou for the order.");

    const orderID = await page.locator("[class*='spacer'] [class*='star']").textContent();
    console.log(orderID);

    await page.locator("[routerlink*='myorders']").nth(1).click();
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

test('Special Locator', async ({page})=>
{

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Male");
    await page.getByPlaceholder("Password").fill("admin@123");
    await page.getByRole("button", {name: 'Submit'}).click();
    const boolean = await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    expect(boolean).toBeTruthy();
    await page.getByRole("link", {name: 'Shop'}).click();
    // await page.locator("page.locator('div.card.h-100')").first().waitFor();
    await page.locator('div.card.h-100').filter({hasText: 'Nokia Edge'}).getByRole("button", {name: 'Add'}).click();
    
});

test('End to End testcase 1 Special_Locators', async ({page})=>
{
    const email = "romils@gmail.com";
    const products = page.locator("[class='card-body'] b");
    const productName = "ADIDAS ORIGINAL";
    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByPlaceholder("email@example.com").fill(email);

    await page.getByPlaceholder("enter your passsword").fill("Romil@2587");
    await page.getByRole("button", {name: 'Login'}).click();
    await page.waitForLoadState('networkidle');
    await page.locator("[class='card-body'] b").first().waitFor()
    await page.locator("[class='card-body']").filter({hasText: 'ADIDAS ORIGINAL'}).getByRole("button", {name: 'Add to Cart'}).click();
    await page.getByRole("listitem").getByRole("button", {name: 'Cart'}).click();
    await expect(page.getByText("ADIDAS ORIGINAL")).toBeVisible();
    await page.getByRole("button", {name: 'Checkout'}).click();
    await page.getByPlaceholder("Select Country").pressSequentially("ind", { delay: 150 });
    await page.getByRole("button", {name: 'India'}).nth(1).click();
    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText("Thankyou for the order.")).toBeVisible();

});
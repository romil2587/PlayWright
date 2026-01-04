const {test, expect} = require('@playwright/test');

test('Browser Context Playwright test', async ({browser})=>
{

    const context = await browser.newContext();
    const page = await context.newPage();
    const element = page.locator("[class='card-title'] a")
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    await page.locator("[type='text']").fill("rahulshettyacademy1");
    await page.locator("[type='password']").fill("learning");
    await page.locator("[id='terms']").click();
    await page.locator("[type='submit']").click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.");
    await page.locator("[type='text']").clear();
    await page.locator("[type='text']").fill("rahulshettyacademy");
    await page.locator("[type='submit']").click();
    console.log(await page.title());
    await expect(page).toHaveTitle("ProtoCommerce");
    console.log(await page.locator("[class='card-title']").nth(0).textContent());
    await expect(element.nth(0)).toContainText("iphone X");
    console.log(await element.allTextContents());
}); 

test('First Playwright test', async ({page})=>
    

{
     
    await page.goto("https://www.google.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
});
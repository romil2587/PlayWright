const {test, expect} = require('@playwright/test');
test('Alert Handling', async ({page})=>
{

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

page.on('dialog', dialog => dialog.accept());
await page.locator("[value='Confirm']").click();


}); 


test('Mouse Hover', async ({page})=>
{

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

await page.locator("[id='mousehover']").hover();

}); 

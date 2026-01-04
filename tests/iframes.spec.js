const {test, expect} = require('@playwright/test');
test('iframe Handling', async ({page})=>
{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
const iframeElement = page.frameLocator("[id='courses-iframe']"); 
await iframeElement.getByText("All-Access").nth(0).click();

});
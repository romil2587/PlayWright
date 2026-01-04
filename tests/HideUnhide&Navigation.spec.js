const {test, expect} = require('@playwright/test');

test('Hide/Unhide', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("[placeholder='Hide/Show Example']")).toBeVisible();
    await page.locator("[value='Hide']").click();
    await expect(page.locator("[placeholder='Hide/Show Example']")).toBeHidden();
});

test('Navigation Back and Forward of browser', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.goto("https://google.com")
    await page.goBack();
    await page.goForward();
});
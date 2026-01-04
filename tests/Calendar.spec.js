const {test, expect} = require('@playwright/test');
test('Calendar', async ({page})=>
{
    const Month="3";
    const Date="25";
    const Year="1987";
    const Array=[Month,Date,Year];
    

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator("[class='react-date-picker__inputGroup']").click();
    await page.locator("[class='react-calendar__navigation__label']").click();
    await page.locator("[class='react-calendar__navigation__label']").click();
    await page.locator("[class='react-calendar__navigation__label']").click();
    await page.locator("[class*='react-calendar__navigation__arrow']").nth(0).click();
    await page.getByRole("button", {name: '1981 – 1990'}).click();
    await page.getByText(Year).click();
    await page.locator("button.react-calendar__tile.react-calendar__year-view__months__month").nth(Number(Month)-1).click();
    await page.getByRole("button", {name: Date}).nth(1).click();



    const month_recieved = await page.locator(".react-date-picker__inputGroup__input").nth(0).inputValue();
    const date_recieved = await page.locator(".react-date-picker__inputGroup__input").nth(1).inputValue();
    const year_recieved = await page.locator(".react-date-picker__inputGroup__input").nth(2).inputValue();
    
    
    console.log(month_recieved);
    console.log(date_recieved);
    console.log(year_recieved);


    expect(month_recieved).toEqual(Month);
    expect(date_recieved).toEqual(Date);
    expect(year_recieved).toEqual(Year);


    for(let i=0;i<3;i++)
   {
    const values = await page.locator(".react-date-picker__inputGroup__input").nth(i).inputValue();
    expect(values).toEqual(Array[i]);
}

    // if(Number(month)===Number(Month))
    // {
    //     expect(true).toBeTruthy();
    // } else {
    //     expect(true).toBeFalsy();
    // }

    
    // if(Number(date1)===Number(Date))
    // {
    //     expect(true).toBeTruthy();
    // } else {
    //     expect(true).toBeFalsy();
    // }

    
    // if(Number(year1)===Number(Year))
    // {
    //     expect(true).toBeTruthy();
    // } else {
    //     expect(true).toBeFalsy();
    // }
});


const {test, expect} = require('@playwright/test');
class PaymentPage{


    constructor(page)
    {
        this.page=page;
        this.Dropdown= page.locator("[placeholder='Select Country']");
        this.Countries = page.locator("button.ta-item.list-group-item.ng-star-inserted");
        this.dull_email= page.locator("[class='details__user'] label");
        this.SubmitButton=page.locator("[class*='submit']");
    }
    
    async SelectCountry()
    {
    await this.Dropdown.pressSequentially("ind", { delay: 150 });
    const countries  = this.Countries;
    await countries.first().waitFor();
    const counts =await countries.count();
    console.log(await countries.allTextContents());
    console.log(counts);
    for(let i=0;i<counts;i++)
    {
        if(await countries.nth(i).textContent()===" India")
        {
            await countries.nth(i).click();
            break;
        }
    }
        

    }
    
    async validateEmail(email)
    {
            const dullEmail = this.dull_email
            console.log(await this.dull_email.textContent());
            await expect(this.dull_email).toHaveText(email);
    }

    async Submit()
    {
        await this.SubmitButton.click();
    }
    }
    module.exports={PaymentPage};

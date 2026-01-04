class LoginPage
{

    constructor(page)
    {
        this.page=page;
        this.loginButton= page.locator("[id='login']");
        this.EmailTextbox = page.locator("[id='userEmail']");
        this.PasswordTextbox= page.locator("[id='userPassword']");
        
    }

async goTO()
{   
    await this.page.goto("https://rahulshettyacademy.com/client");

}
async validLogin(email,password)
    {
    await this.EmailTextbox.fill(email);
    await this.PasswordTextbox.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
    }
}

module.exports={LoginPage};
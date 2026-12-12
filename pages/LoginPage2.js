class LoginPage{
    constructor(page){
        this.page=page;
        this.username=page.locator("#user-name")
        this.password=page.locator("#password")
        this.loginbutton=page.locator("#login-button")

    }
    async loginmethod(Url,US,pwd){
        await this.page.goto(Url)
        await this.username.fill(US)
        await this.password.fill(pwd)
        await this.loginbutton.click()
    }
}
export default LoginPage
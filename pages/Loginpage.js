
export class LoginPage {

    constructor(page) {
        this.page = page
    }


    get username() {
        return this.page.locator('#user-name')
    }

    get password() {
        return this.page.locator('#password')
    }

    get loginButton() {
        return this.page.locator('#login-button')
    }

    get menuButton() {
        return this.page.locator('#react-burger-menu-btn')
    }

    get logoutLink() {
        return this.page.locator('#logout_sidebar_link')
    }

    get errorMessage() {
        return this.page.locator('[data-test="error"]')
    }

    async navigateToApplication(url) {
        await this.page.goto(url, {
            waitUntil: 'domcontentloaded'
        })
    }

    async enterUsername(username) {
        await this.username.fill(username)
    }

    async enterPassword(password) {
        await this.password.fill(password)
    }

    async clickLoginButton() {
        await this.loginButton.click()
    }

    async clickMenuButton() {
        await this.menuButton.click()
    }

    async clickLogoutLink() {
        await this.logoutLink.click()
    }

    async login(username, password) {
        await this.enterUsername(username)
        await this.enterPassword(password)
        await this.clickLoginButton()
    }

    async logout() {
        await this.clickMenuButton()
        await this.clickLogoutLink()
    }
}

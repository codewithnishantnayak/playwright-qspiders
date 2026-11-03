import {test} from '@playwright/test'
test.use({
    actionTimeout:20000}
)
test.only("autowait1",async({page})=>{
    
    //page.setDefaultTimeout(20000)
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@name='username']").fill("Admin")
    await page.locator("//input[@name='password']").fill("admin123")
    await page.locator("//input[@type='submit']").click({timeout:10000})
})
test("autowait2", async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByRole("textbox",{name:'Username'}).fill("standard_user")
    await page.getByRole("textbox",{name:'Password'}).fill("secret_sauce")
    await page.getByRole("button",{name:'Login'}).click()
    await page.locator("//div[text()='Sauce Labs Backpack']").click()
})
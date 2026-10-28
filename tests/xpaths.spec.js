import {test} from '@playwright/test'
test("xpathByAttribute", async({page})=>{
    await page.goto("http://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@name = 'password']").fill("Admin")
    await page.locator("//input[@name = 'password']").fill("admin123")
    await page.locator("//button[@type = 'submit')").click();
    await page.waitForTimeout(2000)
})

test("xpathByText", async({page})=> {
    await page.goto("https://www.saucedemo.com/")
    await page.getByRole("textbox", {name: 'Username'}).fill("standard_user")
    await page.getByRole("textbox", {name: 'Password'}).fill("secret_sauce")
    await page.getByRole("button", {name:'Login'}).click()
    await page.waitForTimeout(2000)
}
)

test("xpathByContains", async({page}) =>{
    await page.goto("https://www.amazon.in/")
    await page.locator("//input[contains(@placeholder,'Search')]").fill("iphone")
    await page.locator("//input[contains(@id,'nav-search')]").click()
    await page.locator("//span[contains(text(),'iPhone 17 Pro 256 GB: 15.93 cm (6.3″)')]").first().click()
    await page.waitForTimeout(2000)
})

test("xpathByMultipleAttribute", async({page})=>{
    await page.goto("https://en.wikipedia.org/wiki/Main_Page")
    await page.locator("//input[@name='search' and @placeholder='Search Wikipedia' and @title='Search Wikipedia [alt-f]']").fill("hello")
    await page.waitForTimeout(2000)
})

test("xpathBySurrounding", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/gift-cards")
await page.locator("//a[text()='$50 Physical Gift Card']/../..//input[@value='Add to cart']").click()
await page.waitForTimeout(2000)
})

test("easemytripdate", async({page})=>{
await page.goto("https://www.easemytrip.com/")
await page.locator("input#ddate").click()
await page.locator("//div[text()='Nov 2026']/../..//li[text()='25']").click()
await page.waitForTimeout(2000)
})

test("xpathByStartsWith", async({page})=>{
    await page.goto("https://www.amazon.in")
    await page.locator("//input[starts-with(@placeholder,'Search Amazon')]").fill("iphone")
    await page.locator("//input[starts-with(@id, 'nav')]").click()
    await page.locator("//span[starts-with(text(),'Apple iPhone 17 Pro 512 GB: 15.93 cm')]").first().click()
    await page.waitForTimeout(2000)
})

test("xpathByIndex", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("(//input[@value='Add to cart'])[3]").click()
    await page.locator("(//input[@value='Add to cart'])[position()=4]").click()
    let text = page.locator("//h2[normalize-space(text())='Welcome to our store']")
    await expect(text).toBeVisible()
    await page.waitForTimeout(2000)
    
})

test.only("xpathByAxes", async({page}) =>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("//input[@id='small-searchterms']/following-sibling::input").click()
    await page.waitForTimeout(4000)

} )
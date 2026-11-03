import { expect, test } from "@playwright/test";    
test('Without Assertions', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let actualurl=page.url()
    if(actualurl=="https://excalidrwa.com/")
    {
        console.log("pass")
    }
    else{
        console.log("fail")
    }
})
test("auto-retrying",async({page})=>
{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("//input[@id='username']").fill("standard_user")
    await page.locator("//input[@id='password']").fill("secret_sauce")
    await page.locator("//input[@id='login-button']").click()
    //await expect(page).toHaveURL(/inventory)
    await expect(page).toHaveURL(/inventory/)
    await expect(page).toHaveTitle("Swag Labs")
    await page.locator("//div[text()='Sauce Labs Bolt T-Shirt']").click()
    await page.locator("#add-to-cart").click()
    let cart = page.locator("#shopping_cart_container")
    await expect(cart).toBeVisible()
    await cart.click()
    await expect(page.locator("//div[txt()='Sauce Labs Bolt T-Shirt']"))
    .toHaveText("Sauce Labs Bolt T-Shirt")
    await expect(page.locator("//div[text()='Sauce Labs Bolt T-Shirt']"))
    .toContainText("Sauce Labs")
    await page.locator("#checkout").click()
    let firstname = page.locator("#first-name")
    await firstname.fill("amruta")
    await expect(firstname).toHaveValue("amruta")

})
test("non-retrying",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let urlofapp = page.url()
await page.goto("https://demowebshop.tricentis.com/")
let titleofapp = await page.title()
expect(titleofapp).toBe("Demo Web Shop")
let text = await page.locator("//a[.='$25 Virtual Gift Card']").innerText()
expect(text).toBe("$25 Virtual Gift Card")
expect(urlofapp).toContain("demowebshop")
expect(urlofapp).toMatch(/demowebshop/)
let links = await page.locator("//a").count()
expect(links).toBeGreaterThan(10)
let status = 10
expect(status).toBeTruthy()
let name="nishant"
expect(name).toBeDefined()
})

test.only("soft assertions", async({page})=>{
    await page.goto("https://www.saucedemo.com")
    await page.locator("//input[@id='user-name']").fill("standard_user")
    await page.locator("//input[@id='password']").fill("secret_sauce")
    await page.locator("//input[@id='login-button']").click()
    await expect.soft(page).toHaveURL(/amruta/)
    let cart=page.locator("#shopping_cart_container")
    await expect.soft(cart).toBeVisible()
    let status = 0
    expect.soft(status).toBeTruthy()
    let name = "hi"
    expect.soft(name).toBeUndefined()

})
test.only
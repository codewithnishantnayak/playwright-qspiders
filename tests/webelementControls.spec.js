import {test} from '@playwright/test'
test("fill", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("input#small-searchterms").fill("hello")
await page.waitForTimeout(3000)
await page.locator("input#small-searchterms").fill("laptop")
})
test("type", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("input#small-searchterms").type("hello")
await page.waitForTimeout(3000)
await page.locator("input#small-searchterms").type("laptop")
})
test("clear and click", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("input#small-search-terms").clear()
await page.locator("input#small-searchterms").fill("mobile")
await page.locator(".button-1.search-box-button").click()
})

test("innerText", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let alltext = page.locator(".product-title")
    let count = await alltext.count()
    for(let i=0;i<count;i++)
    {
        console.log(await alltext.nth(i).innerText())
    
    }
})
test("contentText", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
})

test("textcontent", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
})

test.only("isVisible", async({page})=>{
await page.goto("https://www.saucedemo.com")
await page.getByRole("textbox",{name:'Username'}).fill("standard_user")
await page.getByRole("textbox",{name:'Password'}).fill("secret_sauce")
await page.getByRole("button",{name:'Login'}).click()
let img = page.getByAltText("Sauce Labs Backpack")
await page.waitForTimeout(2000)
console.log(await img.isVisible())
})

test("isenabled", async({page})=>{
    await page.goto("https://www.instagram.com")
    let button = page.locator("[aria-label='Log In']")
    await page.waitForTimeout(2000)
    console.log(await button.isEnabled())
})
test("isdisabled", async({page})=>{
    await page.goto("https://www.instagram.com")
    let button = page.locator("[aria-label='Log In']")
    await page.waitForTimeout(2000)
    console.log(await button.isDisabled())
})

test("iseditable", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    let days = await page.locator("//label[text()='Days:']/..//input[@class='form-check-input']").all()
    for(let d of days)
    {
        await d.check()
        await page.waitForTimeout(2000)
    }
})

test("isChecked",async({page})=>{
    await page.goto("https://demowebshop.com/")
})


test('Print all link texts using textContent',async({page})=>{
  await page.goto('https://demowebshop.tricentis.com/')
  const links = page.locator('//a')
  const linkCount = await links.count()
  for (let i=0; i<linkCount; i++) {
    const text = await links.nth(i).textContent()
    
  }
})

test('Print first 2 product names using allTextContents',async({page})=>{
  await page.goto('https://demowebshop.tricentis.com/')
  const productNames = await page.locator('.product-title').allTextContents()
  console.log(productNames[0])
  console.log(productNames[1])
})
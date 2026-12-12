import { expect,test } from "@playwright/test"
import { timeStamp } from "node:console"
test("screenshot", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let timeStamp= Date.now()
    await page.screenshot({path:'screenshot/demo'+timeStamp+'png',fullPage:true})
    //webelement
    let logo = page.getByAltText("Tricentis Demo Web Shop")
    await logo.screenshot({path: 'screenshot/logo'+timestamp+'.png'})
})
test.only("screenbyconfig", async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByRole("textbox",{name:'Username'}).fill("standard_user1")
    await page.getByRole("textbox",{name:'Password'}).fill("secret_sauce")
    await page.getByRole("button",{name:'Login'}).click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    
})
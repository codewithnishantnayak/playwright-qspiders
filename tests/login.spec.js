/*/
import {test} from "@playwright/test"
import data from "../test-data/data.json"
import LoginPage from "../pages/LoginPage"
test.only("login+pom", async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    let lp= new LoginPage(page)
    await lp.username.fill("standard_user")
    await lp.password.fill("secret_sauce")
    await lp.loginbutton.click()
})
test("login+pommethod", async({page})=>{
    let lp = new LoginPage(page)
    await lp.loginmethod("https://www.saucedemo.com","standard_user","secret_sauce")
    
})
test("login+pommethod+ddt",async({page})=>{
    let lp = new LoginPage(page)
    await lp.loginmethod(data.url,data.username,data.password)
})
/*/
import { expect,test } from "@playwright/test"
import dotenv from "dotenv"
import LoginPage from "../pages/LoginPage"
dotenv.config({override:true})
test("login+pom",async({page})=>{
    let lp = new LoginPage(page)
    await page.goto(process.env.URL)
    await lp.username.fill(process.env.USERNAME)
    await lp.password.fill(process.env.PASSWORD)
    await lp.loginbutton.click()
})
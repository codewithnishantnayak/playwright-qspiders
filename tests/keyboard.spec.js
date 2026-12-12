import {test} from '@playwright/test'
test("keyboardactions", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("#name").focus()
    //type
    //await page.keyboard.type("amruta")
    //inserttext
    await page.keyboard.insertText("amruta")
    //press
    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C")
    await page.keyboard.press("Tab")
    await page.keyboard.press("Control+V")
    //down
    await page.keyboard.down("Tab")
    //up
    await page.keyboard.up("Tab")
    await page.keyboard.insertText("hello")
})
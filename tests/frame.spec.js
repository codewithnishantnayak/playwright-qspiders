const { test, expect } = require('@playwright/test')

test("singleframe",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    // //page.frame
    // let frame1= page.frame({url:https://ui.vision/demo/webtest/frames/frame_1'})
    // frame1.locator("[name='mytext1']").fill("amruta")
    // page.framelocator
    // let frame1=page.framelocator("//frame[@src='frame_1.html']")
    // frame1.locator("[name='mytext1']").fill("amruta")
    // contentframe
    let frame1=page.locator("//frame[@src='frame_1.html']").contentFrame()
    await frame1.locator("[name='mytext1']").fill("amruta")
})

//multiple frame
//nested
test.only("nested iframe",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    let parentframe=page.frameLocator("//frame[@src='frame_3.html']")
    let childframe=parentframe.frameLocator("//iframe")
    let radio=childframe.locator("//span[text()='I am a human']/../../..//div[@class='AB7Lab' Id5V1]")
    await radio.click()
})
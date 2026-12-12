

import{expect, test} from '@playwright/test'

test("waitforloadstate",async({page})=>{
    await page.goto("https://www.amaozon.in")
    await page.locator("#nav-cart-count").click()
    //await page.waitForLoadState("domcontentloaded")
    //await page.waitForLoadState("load")
    await page.waitForLoadState("networkidle")
    await expect(page).toHaveURL(/cart/)
})
test("waitforevent",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("hi im downloading")
    let [documentfile] = await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()

    ])
    console.log(await documentfile.path())
})

test("custom", async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("#nav-cart-count").click()
    await page.waitForFunction(()=>{
    return document.readyState=='complete'
    })
    await expect(page).toHaveURL(/cart/)

})

test.only("custom1",async({page})=>{
await page.goto("https://www.amazon.in")
await page.locator("input#twotabsearchtextbox").fill("shoes")
await page.waitForFunction(()=>{
    let ele = document.querySelectorAll(".s-suggestion-container")
    return ele.length>1
})
let autosuggestion = await page.locator("//div[@role='row']").allInnerTexts()
console.log(autosuggestion)
})
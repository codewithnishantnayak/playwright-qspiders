import {test,expect} from '@playwright/test'
test("newtab",async({page})=>{
    let context = await browser.newContext()
    let parentpage = await context.newPage()
    await parentpage.goto("https://testautomationpractice.blogspot.com")
    let [childtab] = await Promise.all([
        context.waitForEvent('page'),
        parentpage.locator("//button[text()='New Tab']").click()
    ])
    console.log(await parentpage.title())
    console.log(await childtab.title())
    await expect(childtab).toHaveURL("https://www.pavantestingtools.com/")
    console.log(parentpage.url())
    console.log(childtab.url())
    })
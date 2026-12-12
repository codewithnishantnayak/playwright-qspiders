import{test,expect} from '@playwright/test'
test("multiple window",async({browser})=>{
    let context = await browser.newContext()
    let parentpage = await context.newPage()
    await parentpage.goto("https://www.shoppersstack.com/products_page/70")
    let [newwindow] = await Promise.all([
        parentpage.waitForEvent('popup'),
        parentpage.locator("#compare").first().click()
    ])
    await newwindow.waitForLoadState("load")
    await parentpage.waitForTimeout(2000)
    let allwindows=context.pages()
    console.log(allwindows.length)
    console.log(allwindows[0].url())
    console.log(allwindows[1].url())
    console.log(allwindows[2].url())
    console.log(allwindows[3].url())
    for(const pw of allwindows){
        const titleofwindow = await pw.title()
        if(titleofwindow.includes('Online Shopping Site for Mobiles, Electronics, Furniture'))
            await pw.setViewportSize({width:1366,height:768})
            let searchfield = pw.locator("[placeholder = 'Seacrh for Products, Brands and More']").first()
            await searchfield.fill("iphone")
            await expect(searchfield).toHaveValue("iphone")
    }
})
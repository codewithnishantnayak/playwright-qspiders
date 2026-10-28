import{test} from "@playwright/test"
test("fixtures", async({page})=>{
    await page.goto("https://www.instagram.com")
})
test("browser fixtures", async({browser})=>{
    let context =  await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://www.instagram.com")
})

test("browserName fixtures", async({browserName,browser})=>{
    console.log(browserName);
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://www.instagram.com")

})

test("context fixtures", async({context})=>{
    let page = await context.newPage();
    await page.goto("https://www.instagram.com")
})

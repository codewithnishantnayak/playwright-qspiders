import {expect, test} from '@playwright/test'
test("XpathByAttribute", async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.waitForTimeout(2000)
    await page.locator("//input[@placeholder='Username']").fill("Admin")
    await page.waitForTimeout(2000)
    await page.locator("//input[@placeholder='Password']").fill("admin123")
    await page.waitForTimeout(2000)
    await page.locator("//button[@type='submit']").click()
})
test("hardcodedwait",async({page})=>{
     await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    await page.waitForTimeout(2000)
    let autosuggesttion = await
    page.locator("//div[@role='row']").allInnerTexts()
    console.log(autosuggesttion)
})
test("explicitwait",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    await page.locator("//div[@role='row']",{hasText: 's for woman'}).waitFor()
    let autosuggesttion = await
    page.locator("//div[@role='row']").allInnerTexts()
    console.log(autosuggesttion)
})

test("explicitwaitforelement",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    await page.locator("//div[@role='row']").first().waitFor({timeout:2000})
    let autosuggesttion = await
    page.locator("//div[@role='row']").allInnerTexts()
    console.log(autosuggesttion)
})
   test("explicitW",async({page})=>{
    await page.goto("https://www.flipkart.com/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    await page.locator("//div[@role='row']").first().waitFor({state:'visible'})
    let autosuggesttion = await
    page.locator("//div[@role='row']").allInnerTexts()
    console.log(autosuggesttion)
})

   test("explicitW1",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    await page.locator("//div[@role='row']")
    let autosuggesttion = await
    page.locator("//div[@role='row']").allInnerTexts()
    console.log(autosuggesttion)
    
    })
    test.only("pagenavigation", async({page})=>{
        await page.goto("https://the-internet.herokuapp.com/")
        await page.locator("#username").fill("tosmith")
        await page.locator("#password").fill("SuperSecretPassword!")
        await Promise.all([
            page.locator("[type='submit']").click(),
            page.waitForNavigation()
        ])
        await expect(page).toHaveURL(/secure/)
})
test.only('pagenavigation1', async ({ page }) => {

  await page.goto('https://www.amazon.com/')

  await page.getByRole('searchbox', { name: 'Search Amazon' }).fill('shoes')

  await Promise.all([
    page.waitForNavigation(),
    page.getByRole('button', { name: 'Go', exact: true }).click()
  ])

  await expect(page).toHaveURL(/s\?/)
})

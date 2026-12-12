
import {test,expect} from '@playwright/test'

test('Verify Luxury Watch in new tab', async ({ page,context }) => {

  await page.goto(
    'https://demoapps.qspiders.com/ui/browser/newTab?sublist=1'
  )

  let [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('button', { name: 'view more' }).first().click()
  ])


  let luxuryWatch = newPage.getByRole('heading', {
    name: 'Luxury Watch'
  })

  await expect(luxuryWatch).toBeVisible()

  console.log('Luxury Watch is displayed')

})

test.only("newwindow",async({browser})=>{
    let context = await browser.newContext()
    let parentpage =await context.newPage()
    await parentpage.goto("https://demoapps.qspiders.com/ui/browser?sublist=0")
        let [childwindow] = await Promise.all([
            parentpage.waitForEvent('popup'),
            parentpage.locator("//button[text()='view more']").first().click()
        ])
        await expect(childwindow).toHaveURL("https://demoapps.qspiders.com/ui/browser/product/")
})
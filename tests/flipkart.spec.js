const { test, expect } = require('@playwright/test')
test('cartpagenavigation',async ({page})=>{

await page.goto('https://www.flipkart.com/')
await page.locator("//input[@type='number']").fill('9438712504')
await page.getByRole('button', {name: 'Continue'}).click()
await page.waitForTimeout(2000)
await Promise.all([
    page.waitForURL(/viewcart/),
    page.getByRole('link', { name: 'Cart'}).click()
  ])
})
const{test,expect}= require('@playwright/test')
//Scenario 1: Verify page title/header
test("Sample User profile",async({page})=>{
    await page.goto("https://practice.expandtesting.com/users/1")
    await expect(page.getByText('User Profile page for Automation Testing Practice')).toBeVisible()
     await page.waitForTimeout(2000)
    await expect(page.getByText('Welcome user1')).toBeVisible()
})
//Scenario 2: Verify welcome message

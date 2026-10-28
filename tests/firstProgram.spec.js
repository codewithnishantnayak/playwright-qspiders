import {test,expect} from "@playwright/test"

test("verify the title of the page", async({page})=>{
   await page.goto("https://www.instagram.com");
   await expect(page).toHaveTitle("Instagram")
   let pageTitle = page.title()
console.log(pageTitle)

})

//verify the URL, fetch the URL, print the URL
test("verify the URL of the page", async({page})=>{
    await page.goto("https://www.google.com");
   await expect(page).toHaveURL("https://www.google.com/")
   let pageURL =  page.url()
   console.log(pageURL)
})


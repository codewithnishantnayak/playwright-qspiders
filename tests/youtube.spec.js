import {test} from '@playwright/test'
test.only("playsong",async({page}) =>{
    await page.goto("https://www.youtube.com/")
    await page.locator("//input[contains(@type, 'text')]").fill("jubin song")
    await page.getByRole("button", {name:'Search', exact:true}).click()
    await page.locator("//a[contains(@title,'Samjho Na - THE VVAAN | Sidharth Malhotra & Tamannaah | Jubin Nautiyal, Tanishk B, Suvarna, Manoj M')]").click()
} )
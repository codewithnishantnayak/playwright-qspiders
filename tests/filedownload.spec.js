import{expect, test} from '@playwright/test'
import fs from "fs"
import path from "path"
test.only("waitforevent",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("hi im downloading")
    //change the name
    await page.locator("#fileName").fill("nishant.txt")
    let[docfile] = await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ])
    console.log(await docfile.path())
    console.log(docfile.suggestedFilename())

//how to store the file in the project
let downloadfolder= "D:/Playwright"
let filename= docfile.suggestedFilename()
await docfile.saveAs(path.join(downloadfolder,filename))
//to read or assert
let file=path.join(downloadfolder,filename)
let data = fs.readFileSync(file,'utf-8')
expect(data).toContain("hi im downloading")
})
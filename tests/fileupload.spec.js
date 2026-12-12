import {test,expect} from '@/playwright'
import path from "path"
test("fileupload", async({page})=>{
    //local systme
    //single file
    await page.locator("#singleFileInput").setInputFiles(path.join(__dirname,"../upload/demo.txt"))
    await page.locator("//button[text()='Upload Single File']").click()
    await expect(page.locator("#singleFileStatus")).toContainText("demo.txt")
})
// //multiple
await page.locator("#multipleFilesInput").setIinputFiles([path.join(__dirname,"../eticket_IF26102672446068.pdf"),
path.join(__dirname,"../eticket_IF26102672446068 (1).pdf")
])
await page.locator("//button[text()='Upload Multiple Files']").click()
await expect(page.locator("#multipleFilesStatus")).toHaveText(/eticket_IF26102672446068\.pdf[s\S]*eticket_IF26102672446068 (1).pdf\.pdf/)

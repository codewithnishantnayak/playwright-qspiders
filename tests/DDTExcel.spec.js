
import { test, expect } from '@playwright/test'
import ExcelJS from 'exceljs'
import path from 'path'

/*test("read data from excel", async () => {

    // Create Excel workbook
    let book = new ExcelJS.Workbook()

    // Read Excel file (await is mandatory)
    await book.xlsx.readFile(
        path.join(__dirname, "../test-data/Udaipur_Mount_Abu_7_Day_Itinerary.xlsx")
    )


    // Get worksheet
    let sheet = book.getWorksheet("7-Day Itinerary")


    // Read Excel data from row 2
    let route_base = sheet.getRow(2).getCell(2).toString()
    let morning = sheet.getRow(2).getCell(3).toString()
    let afternoon = sheet.getRow(2).getCell(4).toString()

    console.log("Route Base:", route_base)
    console.log("Morning:", morning)
    console.log("Afternoon:", afternoon)

})
*/
test.only("writing data back to excel", async({page})=>{
    let book= new ExcelJS.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../testdata/LoginData.xslx"))
    let sheet=book.getWorksheet("sheet2")
    if(!sheet){
        sheet=book.addWorksheet("sheet2")
    }
    sheet.getRow(1).getCell(1).value="playwright"
    await book.xlsx.writeFile(path.join(__dirname,"../testdata/data.xslx"))
    if(!sheet){
        sheet=book.addWorksheet("sheet2")
    }
await page.goto("https://www.amazon.in")
await page.locator("input#twotabsearchtextbox").fill("books")
await page.locator("//div[@role='row]").allTextContents()
for(let i=0; i<=data.length;i++){
    sheet.getRow(i+1).getCell(1).value=data[i]
}
await book.xlsx.writeFile(path.join(__dirname,"../testdata/data.xslx"))
})
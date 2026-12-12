
const ExcelJS = require('exceljs')
const path = require('path')
const fs = require('fs')

async function createExcel() {

    const book = new ExcelJS.Workbook();
    const sheet = book.addWorksheet("singledata");

    sheet.addRow(["URL", "username", "password"]);

    sheet.addRow([
        "https://www.saucedemo.com/",
        "standard_user",
        "secret_sauce"
    ])

    const folder = path.join(__dirname, "test-data")

    fs.mkdirSync(folder, { recursive: true })

    await book.xlsx.writeFile(
        path.join(folder, "SauceDemo_TestData.xlsx")
    )

    console.log("Excel file created successfully")
}

createExcel().catch(console.error)



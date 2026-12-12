
import { test, expect } from '@playwright/test'
import ExcelJS from 'exceljs'
import path from 'path'

test("Login using Excel data", async ({ page }) => {

    const book = new ExcelJS.Workbook()

    await book.xlsx.readFile(
        path.join(__dirname, "../test-data/SauceDemo_TestData.xlsx")
    );

    const sheet = book.getWorksheet("singledata")

    if (!sheet) {
        throw new Error("Excel sheet not found")
    }

    // Read data from Excel
    const url = sheet.getRow(2).getCell(1).text
    const username = sheet.getRow(2).getCell(2).text
    const password = sheet.getRow(2).getCell(3).text

    // Print Excel data
    console.log("URL from Excel:", url)
    console.log("Username:", username)
    console.log("Password:", password)

    // Launch application
    await page.goto(url)

    // Validate URL
    await expect(page).toHaveURL(url)
    console.log("URL validation successful")

    // Login
    await page.locator("#user-name").fill(username)
    await page.locator("#password").fill(password)
    await page.locator("#login-button").click()

    // Validate successful login
    await expect(page).toHaveURL(/inventory\.html$/)
    await expect(page.locator(".title")).toHaveText("Products")

    console.log("Login successful")

})

test("Read multiple data from Excel", async () => {

    const book = new ExcelJS.Workbook()

    await book.xlsx.readFile(
        path.join(__dirname, "../test-data/SauceDemo_TestData.xlsx")
    )

    const sheet = book.getWorksheet("singledata")

    if (!sheet) {
        throw new Error("Excel sheet not found")
    }

    // Get total number of rows
    let totalRows = sheet.rowCount

    console.log("Total rows:", totalRows)

    // Retrieve multiple data
    for (let i = 2; i <= totalRows; i++) {

        let username = sheet.getRow(i).getCell(2).text
        let password = sheet.getRow(i).getCell(3).text
        let url = sheet.getRow(i).getCell(1).text

        console.log("Row Number:", i)
        console.log("URL:", url)
        console.log("Username:", username)
        console.log("Password:", password)
        console.log("------------------------")
    }
})

test.only("Login with multiple users from Excel", async ({ page }) => {

    test.setTimeout(120000)

    const book = new ExcelJS.Workbook()

    await book.xlsx.readFile(
        path.join(__dirname, "../test-data/SauceDemo_TestData.xlsx")
    )

    const sheet = book.getWorksheet("singledata")

    if (!sheet) {
        throw new Error("Excel sheet not found")
    }

    let totalRows = sheet.rowCount

    console.log("Total rows:", totalRows)

    // Retrieve multiple data from Excel
    for (let i = 2; i <= totalRows; i++) {

        let url = sheet.getRow(i).getCell(1).text
        let username = sheet.getRow(i).getCell(2).text
        let password = sheet.getRow(i).getCell(3).text

        // Print Excel data
        console.log("Row Number:", i)
        console.log("URL:", url)
        console.log("Username:", username)
        console.log("Password:", password)

        // Launch SauceDemo application
        await page.goto(url)

        // Validate URL from Excel
        await expect(page).toHaveURL(url)

        // Login with Excel credentials
        await page.locator("#user-name").fill(username)
        await page.locator("#password").fill(password)
        await page.locator("#login-button").click()

        // Validate successful login
        await expect(page).toHaveURL(/inventory\.html$/)
        await expect(page.locator(".title")).toHaveText("Products")

        console.log("Login successful:", username)

        // Logout from application
        await page.locator("#react-burger-menu-btn").click()
        await page.locator("#logout_sidebar_link").click()

        // Validate logout
        await expect(page).toHaveURL(url)

        console.log("Logout successful:", username)
        console.log("----------------------------")
    }
})

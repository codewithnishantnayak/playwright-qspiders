
import { expect, test } from "@playwright/test"
import data from "../test-data/data.json"

test.describe("validinvalid", () => {

    // 1. Read and print test data from JSON
    for (const d of data.valid) {

        test(`multipledata ${d.id}`, async () => {

            console.log(d.url)
            console.log(d.username)
            console.log(d.assertion)

        })
    }

    // 2. Valid login scenarios
    for (const d of data.valid) {

        test(`sauceloginwithmultipledata ${d.id}`, async ({ page }) => {

            const Url = d.url
            const Username = d.username
            const Password = d.password
            const Assertion = d.assertion

            // Navigate to application
            await page.goto(Url)

            // Enter username
            await page.locator("#user-name").fill(Username)

            // Enter password
            await page.locator("#password").fill(Password)

            // Click login button
            await page.locator("#login-button").click()

            // Validate successful login URL
            await expect(page).toHaveURL(Assertion)

            console.log(`Valid login passed: ${Username}`)

        })
    }

    // 3. Invalid login scenarios
    for (const d of data.invalid) {

        test(`sauceloginwithinvalid ${d.id}`, async ({ page }) => {

            const Url = d.url
            const Username = d.username
            const Password = d.password
            const Assertion = d.assertion
            const ErrorMessage = d.errorMessage

            // Navigate to application
            await page.goto(Url)

            // Enter username
            await page.locator("#user-name").fill(Username)

            // Enter password
            await page.locator("#password").fill(Password)

            // Click login button
            await page.locator("#login-button").click()

            // Validate user remains on login page
            await expect(page).toHaveURL(Assertion)

            // Locate error message
            const error = page.getByRole("alert")

            // Verify error message is visible
            await expect(error).toBeVisible()

            // Validate exact error message
            await expect(error).toHaveText(ErrorMessage)

            console.log(`Invalid login test passed: ${d.id}`)

        })
    }
})

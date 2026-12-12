
import { test, expect } from '@playwright/test'
import studentData from '../test-data/studentData.json'

for (const student of studentData) {

    test(`Submit student form - ${student.firstName}`, async ({ page }) => {

        // Launch application
        await page.goto(
            "https://demo-qa-app.azurewebsites.net/automation-practice-form"
        )

        // Enter personal details
        await page.locator("#firstName").fill(student.firstName)
        await page.locator("#lastName").fill(student.lastName)
        await page.locator("#userEmail").fill(student.email)

        // Select gender
        await page.locator("label")
            .filter({ hasText: new RegExp(`^${student.gender}$`) })
            .click()

        // Enter mobile number
        await page.locator("#userNumber").fill(student.mobile)

        // Retrieve date, month and year from JSON
        const [day, month, year] = student.dateOfBirth.split(" ")

        // Select date of birth
        await page.locator("#dateOfBirthInput").click()

        await page.locator(".react-datepicker__year-select")
            .selectOption(year)

        await page.locator(".react-datepicker__month-select")
            .selectOption({ label: month })

        await page.locator(
            ".react-datepicker__day:not(.react-datepicker__day--outside-month)"
        ).getByText(String(Number(day)), { exact: true }).click()

        // Select multiple subjects
        for (const subject of student.subjects) {

            const subjectInput = page.locator("#subjectsInput")

            await expect(subjectInput).toBeVisible()
            await expect(subjectInput).toBeEditable()

            await subjectInput.fill(subject)

            const suggestion = page.locator(
                '[id^="react-select-"][id*="-option-"]:visible'
            ).filter({ hasText: new RegExp(`^${subject}$`) })

            await expect(suggestion).toBeVisible()
            await suggestion.click()

            console.log("Subject selected:", subject)

            // Verify form is not submitted prematurely
            await expect(page.getByRole("dialog")).not.toBeVisible()
        }

    })
}

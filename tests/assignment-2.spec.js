
import{ test,expect} from '@playwright/test'
const path = require('path')

test('Student Registration Form Automation', async ({ page }) => {

    // 1. Navigate to the application
    await page.goto('https://demoqa.com/automation-practice-form')

    // 2. Verify page heading
    await expect(page.getByRole('heading', {
        name: 'Practice Form',
        exact: true
    })).toBeVisible()

    // 3. Enter first name and last name
    await page.locator('#firstName').fill('John')
    await page.locator('#lastName').fill('Smith')

    // 4. Enter email address
    await page.locator('#userEmail').fill('john.smith@example.com')

    // 5. Select gender
    await page.locator('label[for="gender-radio-1"]').click()

    // 6. Enter mobile number
    await page.locator('#userNumber').fill('9876543210')

    // 7. Select date of birth
    await page.locator('#dateOfBirthInput').click()

    // Select year
    await page.locator('.react-datepicker__year-select')
        .selectOption('2000')

    // Select month
    await page.locator('.react-datepicker__month-select')
        .selectOption({ label: 'May' })

    // Select day
    await page.locator(
        '.react-datepicker__day--015:not(.react-datepicker__day--outside-month)'
    ).click()

    // 8. Select subjects
    await page.locator('#subjectsInput').fill('Maths')
    await page.getByText('Maths', { exact: true }).click()

    await page.locator('#subjectsInput').fill('English')
    await page.getByText('English', { exact: true }).click()

    // 9. Select hobbies
    await page.locator('label[for="hobbies-checkbox-1"]').click()
    await page.locator('label[for="hobbies-checkbox-2"]').click()

    // 10. Upload picture
    await page.locator('#uploadPicture').setInputFiles(
        path.join(__dirname, '../test-data/Screenshot 2024-10-23 154632.png')
    )

    // 11. Enter current address
    await page.locator('#currentAddress')
        .fill('Hyderabad, Telangana, India')

    // 12. Select state
    await page.locator('#state').click()
    await page.getByText('NCR', { exact: true }).click()

    // 13. Select city
    await page.locator('#city').click();
    await page.getByText('Delhi', { exact: true }).click()

    // 14. Submit registration form
    await page.locator('#submit').click()

    // 15. Verify successful registration
    await expect(page.locator('#example-modal-sizes-title-lg'))
        .toHaveText('Thanks for submitting the form')

    // 16. Validate submitted registration details
    let modal = page.locator('.modal-content')

    let expectedData = {
        'Student Name': 'John Smith',
        'Student Email': 'john.smith@example.com',
        'Gender': 'Male',
        'Mobile': '9876543210',
        'Date of Birth': '15 May,2000',
        'Subjects': 'Maths, English',
        'Hobbies': 'Sports, Reading',
        'Picture': 'Screenshot 2024-10-23 154632.png',
        'Address': 'Hyderabad, Telangana, India',
        'State and City': 'NCR Delhi'
    }

    for (let [field, value] of Object.entries(expectedData)) {
        let row = modal.getByRole('row').filter({
            has: page.getByRole('cell', {
                name: field,
                exact: true
            })
        })

        await expect(row.getByRole('cell').nth(1))
            .toHaveText(value)
    }

    // 17. Capture screenshot
    await page.screenshot({
        path: 'test-results/registration-success.png',
        fullPage: true
    })

 // 18. Close the confirmation popup
const dialog = page.getByRole('dialog', {
    name: 'Thanks for submitting the form'
})

await expect(dialog).toBeVisible()

await dialog.press('Escape')

// 19. Verify popup is closed
await expect(dialog).toBeHidden()

    console.log('Student registration completed successfully')

})


const { test, expect } = require('@playwright/test')

const { PracticeFormPage } = require('../pages/RegisterPage')

const testData = require('../test-data/practiceFormData.json')

test.describe('DemoQA Student Registration Form', () => {

    let practiceFormPage

    test.beforeEach(async ({ page }) => {

        practiceFormPage = new PracticeFormPage(page)

        await practiceFormPage.navigateToApplication(
            testData.url
        )
    })

    for (const student of testData.students) {

      

        test(student.testCase, async () => {

        
            const expected = student.expectedResult

         

            await test.step('Fill registration form', async () => {

                await practiceFormPage.fillRegistrationForm(student)
            })

         

            await test.step('Submit registration form', async () => {

                await practiceFormPage.submitForm()
            })

          

            await test.step('Verify success message', async () => {

                await expect(
                    practiceFormPage.resultModal
                ).toBeVisible()

                await expect(
                    practiceFormPage.successMessage
                ).toHaveText(expected.message)
            })

            
            await test.step('Verify student details', async () => {

                const expectedValues = {

                    'Student Name': expected.studentName,

                    'Student Email': expected.email,

                    'Gender': expected.gender,

                    'Mobile': expected.mobile,

                    'Date of Birth': expected.dateOfBirth,

                    'Subjects': expected.subjects,

                    'Hobbies': expected.hobbies,

                    'Picture': student.picture || '',

                    'Address': expected.address,

                    'State and City': expected.stateAndCity
                }

                for (const [label, value] of Object.entries(expectedValues)) {

                    await expect(
                        practiceFormPage.getResultValue(label),
                        `Verify ${label}`
                    ).toHaveText(value)
                }
            })
        })


        test(`${student.testCase} - Verify modal closure using Escape`, async () => {

            const expected = student.expectedResult



            await test.step('Fill registration form', async () => {

                await practiceFormPage.fillRegistrationForm(student)
            })

          
            await test.step('Submit registration form', async () => {

                await practiceFormPage.submitForm()
            })

    

            await test.step('Verify confirmation modal', async () => {

                await expect(
                    practiceFormPage.resultModal
                ).toBeVisible()

                await expect(
                    practiceFormPage.successMessage
                ).toHaveText(expected.message)
            })


            await test.step('Close confirmation modal using Escape', async () => {

                await practiceFormPage.closeModalUsingEscape()

                await expect(
                    practiceFormPage.resultModal,
                    'Confirmation modal should close after pressing Escape'
                ).toBeHidden()
            })
        })
    }
})


const path = require('path')
const fs = require('fs')

class PracticeFormPage {


    constructor(page) {
        this.page = page
    }


    get firstName() {
        return this.page.locator('#firstName')
    }

    get lastName() {
        return this.page.locator('#lastName')
    }


    get email() {
        return this.page.locator('#userEmail')
    }


    gender(gender) {
        return this.page
            .locator('#genterWrapper')
            .getByText(gender, { exact: true })
    }


    get mobile() {
        return this.page.locator('#userNumber')
    }


    get dateOfBirth() {
        return this.page.locator('#dateOfBirthInput')
    }

    get monthDropdown() {
        return this.page.locator('.react-datepicker__month-select')
    }

    get yearDropdown() {
        return this.page.locator('.react-datepicker__year-select')
    }

    dayLocator(day) {

        const formattedDay = String(day).padStart(3, '0')

        return this.page.locator(
            `.react-datepicker__day--${formattedDay}` +
            `:not(.react-datepicker__day--outside-month)`
        )
    }


    get subjects() {
        return this.page.locator('#subjectsInput')
    }

    subjectOption(subject) {
        return this.page
            .locator('#subjectsContainer')
            .getByText(subject, { exact: true })
    }

    hobbyOption(hobby) {
        return this.page
            .locator('#hobbiesWrapper')
            .getByText(hobby, { exact: true })
    }

    get uploadPicture() {
        return this.page.locator('#uploadPicture')
    }

    get currentAddress() {
        return this.page.locator('#currentAddress')
    }


    get state() {
        return this.page.locator('#state')
    }

    stateOption(state) {
        return this.state.getByText(state, { exact: true })
    }

    get city() {
        return this.page.locator('#city')
    }

    cityOption(city) {
        return this.city.getByText(city, { exact: true })
    }

    get submitButton() {
        return this.page.locator('#submit')
    }

    get resultModal() {
        return this.page.locator(
            '[role="dialog"][aria-labelledby="example-modal-sizes-title-lg"]'
        )
    }

    get successMessage() {
        return this.resultModal.locator(
            '#example-modal-sizes-title-lg'
        )
    }

    get resultTable() {
        return this.resultModal.locator('tbody')
    }

    getResultValue(label) {

        return this.resultTable
            .getByRole('row')
            .filter({
                has: this.page.getByRole('cell', {
                    name: label,
                    exact: true
                })
            })
            .getByRole('cell')
            .nth(1)
    }


    get closeButton() {
        return this.resultModal.locator('#closeLargeModal')
    }

    async navigateToApplication(url) {

        this.page.on('pageerror', error => {
            console.log('Application Error:', error.message)
        })

        this.page.on('console', message => {

            if (message.type() === 'error') {
                console.log('Browser Console Error:', message.text())
            }
        })

        await this.page.goto(url, {
            waitUntil: 'domcontentloaded'
        })
    }

    async enterFirstName(firstName) {
        await this.firstName.fill(firstName)
    }

    async enterLastName(lastName) {
        await this.lastName.fill(lastName)
    }

    async enterEmail(email) {
        await this.email.fill(email)
    }

    async selectGender(gender) {
        await this.gender(gender).click()
    }

    async enterMobileNumber(mobile) {
        await this.mobile.fill(mobile)
    }

    async selectDateOfBirth(date) {

        await this.dateOfBirth.click()

        await this.yearDropdown.selectOption(
            String(date.year)
        )

        await this.monthDropdown.selectOption({
            label: date.month
        })

        await this.dayLocator(date.day).click()
    }

    async selectSubjects(subjects) {

        for (const subject of subjects) {

            await this.subjects.fill(subject)

            await this.subjectOption(subject).click()
        }
    }

    async selectHobbies(hobbies) {

        for (const hobby of hobbies) {

            await this.hobbyOption(hobby).click()
        }
    }

    async uploadStudentPicture(fileName) {

        const filePath = path.resolve(
            __dirname,
            '../uploads',
            fileName
        )

        if (!fs.existsSync(filePath)) {
            throw new Error(`Upload file not found: ${filePath}`)
        }

        if (!fs.statSync(filePath).isFile()) {
            throw new Error(`Expected a file, not a directory: ${filePath}`)
        }

        await this.uploadPicture.setInputFiles(filePath)
    }



    async enterAddress(address) {
        await this.currentAddress.fill(address)
    }


    async selectState(state) {

        await this.state.click()

        await this.stateOption(state).click()
    }


    async selectCity(city) {

        await this.city.click()

        await this.cityOption(city).click()
    }

    async submitForm() {

        await this.submitButton.scrollIntoViewIfNeeded()

        await this.submitButton.click()
    }


    async closeConfirmationModal() {

        await this.closeButton.scrollIntoViewIfNeeded()

        await this.closeButton.click()
    }

    

    async closeModalUsingEscape() {

        await this.resultModal.focus()

        await this.page.keyboard.press('Escape')
    }


    async enterPersonalDetails(data) {

        await this.enterFirstName(data.firstName)

        await this.enterLastName(data.lastName)

        await this.enterEmail(data.email)

        await this.selectGender(data.gender)

        await this.enterMobileNumber(data.mobile)
    }


    async fillRegistrationForm(data) {

        await this.enterPersonalDetails(data)

        await this.selectDateOfBirth(data.dateOfBirth)

        await this.selectSubjects(data.subjects)

        await this.selectHobbies(data.hobbies)

        if (data.picture) {
            await this.uploadStudentPicture(data.picture)
        }

        await this.enterAddress(data.currentAddress)

        await this.selectState(data.state)

        await this.selectCity(data.city)
    }
}

module.exports = { PracticeFormPage }

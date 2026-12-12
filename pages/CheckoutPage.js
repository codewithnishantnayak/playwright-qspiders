
export class CheckoutPage {

    constructor(page) {
        this.page = page
    }
    get pageTitle() {
        return this.page.locator('[data-test="title"]')
    }

    get firstName() {
        return this.page.locator('#first-name')
    }

    get lastName() {
        return this.page.locator('#last-name')
    }

    get postalCode() {
        return this.page.locator('#postal-code')
    }

    get continueButton() {
        return this.page.locator('#continue')
    }

    get cancelButton() {
        return this.page.locator('#cancel')
    }

    get overviewProductName() {
        return this.page.locator('.inventory_item_name')
    }

    get overviewProductPrice() {
        return this.page.locator('.inventory_item_price')
    }

    get overviewProductQuantity() {
        return this.page.locator('.cart_quantity')
    }

    get itemTotal() {
        return this.page.locator('.summary_subtotal_label')
    }

    get taxAmount() {
        return this.page.locator('.summary_tax_label')
    }

    get totalAmount() {
        return this.page.locator('.summary_total_label')
    }

    get finishButton() {
        return this.page.locator('#finish')
    }

    get orderConfirmationMessage() {
        return this.page.locator(
            '[data-test="complete-header"]'
        )
    }

    get backHomeButton() {
        return this.page.locator('#back-to-products')
    }

    async enterFirstName(firstName) {
        await this.firstName.fill(firstName)
    }

    async enterLastName(lastName) {
        await this.lastName.fill(lastName)
    }

    async enterPostalCode(postalCode) {
        await this.postalCode.fill(postalCode)
    }

    async clickContinueButton() {
        await this.continueButton.click()
    }

    async clickCancelButton() {
        await this.cancelButton.click()
    }

    async clickFinishButton() {
        await this.finishButton.click()
    }

    async getOrderConfirmationMessage() {

        return (
            await this.orderConfirmationMessage.innerText()
        ).trim()
    }

    async clickBackHomeButton() {
        await this.backHomeButton.click()
    }


    async enterCustomerDetails(data) {

        await this.enterFirstName(data.firstName)

        await this.enterLastName(data.lastName)

        await this.enterPostalCode(data.postalCode)
    }

    async completeCheckoutInformation(data) {

        await this.enterCustomerDetails(data)

        await this.clickContinueButton()
    }
}

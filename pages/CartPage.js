
export class CartPage {


    constructor(page) {
        this.page = page
    }

    get pageTitle() {
        return this.page.locator('[data-test="title"]')
    }

    get cartItems() {
        return this.page.locator('.cart_item')
    }

    get cartProductName() {
        return this.page.locator('.inventory_item_name')
    }

    get cartProductPrice() {
        return this.page.locator('.inventory_item_price')
    }

    get cartProductQuantity() {
        return this.page.locator('.cart_quantity')
    }

    get checkoutButton() {
        return this.page.locator('#checkout')
    }

    get continueShoppingButton() {
        return this.page.locator('#continue-shopping')
    }

    get removeButton() {
        return this.page.getByRole('button', {
            name: 'Remove',
            exact: true
        })
    }

    cartProductByName(productName) {

        return this.cartItems.filter({
            has: this.page.getByText(productName, {
                exact: true
            })
        })
    }

    async getCartProductName() {
        return (await this.cartProductName.innerText()).trim()
    }

    async getCartProductPrice() {
        return (await this.cartProductPrice.innerText()).trim()
    }

    async getCartProductQuantity() {
        return (await this.cartProductQuantity.innerText()).trim()
    }

    async clickCheckoutButton() {
        await this.checkoutButton.click()
    }

    async clickContinueShopping() {
        await this.continueShoppingButton.click()
    }

    async removeProduct() {
        await this.removeButton.click()
    }

    async getCartProductDetails() {

        return {
            name: await this.getCartProductName(),
            price: await this.getCartProductPrice(),
            quantity: await this.getCartProductQuantity()
        }
    }
}

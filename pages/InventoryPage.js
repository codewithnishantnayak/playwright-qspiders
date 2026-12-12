
export class InventoryPage {

    constructor(page) {
        this.page = page
    }

    get pageTitle() {
        return this.page.locator('[data-test="title"]')
    }

    get sortDropdown() {
        return this.page.locator(
            '[data-test="product-sort-container"]'
        )
    }

    get productList() {
        return this.page.locator('.inventory_item')
    }

    get productNames() {
        return this.page.locator('.inventory_item_name')
    }

    get productPrices() {
        return this.page.locator('.inventory_item_price')
    }

    get lowestProduct() {
        return this.productList.first()
    }

    get lowestProductName() {
        return this.lowestProduct.locator(
            '.inventory_item_name'
        )
    }

    get lowestProductPrice() {
        return this.lowestProduct.locator(
            '.inventory_item_price'
        )
    }

    get lowestProductAddToCartButton() {
        return this.lowestProduct.getByRole('button', {
            name: 'Add to cart',
            exact: true
        })
    }

    get productDetailsName() {
        return this.page.locator(
            '.inventory_details_name'
        )
    }

    get productDetailsPrice() {
        return this.page.locator(
            '.inventory_details_price'
        )
    }

    get productDetailsAddToCartButton() {
        return this.page.getByRole('button', {
            name: 'Add to cart',
            exact: true
        })
    }

    get cartIcon() {
        return this.page.locator(
            '[data-test="shopping-cart-link"]'
        )
    }

    get cartBadge() {
        return this.page.locator(
            '[data-test="shopping-cart-badge"]'
        )
    }


    productByName(productName) {

        return this.productList.filter({
            has: this.page.getByText(productName, {
                exact: true
            })
        })
    }


    async selectSortOption(sortOption) {
        await this.sortDropdown.selectOption(sortOption)
    }

    async getAllProductPrices() {

        const prices = await this.productPrices.allTextContents()

        return prices.map(price =>
            Number(price.replace(/[^0-9.]/g, ''))
        )
    }

    async getLowestProductName() {
        return (await this.lowestProductName.innerText()).trim()
    }

    async getLowestProductPrice() {
        return (await this.lowestProductPrice.innerText()).trim()
    }

    async clickLowestProduct() {
        await this.lowestProductName.click()
    }

    async clickLowestProductAddToCart() {
        await this.lowestProductAddToCartButton.click()
    }

    async clickProductDetailsAddToCart() {
        await this.productDetailsAddToCartButton.click()
    }

    async clickCartIcon() {
        await this.cartIcon.click()
    }

    async getLowestProductDetails() {

        return {
            name: await this.getLowestProductName(),
            price: await this.getLowestProductPrice()
        }
    }

    async addLowestProductToCart() {

        const product = await this.getLowestProductDetails()

        await this.clickLowestProductAddToCart()

        return product
    }

    async openLowestProductAndAddToCart() {

        const product = await this.getLowestProductDetails()

        await this.clickLowestProduct()

        await this.clickProductDetailsAddToCart()

        return product
    }
}


import { test, expect } from '@playwright/test'
import { createRequire } from 'node:module'
import 'dotenv/config'

import { LoginPage } from '../pages/LoginPage.js'
import { InventoryPage } from '../pages/InventoryPage.js'
import { CartPage } from '../pages/CartPage.js'
import { CheckoutPage } from '../pages/CheckoutPage.js'

const require = createRequire(import.meta.url)

const testData = require('../test-data/swagLabsData.json')

const username = process.env.SAUCE_USERNAME
const password = process.env.SAUCE_PASSWORD

const expected = testData.expectedResult

test.describe('Swag Labs End-to-End Automation', () => {

    let loginPage
    let inventoryPage
    let cartPage
    let checkoutPage

    test.beforeEach(async ({ page }) => {

        // Initialize page objects

        loginPage = new LoginPage(page)
        inventoryPage = new InventoryPage(page)
        cartPage = new CartPage(page)
        checkoutPage = new CheckoutPage(page)

        // Navigate to application

        await test.step('Navigate to SauceDemo', async () => {

            await loginPage.navigateToApplication(
                testData.url
            )

            await expect(
                loginPage.loginButton
            ).toBeVisible()
        })

        // Login to application

        await test.step('Login with valid credentials', async () => {

            await loginPage.login(username, password)

            await expect(page).toHaveURL(
                new URL(expected.inventoryPath, testData.url).href
            )

            await expect(
                inventoryPage.pageTitle
            ).toHaveText(expected.inventoryTitle)
        })
    })


    test('swaglabend-to-end test case', async ({ page }) => {

        let selectedProduct


        await test.step('Sort products by price low to high', async () => {

            await inventoryPage.selectSortOption(
                testData.sortOption
            )

            await expect(
                inventoryPage.sortDropdown
            ).toHaveValue(testData.sortOption)

            const actualPrices =
                await inventoryPage.getAllProductPrices()

            const sortedPrices =
                [...actualPrices].sort((a, b) => a - b)

            expect(actualPrices.length).toBeGreaterThan(0)

            expect(actualPrices).toEqual(sortedPrices)
        })

        await test.step('Open lowest-priced product and add to cart', async () => {

            selectedProduct =
                await inventoryPage.getLowestProductDetails()

            await inventoryPage.clickLowestProduct()

            await expect(
                inventoryPage.productDetailsName
            ).toHaveText(selectedProduct.name)

            await expect(
                inventoryPage.productDetailsPrice
            ).toHaveText(selectedProduct.price)

            await inventoryPage.clickProductDetailsAddToCart()

            await expect(
                inventoryPage.cartBadge
            ).toHaveText(expected.cartCount)

            console.log('Selected Product:', selectedProduct.name)

            console.log('Product Price:', selectedProduct.price)
        })

        await test.step('Navigate to shopping cart', async () => {

            await inventoryPage.clickCartIcon()

            await expect(page).toHaveURL(
                new URL(expected.cartPath, testData.url).href
            )

            await expect(
                cartPage.pageTitle
            ).toHaveText(expected.cartTitle)
        })

        await test.step('Verify selected product in cart', async () => {

            await expect(
                cartPage.cartItems
            ).toHaveCount(Number(expected.cartCount))

            await expect(
                cartPage.cartProductName
            ).toHaveText(selectedProduct.name)

            await expect(
                cartPage.cartProductPrice
            ).toHaveText(selectedProduct.price)

            await expect(
                cartPage.cartProductQuantity
            ).toHaveText(expected.quantity)
        })

        await test.step('Click checkout button', async () => {

            await cartPage.clickCheckoutButton()

            await expect(page).toHaveURL(
                new URL(expected.checkoutPath, testData.url).href
            )

            await expect(
                checkoutPage.pageTitle
            ).toHaveText(expected.checkoutTitle)
        })


        await test.step('Enter customer information', async () => {

            await checkoutPage.enterCustomerDetails(
                testData.customerDetails
            )

            await expect(
                checkoutPage.firstName
            ).toHaveValue(testData.customerDetails.firstName)

            await expect(
                checkoutPage.lastName
            ).toHaveValue(testData.customerDetails.lastName)

            await expect(
                checkoutPage.postalCode
            ).toHaveValue(testData.customerDetails.postalCode)
        })


        await test.step('Continue to checkout overview', async () => {

            await checkoutPage.clickContinueButton()

            await expect(page).toHaveURL(
                new URL(expected.overviewPath, testData.url).href
            )

            await expect(
                checkoutPage.pageTitle
            ).toHaveText(expected.overviewTitle)
        })

        await test.step('Verify checkout overview details', async () => {

            await expect(
                checkoutPage.overviewProductName
            ).toHaveText(selectedProduct.name)

            await expect(
                checkoutPage.overviewProductPrice
            ).toHaveText(selectedProduct.price)

            await expect(
                checkoutPage.overviewProductQuantity
            ).toHaveText(expected.quantity)

            await expect(
                checkoutPage.itemTotal
            ).toBeVisible()

            await expect(
                checkoutPage.taxAmount
            ).toBeVisible()

            await expect(
                checkoutPage.totalAmount
            ).toBeVisible()
        })

    

        await test.step('Finish the order', async () => {

            await checkoutPage.clickFinishButton()

            await expect(page).toHaveURL(
                new URL(expected.completePath, testData.url).href
            )
        })



        await test.step('Verify order confirmation message', async () => {

            await expect(
                checkoutPage.pageTitle
            ).toHaveText(expected.completeTitle)

            await expect(
                checkoutPage.orderConfirmationMessage
            ).toHaveText(expected.orderConfirmationMessage)

            console.log(
                'Order Confirmation:',
                await checkoutPage.getOrderConfirmationMessage()
            )
        })
    })

    test('swaglab- adding lowest product to cart', async ({ page }) => {

        let selectedProduct

        // Sort products

        await test.step('Sort products by lowest price', async () => {

            await inventoryPage.selectSortOption(
                testData.sortOption
            )

            await expect(
                inventoryPage.sortDropdown
            ).toHaveValue(testData.sortOption)

            const actualPrices =
                await inventoryPage.getAllProductPrices()

            const sortedPrices =
                [...actualPrices].sort((a, b) => a - b)

            expect(actualPrices.length).toBeGreaterThan(0)

            expect(actualPrices).toEqual(sortedPrices)
        })

        // Add lowest product directly from inventory

        await test.step('Add lowest-priced product to cart', async () => {

            selectedProduct =
                await inventoryPage.addLowestProductToCart()

            await expect(
                inventoryPage.cartBadge
            ).toHaveText(expected.cartCount)

            console.log('Selected Product:', selectedProduct.name)

            console.log('Product Price:', selectedProduct.price)
        })

        // Navigate to shopping cart

        await test.step('Open shopping cart', async () => {

            await inventoryPage.clickCartIcon()

            await expect(page).toHaveURL(
                new URL(expected.cartPath, testData.url).href
            )

            await expect(
                cartPage.pageTitle
            ).toHaveText(expected.cartTitle)
        })

        await test.step('Verify lowest-priced product in cart', async () => {

            await expect(
                cartPage.cartItems
            ).toHaveCount(Number(expected.cartCount))

            await expect(
                cartPage.cartProductName
            ).toHaveText(selectedProduct.name)

            await expect(
                cartPage.cartProductPrice
            ).toHaveText(selectedProduct.price)

            await expect(
                cartPage.cartProductQuantity
            ).toHaveText(expected.quantity)
        })
    })


    test.afterEach(async ({ page }) => {

        await test.step('Logout from application', async () => {

            if (page.isClosed()) {
                return
            }

            if (await loginPage.menuButton.isVisible()) {

                await loginPage.logout()

                await expect(page).toHaveURL(testData.url)

                await expect(
                    loginPage.loginButton
                ).toBeVisible()
            }
        })
    })
})

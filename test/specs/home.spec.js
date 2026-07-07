const loginAction = require('../actions/login.action')
const homeAction = require('../actions/home.action')
const loginPage = require('../pageobjects/login.page')
const credentials = require('../test_data/credentials')
const appHelper = require('../../utils/app.helper')

describe('Sauce Demo Home', () => {
    beforeEach(async () => {
        await appHelper.restartSession()

        await loginAction.login(
            credentials.standardUser.username,
            credentials.standardUser.password
        )

        const isProductsDisplayed = await homeAction.isProductsDisplayed()
        expect(isProductsDisplayed).toBe(true)
    })

    afterEach(async function () {
        if (this.currentTest.state === 'failed') {
            const timestamp = Date.now()
            await driver.saveScreenshot(`./reports/screenshots/home-${timestamp}.png`)
        }
    })

    after(async () => {
        await appHelper.closeApp()
    })

    it('should sort products by name descending', async () => {
        await homeAction.sortByNameDescending()

        const firstProductName = await homeAction.getFirstProductName()
        expect(firstProductName).toBe('Test.allTheThings() T-Shirt (Red)')
    })

    it('should logout successfully', async () => {
        await homeAction.logout()

        await loginPage.loginButton.waitForDisplayed({ timeout: 10000 })
        await expect(loginPage.loginButton).toBeDisplayed()
    })
})
const loginAction = require('../actions/login.action')
const credentials = require('../test_data/credentials')
const appHelper = require('../../utils/app.helper')

describe('Sauce Demo Login', () => {
    beforeEach(async () => {
        await appHelper.restartSession()
    })

    afterEach(async function () {
        if (this.currentTest.state === 'failed') {
            const timestamp = Date.now()
            await driver.saveScreenshot(`./reports/screenshots/login-${timestamp}.png`)
        }
    })

    after(async () => {
        await appHelper.closeApp()
    })

    it('should show error message when login with locked out user', async () => {
        await loginAction.login(
            credentials.lockedUser.username,
            credentials.lockedUser.password
        )

        const errorMessage = await loginAction.getErrorMessage()
        expect(errorMessage).toContain('locked out')
    })

    it('should login successfully with standard user', async () => {
        await loginAction.login(
            credentials.standardUser.username,
            credentials.standardUser.password
        )

        const isProductsDisplayed = await loginAction.isProductsDisplayed()
        expect(isProductsDisplayed).toBe(true)
    })
})
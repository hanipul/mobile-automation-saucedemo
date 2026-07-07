const loginPage = require('../pageobjects/login.page')

class LoginAction {
    async inputUsername(username) {
        await loginPage.usernameInput.waitForDisplayed({ timeout: 10000 })
        await loginPage.usernameInput.clearValue()
        await loginPage.usernameInput.setValue(username)
    }

    async inputPassword(password) {
        await loginPage.passwordInput.waitForDisplayed({ timeout: 10000 })
        await loginPage.passwordInput.clearValue()
        await loginPage.passwordInput.setValue(password)
    }

    async tapLogin() {
        await loginPage.loginButton.waitForDisplayed({ timeout: 10000 })
        await loginPage.loginButton.click()
    }

    async login(username, password) {
        await this.inputUsername(username)
        await this.inputPassword(password)
        await this.tapLogin()
    }

    async isProductsDisplayed() {
        await loginPage.productsTitle.waitForDisplayed({ timeout: 10000 })
        return loginPage.productsTitle.isDisplayed()
    }

    async getErrorMessage() {
        await loginPage.errorMessage.waitForDisplayed({ timeout: 10000 })
        return loginPage.errorMessage.getText()
    }
}

module.exports = new LoginAction()
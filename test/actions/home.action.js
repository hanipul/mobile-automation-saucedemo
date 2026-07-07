const homePage = require('../pageobjects/home.page')

class HomeAction {
    async isProductsDisplayed() {
        await homePage.productsTitle.waitForDisplayed({ timeout: 10000 })
        return homePage.productsTitle.isDisplayed()
    }

    async sortByNameDescending() {
        await homePage.sortButton.waitForDisplayed({ timeout: 10000 })
        await homePage.sortButton.click()

        await homePage.sortNameDescOption.waitForDisplayed({ timeout: 10000 })
        await homePage.sortNameDescOption.click()
    }

    async getFirstProductName() {
        await homePage.productTitles[0].waitForDisplayed({ timeout: 10000 })
        return homePage.productTitles[0].getText()
    }

    async openBurgerMenu() {
        await homePage.burgerMenu.waitForDisplayed({ timeout: 10000 })
        await homePage.burgerMenu.click()
    }

    async logout() {
        await this.openBurgerMenu()
        await homePage.logoutButton.waitForDisplayed({ timeout: 10000 })
        await homePage.logoutButton.click()
    }

    async addProductToCart(index = 0) {
        await homePage.addToCartButton(index).waitForDisplayed({ timeout: 10000 })
        await homePage.addToCartButton(index).click()
    }

    async removeProductFromCart(index = 0) {
        await homePage.removeButton(index).waitForDisplayed({ timeout: 10000 })
        await homePage.removeButton(index).click()
    }
}

module.exports = new HomeAction()
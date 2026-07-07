class HomePage {
    get productsTitle() {
        return $('~test-PRODUCTS')
    }

    get burgerMenu() {
        return $('~test-Menu')
    }

    get logoutButton() {
        return $('~test-LOGOUT')
    }

    get sortButton() {
        return $('~test-Modal Selector Button')
    }

    get sortNameDescOption() {
        return $('android=new UiSelector().text("Name (Z to A)")')
    }

    get productTitles() {
        return $$('~test-Item title')
    }

    addToCartButton(index = 0) {
        return $$('~test-ADD TO CART')[index]
    }

    removeButton(index = 0) {
        return $$('~test-REMOVE')[index]
    }
}

module.exports = new HomePage()
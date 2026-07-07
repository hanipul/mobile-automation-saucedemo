const APP_PACKAGE = 'com.swaglabsmobileapp'

class AppHelper {
    async restartSession() {
        await driver.reloadSession()
    }

    async closeApp() {
        try {
            await driver.terminateApp(APP_PACKAGE)
        } catch (error) {
            console.log('App already closed or session ended')
        }
    }
}

module.exports = new AppHelper()
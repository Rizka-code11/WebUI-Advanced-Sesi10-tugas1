const { Builder, By, until } = require('selenium-webdriver');
const assert = require('node:assert/strict');

describe('Automation Testing Katalon', function () {

    let driver;

    this.timeout(60000);

    before(function () {
        console.log('Memulai automation testing Katalon');
    });

    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser('chrome')
            .build();

        await driver.get('https://katalon-demo-cura.herokuapp.com/');
    });

    // Skenario pengujian
    it('Berhasil membuka halaman login Katalon', async function () {

        const tombolAppointment = await driver.findElement(
            By.id('btn-make-appointment')
        );

        await tombolAppointment.click();

        await driver.wait(
            until.elementLocated(By.id('txt-username')),
            10000
        );

        const username = await driver.findElement(
            By.id('txt-username')
        );

        assert.equal(await username.isDisplayed(), true);

        console.log('Halaman login berhasil ditampilkan');
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    after(function () {
        console.log('Automation testing Katalon selesai');
    });

});
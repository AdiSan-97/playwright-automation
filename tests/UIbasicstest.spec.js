const {test} = require('@playwright/test')

test('basic test', async ({page}) => {
    await page.goto('https://www.google.com')
    await page.waitForTimeout(10000)
})
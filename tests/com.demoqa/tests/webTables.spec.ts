import test from "@playwright/test";

/**
 * before each test, navigate to the web tables page
 */

test.beforeEach(async ({page}) => {
    await page.goto('https://demoqa.com/webtables')
})

test.describe('Web Tables', () => {
    test('delete row', async ({page}) => {
        const row = await page.getByRole("row").filter({hasText: "Cierra"})
        const deleteButton = await row.getByTitle('Delete')

        await deleteButton.click()
    })
})
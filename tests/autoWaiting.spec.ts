import { test, expect } from '@playwright/test';

test.beforeEach(async({page}, testInfo) => {
    await page.goto(process.env.URL!);
    await page.getByText('Button Triggering AJAX Request').click();
    testInfo.setTimeout(testInfo.timeout + 2000);
});

test('auto waiting', async({page}) => {
    const successButton = page.locator('.bg-success');

    await expect(successButton).toHaveText('Data loaded with AJAX get request.', {timeout: 20000});
})
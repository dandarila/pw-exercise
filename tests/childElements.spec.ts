import {test} from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByText('Forms').click();
  await page.getByText('Form Layouts').click();
});


test('locating child elements', async ({page}) => {
    await page.locator('nb-card nb-radio :text-is("Option 1")').click();
    await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 2")').click();

    await page.locator('nb-card').getByRole('button', {name: 'Sign in'}).first().click();
     await page.locator('nb-card').nth(3).getByRole('button').click();
});

test('locating parent elements', async ({page}) => {
  await page.locator('nb-card', {hasText: 'Using the Grid'}).getByRole('textbox', {name: 'Email'}).click();
  await page.locator('nb-card', {has: page.locator('#inputEmail')}).getByRole('textbox', {name: 'Email'}).click();
  await page.locator('nb-card').filter({hasText: 'Basic form'}).getByRole('textbox', {name: 'Email'}).click();
  await page.locator('nb-card').filter({has: page.locator('nb-checkbox')}).filter({hasText:'Sign in'}).getByRole('textbox', {name: 'Email'}).click();
  await page.locator(':text-is("Using the Grid")').locator('..').getByRole('textbox', {name: 'Email'}).click();
});


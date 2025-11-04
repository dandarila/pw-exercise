import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByText('Forms').click();
  await page.getByText('Form Layouts').click();
});

test('Reusing locators', async ({ page }) => {
  const basicForm = page.locator('nb-card').filter({ hasText: 'Basic form' });
  const emailField = basicForm.getByRole('textbox', { name: 'Email' });

  await emailField.fill('test@test.com');
  await basicForm.getByRole('textbox', { name: 'Password' }).fill('Welcome123');
  await basicForm.locator('nb-checkbox').click();
  await basicForm.getByRole('button').click();

  await expect(emailField).toHaveValue('test@test.com');
});


test('extract values', async ({page}) => {
  //single test value 
  const email = 'test@test.com';
  const basicForm = page.locator('nb-card').filter({hasText: 'Basic form'});
  const btnText = await basicForm.getByRole('button').textContent();
  expect (btnText).toEqual('Submit');

  //all text values
  const radioBtnsTexts = await page.locator('nb-radio').allTextContents();
  expect(radioBtnsTexts).toContain('Option 1');

  //input Value
  const emailField = basicForm.getByRole('textbox', {name: "Email"});
  await emailField.fill(email);
  expect(await emailField.inputValue()).toBe(email);

  const placeholderValue = await emailField.getAttribute('placeholder');
  expect(placeholderValue).toEqual('Email');

});


  test('assertions', async({page})=> {
    
    const basicFormButton = page.locator('nb-card').filter({hasText: "Basic form"}).locator('button')
    //General assertions
    const value = 6;
    expect(value).toBe(6);

    //Locator assertion
    await expect(basicFormButton).toHaveText('Submit');

    await expect.soft(basicFormButton).toHaveText('Submit');
    await basicFormButton.click();
  //Soft assertion 
 
});
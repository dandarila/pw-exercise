import { test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByText('Forms').click();
  await page.getByText('Form Layouts').click();
});

test('Locators Syntax Rules', async ({ page }) => {
  //By Tag name
  page.locator('input');

  //By id
  await page.locator('#inputEmail').click();

  //By class value
  page.locator('.shape-rectangle');

  //By attribute
  page.locator('[placeholder = "Email"]');

  //By entire class value
  page.locator(
    '[class = "input-full-width size-medium status-basic shape-rectangle nb-transition"]'
  );

  //combine different locators
  page.locator('input[placeholder = "Email"]');
  page.locator('input[placeholder = "Email"].shape-rectangle');

  //By XPath - NOT RECOMMENDED
  page.locator('//[@id="inputEmail1"]');

  //By Partial text match
  page.locator(':text("Using")');

  //By exact text match
  page.locator(':text-is("Using the Grid")');
});

test('User facing locators', async ({ page }) => {
  //Get by Role
  await page.getByRole('textbox', { name: 'Email' }).first().click();
  await page.getByRole('button', { name: 'Sign in' }).first().click();
  await page.getByLabel('Email').first().click();

  await page.getByPlaceholder('Jane Doe').click();
  await page.getByText('Using the Grid').click();
  await page.getByTestId('SigninBtn').click();
  await page.getByTitle('IoT Dashboard').click();
});

import { test, expect } from '@playwright/test';
import { PageManager } from '../page-objects/pageManager';
import { faker } from '@faker-js/faker';


// test.describe.configure({mode: 'parallel'}); //serial

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('navigate to form page' , async({page}) => {
    const pm = new PageManager(page);
    await pm.navigateTo().formLayoutsPage();
    await pm.navigateTo().datepickerPage();
    await pm.navigateTo().smartTablePage();
    await pm.navigateTo().toastrPage();
    await pm.navigateTo().tooltipPage();
});

test('parametrize methods', async ({page}) => {
  const randomName = faker.person.fullName(); 
  const randomEmail = faker.internet.email(); 
  const pm = new PageManager(page);
  await pm.navigateTo().formLayoutsPage();
  await pm.onFormLayoutsPage().submitUsingTheGridFormWithCredentialsAndSelectOption(randomEmail, process.env.PASSWORD!, 'Option 1');
  await page.screenshot({path: 'screenshots/formsLayoutsPage.png'});
  await pm.onFormLayoutsPage().submitInLineFormWithNameEmailAndCheckbox(faker.person.firstName(), faker.internet.email(), true);

  await pm.navigateTo().datepickerPage();
  await pm.onDatepickerPage().selectCommonDatePickerDateFromToday(4);
  await pm.onDatepickerPage().selectDatepickerWithRangeFromToday(6, 15);
});

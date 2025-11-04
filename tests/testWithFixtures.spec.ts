import { test } from './../test-options';

import { faker } from '@faker-js/faker';




test('parametrize methods', async ({page, pageManager}) => {
  const randomName = faker.person.fullName(); 
  const randomEmail = faker.internet.email(); 

  await pageManager.onFormLayoutsPage().submitUsingTheGridFormWithCredentialsAndSelectOption(randomEmail, process.env.PASSWORD!, 'Option 1');
  await page.screenshot({path: 'screenshots/formsLayoutsPage.png'});
  await pageManager.onFormLayoutsPage().submitInLineFormWithNameEmailAndCheckbox(faker.person.firstName(), faker.internet.email(), true);
});

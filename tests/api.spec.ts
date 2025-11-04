import { test, request, expect } from '@playwright/test';
import tags from '../test-data/tags.json';

 let slug: string;

test.beforeEach(async ({ page }) => {
  await page.route('*/**/api/tags', async (route) => {
    await route.fulfill({ body: JSON.stringify(tags) });
  });
  await page.goto('https://conduit.bondaracademy.com/');
});

test('Validate Logo name', async ({ page }) => {

  const articleTitle = 'What a great article';
  // const logoText = await page.locator('.navbar-brand').textContent();
  // expect(logoText).toBe('conduit');
  // await expect(page.locator('.navbar-brand')).toHaveText('conduit');

  await page.route('*/**/api/articles*', async (route) => {
    const response = await route.fetch();
    const responseBody = await response.json();
    responseBody.articles[0].title = articleTitle;
    responseBody.articles[0].description = 'Mock description';
    await route.fulfill({ body: JSON.stringify(responseBody) });
  });

  await page.getByText('Global Feed').click();
  await page.waitForTimeout(1000);
  await expect(page.locator('app-article-list h1').first()).toContainText(articleTitle);
  await expect(page.locator('app-article-list p').first()).toContainText('Mock description');
});

test('Delete Article from UI', async ({ page, request }) => {
  const articleTitle = 'Article title'
  const postResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles/',
    {
      headers: { 'Content-Type': 'application/json'},
      data: {
        article: {
          title: articleTitle,
          description: 'test',
          body: 'test',
          tagList: [],
        },
      },
    }
  );
  const body = await postResponse.json();
  slug = await body.article.slug;
  await page.getByText('Global Feed').click();
  await page.getByText(articleTitle).click();
  await page.getByRole('button', {name: "Delete Article"}).first().click();
  await expect(page.locator('app-article-list h1').first()).not.toContainText(articleTitle);
});

test('Delete Article from API', async ({ page, request }) => {
  const articleTitle = 'Test 3';
  const postResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles/',
    { 
      data: {
        article: {
          title: '546wfedssdascdrs45',
          description: 'test',
          body: 'test',
          tagList: [],
        },
      },
    }
  );
  const body = await postResponse.json();
  slug = await body.article.slug;
 
  await page.getByText('Global Feed').click();
  await expect(page.locator('app-article-list h1').first()).toContainText(articleTitle);

  const deleteResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slug}`); 
  expect(deleteResponse.status()).toEqual(204);
  await page.getByText('Global Feed').click();
  await expect(page.locator('app-article-list h1').first()).not.toContainText('546wfedssdascdrs45');
});

test('create article', async({page, request}) => {
  const articleTitle = 'Relu is awesssssessssdome'
  await page.getByText('New Article').click();
  await page.getByRole('textbox', {name: 'Article Title'}).fill(articleTitle);
  await page.getByRole('textbox', {name: 'What\'s this article about?'}).fill('bla bla');
  await page.getByRole('textbox', {name: 'Write your article (in markdown)'}).fill('I love pw in automation');
  await page.getByRole('button', {name: 'Publish Article'}).click();

  const articleResponse = await page.waitForResponse('https://conduit-api.bondaracademy.com/api/articles/');
  const articleResponseBody = await articleResponse.json();
  const slugId = articleResponseBody.article.slug;

  await expect(page.locator('app-article-page h1').first()).toHaveText(articleTitle);
  await page.getByText('Home').click();
  await page.getByText('Global Feed').click();
  await expect(page.locator('app-article-list h1').first()).toContainText(articleTitle);
  const deleteResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugId}`); 
  expect(deleteResponse.status()).toEqual(204);

  await page.getByText('Global Feed').click();
  await expect(page.locator('app-article-list h1').first()).not.toContainText(articleTitle);
});



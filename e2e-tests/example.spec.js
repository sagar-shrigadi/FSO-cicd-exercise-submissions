// @ts-check
import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });

test('front page can be opened', async ({page}) => {
  await page.goto('http://localhost:8080/')
  await expect(page.getByText('ivysaur')).toBeVisible()
  await expect(page.getByText('Pokémon and Pokémon character names are trademarks of Nintendo.')).toBeVisible()
})

test('can navigate from front page to a pokemon\'s page', async ({page}) => {
  // front page
  await page.goto('http://localhost:8080/')
  await expect(page.getByText('Pokémon and Pokémon character names are trademarks of Nintendo.')).toBeVisible()

  await expect(page.getByText('arbok')).toBeVisible()
  
  await page.getByText('arbok').click()
  // navigates to the pokemon page
  await expect(page.getByText('unnerve')).toBeVisible()
  await expect(page.getByText('intimidate')).toBeVisible()
})
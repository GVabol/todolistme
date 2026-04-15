import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test('smoke test: application loads', async ({ page }) => {
  // puslapio inicijavimas
  const app = new HomePage(page);
  await app.open();

  // assertions
  await app.check();
  // perkrauna puslapi
  await page.reload();
  // dar karta patikrina puslapi po puslapio perkrovimo
  await app.check();
});
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import * as fs from 'fs';
import * as path from 'path';

test('Login and save authenticated Session', async ({ page }) => {
  // Only run login if auth.json does not exist
  if (fs.existsSync('auth.json')) {
    test.skip(); // 👈 Skip this test if file already exists
  }
  const loginPage = new LoginPage(page);
  await page.goto('https://dev.lam.decisions.liquidanalytics.com/');
  // Perform login (user manually enters 2FA)
  await loginPage.login('morganrajappan@sgws.com');

  // Verify login success (e.g., dashboard visible)
 // await expect(page).toHaveURL('https://dev.lam.decisions.liquidanalytics.com/canvas?id=my_datasets');
  await page.waitForURL('https://dev.lam.decisions.liquidanalytics.com/canvas?id=my_datasets', { timeout: 120000 });

  // Save session state to file
  await page.context().storageState({ path: 'auth.json' });
  console.log('🔒 Session saved to auth.json');
});




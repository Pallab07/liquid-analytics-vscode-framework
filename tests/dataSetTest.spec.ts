
import { test, expect } from '@playwright/test';
import { DataSetsPage } from '../pages/DataSetsPage';
import { faker } from '@faker-js/faker';


test.use({ storageState: 'auth.json' });
test('Access dataset page with saved session', async ({ page }) => {
  // Use the page to verify dataset page access
  await page.goto('https://dev.lam.decisions.liquidanalytics.com/canvas?id=my_datasets');
  const dataSetsPage = new DataSetsPage(page);
  const title = await page.title();
  expect(title).toContain('AnalyzePad');
  console.log('✅ Accessed dataset page with saved session');

  // Generate random number between 1–99 and pad with leading zero
  const randomNumber = faker.number.int({ min: 1, max: 99 }).toString().padStart(2, '0');
  const testName = `TestPAD${randomNumber}`;
  await dataSetsPage.clickAddPadButton();
  await dataSetsPage.enterPadName(testName);
  await dataSetsPage.selectBaseTemplate("Restrictive LAM SGWS Template");
  await dataSetsPage.clickSubmitButton();
});

/*test.use({ storageState: 'auth.json' });
test('Create new dataset', async ({ page }) => {
  // Use the page to create a new dataset
  const dataSetsPage = new DataSetsPage(page);

  // Generate random number between 1–99 and pad with leading zero
  const randomNumber = faker.number.int({ min: 1, max: 99 }).toString().padStart(2, '0');
  const testName = `TestPAD${randomNumber}`;
  await dataSetsPage.clickAddPadButton();
  await dataSetsPage.enterPadName(testName);
  await dataSetsPage.selectBaseTemplate("Restrictive LAM SGWS Template");
  await dataSetsPage.clickSubmitButton();
  // Verify new dataset creation


});*/



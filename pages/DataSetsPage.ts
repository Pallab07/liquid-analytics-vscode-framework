import { th } from "@faker-js/faker";
import { Page, expect, Locator, BrowserContext } from "@playwright/test";
import * as fs from 'fs';
import * as path from 'path';

export class DataSetsPage  {

    private readonly page: Page;
    //Locators
    private readonly datasetHeader: Locator;
    private readonly datasetPageTitle:Promise<string>;
    private readonly addPadButton: Locator;
    private readonly padNameInput: Locator;
    private readonly baseTemplateSelector: (optionText: string) => Locator;
    private readonly submitButton: Locator;
    private readonly padTitle: Locator;


    
    //Constructor
    constructor(page: Page) {
        this.page = page;
        this.datasetHeader = this.page.getByText('My Datasets');
        this.datasetPageTitle =  page.title();  
        this.addPadButton = page.locator('[data-testid="ld_icon_button_add_pad"]');
        this.padNameInput = page.locator('input[placeholder="Enter Name"]');
        this.baseTemplateSelector = (optionText: string) =>
         page.locator(`//div[contains(@class,'cursor-pointer')]//span[normalize-space(text())='${optionText}']`);
        this.submitButton = page.getByRole('button', { name: 'SUBMIT' });;
        this.padTitle = page.locator('[data-testid="ld_title"]');
  }

    //Action methods
    async verifyDataSetsPageTitle(expectedTitle: string) {
        const actualTitle = await this.datasetPageTitle;
        console.log(`🔍 Verifying page title. Expected: "${expectedTitle}", Actual: "${actualTitle}"`);
        expect(actualTitle).toBe(expectedTitle);
    }
    async verifyDataSetsHeaderIsVisible() {
        console.log("🔍 Verifying 'My Datasets' header visibility.");
        await expect(this.datasetHeader).toBeVisible();
    }

    async clickAddPadButton() {
    await this.addPadButton.click();
  }
    async enterPadName(padName: string) {
    await this.padNameInput.fill(padName);
  }

  async selectBaseTemplate(optionText: string) {
    const option = this.baseTemplateSelector(optionText);
    await option.click();
  }
    async clickSubmitButton() {

    await this.submitButton.click();

    }
    // Function to get the text content
  async getDatasetTitle(): Promise<string> {
    return (await this.padTitle.textContent())?.trim() || '';
  }

  // Function to compare expected vs actual
  async verifyDatasetTitle(expectedTitle: string): Promise<void> {
    const actualTitle = await this.getDatasetTitle();
    expect(actualTitle).toBe(expectedTitle);
  }

    
}



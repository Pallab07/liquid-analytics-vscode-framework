import { Page, expect, Locator} from "@playwright/test";
import * as fs from 'fs';
import * as path from 'path';

export class LoginPage {

    private readonly page: Page;
    
    //Locators
    private readonly performButton: Locator;
    private readonly emailTextBox: Locator;
    private readonly nextButton: Locator;
    private readonly staySignedInYesButton: Locator;


    //Constructor
    constructor(page: Page) {
        this.page = page;
        this.performButton = this.page.getByAltText("Login with SGWS");
        this.emailTextBox = this.page.locator('#i0116');
        this.nextButton = this.page.locator('#idSIButton9');
        this.staySignedInYesButton = this.page.locator('#idSIButton9');
    }

    //Action methods
    async login(email: string)  {
     await this.performButton.click();
     await this.emailTextBox.fill(email);
     await this.nextButton.click();

    // At this point, user manually enters 2FA code in Microsoft Authenticator
    // Playwright will wait until navigation completes after 2FA
    await this.page.pause();

   //  await this.page.waitForLoadState('networkidle');

   await this.staySignedInYesButton.click();
    // Handle "Stay signed in" prompt
  /*  if (await this.staySignedInYesButton.isVisible()) {
     await this.staySignedInYesButton.click();
  } else {
    console.log(' Element not visible, skipping click');
  }*/
    }

}
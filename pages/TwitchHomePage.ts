import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';


export class TwitchHomePage extends BasePage {
  // ── Locators ──────────────────────────────────────────────────────────────
  private readonly searchIcon: Locator;
  private readonly cookieBanner: Locator;

  constructor(page: Page) {
    super(page);
    this.searchIcon = page.getByPlaceholder('Search');
    this.cookieBanner = page.locator('[data-a-target="consent-banner-accept"]');
  }


  /** Open Twitch mobile and handle consent dialogs. */
  async open(): Promise<void> {
    // Navigate directly to the mobile subdomain to skip the desktop→mobile redirect
    await this.page.goto(
  'https://m.twitch.tv/directory'
);
    await this.handleMobilePopup();
    await this.page.waitForLoadState('domcontentloaded');
    await this.handleConsentBanner();
  }

  /** Accept the cookie banner if present. */
  async handleConsentBanner(): Promise<void> {
    await this.dismissIfVisible(this.cookieBanner, 5_000);
  }


  async clickSearchIcon(): Promise<void> {
    // Wait for the top-bar to be rendered (network idle catches lazy-loaded nav)
    await this.page.waitForLoadState('networkidle');
    await this.waitForVisible(this.searchIcon, 15_000);

    // JS click avoids potential overlay intercept issues in mobile emulation
    await this.searchIcon.click({ force: true });
    await this.page.waitForTimeout(800);
  }
}
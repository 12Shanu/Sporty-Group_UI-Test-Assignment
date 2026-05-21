import { Page, Locator,expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class TwitchSearchPage extends BasePage {
  private readonly searchInput: Locator;
  private readonly streamerCards: Locator;

  constructor(page: Page) {
    super(page);

    this.searchInput = page
      .locator('input[type="search"], input[placeholder*="Search"], input[data-a-target="search-input"]')
      .first();

    this.streamerCards = page.locator('main button:has(h2):has-text("StarCraft II")');
  }

  async search(query: string): Promise<void> {
    await this.waitForVisible(this.searchInput, 15_000);
    await this.searchInput.click();
    await this.searchInput.fill(query);
    await this.page.waitForTimeout(300); // debounce
    await this.searchInput.press('Enter');
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(2_000);
  }

  async scrollDownTwice(): Promise<void> {
    await this.scrollDownTimes(2, 600);
  }

  async selectFirstStreamer(): Promise<string> {
  const card = this.streamerCards.first();
  await expect(card).toBeVisible();
  const channelName =
    (await card.locator('h2').textContent()) ?? 'unknown';
  console.log(`🎮 Selecting streamer: "${channelName}"`);
  await card.click();
  await expect(
    this.page.getByRole('button', {
      name: /close this stream/i,
    })
  ).toBeVisible({ timeout: 15000 });
  return channelName;
}

  /** Return how many result cards are currently visible. */
  async getResultCount(): Promise<number> {
    return this.streamerCards.count();
  }
}
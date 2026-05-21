import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.page.addInitScript(() => {
      Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
    });
  }

  async goto(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'load' });
  }

  async scrollDown(pixels: number = 600): Promise<void> {
    await this.page.evaluate((px) => window.scrollBy({ top: px, behavior: 'smooth' }), pixels);
    await this.page.waitForTimeout(800);
  }

  async scrollDownTimes(times: number, pixelsPerScroll: number = 600): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.scrollDown(pixelsPerScroll);
    }
  }

  async takeScreenshot(name: string): Promise<Buffer> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const path = `screenshots/${name}-${timestamp}.png`;
    const buffer = await this.page.screenshot({ path, fullPage: false });
    console.log(`📸 Screenshot saved: ${path}`);
    return buffer;
  }

  async waitForVisible(locator: Locator, timeout: number = 15_000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async dismissIfVisible(locator: Locator, timeout: number = 3_000): Promise<void> {
    try {
      await locator.waitFor({ state: 'visible', timeout });
      await locator.click();
    } catch {
      // Not present — nothing to do
    }
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async handleMobilePopup() {
  const keepUsingWebBtn = this.page.getByRole('button', {
    name: /keep using web/i,
  });

  try {
    await keepUsingWebBtn.waitFor({
      state: 'visible',
      timeout: 3000,
    });

    await keepUsingWebBtn.click();
  } catch {
    // Popup not displayed
  }
}
}
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';


export class TwitchStreamerPage extends BasePage {
  private readonly streamReadyIndicator: Locator;
  private readonly matureContentBtn: Locator;
  private readonly modalCloseBtn: Locator;
  private readonly notificationDismissBtn: Locator;
  private readonly cookieAcceptBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.streamReadyIndicator = page.getByText(/welcome to .* chat room!/i);
    this.matureContentBtn = page.locator(
      '[data-a-target="player-overlay-mature-accept"], ' +
      'button:has-text("Start Watching")'
    ).first();

    this.modalCloseBtn = page.locator(
      '[data-a-target="modal-close-button"], ' +
      'button[aria-label="Close"], ' +
      'button:has-text("Close")'
    ).first();

    this.notificationDismissBtn = page.locator(
      'button:has-text("Not Now"), button:has-text("No Thanks"), button:has-text("Turn Off")'
    ).first();

    this.cookieAcceptBtn = page.locator('[data-a-target="consent-banner-accept"]');
  }

  async handleAllModals(): Promise<void> {
    console.log('🔍 Checking for modals / pop-ups…');
    await this.dismissIfVisible(this.matureContentBtn, 4_000);
    await this.dismissIfVisible(this.cookieAcceptBtn, 3_000);
    await this.dismissIfVisible(this.notificationDismissBtn, 3_000);
    await this.dismissIfVisible(this.modalCloseBtn, 3_000);
    console.log('✅ Modal handling complete');
  }

  async waitUntilLoaded(): Promise<void> {
  console.log('⏳ Waiting for streamer page to fully load…');
  await this.page.waitForLoadState('domcontentloaded');
  await this.page.getByText(/chat room!/i).waitFor({
    state: 'visible',
    timeout: 15000,
  });
  console.log('🎬 Stream page loaded');
}

  async captureScreenshot(channelName: string): Promise<Buffer> {
    const safeName = channelName.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'streamer';
    return this.takeScreenshot(`twitch_${safeName}`);
  }

  getCurrentUrl(): string {
    return this.page.url();
  }
}
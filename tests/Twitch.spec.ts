import { test, expect } from '@playwright/test';
import { TwitchHomePage } from '../pages/TwitchHomePage';
import { TwitchSearchPage } from '../pages/TwitchSearchPage';
import { TwitchStreamerPage } from '../pages/TwitchSteamerPage';
import testData from '../data/test-data.json';


test.describe('Twitch — StarCraft II Streamer Discovery', () => {
  let homePage: TwitchHomePage;
  let searchPage: TwitchSearchPage;
  let streamerPage: TwitchStreamerPage;

  test.beforeEach(async ({ page }) => {
    homePage = new TwitchHomePage(page);
    searchPage = new TwitchSearchPage(page);
    streamerPage = new TwitchStreamerPage(page);
    await homePage.open();
  });

  test('should navigate to a StarCraft II streamer and capture screenshot', async ({ page }) => {
    console.log('Step 1 — Opening Twitch (mobile)...');
    expect(page.url()).toMatch(/twitch\.tv/);
    console.log(`Loaded: ${page.url()}`);
    console.log('Step 2 — Clicking search icon...');
    await homePage.clickSearchIcon();
    console.log('Step 3 — Searching for query...');
    await searchPage.search(testData.searchQuery);
    expect(page.url()).toContain('search');
    console.log(`Search URL: ${page.url()}`);
    console.log('Step 4 — Scrolling down 2 times...');
    await searchPage.scrollDownTwice();
    console.log('Step 5 — Selecting first streamer...');
    const channelName = await searchPage.selectFirstStreamer();
    console.log(`Channel: "${channelName}"`);
    console.log('Step 6 — Waiting for streamer page and taking screenshot...');
    await streamerPage.handleAllModals();
    await streamerPage.waitUntilLoaded();
    await streamerPage.captureScreenshot(channelName);
    expect(streamerPage.getCurrentUrl()).toContain('twitch.tv');
    console.log('\nAll 6 steps completed successfully!\n');
  });

  // ── Supporting tests ───────────────────────────────────────────────────────
  test('should open Twitch in mobile viewport (<768 px wide)', async ({ page }) => {
    const width = page.viewportSize()?.width ?? 0;
    expect(width).toBeLessThan(768);
    console.log(`Viewport width: ${width}px`);
  });

  test('should return results for search query', async () => {
    await homePage.clickSearchIcon();
    await searchPage.search(testData.searchQuery);
    const count = await searchPage.getResultCount();
    expect(count).toBeGreaterThan(0);
    console.log(`Result cards found: ${count}`);
  });

  test('should handle streamer modals without throwing', async () => {
    await homePage.clickSearchIcon();
    await searchPage.search(testData.searchQuery);
    await searchPage.scrollDownTwice();
    const channelName = await searchPage.selectFirstStreamer();
    await expect(streamerPage.handleAllModals()).resolves.toBeUndefined();
    console.log(`Modal handling OK for: ${channelName}`);
  });
});
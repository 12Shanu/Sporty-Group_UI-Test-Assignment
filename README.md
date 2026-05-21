# 🎮 Twitch UI Automation Framework

> AQA Home Test — Section A | Playwright + TypeScript | Chrome Mobile Emulation

![Playwright](https://img.shields.io/badge/Playwright-1.44-45ba4b?logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178c6?logo=typescript)
![Chrome Mobile](https://img.shields.io/badge/Chrome-Mobile%20Emulation-4285F4?logo=googlechrome)

---

## 📸 Demo

> *(Record a GIF with `npx playwright test --headed` and paste it here)*

```
[INSERT GIF HERE]
```

---

## 🗂️ Project Structure

```
twitch-ui-automation/
├── pages/
│   ├── BasePage.ts          # Abstract base: scroll, screenshot, wait helpers
│   ├── TwitchHomePage.ts    # Landing page + cookie consent handling
│   ├── TwitchSearchPage.ts  # Search overlay + results interaction
│   └── TwitchStreamerPage.ts # Channel page: modal handling, load wait, screenshot
├── tests/
│   └── twitch.spec.ts       # All test cases (main E2E + supporting tests)
├── screenshots/             # Auto-generated screenshots (git-ignored)
├── playwright.config.ts     # Pixel 5 mobile emulation config
├── tsconfig.json
└── package.json
```

---

## 🧪 Test Cases

| # | Test Name | Description |
|---|-----------|-------------|
| 1 | **Main E2E Flow** | Runs all 6 assignment steps end-to-end; takes final screenshot |
| 2 | **Mobile Layout** | Validates the browser is in mobile emulation (viewport < 768 px) |
| 3 | **Search Results** | Confirms StarCraft II returns at least one streamer card |
| 4 | **Modal Handling** | Verifies modal handler runs without throwing when no modal is present |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **Google Chrome** installed (used via `channel: 'chrome'` in config)

### Install

```bash
npm install
npx playwright install chrome
```

### Run Tests

```bash
# Headless (default)
npm test

# Headed — watch the browser
npm run test:headed

# Debug mode — step through
npm run test:debug
```

### View HTML Report

```bash
npm run test:report
```

---

## 📐 Design Decisions

### Page Object Model (POM)
Every Twitch page is modelled as a class extending `BasePage`. Tests import page objects, never raw `page.*` calls — making the suite resilient to selector changes.

### Mobile Emulation
Configured via `devices['Pixel 5']` with `isMobile: true` and a real Chrome user-agent. This reproduces the exact layout shown in the assignment PDF.

### Modal / Pop-up Strategy
`TwitchStreamerPage.handleAllModals()` attempts to dismiss five categories of overlay (mature content, cookies, notifications, generic modals, surveys) using `dismissIfVisible()` — a safe try/catch wrapper that swallows `TimeoutError` when no overlay is present.

### Reliability
- Retries: 1 locally, 2 on CI
- `actionTimeout` / `navigationTimeout` set explicitly
- `waitForLoadState('networkidle')` before screenshot
- Anti-automation headers stripped via `--disable-blink-features=AutomationControlled`

---

## 📋 Assignment Steps Mapping

| Step | Code Location |
|------|---------------|
| 1 — Go to Twitch | `TwitchHomePage.open()` |
| 2 — Click search icon | `TwitchHomePage.clickSearchIcon()` |
| 3 — Input StarCraft II | `TwitchSearchPage.search('StarCraft II')` |
| 4 — Scroll down 2 times | `TwitchSearchPage.scrollDownTwice()` |
| 5 — Select one streamer | `TwitchSearchPage.selectFirstStreamer()` |
| 6 — Wait & screenshot | `TwitchStreamerPage.waitUntilLoaded()` + `captureScreenshot()` |
# Desktop Browser (Windows / Chromium) — v2.0.0 (Build 6)

A modern Windows 10 / 11 desktop browser built on **Chromium** via **Electron 44**, synced directly with GitHub Actions for automatic `.exe` builds.

## What's New in v2.0.0 (Build 6)
- **Upgraded to Electron 44** (modern 2026 Chromium baseline matching current Chrome Web Store extensions).
- **Real Chrome Extension API Bridge (`electron-chrome-extensions`)**: registers every browser tab (`addTab` / `selectTab` / `removeTab`) so extensions like **uBlock Origin Lite**, **AdBlock**, and others receive real active-tab URLs, `chrome.tabs`, `chrome.windows`, `chrome.action`, and `chrome.runtime` APIs.
- **Native Chrome Web Store Hook (`electron-chrome-web-store`)**: wires Google's Chrome Web Store preload directly into the session so the store's **Add to Chrome** button installs and auto-updates extensions directly inside the browser.
- **Live extension sync**: installing or removing extensions from the store immediately updates toolbar icons and the Extensions Hub.

## Automated GitHub Actions Build
Every push to `windows-browser/**` or `.github/workflows/build-windows.yml` builds `DesktopBrowser-Setup-2.0.0.exe` automatically in **Actions**.

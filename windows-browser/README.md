# Desktop Browser (Windows / Chromium) — v1.2.0 (Build 3)

A modern Windows 10 / 11 desktop browser built on **Chromium** via **Electron**, synced directly with GitHub Actions for automatic `.exe` builds.

## What's New in v1.2.0 (Build 3)
- **Fixed window-close crash** (`TypeError: Object has been destroyed` in `main.js`).
- **Unified Sidebar Hub** replacing basic popups:
  - One sleek full-height workspace connecting **Appearance**, **Search & Startup**, **Privacy & Security**, **Performance**, **History** (grouped by Today/Earlier with accurate page titles), **Bookmarks** (2-column card grid), **Downloads** (status pills + Show in Folder), **Extensions**, and **About & Shortcuts**.
  - Modern pill toggle switches, settings search bar, live blocked-tracker stats, and selective data clearing.
- **Open Chrome Web Store button** right inside the Extensions tab to jump straight to `chromewebstore.google.com/category/extensions`.
- **Full English (default) & Arabic (RTL) support**.

## Automated GitHub Actions Build
Every push to `windows-browser/**` or `.github/workflows/build-windows.yml` builds `DesktopBrowser-Setup-1.2.0.exe` automatically in **Actions**.

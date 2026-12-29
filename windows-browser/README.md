# Desktop Browser (Windows / Chromium) — v1.4.0 (Build 5)

A modern Windows 10 / 11 desktop browser built on **Chromium** via **Electron**, synced directly with GitHub Actions for automatic `.exe` builds.

## What's New in v1.4.0 (Build 5)
- **Real extension icons in the toolbar**: installed Chrome extensions (such as uBlock Origin Lite) now display their actual icon right inside the browser toolbar next to the Extensions button.
- **Native popup & settings windows**: click any extension icon in the toolbar or click **Open** / **Settings** inside the Extensions Hub to open the extension's real `chrome-extension://` popup and options pages with full settings persistence.
- **Rich extension cards**: displays real icons, resolved descriptions, clean button wrapping, and prevents the "Load Unpacked Folder" button from clipping on smaller windows.

## Automated GitHub Actions Build
Every push to `windows-browser/**` or `.github/workflows/build-windows.yml` builds `DesktopBrowser-Setup-1.4.0.exe` automatically in **Actions**.

# Desktop Browser (Windows / Chromium) — v1.3.0 (Build 4)

A modern Windows 10 / 11 desktop browser built on **Chromium** via **Electron**, synced directly with GitHub Actions for automatic `.exe` builds.

## What's New in v1.3.0 (Build 4)
- **Fixed extension session mismatch**: normal browser tabs now share Electron's default session directly so installed extensions, Privacy Shield, Do Not Track, downloads, and cache clearing apply to every tab.
- **Chrome User-Agent & Client Hints**: sends standard Google Chrome `User-Agent` and `sec-ch-ua` headers so Chrome Web Store no longer blocks pages with "Switch to Chrome".
- **One-Click Chrome Web Store Install Bar**: opening any extension page on `chromewebstore.google.com/detail/...` automatically displays an in-browser install bar right above the page to download, unpack, and load the extension directly without copying links.
- **Upgraded CRX Downloader**: sends the active Chromium version, platform parameters, and Chrome headers, handles HTTP `204` / empty packages cleanly, and replaces existing copies automatically.

## Automated GitHub Actions Build
Every push to `windows-browser/**` or `.github/workflows/build-windows.yml` builds `DesktopBrowser-Setup-1.3.0.exe` automatically in **Actions**.

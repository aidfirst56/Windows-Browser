# Desktop Browser (Windows / Chromium)

A modern Windows 10 / 11 desktop browser built on **Chromium** via **Electron**, synced directly with GitHub Actions for automatic `.exe` builds.

## Features
- **English Default + Full Arabic RTL Toggle**: Switch anytime with the `EN / ع` button in the title bar.
- **Light & Dark Themes**: Saved automatically in `userData`.
- **Built-in Ad & Tracker Blocking**: Blocks major ad/tracking domains at the network layer plus Do Not Track header.
- **Chrome Extensions Manager**:
  - Paste any Chrome Web Store URL or 32-character extension ID to download, unpack (CRX2/CRX3), save, and load automatically.
  - Or load any unpacked Chromium extension folder (`manifest.json`).
  - Remove installed extensions directly inside the manager.

## Automated GitHub Actions Build
Every push to `windows-browser/**` or `.github/workflows/build-windows.yml` triggers **Build Windows Browser** in the **Actions** tab and uploads the Windows `.exe` installer as an artifact (`windows-desktop-browser`).

## Local Development (Optional)
```bash
cd windows-browser
npm install
npm start
npm run dist:win
```

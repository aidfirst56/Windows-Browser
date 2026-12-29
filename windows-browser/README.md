# Desktop Browser (Windows / Chromium) — v1.1.0 (Build 2)

A modern Windows 10 / 11 desktop browser built on **Chromium** via **Electron**, synced directly with GitHub Actions for automatic `.exe` builds.

## What's New in v1.1.0 (Build 2)
- **Blended Main Menu (`⋮`)** inspired by Chrome, Maxthon, and Firefox:
  - Privacy Shield status toggle banner
  - Quick tiles: **New tab**, **New window**, **Incognito**
  - Grouped library: **History (`Ctrl+H`)**, **Downloads (`Ctrl+J`)**, **Bookmarks (`Ctrl+B`)**, **Extensions (`Ctrl+Shift+E`)**, **Delete browsing data (`Ctrl+Shift+Del`)**
  - Segmented controls: **Zoom (`−` / `100%` / `+` / Fullscreen)**, **Save as (Screenshot / PDF / HTML)**, **Tools (Find / Print / DevTools)**
  - **Translate page**, **Custom UI**, and **Exit / Settings / Help** footer
- **Multi-Tab Bar** with live titles and Incognito window isolation.
- **Bookmarks Bar** and star button inside the address bar.
- **Find-in-Page Bar (`Ctrl+F`)**.
- **Full Settings Panel** (English default + Arabic RTL toggle, Light/Dark theme, Accent swatches, Search Engine, Home URL, Privacy controls, Version & Build).
- **Chrome Web Store Extensions Manager** (CRX2/CRX3 URL/ID installer + Load Unpacked Folder + Remove).

## Automated GitHub Actions Build
Every push to `windows-browser/**` or `.github/workflows/build-windows.yml` triggers **Build Windows Browser** in the **Actions** tab and uploads `DesktopBrowser-Setup-1.1.0.exe` as an artifact.

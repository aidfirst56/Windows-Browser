# Desktop Browser (Windows / Chromium) — v2.2.0 (Build 8)

A modern Windows 10 / 11 desktop browser built on **Chromium** via **Electron 44**, synced directly with GitHub Actions for automatic `.exe` builds.

## What's New in v2.2.0 (Build 8)
- **Fixed window close crash**: guarded `selectTab` / `removeTab` / `createTab` against destroyed `webContents` so closing tabs or the browser never throws `Object has been destroyed`.
- **Native right-click context menus everywhere**: added right-click menus for webpages (Back, Forward, Reload, Open Link in New Tab, Copy Link, Cut/Copy/Paste, Inspect), extension toolbar icons (Open Popup, Settings, Inspect, Manage), and extension windows.
- **Improved speed & toolbar responsiveness**: removed frameless Mica hit-test lag on Windows, switched Encrypted DNS (`DoH`) to `automatic` mode so lookups never stall, added disabled states and safer Back/Forward/Reload handling, and increased tab hover preview delay to `350ms`.
- **Equal-width tabs & clean logo icon**: tabs now share titlebar space equally, and the top-left badge shows only a compact browser icon without text clutter.
- **Smarter VPN Proxy check & real DoH test**: added TCP reachability verification before applying a proxy so offline local endpoints (like Tor `9050` / WARP `40000`) never kill internet access, plus a real **Test Encrypted DNS** button.
- **Cleaner Chrome Web Store experience & honest MV3 DNR badge**: hid redundant store overlay clutter when native `Add to Chrome` is ready, and flagged Manifest V3 `declarativeNetRequest` extensions honestly in `browser://extensions`.

## Automated GitHub Actions Build
Every push to `windows-browser/**` or `.github/workflows/build-windows.yml` builds `DesktopBrowser-Setup-2.2.0.exe` automatically in **Actions**.

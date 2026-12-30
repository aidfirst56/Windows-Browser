# Desktop Browser (Windows / Chromium) — v2.3.0 (Build 9)

A modern Windows 10 / 11 desktop browser built on **Chromium** via **Electron 44**, synced directly with GitHub Actions for automatic `.exe` builds.

## What's New in v2.3.0 (Build 9)
- **Removed fake Chrome Web Store warning bar**: automatically hides the misleading `Switch to Chrome to install extensions and themes` notice while keeping the working `Add to DesktopBrowser` button intact.
- **Fixed `+` New Tab button position**: the `+` button now stays pinned right next to the last tab instead of stretching to the far edge of the titlebar.
- **Tab loading spinner, real favicons & Stop/Reload toggle**: active tabs now display a crisp rotating blue arc spinner while loading and real website favicons when finished.
- **Instant tab switching & reduced lag**: switched tabs to `pointerdown`, updated tab DOM nodes in-place instead of rebuilding the strip on every click, and avoided re-rendering unchanged internal pages.
- **Open extension settings in tab**: added an **Open in Tab** option for extensions in `browser://extensions` and the right-click toolbar menu, improving compatibility with pages that rely on tab context.
- **Clearer VPN & Free DoH setup**: clearly distinguishes working built-in **Encrypted DNS (`DoH`)** from external **Proxy / VPN Tunnel** with direct download links for Cloudflare WARP and Tor Browser.

## Automated GitHub Actions Build
Every push to `windows-browser/**` or `.github/workflows/build-windows.yml` builds `DesktopBrowser-Setup-2.3.0.exe` automatically in **Actions**.

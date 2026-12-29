# Desktop Browser (Windows / Chromium) — v2.1.0 (Build 7)

A modern Windows 10 / 11 desktop browser built on **Chromium** via **Electron 44**, synced directly with GitHub Actions for automatic `.exe` builds.

## What's New in v2.1.0 (Build 7)
- **Fixed extension `webRequest` conflict**: removed global `session.webRequest` overrides that blocked Chrome extensions like uBlock Origin Lite and AdBlock from running cleanly, and added an **Inspect** button on extension cards.
- **Alpine Dusk Start Page (`browser://newtab`)**: full-bleed scenic wallpapers (Alpine Dusk, Desert Morning, Ocean Mist, Calm Neutral), live digital clock & date, frosted search bar, customizable shortcuts, and quick wallpaper switcher.
- **Full-Page Views & Quick Options Drawer**: redesigned `browser://settings`, `browser://extensions`, `browser://downloads`, `browser://history`, and `browser://bookmarks` as full-width browser pages plus a sleek right-side Quick Options slide-over drawer.
- **Built-in Encrypted DNS (DoH) & VPN/Proxy Tunnel**: native Cloudflare / Quad9 / Google DNS-over-HTTPS plus SOCKS5/HTTP/HTTPS proxy routing (works with Cloudflare WARP, Tor, or custom VPN servers) with a live public IP checker.
- **Native Desktop Cursors & Live Tab Hover Previews**: switched titlebar tabs and window controls to standard arrow cursors and added live screenshot preview popups when hovering tabs.

## Automated GitHub Actions Build
Every push to `windows-browser/**` or `.github/workflows/build-windows.yml` builds `DesktopBrowser-Setup-2.1.0.exe` automatically in **Actions**.

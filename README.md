# Pixiv Skip Jump

![CI](https://github.com/elsenchai/pixiv-skip-jump/actions/workflows/lint.yml/badge.svg)
![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)
![Version](https://img.shields.io/badge/version-1.1-orange.svg)

A lightweight, zero-dependency userscript that immediately skips Pixiv's `jump.php` outbound redirect confirmation page.

- **Zero overhead:** Only runs on `https://www.pixiv.net/jump.php?*`
- **Instant:** Executes at `@run-at document-start` before the interstitial renders
- **Safe:** Allows only `http:` and `https:` destinations, prevents redirect loops, and fails open to Pixiv's native page on malformed URLs
- **Private:** Zero external requests, zero tracking

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or Violentmonkey).
2. Click `pixiv-skip-jump.user.js` in this repo and choose **Raw** to install.

## License

[GPL-3.0-or-later](LICENSE)

# Pixiv Skip Jump

A lightweight (~20 lines) userscript that immediately skips Pixiv's `jump.php` outbound redirect confirmation page.

* **Zero overhead:** Only runs on `https://www.pixiv.net/jump.php?*`
* **Instant:** Executes at `@run-at document-start` before the interstitial renders
* **Safe:** Allows only `http:` and `https:` destinations; no external requests or tracking

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or Violentmonkey).
2. Click `pixiv-skip-jump.user.js` in this repo and choose **Raw** to install.

## License

MIT

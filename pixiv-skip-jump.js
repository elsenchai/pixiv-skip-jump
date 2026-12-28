// ==UserScript==
// @name         Pixiv Skip Jump Confirmation
// @namespace    https://github.com/your-username/pixiv-skip-jump
// @version      1.0
// @description  Immediately skips Pixiv's jump.php outbound redirect confirmation page.
// @match        https://www.pixiv.net/jump.php?*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(() => {
    'use strict';

    try {
        const url = new URL(location.href);
        const raw = url.searchParams.get('url') || url.search.slice(1);
        if (!raw) return;

        const target = new URL(decodeURIComponent(raw));
        if (target.protocol === 'http:' || target.protocol === 'https:') {
            location.replace(target.href);
        }
    } catch {
        // Ignore malformed URLs
    }
})();

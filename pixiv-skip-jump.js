// ==UserScript==
// @name         Pixiv Skip Jump Confirmation
// @namespace    https://github.com/elsenchai/pixiv-skip-jump
// @version      1.2
// @description  Immediately skips Pixiv's jump.php outbound redirect confirmation page.
// @license      GPL-3.0-or-later
// @homepageURL  https://github.com/elsenchai/pixiv-skip-jump
// @supportURL   https://github.com/elsenchai/pixiv-skip-jump/issues
// @match        https://www.pixiv.net/jump.php?*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(() => {
    'use strict';

    const MAX_DECODE_PASSES = 2;

    function safeDecode(value) {
        let current = value;
        for (let i = 0; i < MAX_DECODE_PASSES; i++) {
            if (/^https?:\/\//i.test(current)) return current;
            try {
                const next = decodeURIComponent(current);
                if (next === current) break;
                current = next;
            } catch {
                // Malformed % sequence: stop decoding and let URL check decide
                break;
            }
        }
        return current;
    }

    try {
        const url = new URL(location.href);
        const raw = (url.searchParams.get('url') || url.search.slice(1)).trim();
        if (!raw) return;

        const target = new URL(safeDecode(raw));

        // Only allow http/https destinations
        if (target.protocol !== 'http:' && target.protocol !== 'https:') return;

        // Prevent infinite redirect loops back to jump.php
        if (target.hostname === 'www.pixiv.net' && target.pathname === '/jump.php') {
            return;
        }

        location.replace(target.href);
    } catch {
        // Fail open: let Pixiv's native page handle unknown/malformed URLs
    }
})();

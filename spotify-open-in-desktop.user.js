// ==UserScript==
// @name         Spotify - Open in Desktop App (No Auto-Play)
// @namespace    https://github.com/mynameistito
// @version      2.3
// @description  Opens open.spotify.com links in the desktop app WITHOUT auto-playing. Removes ?si= share param so Spotify doesn't force playback. Made for mynameistito
// @author       mynameistito
// @match        *://open.spotify.com/*
// @match        *://*.spotify.com/*
// @run-at       document-start
// @noframes
// @icon         https://www.google.com/s2/favicons?sz=64&domain=spotify.com
// @license      MIT
// @downloadURL  https://raw.githubusercontent.com/mynameistito/tampermonkey/main/spotify-open-in-desktop.user.js
// @updateURL    https://raw.githubusercontent.com/mynameistito/tampermonkey/main/spotify-open-in-desktop.user.js
// ==/UserScript==

(function () {
    'use strict';

    const url = new URL(window.location.href);

    // Skip pages that aren't actual content
    if (!url.pathname.match(/\/(track|album|playlist|artist|show|episode|user)\//)) {
        return;
    }

    // Remove /intl-xx/ if present
    let pathname = url.pathname.replace(/^\/intl-[a-z]{2,3}\//, '/');

    // Build clean URL WITHOUT any query params (?si= etc.)
    const cleanURL = `https://open.spotify.com${pathname}`;

    console.log(`[Spotify No Auto-Play] Redirecting clean → ${cleanURL}  (by mynameistito)`);

    // Redirect to clean link (this is what stops the auto-play)
    window.location.replace(cleanURL);

    // Give Spotify half a second to hand off to desktop app, then close tab
    setTimeout(() => {
        window.close();
    }, 500);
})();

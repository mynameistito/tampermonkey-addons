// ==UserScript==
// @name         Spotify - Open in Desktop App
// @namespace    https://github.com/mynameistito
// @version      2.1
// @description  Automatically opens open.spotify.com links in the native Spotify desktop app and closes the tab. Made for mynameistito (with love from Grok)
// @author       mynameistito
// @match        *://open.spotify.com/*
// @match        *://*.spotify.com/*
// @run-at       document-start
// @noframes
// @icon         https://www.google.com/s2/favicons?sz=64&domain=spotify.com
// @license      MIT
// @downloadURL  https://raw.githubusercontent.com/mynameistito/tampermonkey-addons/main/spotify-open-in-desktop.user.js
// @updateURL    https://raw.githubusercontent.com/mynameistito/tampermonkey-addons/main/spotify-open-in-desktop.user.js
// ==/UserScript==

(function () {
    'use strict';

    const url = new URL(window.location.href);

    // Skip pages that shouldn't redirect (homepage, search, login, collection, etc.)
    if (!url.pathname.match(/\/(track|album|playlist|artist|show|episode|user)\//)) {
        return;
    }

    // Remove Spotify's occasional /intl-xx/ language prefix
    let pathname = url.pathname.replace(/^\/intl-[a-z]{2,3}\//, '/');

    // Strict match: type + exactly 22-character Spotify ID
    const match = pathname.match(/\/(track|album|playlist|artist|show|episode|user)\/([a-zA-Z0-9]{22})/i);

    if (!match) {
        console.log('[Spotify Desktop Redirect] No valid Spotify link found — ignoring');
        return;
    }

    const type = match[1].toLowerCase();
    const id   = match[2];

    console.log(`[Spotify Desktop Redirect] ${type} → ${id}  (by mynameistito)`);

    const spotifyURI = `spotify:${type}:${id}`;

    // Redirect to native desktop app
    window.location.replace(spotifyURI);

    // Tiny delay helps Chrome actually close the tab reliably
    setTimeout(() => {
        window.close();
    }, 200);
})();

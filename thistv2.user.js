// ==UserScript==
// @name         ThisTV2 DOG
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  ThisTV2 Web Player
// @author       Kathleen WeFireU
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';


    const overlay = document.createElement('img');
    overlay.src = 'https://files.iamsoph.ie/WeFireU/ThisTV/DOG/thistv2hdDOG.png';
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.zIndex = '999999';
    overlay.style.pointerEvents = 'none';
    overlay.style.objectFit = 'cover';


    document.body.appendChild(overlay);


    const observer = new MutationObserver(() => {
        if (!document.body.contains(overlay)) {
            document.body.appendChild(overlay);
        }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
})();

"use strict";

const BACKGROUND_URL = chrome.runtime.getURL("js/background.js");

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    // Only the extension service worker may request the Botcake session token.
    if (sender.id !== chrome.runtime.id ||
        sender.url !== BACKGROUND_URL ||
        request === null ||
        typeof request !== "object" ||
        Array.isArray(request) ||
        Object.keys(request).length !== 1 ||
        request.action !== "getTokenCookie") {
        return false;
    }

    sendResponse({ token_jwt: getCookie("token_jwt") });
    return false;
});

function getCookie(name) {
    for (const cookie of document.cookie.split(";")) {
        const separatorIndex = cookie.indexOf("=");
        if (separatorIndex < 0) {
            continue;
        }

        const cookieName = cookie.slice(0, separatorIndex).trim();
        if (cookieName === name) {
            return cookie.slice(separatorIndex + 1).trim();
        }
    }

    return null;
}

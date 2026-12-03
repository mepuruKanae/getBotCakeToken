"use strict";

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (sender.id !== chrome.runtime.id ||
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

"use strict";

const POPUP_URL = chrome.runtime.getURL("html/popup.html");

function hasExactKeys(value, expectedKeys) {
    return value !== null &&
        typeof value === "object" &&
        !Array.isArray(value) &&
        Object.keys(value).length === expectedKeys.length &&
        expectedKeys.every((key) => Object.prototype.hasOwnProperty.call(value, key));
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    // Only the extension's own popup may request a token from the active Botcake tab.
    if (sender.id !== chrome.runtime.id || sender.url !== POPUP_URL) {
        return false;
    }

    if (!hasExactKeys(message, ["action", "tabId"]) ||
        message.action !== "fetchToken" ||
        !Number.isInteger(message.tabId) || message.tabId < 0) {
        sendResponse({ error: "Invalid request" });
        return false;
    }

    chrome.tabs.get(message.tabId, (tab) => {
        if (chrome.runtime.lastError ||
            !tab ||
            !tab.active ||
            typeof tab.url !== "string") {
            sendResponse({ error: "No active Botcake tab" });
            return;
        }

        let url;
        try {
            url = new URL(tab.url);
        } catch {
            sendResponse({ error: "Invalid tab URL" });
            return;
        }

        if (url.protocol !== "https:" || url.hostname !== "botcake.io") {
            sendResponse({ error: "Active tab is not Botcake" });
            return;
        }

        chrome.tabs.sendMessage(message.tabId, { action: "getTokenCookie" }, (response) => {
            if (chrome.runtime.lastError) {
                sendResponse({ error: "Botcake content script is unavailable" });
                return;
            }
            sendResponse(response);
        });
    });

    return true;
});

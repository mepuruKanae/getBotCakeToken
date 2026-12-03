"use strict";
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "injectScript") {
        let tabId = message.tabId;
        chrome.scripting.executeScript({
            target: { tabId: tabId },
            files: ['js/content.js']
        }, () => {
            sendResponse({ success: true });
        });
        return true; // 保持通道打开以便异步响应
    }
    else if (message.action === "getCookies") {
        chrome.cookies.getAll({ url: message.url }, (cookies) => {
            sendResponse({ cookies });
        });
        // 返回 true 以指示将异步发送响应
        return true;
    }
});

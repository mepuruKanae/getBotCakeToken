"use strict";
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log("Content script running...");
    if (request.action === "getTokenCookie") {
        let cookie = getCookies();
        if (cookie) {
            sendResponse({ token_jwt: cookie.token_jwt });
        }
        else {
            sendResponse({ token: null });
        }
        return true; // 保持通道打开以便异步响应
    }
});
function getCookies() {
    const cookies = document.cookie.split('; ');
    const cookieObj = {};
    cookies.forEach(cookie => {
        const parts = cookie.split('=');
        const name = parts[0];
        const value = parts.length > 1 ? parts[1] : ''; // 确保 value 存在
        cookieObj[name] = value;
    });
    return cookieObj;
}

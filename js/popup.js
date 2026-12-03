"use strict";

document.getElementById("fetchTokenBtn").addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const tab = tabs[0];
        if (!tab || !Number.isInteger(tab.id)) {
            document.getElementById("userInput").value = "No active tab";
            return;
        }

        chrome.runtime.sendMessage({
            action: "fetchToken",
            tabId: tab.id
        }, (response) => {
            const textArea = document.getElementById("userInput");
            const copyStatusEle = document.getElementById("copyStatus");

            if (chrome.runtime.lastError || response?.error) {
                textArea.value = response?.error || "Unable to fetch token";
                return;
            }

            const token = response?.token_jwt;
            if (typeof token === "string" && token.length > 0) {
                textArea.value = token;
                navigator.clipboard.writeText(token).then(() => {
                    copyStatusEle.textContent = "已复制";
                }).catch(() => {
                    copyStatusEle.textContent = "复制失败";
                });
            } else {
                textArea.value = "Cookie not found";
            }
        });
    });
});

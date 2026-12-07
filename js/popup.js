"use strict";

const tokenInput = document.getElementById("userInput");
const copyStatus = document.getElementById("copyStatus");
const copyTokenButton = document.getElementById("copyTokenBtn");

// The token lives only in this popup's DOM and is not written to extension storage.
document.getElementById("fetchTokenBtn").addEventListener("click", () => {
    tokenInput.value = "";
    copyTokenButton.disabled = true;
    copyStatus.textContent = "正在获取 Token…";

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const tab = tabs[0];
        if (!tab || !Number.isInteger(tab.id)) {
            copyStatus.textContent = "没有可用的活动标签页";
            return;
        }

        chrome.runtime.sendMessage({
            action: "fetchToken",
            tabId: tab.id
        }, (response) => {
            if (chrome.runtime.lastError || response?.error) {
                copyStatus.textContent = response?.error || "无法获取 Token";
                return;
            }

            const token = response?.token_jwt;
            if (typeof token !== "string" || token.length === 0) {
                copyStatus.textContent = "未找到 Token Cookie";
                return;
            }

            tokenInput.value = token;
            copyTokenButton.disabled = false;
            copyStatus.textContent = "Token 已获取；点击“复制”后才会写入剪贴板";
        });
    });
});

copyTokenButton.addEventListener("click", async () => {
    if (!tokenInput.value) {
        copyStatus.textContent = "请先获取 Token";
        copyTokenButton.disabled = true;
        return;
    }

    try {
        await navigator.clipboard.writeText(tokenInput.value);
        copyStatus.textContent = "已复制到剪贴板";
    } catch {
        copyStatus.textContent = "复制失败；请检查浏览器剪贴板权限";
    }
});

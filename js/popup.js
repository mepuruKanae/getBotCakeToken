"use strict";
document.getElementById("fetchTokenBtn").addEventListener("click", () => {
    chrome.tabs.query({ active: true }, (tabs) => {
        chrome.runtime.sendMessage({
            action: "injectScript",
            tabId: tabs[0].id,
            url: 'https://botcake.io'
        }, (response) => {
            if (chrome.runtime.lastError) {
                console.error(chrome.runtime.lastError);
                return;
            }
            console.log(response);
            if (response) {
                let tabId = tabs[0].id;
                chrome.tabs.sendMessage(tabId, { action: 'getTokenCookie' }, (token) => {
                    if (chrome.runtime.lastError) {
                        console.error(chrome.runtime.lastError);
                    }
                    let textArea = document.getElementById("userInput");
                    console.log(token);
                    if (token) {
                        textArea.value = token.token_jwt;
                        navigator.clipboard.writeText(token.token_jwt);
                        let copyStatusEle = document.getElementById('copyStatus');
                        copyStatusEle.textContent = '已复制';
                    }
                    else {
                        textArea.value = "Cookie not found";
                    }
                });
            }
            else {
                console.error("Failed to inject script.");
            }
        });
    });
});

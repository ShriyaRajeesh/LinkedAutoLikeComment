const likeInput = document.getElementById("likeCount");
const commentInput = document.getElementById("commentCount");
const btn = document.getElementById("startBtn");

function toggleButton() {
    if (likeInput.value && commentInput.value) {
        btn.disabled = false;
        btn.classList.add("enabled");
    } else {
        btn.disabled = true;
        btn.classList.remove("enabled");
    }
    console.log("button toggled")
}

likeInput.addEventListener("input", toggleButton);
commentInput.addEventListener("input", toggleButton);


btn.addEventListener("click", async () => {

    const likeCount = parseInt(likeInput.value);
    const commentCount = parseInt(commentInput.value);

    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {

        chrome.tabs.update(tab.id, { url: "https://www.linkedin.com/feed/" });

        chrome.tabs.onUpdated.addListener(function listener(tabId, info) {

            if (tabId === tab.id && info.status === "complete") {
                chrome.tabs.onUpdated.removeListener(listener);

                chrome.scripting.executeScript({
                    target: { tabId: tab.id },
                    files: ["content.js"]
                }, () => {

                    chrome.tabs.sendMessage(tab.id, {
                        action: "start",
                        likeCount,
                        commentCount
                    });

                });
            }
        });
    });
});
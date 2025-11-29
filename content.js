console.log("CONTENT.JS RUNNING");

function wait(ms) {
    return new Promise(r => setTimeout(r, ms));
}

async function autoScroll(times = 8) {
    console.log(" Auto-scrolling to load more posts...");

    for (let i = 0; i < times; i++) {
        window.scrollBy(0, window.innerHeight);
        console.log(`⬇ Scrolled ${i + 1}/${times}`);
        await wait(1500);
    }

    window.scrollTo(0, 0);
    await wait(1000);
}

function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

async function autoEngage(likeCount, commentCount) {
    console.log(" Starting Auto Engagement", { likeCount, commentCount });

    await autoScroll(10);

    //  Collect posts
    let posts = document.querySelectorAll(`
        div.feed-shared-update-v2,
        div.update-components-card,
        div.feed-shared-update
    `);

    posts = Array.from(posts);
    console.log("Total posts found:", posts.length);

    if (posts.length === 0) {
        console.log(" No posts found.");
        return;
    }

    posts = shuffle(posts);

    let postsForLike = posts.slice(0, likeCount);
    let postsForComment = posts.slice(likeCount, likeCount + commentCount);

    console.log(" Posts selected for LIKE:", postsForLike.length);
    console.log("Posts selected for COMMENT:", postsForComment.length);


    for (let post of postsForLike) {
        let likeBtn = post.querySelector("button[aria-label='React Like']");

        if (likeBtn) {
            likeBtn.click();
            console.log(" Liked a random post");
            await wait(1200 + Math.random() * 800);
        }
    }


    for (let post of postsForComment) {

        console.log(" Attempting to comment on a random post");

        let openBtn = post.querySelector("button[aria-label='Comment']");
        if (!openBtn) continue;

        openBtn.click();
        await wait(1500);

        let commentBox =
            document.querySelector("div.comments-comment-box__editor") ||
            document.querySelector("div[role='textbox'][contenteditable='true']");

        if (!commentBox) {
            console.log("Failed: No comment box found");
            continue;
        }

        commentBox.focus();
        document.execCommand("insertText", false, "CFBR");
        await wait(800);

        let submitBtn =
            document.querySelector("button.comments-comment-box__submit-button--cr") ||
            [...document.querySelectorAll("button")].find(
                b => b.innerText.trim().toLowerCase() === "comment"
            );

        if (submitBtn) {
            submitBtn.click();
            console.log(" Comment posted");
        }

        await wait(1500 + Math.random() * 1200);
    }

    console.log(" All tasks completed!");
}

// Listen from popup
chrome.runtime.onMessage.addListener((msg) => {
    if (msg.action === "start") {
        autoEngage(msg.likeCount, msg.commentCount);
    }
});

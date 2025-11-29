# LinkedIn Auto Reactor — Chrome Extension

Automate **Likes** and **Comments** on the LinkedIn Feed using a safe, scroll-based, randomized interaction system.  
Useful for engagement testing, demo projects, or learning DOM automation. **Use responsibly.**

---

## Features

- **Auto-scroll** the feed to load more posts.  
- **Randomized post selection** so actions look less robotic.  
- **Auto Like** — likes exactly the number you provide.  
- **Auto Comment** — posts a generic comment (default: `CFBR`) on the number of posts you provide.  
- **Human-like delays** between actions to reduce detection risk.  
- Lightweight popup UI — enter counts and press **Start**.

> **Note:** You must be logged into LinkedIn manually before running the extension.

---

##  Installation (Developer Mode)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/yourusername/linkedin-auto-reactor.git

2. Open Chrome and go to  
   `chrome://extensions/`

3. Enable **Developer mode** (top-right corner)

4. Click **Load unpacked** and select the project folder

5. Open LinkedIn in a tab and **log in manually**

6. Open the extension popup, enter **Like Count** and **Comment Count**, then click **Start**

---

##  How it Works

1. The popup (`popup.js`) navigates the active tab to:  
   **https://www.linkedin.com/feed/**

2. When the feed finishes loading, `content.js` is injected using:  
   `chrome.scripting.executeScript`

3. Inside `content.js`:
   - The script **auto-scrolls** the feed to load additional posts  
   - Collects all the visible post containers  
   - **Shuffles** them for random selection  
   - Selects:
     - **N posts to Like**
     - **M posts to Comment**

4. For each selected comment post:
   - Opens the comment box  
   - Finds the contenteditable editor  
   - Inserts text using:  
     `document.execCommand("insertText", false, "CFBR")`  
   - Finds and clicks the **Comment / Submit** button

5. All automation logs appear in Chrome DevTools  
   - Open DevTools on the LinkedIn tab  
   - Go to **Console**  
   - Switch context to:
     - *Extension* / *Isolated World*  
     - *chrome-extension://...*  

---

##  Configuration & Customization

###  Change default comment text  
In `content.js`, search for `"CFBR"` and replace it with any text you want.

###  Adjust scroll depth  
In `content.js`, modify the number of scroll cycles:
```js
await autoScroll(10); // Change 10 to any number

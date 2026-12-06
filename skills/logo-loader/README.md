# logo-loader

[中文](#中文) | [English](#english)

## 中文

用 logo 或任何圖片做網頁載入畫面（preloader）。純 CSS 動畫，每個 session 只播一次，九種效果可以選。

這是一個 [Agent Skill](https://agentskills.io)。完整說明、安裝方式和更新請見 GitHub：https://github.com/your-username/logo-loader-skill

### 安裝

把這個 `logo-loader` 資料夾整個複製到你的 AI 工具的 skills 目錄。以 Claude Code 為例：

- 所有專案都能用：`~/.claude/skills/logo-loader/`
- 只在某個專案用：`<你的專案>/.claude/skills/logo-loader/`

其他工具的 skills 目錄位置，請參考它們的說明文件。

> 資料夾名稱請保持 `logo-loader`，並確認 `SKILL.md` 就在這個資料夾的第一層。

工具不支援 skill 時，也可以把 `SKILL.md` 的內容和 `templates/` 裡的檔案一起貼給 AI。

### 使用方式

把 logo 給 AI，然後說類似這樣的話：

> 用這個 logo 做網頁載入畫面，效果用由下往上填滿，背景黑色。

AI 會問你還沒說明的設定，再交給你三段程式碼，分別貼到 `<head>`、`<body>` 開頭和 `</body>` 之前。

### 預覽效果

用瀏覽器打開 `examples/demo.html`，就可以切換九種效果。`shine` 效果用了 CSS mask，有些瀏覽器在直接打開本機檔案時會擋掉它；放到網站上或用本機伺服器打開就會正常。

### 授權

MIT License，詳見 `LICENSE`。

---

## English

Turn a logo or any image into a page loading screen (preloader). Pure CSS animation, plays once per session, with nine effects to choose from.

This is an [Agent Skill](https://agentskills.io). Full documentation, installation options and updates are on GitHub: https://github.com/your-username/logo-loader-skill

### Installation

Copy this whole `logo-loader` folder into your AI tool's skills directory. For Claude Code:

- For all your projects: `~/.claude/skills/logo-loader/`
- For one project only: `<your-project>/.claude/skills/logo-loader/`

See your tool's documentation for its skills location.

> Keep the folder name `logo-loader`, and make sure `SKILL.md` sits directly inside it.

If your tool does not support skills, you can paste the contents of `SKILL.md` together with the files in `templates/` into the conversation.

### Usage

Give the AI your logo and say something like:

> Make a page loading screen from this logo, using the fill effect on a black background.

The AI will ask about any settings you have not mentioned, then give you three code snippets to paste into `<head>`, right after `<body>`, and right before `</body>`.

### Preview

Open `examples/demo.html` in a browser to switch between the nine effects. The `shine` effect uses a CSS mask, which some browsers block when a file is opened directly from disk; it works normally on a website or through a local server.

### License

MIT License. See `LICENSE`.
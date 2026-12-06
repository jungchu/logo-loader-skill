# logo-loader 驗收清單 / Acceptance checklist

每次交付都照這份清單做，不要增刪項目。
Follow this checklist on every delivery. Do not add or remove items.

## A. 程式碼檢查 / Code review

（AI 交付前自行確認 / Checked by the AI before delivering）

- [ ] A1 所有 `{{PLACEHOLDER}}` 都已經替換，沒有任何一個留下來（佔位用的圖片網址除外，而且已經提醒使用者替換）。
      Every `{{PLACEHOLDER}}` is replaced and none remain (except a placeholder image URL the user has been reminded to replace).
- [ ] A2 圖片網址四處都一致：preload 的 `href`、`--ll-img`、兩個 `<img>` 的 `src`（`draw` 效果沒有 `<img>`）。
      The image URL matches in all four places: preload `href`, `--ll-img`, and both `<img>` `src` (the `draw` effect has no `<img>`).
- [ ] A3 圖片網址是絕對網址或根目錄相對路徑（以 `https://` 或 `/` 開頭），而且不是 base64。
      The image URL is absolute or root-relative (starts with `https://` or `/`) and is not base64.
- [ ] A4 `class` 是 `ll ll--` 加上九種效果之一，拼字正確。
      `class` is `ll ll--` plus one of the nine effects, spelled correctly.
- [ ] A5 `--ll-ratio` 跟圖片的實際比例一致。
      `--ll-ratio` matches the image's actual proportions.
- [ ] A6 `loader.css` 的 `base` 和 `reduced motion` 區塊還在，也沒有改動任何 keyframes 或選擇器。
      The `base` and `reduced motion` blocks of `loader.css` are present, and no keyframes or selectors were changed.
- [ ] A7 head 那段 script 是內嵌的，`loader.js` 的邏輯沒有被改寫。
      The head script is inline, and the logic of `loader.js` is unchanged.
- [ ] A8 `draw` 效果：每個圖形都有 `pathLength="1"`，線條類的元素有 `fill="none"`。
      `draw` effect: every shape has `pathLength="1"`, and line-type elements have `fill="none"`.
- [ ] A9 沒有加入任何外部函式庫、字型或框架。
      No external library, font or framework was added.
- [ ] A10 輸出照 SKILL.md 第 5 步的固定格式：參數摘要 → A → B → C → 放置說明 → 驗收清單 B。
      The output follows the fixed format in step 5 of SKILL.md: parameter summary → A → B → C → placement notes → checklist B.

## B. 瀏覽器驗收 / Browser acceptance

（放上網頁後由使用者或 AI 用瀏覽器確認 / Checked in a browser by the user or the AI after going live）

開始前，先**開一個新的無痕視窗**。
Before starting, **open a new private/incognito window**.

- [ ] B1 首次進站：畫面一出現就是載入畫面，之前沒有先閃出網頁內容或白畫面。
      First visit: the loader is the first thing on screen, with no flash of page content or blank screen before it.
- [ ] B2 效果、背景色、動畫時間、圖片大小都跟設定一樣，圖片清楚、沒有變形。
      Effect, background color, duration and image size match the settings; the image is sharp and not distorted.
- [ ] B3 網頁載入完成後，載入畫面會淡出，而且之後可以正常點擊、捲動網頁。
      After the page finishes loading, the loader fades out and the page can be clicked and scrolled normally.
- [ ] B4 在同一個分頁點到別的頁面：不會再出現載入畫面，也不會閃一下。
      Navigate to another page in the same tab: the loader does not appear or flash.
- [ ] B5 在同一個分頁重新整理：不會再出現載入畫面。
      Reload in the same tab: the loader does not appear.
- [ ] B6 開一個新分頁打開網站：會再播一次（這是預期行為）。
      Open the site in a new tab: the loader plays once more (expected behavior).
- [ ] B7 手機尺寸（寬 375px）：圖片完整顯示，沒有超出畫面，也沒有出現水平捲軸。
      Mobile size (375px wide): the image is fully visible, does not overflow, and there is no horizontal scrollbar.
- [ ] B8 開啟系統的「減少動態效果」設定：只顯示靜態圖片，還是會正常淡出。
      With the system's "reduce motion" setting on: only the static image is shown, and it still fades out.
- [ ] B9 停用 JavaScript 再打開網站：看不到載入畫面，網頁內容正常顯示。
      With JavaScript disabled: no loader appears and the page content displays normally.
- [ ] B10 瀏覽器開發者工具的 Console 沒有出現跟 logo-loader 有關的錯誤，圖片請求回應是 200。
      The browser DevTools console shows no errors related to logo-loader, and the image request returns 200.
- [ ] B11 `fill`、`draw` 效果：載入完成時，圖片會先補到完整，才淡出。
      `fill` and `draw` effects: when loading finishes, the image completes before fading out.

要重新測試「首次進站」，可以開新的無痕視窗，或是在開發者工具 › Application › Session Storage 刪掉 `logo-loader:seen`。
To retest a first visit, open a new private window, or delete `logo-loader:seen` under DevTools › Application › Session Storage.

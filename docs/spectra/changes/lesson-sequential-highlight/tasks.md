## 1. 設計稿

- [x] 1.1 完成「各風格的亮起效果由 owner 從設計稿挑」的設計稿：
  - 在 `feature/style-research` 分支（worktree `.worktrees/style-research`）的數獨風格研究畫布加一塊即時的設計板。
  - 每種風格至少兩個候選效果，用 X-Wing `caseOne` 的盤面照「標示分拍」實際播放（間隔 700ms），有重播鈕和動態效果開關。
  - 發布到畫布 artifact 72nsZrRhPbd5nfnKt8UnWE，把連結給 owner。
  - 驗證：畫布上 9 種風格都能播放、重播，動態效果關閉時照順序直接換樣子。
- [x] 1.2 [after: 1.1] 記下 owner 挑定的效果：每種風格的效果名稱、時長、做法寫進 design.md「各風格的亮起效果由 owner 從設計稿挑」一節。驗證：9 種風格都有記錄，且每個時長都不超過一拍的間隔。

## 2. 模型與驗證

- [x] 2.1 依「標示分拍：基本標示加上依序疊上的幾拍」讓 `mergeMarks` 也接起 `links`、`supposed`、`refuted`：
  - 在 `src/__tests__/presentation/pages/lessons/lessonCellView.test.ts` 先寫測試，兩份標示各有連線、假設或推翻的格子時，結果包含兩份的全部（新測試先失敗）。
  - 改完後，提示模式、課程的現有測試全綠，證明提示的畫面不變。
- [x] 2.2 [after: 2.1] 完成 Beats are verified against the full marks 的固定值：
  - 在 `src/__tests__/domain/lessons/content/lessonContent.test.ts` 把 17 個步驟目前的 `marks` 寫成固定值。
  - 測試：每步完整畫面（`marks` 疊上所有 `beats`）的 `lessonCellViews` 與連線，跟固定值算出來的相同。
  - 測試：17 個步驟每一步都要有 `beats`。這條在第 3 組完成前會失敗，先以 `it.todo` 佔位，第 3 組完成時改成正式測試。
  - 驗證：完整畫面的比對現在就通過（還沒有 `beats` 時，完整畫面就是 `marks`）。
- [x] 2.3 [after: 2.2] 在 `src/domain/lessons/Lesson.ts` 為 `ShowStep` 加 `beats?: readonly StepMarks[]`，並讓 `verifyLessonStep` 用完整畫面驗證刪除、答案與假設。
  - 先在 `src/__tests__/domain/lessons/verifyLesson.test.ts` 寫一個步驟，只有某一拍帶了答案以外的數字，確認它被回報（新測試先失敗）。
  - 驗證：全部內容測試綠。

## 3. 內容分拍

- [x] 3.1 [after: 2.3] 照文字順序為中等組的步驟加上 `beats`（Arguments light up in the order the text tells them）：顯性三數組 `threeCells`、隱性三數組 `remove`。
  - 先對照兩種語言的文案排出每拍。
  - 驗證：2.2 的完整畫面比對通過。
- [x] 3.2 [after: 2.3] 照文字順序為困難組的魚與翼加上 `beats`：X-Wing 與 Swordfish 的 `caseOne`／`caseTwo`、XY-Wing 的 `ends`／`caseOne`／`caseTwo`、W-Wing 的 `caseOne`／`caseTwo`、XYZ-Wing 的 `ends`。
  - 每拍只寫文字在那一刻講到的格子與連線。
  - 驗證：2.2 的完整畫面比對通過。
- [x] 3.3 [after: 2.3] 照文字順序為鏈加上 `beats`：X 鏈的 `ends`，XY 鏈的 `cells`／`start`／`middle`／`ends`。連線隨它兩端的格子出現。
  - 完成 3.1 到 3.3 後，把 2.2 的「17 步都要有 `beats`」從 `it.todo` 改成正式測試。
  - 驗證：全部內容測試綠。

## 4. 播放

- [x] 4.1 [after: 2.3] 依「播放：進到這步自動播一次，停在完整畫面」新增 `src/presentation/pages/lessons/useLessonBeats.ts`：
  - 進到有 `beats` 的步驟顯示 0 拍，每 700ms 加一拍，停在最後一拍。
  - 換步就停止計時，回到這步從頭播。
  - `replay()` 回到 0 拍再播；沒有 `beats` 的步驟永遠是完整畫面。
  - 依「動態效果關閉時照順序出現」，動態效果關閉時順序與時間相同。
  - 驗證：先在 `src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts` 用假計時器寫以上每一點（新測試先失敗）。
- [x] 4.2 [after: 4.1] `useLessonSession` 的 `marks` 改成「基本標示疊上已顯示的拍」，並讓 `lessonCellViews` 對這一拍標示有變的格子設 `joining`。
  - 驗證：先在 `lessonCellView.test.ts` 寫測試，`joining` 只出現在這一拍新加入的格子；`useLessonSession.test.ts` 加測試，進入 X-Wing `caseOne` 時先是基本標示、700ms 後多一格亮起（新測試先失敗）。
- [x] 4.3 [after: 4.2] 依「亮起效果的掛點：`data-step-joining`」讓 `Cell` 在 `hint.joining` 且 `useMotionAllowed()` 為真時輸出 `data-step-joining`，並讓 `BoardCell` 略過 `*-step-join-*` 動畫的 `animationend`。
  - 驗證：先寫 `Cell` 的測試，動態效果開關各一個；`BoardCell` 的測試，`<style>-step-join-…` 的 `animationend` 不結算數字的出現（新測試先失敗）。
- [x] 4.4 [after: 4.3] 依「動態效果關閉時拿掉格子的顏色漸變」完成 Step cells change colour at once with motion off：讓 `Cell` 只在有 `hint` 且 `useMotionAllowed()` 為真時帶 `transition-colors duration-300`；遊戲提示模式、解題演示、遊戲回顧的 hint 盤面跟著一樣。
  - 驗證：先在 `Cell` 的測試寫兩個案例：動態效果關閉時 hint 格子沒有 `transition-colors`，允許時有（新測試先失敗）；全部測試綠。

## 5. 重播鈕

- [x] 5.1 [after: 4.1] 依「重播鈕放在階段標籤旁」在 `LessonPanel` 為有 `beats` 的講解步驟加 `RotateCcw` 重播鈕（`data-testid="lesson-replay"`），按下呼叫 `replay()`；`src/presentation/i18n/messages/lessons/en.ts`、`zh-Hant.ts` 加它的無障礙名稱。
  - 驗證：先在 `src/__tests__/presentation/pages/lessons/LessonScreen.test.ts` 寫三個測試：有 `beats` 的步驟顯示重播鈕，沒有的不顯示；按下回到基本標示；切換語言名稱跟著換（新測試先失敗）。

## 6. 各風格的亮起效果

- [x] 6.1 [after: 1.2, 4.3, 6.2] 完成 Each style lights the joining cells its own way 與 A joining cell's frame lands with its effect：
  - 照 design.md「各風格的亮起效果由 owner 從設計稿挑」的表（9 種風格都用 A）與「Design Source」的數值，在 9 種風格的 `src/style/styles/<id>/skin.css` 為 `[data-step-joining]` 寫效果，動畫名稱用 `<style>-step-join-…`；水墨、黑板的錐形遮罩角度用 `@property` 註冊。
  - 依「框的出現時機：效果本身是框就直接收成框，其他等效果結束」：極簡、實體方塊、賽博龐克、極光用延後的 box-shadow transition；紙本、藍圖給框的 ::after 一段 `<style>-step-join-hold`；8-bit、水墨、黑板由效果直接畫框。
  - 在 `src/style/index.css` 的減少動態區塊涵蓋它。
  - `src/__tests__/style/styleCoverage.test.ts` 的 `REQUIRED_SELECTORS` 加 `[data-step-joining]`，`reducedMotion.test.ts` 涵蓋它。
  - 驗證：兩個測試先失敗再轉綠；在開發版的 X-Wing `caseOne`，9 種風格各看一次框出現的時機跟 design.md 的表一致（極簡收到邊緣時框接手、沒有空白）。
- [x] 6.2 [after: 1.2] 依「紙本與黑板的亮起格加框」完成 Paper and chalkboard frame the answer cell：
  - 紙本：`src/style/styles/paper/skin.css` 把 answer 格有標出候選數時關掉的 ::after 換成鉛筆方框（遮罩 SVG、`animation: none`、z-index −1），沒有候選數的 answer 格維持整格的鉛筆圈。
  - 黑板：`src/style/styles/chalkboard/skin.css` 的 answer 格設 isolation，::after 畫歪橢圓粉筆圈（z-index −1，在候選數與它的粉筆圈下方），黑板、白板兩種模式都用主題色。
  - `REQUIRED_SELECTORS` 加紙本與黑板 answer 格的 ::after 規則。
  - 驗證：`styleCoverage.test.ts` 先失敗再轉綠；在開發版的課程、遊戲提示模式、解題演示、遊戲回顧各看一次紙本與黑板（兩種模式）的框（圈），候選數與小圈沒有被蓋到。

## 7. 驗收

- [x] 7.1 [after: 3.3, 4.4, 5.1, 6.1, 6.2] 依「重播鈕放在階段標籤旁」在 360×640 與 320 寬、兩種語言、9 種風格下走過 17 個步驟，動態效果開、關各一次。驗證：講解文字不因重播鈕而要捲動；完整畫面跟改動前相同，只有紙本、黑板的 answer 格多了框（圈）；動態效果關閉時沒有亮起效果與顏色漸變。
- [ ] 7.2 [after: 7.1] 部署到 NAS 測試站，照實際閱讀速度調拍的間隔，調整後的值記進 design.md「播放」一節；在 Chromium、WebKit、Firefox 各看一次效果與動態效果關閉的樣子。驗證：owner 試過後確認間隔與效果，以及「實作時的調整（2026-11-13）」裡的重播鈕位置與 pattern 格的收尾。

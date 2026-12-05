## 1. 結構性搬移（行為不變，各自一個 commit）

- [x] 1.1 按鈕列搬到共用位置（design：按鈕列和遊戲共用同一個元件）：
  - 行為：`GameControls.vue`、`ControlButton.vue` 在 `src/presentation/components/game-controls/`，遊戲頁從那裡 import；遊戲的畫面與行為完全不變。
  - 驗收：搬移前後 `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 都綠，測試的斷言不改（只改 import 路徑、測試檔跟著搬到對應目錄）；用 `grep -rn "pages/game/components/GameControls\|pages/game/components/ControlButton" src` 確認沒有殘留；commit 訊息標明是結構性變更。
- [x] 1.2 抽出提示選單的卡片（design：提示選單和遊戲共用卡片，只顯示不能按；規格「A lesson can show the hint menu」的「The game's menu is unchanged」） [after: 1.1]：
  - 行為：`HintMenuPopup.vue` 的卡片內容（標題、檢查衝突與說明、分隔線、揭示一格）在 `src/presentation/components/hint-menu/HintMenuCard.vue`，彈出層用它；遊戲裡選單的外觀、`data-testid`、`data-skin`、開關與兩個選項的行為不變。
  - 驗收：現有的提示選單測試不改斷言就通過；九種風格的 `styleCoverage.test.ts` 通過；dev server 上開一局遊戲按「提示」，選單和搬移前一樣（截圖比對 minimal 與 cyber）；結構性 commit。

## 2. 自動筆記搬到「填數字與筆記」，宮區塊摒除從例題開始

- [x] 2.1 實作「Pointing is told as the owner laid it out」、「An explanation can be told on the Settings screen」、「Explanation steps」，以及「Arguments light up a beat at a time, each told beside its cell」裡宮區塊摒除與 `autoNotes` 的名單（design：設定畫面那一步搬到這一課，宮區塊摒除拿掉開頭兩步） [after: 1.2]：
  - 行為：宮區塊摒除是 8 步，第一步是 `lookAtBox`；「填數字與筆記」的 `autoNotes` 改成在設定畫面講的三拍（框 `autoNotesAtStart`、`autoRemoveNotes`、兩個一起），句子照 design 的 `autoNotesBeat1`–`3`。這一個任務做完時「填數字與筆記」仍是 8 步。
  - `pointing` 刪掉 `toCandidates`、`autoNotes` 兩步和中英文各六個鍵；`fillingIn` 刪掉 `autoNotes` 鍵、加 `autoNotesBeat1`–`3`（英文照意思寫，設定名稱照 App 的英文名稱）。
  - 驗收：
    - `lessonContent.test.ts`：宮區塊摒除的步驟順序測試改成 8 步、開頭是 `lookAtBox`；逐拍表拿掉 `toCandidates`、`autoNotes` 的列；原本檢查 `pointing` 設定步驟的測試改成檢查 `fillingIn` 的 `autoNotes`（`settings` 是 `"input"`、三拍框的選項）。依步驟位置取值的地方改成用步驟名稱找。
    - 分拍名單：宮區塊摒除剩 `lookAtBox`、`lineTaken`、`notOneLine`，「填數字與筆記」加入 `autoNotes`。
    - `LessonScreen.test.ts` 裡設定畫面的測試（選項不能按、跟著語言、框）改在 `fillingIn` 上跑並通過。
    - `grep -rn "toCandidates" src` 沒有結果；`npx vitest run` 全綠。

## 3. 按鈕列出現在課程

- [x] 3.1 實作「A lesson can show the game's controls」（design：整課留著按鈕列的位置，講到才顯示；按鈕只在教它的練習才有作用） [after: 2.1]：
  - 行為：步驟可以標要顯示按鈕列；「填數字與筆記」的 `notes`、筆記練習、完成步驟標上後，這幾步在盤面和說明欄之間出現遊戲的「復原／筆記／提示」（共用元件），其他步驟那個位置是空的；沒有任何步驟標的課不留位置。這個任務裡三顆按鈕都還沒有作用：講解與完成步驟整排不接受焦點、對輔助科技隱藏，點在上面前進一拍；練習步驟三顆都帶 `aria-disabled="true"`、按了沒反應。
  - 版面：按鈕列上下各一個 `--game-section-gap`；視窗放不下時，沒顯示按鈕列的步驟把位置還給說明欄（空位先縮）。
  - 驗收：
    - `LessonScreen.test.ts` 新增（先失敗後通過）：`fillingIn` 第 1–4 步與 `autoNotes` 沒有 `game-controls`、`notes` 與筆記練習與完成步驟有；`hiddenSingle` 整課沒有按鈕列、也沒有留位置的元素；講解步驟點按鈕列會前進一拍；切換語言時三顆按鈕的字跟著換。
    - `Lesson.ts` 的新欄位有註解；domain 沒有 import presentation。
    - dev server 量測並回報：390×844 上 `fillingIn` 每一步盤面的 `getBoundingClientRect().top` 都相同；375×667 上第 1 步說明欄的矩形和這個 change 之前相同；`hiddenSingle`、`pointing` 第 1 步在 390×844、375×667、768×1024 上盤面與說明欄的矩形和之前相同。
- [x] 3.2 筆記練習改用按鈕列的「筆記」（規格「Notes in lessons」；design：拿掉課程專用的筆記鈕和 lesson-toggle；按鈕只在教它的練習才有作用） [after: 3.1]：
  - 行為：筆記練習裡按鈕列的「筆記」可以按，打開後和遊戲一樣變實心、字變「筆記 開」；流程（開筆記、點 (3,3)、按 2 和 7）與「沒開筆記就按數字會說先打開筆記」照舊。「復原」「提示」按了沒反應、不出訊息、不累計答錯次數。說明欄不再有「筆記」鈕。
  - 刪除：`LessonPanel.vue` 的 `lesson-note-toggle`、`showsNoteToggle`、`noteMode`、`toggleNoteMode`、`.lesson-toggle`；六種風格（ink、cyber、aurora、pixel、chalkboard、blueprint）的 `lesson-toggle` 規則（cyber 那條只拿掉 `lesson-toggle` 的選擇器，保留遊戲按鈕的）；`styleCoverage.test.ts` 的 `LESSON_TOGGLE`；`CLAUDE.md`「Skin hooks」裡 `lesson-toggle` 那一段。
  - `notePrompt` 改成 design 的句子（中英文）。
  - 驗收：
    - `practice.test.ts`（先失敗後通過）：筆記練習用按按鈕的動作打開筆記並完成；按「復原」「提示」回傳同一個狀態物件。
    - `LessonScreen.test.ts`：原本用 `lesson-note-toggle` 的測試改成按 `note-button`；新增「任何步驟都沒有 `lesson-note-toggle`」。
    - `grep -rn "lesson-toggle\|lesson-note-toggle" src CLAUDE.md --exclude-dir=__tests__` 沒有結果（測試裡檢查「不存在」的那一條除外）；`npx vitest run` 全綠。
- [x] 3.3 實作「A beat can frame one of the game's controls」與「Arguments light up a beat at a time, each told beside its cell」裡「填數字與筆記」的名單（design：一拍可以框住一顆按鈕，對話框站在按鈕上方） [after: 3.2]：
  - 行為：`notes` 變成兩拍：第 1 拍亮起並框 (3,3)、對話框指著它；第 2 拍盤面上沒有框也沒有亮起，「筆記」鈕被各風格的課程框框住，對話框站在按鈕上方、尾巴朝下指著按鈕中間、不超出畫面左右；說明欄累積兩句。框的亮起效果只在往前走到這一拍、動態效果允許時播。
  - 中英文：刪 `notes`，加 `notesBeat1`、`notesBeat2`。
  - 驗收：
    - `coachPlacement` 的單元測試新增按鈕目標：對話框在目標上方、尾巴水平對準目標中間、靠左右邊時不超出畫面（先失敗後通過）。
    - `lessonContent.test.ts`：`notes` 兩拍，第 1 拍框 (3,3)，第 2 拍框的是 `notes` 這顆按鈕且盤面的 `framed`、`targets` 是空的；分拍名單加入 `fillingIn.notes`；每一拍兩種語言都有句子。
    - `LessonScreen.test.ts`：第 2 拍 `note-button` 外有 `data-skin="step-frame"` 的框；往回走到這一拍不帶 `data-frame-joining`；動態效果關閉時也不帶。
- [x] 3.4 實作「A practice shows where to tap」的按鈕部分（design：點擊提示可以放在按鈕上） [after: 3.3]：
  - 行為：筆記練習裡，筆記沒開時同心圓在「筆記」鈕上、(3,3) 上沒有；打開後移到 (3,3)，選了格子就消失；關掉筆記回到按鈕。同心圓的畫法、顏色和格子上的相同，動態效果關閉時照樣動。
  - 驗收：`LessonScreen.test.ts` 新增（先失敗後通過）：進筆記練習時 `note-button` 上有 `data-skin="tap-ripple"`、`lesson-tap-2-2` 不存在；按「筆記」後反過來；再按一次回到按鈕。dev server 截圖一張按鈕上的同心圓（minimal）。

## 4. 復原、提示與整課

- [x] 4.1 實作「A practice can ask for undo」（design：復原練習從寫好的筆記開始） [after: 3.4]：
  - 行為：盤面可以帶玩家寫的筆記，畫成遊戲筆記的樣子。「填數字與筆記」在筆記練習之後新增兩步：`undo`（一拍，框「復原」鈕，盤面 (3,3) 寫著 2、7，「筆記」是關的）和復原練習（同一個盤面，框「復原」鈕、同心圓在它上面；按一次「復原」剩 2、練習完成；點格子沒反應也沒訊息；提示一層）。這兩步都顯示按鈕列。
  - 中英文：`undoBeat1`、`undoPrompt`、`undoHint`、`undoSuccess`。
  - 驗收：
    - `practice.test.ts`（先失敗後通過）：照規格的範例表：進來是 2、7 未完成；點任何格子不變；按一次復原剩 2 且完成；再按不變。
    - `verifyLesson` 的測試：盤面帶的筆記不是那格的候選數時檢查失敗；復原練習的格子沒有筆記時檢查失敗；`fillingIn` 每一步通過檢查。
    - `LessonScreen.test.ts`：不管筆記練習先寫 7 還是先寫 2，`undo` 的 (3,3) 都顯示 2、7；復原練習按 `undo-button` 後顯示成功訊息；進練習時同心圓在 `undo-button` 上、完成後消失。
- [x] 4.2 實作「A lesson can show the hint menu」的課程部分（design：提示選單和遊戲共用卡片，只顯示不能按） [after: 4.1]：
  - 行為：復原練習之後新增 `hint`（一拍）：盤面 (3,3) 寫著 2，「提示」鈕被框住，`HintMenuCard` 畫在按鈕列上方、畫面水平置中、沒有灰底；卡片不能按、不接受焦點、對輔助科技隱藏，點在上面前進到下一步；對話框站在卡片上方。按鈕列的「提示」在這一課的任何步驟都不會打開遊戲的選單。
  - 中英文：`hintBeat1`。
  - 驗收：`LessonScreen.test.ts` 新增（先失敗後通過）：`hint` 這一步有 `hint-menu`、沒有 `hint-overlay`；點 `hint-reveal-cell` 後步驟前進、盤面沒有新數字；切換語言時卡片標題跟著換；其他步驟沒有 `hint-menu`。`coachPlacement` 測試：有選單時對話框在選單上方，尾巴對著選單中間。
- [x] 4.3 實作「Filling in teaches the game's controls」與「Filling in teaches lighting a digit」（整課對照 design 的 Design Source 表） [after: 4.2]：
  - 行為：「填數字與筆記」共 11 步，順序、種類、每一步框的格子或按鈕、按鈕列顯示與否、(3,3) 的筆記都照規格的範例表「Filling in's steps」；`takeaway` 改成 design 的句子；完成步驟顯示按鈕列。玩家看得到的改動歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」，確認那一行還在、不另加。
  - 驗收：
    - `lessonContent.test.ts` 新增 `it.each`，逐列對照範例表（先失敗後通過）；每個練習靠提示解得開的既有測試通過；`fillingIn` 的每個翻譯鍵兩種語言都有、沒有多餘的舊鍵（用 `grep` 確認 `notes:`、`autoNotes:` 不在 `fillingIn` 底下）。
    - `LessonScreen.test.ts`：從第 1 步一路做到完成，完成卡片出現、課程記為完成。
    - `CLAUDE.md` 的 Architecture 提到共用的 `game-controls/`、`hint-menu/`（規劃 session 已改好，開發 session 不用動 `CLAUDE.md`）。

## 5. 收尾

- [x] 5.1 全部檢查（開發 session） [after: 4.3]：
  - 行為：這個 change 的每個 commit 都是全綠的，結構性與行為性分開，develop 上沒有 push。
  - 驗收：`npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠；`spectra validate lesson-filling-in-controls` 通過；回報每個 commit 的雜湊與種類。被移除的需求「From placing digits to removing candidates」沒有殘留：`grep -rn "toCandidates" src` 沒有結果，宮區塊摒除第一步是 `lookAtBox`。
- [x] 5.2 瀏覽器走查（規劃 session；design：矮的螢幕這次不處理） [after: 5.1]：
  - 行為：14 個畫面和快取的畫板一致；按鈕列、按鈕的框、提示選單在九種風格都是該風格遊戲裡的樣子；其他課不變。
  - 驗收：
    - dev server 走完「填數字與筆記」：390×844 與 375×812，中英文，動態效果開與關；沒有 console 錯誤；每一步盤面位置相同；最長的說明（`notes` 第 2 拍累積兩句）不用捲。
    - 九種風格各看 `notes` 第 2 拍、筆記打開的樣子、`hint` 的選單；Chromium、WebKit、Firefox 各走一次第 5–11 步。
    - 宮區塊摒除第一步是 `lookAtBox`、共 8 步。
    - 其他課（`hiddenSingle`、`pointing`、`claiming`）在 390×844、375×667、768×1024 逐元素和改動前的版本（b484986f）比對，矩形相同。
    - 在 375×667 量第 5–9 步與第 11 步說明欄看得到的高度與行數，連同截圖回報 owner，不修。
- [x] 5.3 部署 NAS 測試站給 owner 試用（規劃 session） [after: 5.2]：
  - 行為：NAS 測試站是這個 change 的版本，develop 沒有 push。
  - 驗收：回報 NAS 上版本的 commit 雜湊；owner 試用確認後才勾選。

## 6. 復原跟著玩家寫的順序（owner 2026-12-05 試用後追加）

- [x] 6.1 復原拿掉玩家最後寫的那個（開發 session；design：復原拿掉的是玩家最後寫的那個） [after: 5.3]：
  - 行為：筆記練習先寫 7 再寫 2 的玩家，`undo` 講解顯示 2 和 7，復原練習的題目說的是 2，按「復原」後剩 7，`hint` 與完成步驟都顯示 7；先寫 2 再寫 7 的玩家，每一步和現在相同（題目說 7，最後剩 2）。筆記練習之後的步驟，盤面在同一格帶的筆記不是那個練習 `digits` 從頭開始的幾個時，`verifyLesson` 判定失敗。
  - 驗收：
    - 規格範例「the undo practice」七列各有測試（`practice.test.ts` 用 `it.each`）；情境「Undo takes away what the player wrote last」在 `LessonScreen.test.ts` 走完第 6–11 步驗證兩種順序；情境「A later board's notes out of the practice's order fail the check」在 `verifyLesson` 的測試裡。
    - 題目的數字用參數帶入，測試只驗題目文字包含那個數字、換順序後數字跟著換，不比對整句文案；中英文都有 `{digit}`。
    - `npx vitest run` 全過、`npx vue-tsc --noEmit` 與 `npm run lint` 無錯；行為性變更單獨 commit。
- [ ] 6.2 瀏覽器複驗並重新部署 NAS（規劃 session） [after: 6.1]：
  - 行為：測試站是含 6.1 的版本，develop 沒有 push。
  - 驗收：dev server 用真的指標點擊走兩種順序（先 2 後 7、先 7 後 2），第 6–11 步的筆記、題目數字符合規格範例；390×844 每一步盤面位置與 6.1 之前相同；回報 NAS 上版本的 commit 雜湊。

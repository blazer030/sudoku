## 1. 結構性整理（行為不變，單獨一個 commit）

- [x] 1.1 把「對話框指哪裡」的判斷搬成純函式（design：對話框指著盤面，還是固定在底部列上方）：
  - 行為：`LessonScreen.vue` 裡算 `coachTarget` 的邏輯搬到新檔 `src/presentation/pages/lessons/coachTarget.ts` 的 `resolveCoachTarget`，輸入是步驟、目前這一拍等資料，不碰 DOM；畫面和行為完全不變（仍只有分拍的講解有對話框）。
  - 驗收：新增 `coachTarget.test.ts`，涵蓋現有三種目標（格子、控制鈕、設定框）；搬移前後 `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 都綠，現有測試的斷言不改；commit 訊息標明是結構性變更。

## 2. 課程的資料與流程

- [x] 2.1 答錯時記下玩家剛點的格子（design：對話框指著盤面，還是固定在底部列上方） [after: 1.1]：
  - 行為：`PracticeState` 多 `missed: CellReference | null`。點格子而產生答錯訊息時是那一格；下一個動作（不論對錯）先清掉；填錯數字時不設（那時用現有的 `wrong.cell`）。
  - 驗收：`src/__tests__/domain/lessons/practice.test.ts` 新增（先失敗後通過）：點錯一格後 `missed` 是那一格；再點對的格子後是 `null`；要求提示後是 `null`。`npx vitest run` 全綠。
- [x] 2.2 實作「Layered hints」：填數字與筆記的練習沒有課程提示（design：填數字與筆記的練習沒有課程提示） [after: 2.1]：
  - 行為：`PracticeStep` 多 `noHint?: true`；有它的練習 `hintsFor` 回傳空陣列。「填數字與筆記」的四個練習都標上，刪掉它們的 `hints` 內容和中英文對應的提示鍵。這四個練習在畫面上沒有「提示」鈕，等再久也不會出現卡住的提醒。其他課的練習不變。
  - 驗收：`practice.test.ts`：標了 `noHint` 的填數字練習 `hintsFor` 是空的。`lessonContent.test.ts` 新增：`noHint` 的練習帶 `hints` 會被檢查擋下（`verifyLessonStep` 回報錯誤）。`LessonScreen.test.ts` 新增：「填數字與筆記」第 2、4、6、8 步沒有提示鈕；「隱藏唯一數」的練習有。`useStuckNudge.test.ts`：沒有提示的練習過 10 秒不提醒。`grep -rn "fillHint\|undoHint" src` 沒有結果。
- [x] 2.3 實作「Lesson stages」：拿掉跳到練習，session 加跳到完成的方法（design：拿掉跳到練習；跳到完成先問一句，確認後算完成） [after: 2.2]：
  - 行為：講解步驟不再有「跳到練習」；`useLessonSession` 移除 `canSkipToPractice`、`skipToPractice`，新增 `skipToEnd()`：不管中間的練習有沒有解完，直接到最後一步（完成步驟）。這個任務還沒有按鈕會呼叫 `skipToEnd()`。
  - 驗收：`useLessonSession.test.ts`：從第 2 步（前面有沒解的練習的課）呼叫 `skipToEnd()` 後 `step.kind` 是 `done`；原本測「跳到練習」的案例刪除。`LessonScreen.test.ts`：任何講解步驟都沒有「跳到練習」的按鈕。`grep -rn "skipToPractice" src` 沒有結果。

## 3. 對話框說所有的句子

- [x] 3.1 放置規則：下方、上方、退回固定（design：對話框指著盤面，還是固定在底部列上方；規格「The bubble points at the board or stands above the bar」的放法） [after: 1.1]：
  - 行為：`coachPlacement.ts` 新增純函式，輸入目標格子、要避開的矩形（要看的格子、連線的外接矩形、懸浮數字鍵）、對話框大小、標題列下緣、底部列（或按鈕列）上緣、畫面寬；回傳「在下方、尾巴朝上」「在上方、尾巴朝下」或「固定位置」。水平以目標格子為中心，離左右邊緣至少 12px。固定位置：左右和底部列對齊、下緣離底部列上緣 12px、沒有尾巴。現有分拍用的 `placeCoach` 不改。
  - 驗收：`coachPlacement.test.ts` 新增（先失敗後通過）：下方放得下 → 下方；下方會超過底部列 → 上方；上下都放不下 → 固定；目標在第 1 欄和第 9 欄時不超出畫面；數字鍵開著且在目標下方 → 不和數字鍵重疊；X 鏈第 3 步的標示（第 1–5 列、第 6–9 欄）在 390×844 的盤面上得到「在第 5 列第 8 欄下方」。現有案例不改也通過。
- [x] 3.2 每一句指哪裡（規格「The bubble points at the board or stands above the bar」的目標表） [after: 2.1, 3.1]：
  - 行為：`resolveCoachTarget` 涵蓋 design「對話框指著盤面，還是固定在底部列上方」那張表的每一列：整段講解（有標示指 `pattern` 最下最右一格，依序退到 `framed`、`answers`、`lit`、`targets`、`range`；沒有標示是固定）、用控制鈕做的練習（那顆控制鈕）、其他練習的題目（`tapHere`、框或範圍、都沒有就固定）、答錯（`missed` 或 `wrong.cell`）、提示（提示的 `lit`、`range`）、解完（最後答對的格子）。
  - 驗收：`coachTarget.test.ts` 逐列一個案例，用真的課程步驟（規則第 1 步、唯一候選數的跟著做、隱藏唯一數的自己找、宮區塊摒除點兩格的練習、填數字與筆記的筆記練習）。`lessonContent.test.ts` 新增：17 課每一步（含每個練習的初始狀態）都解得出目標；標了 `controls` 的步驟不會解成固定位置。
- [x] 3.3 實作「Every sentence is told in the bubble」「One message at a time」「Wrong answers explain themselves」「Nudge toward the hint when stuck」的對話框部分（design：句子全部由對話框說，說明欄拿掉） [after: 3.2]：
  - 行為：完成步驟以外的每一步，畫面上恰好一個 `lesson-coach`。整段講解說那一步的句子；練習說題目（`lesson-prompt`），題目下方最多一行：答錯（`lesson-wrong`，`role="alert"`，錯誤色加圖示）、提示（`lesson-hint`，primary 加圖示）或提醒句（`lesson-nudge`）；答錯同時在提醒時，提醒句接在答錯那一行裡；提示出現時不接提醒句；解完整個換成成功句。對話框不顯示拍數（移除 `number`、`count`）。講解的對話框是按鈕、點了往前一拍；練習的對話框不是按鈕、不接受焦點。對話框帶 `data-place="board"` 或 `"docked"`；固定位置時沒有尾巴元素。位置用 3.1、3.2 的結果，視窗、語言、風格、數字鍵開關改變時重新放。
  - 這個任務做完時說明欄還在（下一組才拿掉），同一句話暫時兩邊都有。
  - 驗收：`LessonScreen.test.ts` 新增（先失敗後通過）：規則第 1 步有對話框且文字是那一步的句子；練習點錯後對話框裡同時有題目和 `lesson-wrong`；要求提示後只剩題目和 `lesson-hint`；解完只有成功句；X-Wing `caseOne` 的對話框沒有「1/2」；練習的對話框不是 `button`；切換語言後對話框的字不同；隱藏唯一數自己找的題目是 `data-place="docked"`。dev server 在 390×844 和 375×667 截圖回報：唯一候選數跟著做（數字鍵開著）、隱藏唯一數自己找（題目、答錯）、X 鏈第 3 步，對話框沒蓋到數字鍵和要看的格子。
- [x] 3.4 指著框或範圍時，尾巴在最下面一列的中間（規格「The bubble points at the board or stands above the bar」，owner 2026-12-05 決定） [after: 3.2]：
  - 行為：練習題目的框或範圍、提示的 `range`、整段講解的 `framed` 和 `range`，指的格子改成最下面一列的中間那一格；那一列格數是偶數時取中間偏右那一格。`tapHere[0]`、`pattern`、`answers`、`lit`、`targets` 照舊取最下最右；答錯、解完指的格子和要避開的範圍不變。
  - 驗收：`coachTarget.test.ts`（先失敗後通過）：宮區塊摒除點兩格的練習指第 9 列第 8 欄；隱藏唯一數框第 2 宮的練習指第 3 列第 5 欄、框第 7 列的練習指第 7 列第 5 欄。回報 17 課每一步（含每一級提示）指的格子從哪一格變成哪一格，以及 390×844、375×667 有沒有哪一步因此改放上方或退到固定位置。

## 4. 底部列取代說明欄

- [x] 4.1 實作「The lesson bar」「Board placement on tall screens」「Arguments light up a beat at a time, each told beside its cell」「Completion」「An explanation can be told on the Settings screen」「A lesson can show the game's controls」，並移除「The panel keeps the sentences told so far」（design：底部列是一個新元件；版面：盤面不動，底部列取代說明欄的位置） [after: 2.3, 3.3]：
  - 行為：新元件 `LessonBar.vue` 取代 `LessonPanel.vue`（刪除）。由左到右：`lesson-back`（第一步第一拍停用；其餘等於 `session.previous()`）、`lesson-tag`（帶進度）、`lesson-replay`（多拍才有）、`lesson-hint-button`（有提示的練習才有；提示用完或解完停用；卡住時帶 `data-nudge`）、`lesson-primary`（「下一步」或「換你試試」；練習沒解完停用）。上緣是 `lesson-progress`：`role="progressbar"`、每步一段、`data-state` 是 `past`／`now`／`rest`、不能點。底部列高 80px，視窗高低於 720px 時 70px，尺寸照 design 的 Design Source 表。畫面上不再有 `lesson-panel`、`lesson-explanation`、`lesson-secondary`、步驟圓點和左右箭頭。完成步驟不顯示底部列。`LessonScreen.vue` 的 flex 分配（`flex-[5_1_0px]`、`flex-[2_1_calc(219px+…)]`）不改，盤面位置不變。新增 i18n 鍵 `lessons.common.actions.previous`、`lessons.common.stepOf`（中英文）。
  - 設定畫面那一步和按鈕列的規格裡提到說明欄的地方改成底部列：設定畫面那一步的對話框放在群組上緣和底部列之間；有按鈕列的課每一步都留按鈕列的位置。
  - 驗收：`LessonScreen.test.ts`：原本用 `lesson-next`、`lesson-previous`、`lesson-dot-*`、`lesson-secondary`、`lesson-explanation` 的測試改成用底部列的元素或對話框；新增：第一步 `lesson-back` 停用；從一個三拍步驟的下一步按 `lesson-back` 回到第三拍；練習沒解完 `lesson-primary` 停用；`lesson-progress` 的 `aria-valuenow` 跟著步驟變、點它不換步；切換語言後標籤、提示、主按鈕的字和 `lesson-back` 的 `aria-label` 都換；完成步驟沒有 `lesson-bar`。`grep -rn "LessonPanel\|beatSentences" src` 沒有結果。dev server 量測並回報：390×844、375×667 上「隱藏唯一數」和「填數字與筆記」每一步盤面的矩形，和 d86b05ba 相同；底部列每一步位置相同；375×667 的筆記練習盤面、按鈕列、底部列互不重疊。
- [x] 4.2 實作「The lesson bar and the skip dialog in each style's own hand」的底部列部分與「The lesson bubble stands beside its cell in each style's own hand」（design：底部列是一個新元件） [after: 4.1]：
  - 行為：九種風格的 `skin.css` 各自畫底部列（`data-skin="card lesson-bar"`）、進度條的段（`lesson-progress`，三種狀態在每個風格的每個模式都分得出來，不只靠色相）、上一步（`lesson-back`）、提示鈕（`button lesson-hint`，含卡住時的閃爍與靜止亮起）、固定位置的對話框（沒有尾巴、四邊邊框完整、和底部列同寬）、對話框裡答錯與提示那一行的顏色。拿掉各風格只給說明欄用的規則。
  - `styleCoverage.test.ts` 的 `REQUIRED_SELECTORS` 加入新的 hook；`CLAUDE.md`「Skin hooks」補上 `lesson-bar`、`lesson-progress`、`lesson-back`、`lesson-hint`。
  - 驗收：`styleCoverage.test.ts`、`skinHooks.test.ts`、`reducedMotion.test.ts`、`paletteContrast.test.ts` 全綠；dev server 九種風格（每個風格的每個模式）各截一張第 4 步的練習（提示鈕在、進度條三種狀態都有）和一張固定位置的對話框，回報給規劃 session；動態效果關閉時提示鈕靜止亮起。

- [x] 4.3 實作「The lesson bar」的三層排法：標題列在進度條上方（design：底部列是一個新元件；owner 2026-12-05 看畫板第 5 版後決定） [after: 4.2]：
  - 行為：`LessonBar.vue` 改成一張卡片三層。標題列 `lesson-bar-title`（高 30px）放 `lesson-tag` 和多拍才有的 `lesson-replay`；`lesson-progress` 移到標題列和按鈕列之間；按鈕列 `lesson-bar-actions` 只剩 `lesson-back`、`lesson-hint-button`、`lesson-primary`。底部列高 118px，視窗高低於 720px 時 95px，各層尺寸照 design 的 Design Source 表（矮螢幕按鈕列 36px、提示鈕 32px）。固定位置的對話框仍站在底部列上緣上方 12px。盤面的位置不變；`LessonScreen.vue` 的 flex 分配不改。這個任務還沒有隱藏鈕（4.4 才加），標題列右端先空著。
  - 驗收：`LessonScreen.test.ts`（先失敗後通過）：`lesson-tag`、`lesson-replay` 在 `lesson-bar-title` 裡；`lesson-bar-actions` 裡只有上一步、提示、主按鈕；DOM 順序是標題列、進度條、按鈕列。現有底部列的測試不改斷言就通過。正式 build 量測並回報：390×844 底部列高 118、375×667 高 95；「隱藏唯一數」和「填數字與筆記」每一步盤面的矩形在 390×844、375×667、768×1024、1280×800 和 69228020 相同；375×667 的筆記練習盤面、按鈕列、底部列互不重疊；九種風格、中英文、375 寬，階段標籤（含「Guided 0 / 6」和「Explanation」加重播）沒有被截字。
- [x] 4.4 實作「The bubble can be hidden for a sentence」與「The lesson bar and the skip dialog in each style's own hand」的隱藏鈕部分（design：暫時隱藏對話框） [after: 4.3]：
  - 行為：標題列右端有 `lesson-hide`（`data-skin="lesson-hide"`，30×30，`aria-pressed`；顯示中圖示 `EyeOff`、隱藏中 `Eye`；名稱用新的 i18n 鍵 `lessons.common.actions.hideTip`／`showTip`，中英文照 design）。按下對話框和尾巴不見，其他都不變；再按回來。對話框說的內容一變就自動回來（下一拍、上一拍、重播、換步驟、答錯、提示、提醒句接上、解完）；換語言、風格、視窗大小不會回來。固定位置的對話框一樣能藏。顯示提示選單的步驟和完成步驟沒有這顆按鈕。隱藏不跨步驟、不存檔。九種風格各自畫這顆按鈕和它「隱藏中」的樣子（用該風格現有「打開中」的畫法，例如遊戲的「筆記」），並把 `lesson-hide` 加進 `styleCoverage.test.ts` 的 `REQUIRED_SELECTORS`。`CLAUDE.md` 的 Skin hooks 由規劃 session 補，開發 session 回報要補的文字。
  - 驗收：`LessonScreen.test.ts` 新增（先失敗後通過），規格這個 requirement 的七個 scenario 各一條：按一次沒有看得見的 `lesson-coach` 且 `aria-pressed="true"`、再按回來且句子相同；隱藏中按主按鈕到下一拍後對話框出現、`aria-pressed="false"`；隱藏中練習點錯後對話框出現且有 `lesson-wrong`；隱藏唯一數自己找（固定位置）能藏；第一拍到第二拍 `lesson-hide` 仍在標題列最後；「填數字與筆記」`hint` 那一步沒有 `lesson-hide`；隱藏中換語言，名稱換了、對話框仍隱藏。`styleCoverage.test.ts`、`skinHooks.test.ts`、`reducedMotion.test.ts`、`paletteContrast.test.ts` 全綠。正式 build 回報：九種風格（每個風格的每個模式）顯示中與隱藏中各一張截圖；390 與 375 寬，講解第一拍（沒有重播）和第二拍（有重播）`lesson-hide` 的矩形相同。

## 5. 跳到完成

- [x] 5.1 實作「Skipping to the end」與「The lesson bar and the skip dialog in each style's own hand」的確認框部分（design：跳到完成先問一句，確認後算完成） [after: 4.1]：
  - 行為：標題列右邊有 `lesson-skip`（完成步驟沒有）。這一課還沒上完時按下開確認框 `lesson-skip-dialog`（新元件 `LessonSkipDialog.vue`，用 `DialogShell`，圖示 `SkipForward`）；`lesson-skip-confirm` → 完成步驟、完成卡片、`lessonStore.finish`；`lesson-skip-cancel`、點灰底、系統返回鍵 → 關掉、留在原本那一拍。已經上完的課按下直接到完成步驟。i18n 新增 `lessons.common.skip` 的 `action`、`title`、`body`、`confirm`、`cancel`，句子照 design 的表。圖示若還沒在 `components/icon` 匯出，照「Icons」的做法九種風格補上。
  - 驗收：`LessonScreen.test.ts` 新增（先失敗後通過）：沒上完的課按 `lesson-skip` 再確認 → `lessonStore.isFinished` 為真且完成卡片出現；按取消 → 還在同一拍、`isFinished` 為假；已上完的課按 `lesson-skip` 沒有確認框、直接完成；沒解完的練習上按了確認也到完成；切換語言後確認框的字不同；完成步驟沒有 `lesson-skip`。`dialogScrims.test.ts` 把新的確認框納入。九種風格各截一張確認框回報。
- [x] 5.2 實作「The lesson header's short name」（design：英文標題列用短標題） [after: 5.1]：
  - 行為：i18n 加 `lessons.shortNames`，英文只有 `xyzWing: "XYZ & WXYZ-Wing"`。課程畫面的標題列有短標題就用短標題，否則用全名；課程清單和完成卡片用全名。標題在「返回」和「跳到完成」之間置中。
  - 驗收：`LessonScreen.test.ts`：英文下 `xyzWing` 的 `lesson-title` 是短標題、中文下是全名；`LessonList.test.ts` 的清單仍是全名。dev server 在 375 寬、英文量 17 課的標題列：標題和左右兩邊至少隔 8px，回報數字。
- [x] 5.3 標題放不下時縮小字（design：英文標題列用短標題，owner 2026-12-05 決定） [after: 5.2]：
  - 行為：課程畫面的標題放不下時自動縮小字，和「返回」、「跳到完成」各至少隔 8px；字級下限 13px，到下限還放不下才用省略號。別頁的標題不動。
  - 驗收：`lessonTitleFit.test.ts` 測放得下、縮小、到下限才截斷；正式 build 在 Chromium 量九種風格、中英文、375 與 390 寬、17 課，標題兩邊都至少 8px，回報哪些課縮了、縮到幾 px、有沒有用到省略號。

## 6. 提示選單照遊戲

- [x] 6.1 實作「A lesson can show the hint menu」「A beat can frame one of the game's controls」「Filling in teaches the game's controls」（design：提示選單在課程裡照遊戲浮起） [after: 4.1]：
  - 行為：「填數字與筆記」的 `hint` 那一步，整個課程畫面蓋一層 `lesson-hint-menu`：灰底（`data-skin="dialog-scrim"`）、`HintMenuCard` 在離底 24px 處水平置中（灰底與卡片和遊戲的 `HintMenuPopup.vue` 相同，位置離底 24px）、卡片下方一行 `lesson-tap-to-continue`。卡片內層 `inert` 且對輔助科技隱藏；外層接點擊，點灰底、卡片或對話框都往前一拍。課程的框框住卡片，不框「提示」控制鈕；對話框在卡片正上方、尾巴朝下。底部列被蓋住時不接受焦點，對話框可以用鍵盤前進。新增 i18n 鍵 `lessons.common.tapToContinue`（中：點任一處繼續；英：Tap anywhere to continue）。遊戲的提示選單不動。
  - 驗收：`LessonScreen.test.ts`：`hint` 那一步有 `lesson-hint-menu`、裡面有灰底和 `lesson-tap-to-continue`；框的對象是選單不是 `hint-button`；切換語言後那行字不同。遊戲的提示選單測試不改斷言就通過。dev server 用真的指標點擊（Playwright `page.mouse.click`）在 Chromium 驗證並回報：點「揭示一格」、點灰底蓋住的盤面、點底部列的位置，各自都只前進一拍、沒有揭示格子；390×844 上卡片下緣離視窗底 24px。

## 7. 走查與交付（規劃 session 做）

- [x] 7.1 三個引擎走查（規格兩份的每個 scenario） [after: 4.2, 5.2, 6.1]：
  - 行為：17 課每一步在 390×844 與 375×667、Chromium／WebKit／Firefox、九種風格、中英文、動態開與關，對話框都不蓋到這一步要看的格子和懸浮數字鍵，句子完整不用捲動；底部列、進度條、確認框、提示選單都照 design。
  - 驗收：走查腳本的結果與截圖總表；發現的問題回給開發 session 修到沒有為止。
- [x] 7.2 沒動的地方沒有變 [after: 7.1]：
  - 行為：遊戲頁、解題演示、遊戲回顧在 390×844、375×667、768×1024、1280×800 的元素矩形和 d86b05ba 相同；課程盤面的矩形在這四個尺寸和 d86b05ba 相同。
  - 驗收：用 `git archive d86b05ba` 起舊版，逐元素比矩形，差異為零（課程畫面只比盤面與標題列的「返回」和標題）。
- [ ] 7.4 標題列與隱藏鈕的走查（規格「The lesson bar」「The bubble can be hidden for a sentence」的每個 scenario） [after: 4.4]：
  - 行為：三個引擎、390×844 與 375×667、九種風格、中英文，17 課每一步底部列三層都照 design；隱藏鈕按下、再按、換句子自動回來都對；375×667 上固定位置的對話框壓到格子的句子不超出畫板第 5 版的清單；768×1024、1280×800 沒有東西被切掉。遊戲頁、解題演示、遊戲回顧的元素矩形和 69228020 相同。
  - 驗收：走查腳本的結果；發現的問題回給開發 session 修到沒有為止。
- [ ] 7.3 更新日誌、部署與試用 [after: 7.2, 7.4]：
  - 行為：`UNRELEASED_CHANGES` 已有「技巧教學內容優化」那一行，這個改動併在它底下，不新增；部署到 NAS 測試站；owner 在手機上試用並確認。
  - 驗收：`npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠；`npm run deploy:nas -- --skip-tests` 成功、測試站是最新的 commit；owner 明確說試用過才勾。不 push。

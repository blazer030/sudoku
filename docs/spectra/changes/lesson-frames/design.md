## Context

lesson-sequential-highlight（2026-11-17 封存）把隱藏唯一數改成：每拍一句短句、對話框指著格子、框住這一拍要看的地方。分拍資料是 `LessonBeat`（`textKey`、`points`、`marks`、可選的 `range`），`addBeat` 把一拍的標示加到前面的標示上，只有 `range` 可以整個換掉。owner 2026-11-18 決定其他課一課一課在設計畫布定案再實作，第一課是唯一候選數。

現況（`NAKED_SINGLE`，src/domain/lessons/content/basicsAndEasy.ts）：8 步，前 5 步是整句講解（`lookAtCell`、`row`、`column`、`box`、`onlyDigit`），範圍一步步累加（列 → 列＋欄 → 列＋欄＋宮），問的那格一直 `lit`，沒有框；跟著做（第 3 列第 4 欄）與自己找（第 8 列）都沒有提示。

## Design Source

- 來源：設計畫布「課程逐步分解」 https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1 的 `project/NakedSingle.dc.html` 第 3 版：第 2 版 owner 2026-11-18 確認「看起來沒問題了」；第 3 版是 owner 2026-11-19 試用後拿掉第 4 步的點擊提示。
- 本機快取：`.spectra/design-cache/lesson-frames/NakedSingle.dc.html`（gitignored，不 commit）。
- 畫布只決定每拍的範圍、亮起的數字、框與句子；顏色、框、對話框、同心圓的樣子沿用 App 九種風格現有的畫法，不從畫布取值。

| 畫面 | 句子（中文） | 範圍 | 亮起（targets） | 框 | 對話框指向 |
| ---- | ------------ | ---- | --------------- | -- | ---------- |
| 1 | 這次換個方向，只盯著一格：第 4 列第 5 欄能填什麼？ | 無 | 無（第 4 列第 5 欄 lit） | 第 4 列第 5 欄 | 第 4 列第 5 欄 |
| 2-1 | 第 4 列已經有 1、2、4、8。 | 第 4 列 | (4,1) (4,2) (4,4) (4,8) | 第 4 列整列 | 第 4 列第 5 欄 |
| 2-2 | 第 5 欄再加上 5、6、7。 | 第 5 欄 | (1,5) (2,5) (8,5) | 第 5 欄整欄 | 第 4 列第 5 欄 |
| 2-3 | 第 5 宮再加上 3。 | 第 5 宮 | (6,6) | (6,6) | (6,6) |
| 3-1 | 1 到 8 都出現了，這格只剩 9。 | 第 4 列＋第 5 欄＋第 5 宮 | 上面八格 | 第 4 列第 5 欄（放上 9） | 第 4 列第 5 欄 |
| 3-2 | 這就是唯一候選數，也有人叫唯餘法。 | 同上 | 無 | 同上 | 第 4 列第 5 欄 |
| 4 | 第 3 列第 4 欄也只能填一個數字。先找出來，再點這一格填進去。 | 第 3 列第 4 欄 | — | 第 3 列第 4 欄（不放點擊提示） | — |
| 5 | 第 8 列有一格只能填一個數字。找到它，把數字填進去。 | 第 8 列 | — | 第 8 列 | — |
| 6 | 看一格的列、欄、宮缺什麼，只缺一個數字就是答案。 | — | — | — | — |

（座標都是「列, 欄」，從 1 數起。）

## Goals / Non-Goals

**Goals:**

- 唯一候選數照畫布重排，說明欄在第 2 步累積三句，等於幫玩家記住出現過的數字。
- 一拍能換掉之前亮起的數字，讓「講到哪個範圍，就只有它的數字亮」做得到。
- 兩個練習各有三層提示。
- 這個 change 之後還要一課一課加進來，所以機制改動要通用，不寫成唯一候選數專用。

**Non-Goals:**

- 其他還沒在畫布定案的課。
- 框、對話框、點擊提示、亮起效果的外觀與動畫（九種風格照舊）。
- 遊戲的提示模式、解題演示、遊戲回顧（沒有分拍，不受影響）。

## Decisions

### 一拍用 `targets` 欄位換掉亮起的數字

`LessonBeat` 加可選的 `targets`，和現有的 `range` 一樣：有給就取代之前（步驟本身與前面各拍）的 `targets`，空陣列等於清掉；沒給就照舊把 `marks.targets` 加上去。`addBeat` 先套用這兩個取代，再合併 `marks`。

考慮過的做法：
- 拍的 `marks` 一律取代而不累加：會打破其他課現有的分拍（它們靠累加，`MARKS_BEFORE_BEATS` 測試要求最後一拍等於分拍前的標示），不選。
- 把第 2 步拆回三個步驟：說明欄就不會累積三句，畫布定案的就是累積，不選。
- 通用的「這一拍換掉哪些欄位」清單：目前只有範圍和亮起的數字需要，先不做，之後的課需要再加。

### 問的那格放在步驟的基本標示

第 4 列第 5 欄放在三個講解步驟的 `marks.lit`，三拍都不動。它亮起的樣子自帶框，所以第 1 步那一拍的 `framed` 是它自己，不會再畫一層步驟框（lesson-board-marks 已有的「答案格單獨被框時不畫步驟框」規則）。

### 範圍裡有好幾個數字就框整條

2-1、2-2 的 `framed` 是整列、整欄；2-3 只有一個新數字，框那一格。這是 owner 2026-11-18 在畫布補的規則，寫進「Naked Single is told as the owner laid it out」需求；之後的課在畫布上也照這條畫。

### 練習的提示一次只顯示一層

`useLessonSession` 只把目前這層提示的標示疊上步驟的標示（`mergeMarks`），所以每層提示自己帶齊要的標示：
- 第 3 列第 4 欄：第 1 層範圍是第 3 列＋第 4 欄＋第 2 宮；第 2 層同樣的範圍再亮起湊齊八個數字的格子 (3,1) (3,2) (3,6) (3,7) (1,4) (5,4) (7,4) (2,5)；第 3 層 `lit` 第 3 列第 4 欄並 `selects` 它（數字鍵打開在那格，照填數字與筆記的做法），句子說出 8。
- 第 8 列：第 1 層不加標示（第 8 列已經框著）；第 2 層範圍是第 8 列＋第 1 欄＋第 7 宮；第 3 層 `lit` 並 `selects` 第 8 列第 1 欄，句子說出 2。

## Implementation Contract

**行為**
- 進唯一候選數，步驟導覽顯示 6 步。第 1 步一拍、沒有計數與重播鈕；第 2 步三拍（1/3、2/3、3/3）；第 3 步兩拍。每拍的範圍、亮起、框、對話框指向照上面 Design Source 的表。
- 第 2 步第 2 拍時第 4 列不再上色、它的 1、2、4、8 變回一般（`dimOthers` 下會變淡），第 4 列第 5 欄仍亮著，說明欄顯示兩句。
- 第 4 步框第 3 列第 4 欄，不顯示點擊提示同心圓（owner 2026-11-19：那格要先看周圍才知道填什麼，同心圓會讓人想先點）；按提示依序出現三層，最後一層說 8 並選起那格。第 5 步框第 8 列，三層提示最後說第 8 列第 1 欄的 2。
- 動態效果關閉時，各拍照樣一拍一拍出現，沒有亮起效果（沿用現有行為）。WebKit、WebGL 失效等情況沒有新的分支：這個 change 只改資料與標示的合併，畫法沿用。

**資料形狀**
- `LessonBeat.targets?: readonly CellReference[]`，語意同 `LessonBeat.range`。
- 新文字鍵（`lessons.content.nakedSingle.*`，中英文都要）：`lookAtCellBeat1`、`housesBeat1`–`housesBeat3`、`onlyDigitBeat1`、`onlyDigitBeat2`、`followHintHouses`、`followHintDigits`、`followHintAnswer`、`aloneHintCells`、`aloneHintCell`、`aloneHintAnswer`。舊鍵 `lookAtCell`、`row`、`column`、`box`、`onlyDigit` 移除。
- 英文照中文意思寫：`Row 4 already has 1, 2, 4 and 8.`、`Column 5 adds 5, 6 and 7.`、`Box 5 adds 3.`、`That's 1 to 8 all used, so this cell can only be 9.`、`It's a naked single, also called a sole candidate.`、`Look at the digits already in row 3, column 4 and box 2.`、`Together they hold eight digits, every one but 8.`、`The answer is 8.`、`For each empty cell in row 8, see what its row, column and box are missing.`、`Row 8, column 1's row, column and box are missing just one digit.`、`The answer is 2, in row 8, column 1.`

**驗收**
- `stepMarks.test.ts`：一拍給 `targets` 取代之前的、空陣列清掉、沒給照舊累加。
- `lessonContent.test.ts`：分拍名單加入 `nakedSingle.lookAtCell`、`houses`、`onlyDigit`；唯一候選數每拍的範圍、亮起、框照 Design Source 表（`it.each`）；兩個練習三層提示、最後一層選起答案格；現有的「自己找只框題目講的範圍」、「對話框指在框裡」、`verifyLesson` 檢查都要通過。
- `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠。
- 本機用 dev server 走過唯一候選數一次（中英文、動態開與關各一），再 `npm run deploy:nas` 給 owner 試用。

**範圍**
- 範圍內：`LessonBeat`、`addBeat`、`NAKED_SINGLE` 的內容、它的中英文文字、相關測試、規格。
- 範圍外：其他課、風格樣式、`useCoachPlacement` 等畫面元件（現有分拍已能處理一拍、三拍、兩拍的步驟）。

## Risks / Trade-offs

- [第 2 步改成三拍，說明欄在矮螢幕要捲動] → 說明欄已在 lesson-sequential-highlight 改成放不下就捲、最新一句保持在畫面內，三句短句不會比隱藏唯一數的長句多。
- [`targets` 取代讓 `fullMarks` 不再等於分拍前的標示] → 只有唯一候選數用到，它和隱藏唯一數一樣是 owner 重排過的課，不在 `MARKS_BEFORE_BEATS` 裡；規格同步寫明例外。
- [文字鍵改名，舊鍵殘留] → 「should have every word in both languages」只檢查用到的鍵兩種語言都有，不會抓到沒用到的舊鍵；所以兩個翻譯檔都手動刪掉舊鍵，再用 `grep` 確認 `nakedSingle` 下沒有 `lookAtCell:`、`row:`、`column:`、`box:`、`onlyDigit:` 殘留。

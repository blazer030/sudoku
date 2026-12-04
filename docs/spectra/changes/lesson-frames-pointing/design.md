## Context

lesson-frames（2026-11-23 封存）照畫布重排了唯一候選數，也定下其他課要照的框規則：
- 講到哪個範圍，就只有它變色。
- 範圍裡有好幾格要看，就框整個範圍；只有一格，就框那一格。
- 練習的題目說哪一列、欄、宮，就框它。
- 要先推理才知道點哪一格的練習，不放點擊提示。

owner 也決定之後一課一個 change。

現況（`POINTING`，src/domain/lessons/content/medium.ts）有 12 步：
- `toCandidates`、`autoNotes`：整句，沒有標示。
- `lookAtBox`：整句，範圍是第 3 宮，只看 2。
- `sameLine`：兩拍，圖樣一格一格加上 (1,8)、(1,9)。
- `lineTaken`：整句，範圍是第 1 列，連名字一起講。
- `remove`：一拍，刪去 (1,2) 的 2，`technique: "pointing"`。
- `notOneLine`：兩拍，只看 3。
- 四個練習（pick、remove 各兩個），最後是完成。

這些步驟都沒有 `framed`。`sameLine`、`remove`、`notOneLine` 列在測試的 `MARKS_BEFORE_BEATS` 裡，要求分拍後最後一拍的盤面等於分拍前的標示。

## Design Source

- 來源：設計畫布「課程逐步分解」 https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1 的 `project/Pointing.dc.html` 第 1 版。2026-11-24 畫好，owner 2026-12-04 定案。
- 本機快取：`.spectra/design-cache/lesson-frames-pointing/Pointing.dc.html`（gitignored，不 commit）。
- 畫布只決定這些：步驟、每拍的句子、範圍、圖樣、刪去的候選數、框、對話框指向。顏色、框、對話框的樣子沿用 App 九種風格現有的畫法，不從畫布取值。

| 畫面 | 句子（中文） | 範圍 | 圖樣 | 刪去 | 只看 | 框 | 對話框指向 |
| ---- | ------------ | ---- | ---- | ---- | ---- | -- | ---------- |
| 1 | 從這裡開始，多數技巧不是直接填數字…（不變） | 無 | 無 | 無 | 無 | 無 | 無對話框 |
| 2 | 玩遊戲時，可以在設定打開自動筆記…（不變） | 無 | 無 | 無 | 無 | 無 | 無對話框 |
| 3-1 | 看第 3 宮的 2。這一宮還沒有 2，候選數裡的 2 只出現在兩格。 | 第 3 宮 | 無 | 無 | 2 | 第 3 宮 | (2,8) |
| 3-2 | 一個在第 1 列第 8 欄。 | 第 3 宮 | (1,8) | 無 | 2 | (1,8) | (1,8) |
| 3-3 | 另一個在第 1 列第 9 欄。兩格都在第 1 列，所以第 3 宮的 2 一定在第 1 列。 | 第 3 宮 | (1,8) (1,9) | 無 | 2 | (1,8) (1,9) | (1,9) |
| 4-1 | 一列只能有一個 2。第 1 列的 2 被第 3 宮占走了，這一列其他格就不能是 2。 | 第 1 列 | (1,8) (1,9) | 無 | 2 | 第 1 列 | (1,8) |
| 4-2 | 所以第 1 列第 2 欄可以刪去 2。 | 第 1 列 | 同上 | (1,2) 的 2 | 2 | (1,2) | (1,2) |
| 4-3 | 這叫宮區塊摒除，是區塊摒除法的一種。 | 第 1 列 | 同上 | 同上 | 2 | (1,8) (1,9) | (1,9) |
| 5-1 | 要在同一條線上才行。第 3 宮的 3 有兩格在第 1 列。（不變） | 第 3 宮 | (1,8) (1,9) | 無 | 3 | (1,8) (1,9) | (1,8) |
| 5-2 | 另一格在第 3 列。分在兩列、兩欄…（不變） | 第 3 宮 | 加 (3,9) | 無 | 3 | (3,9) | (3,9) |
| 6 | 看第 9 宮。這一宮的 1 只剩兩格能放。點出這兩格。（不變） | 第 9 宮 | — | — | — | 第 9 宮（不放點擊提示） | — |
| 7 | 第 9 宮的 1 一定在第 9 欄。第 9 欄其他格…（不變） | 第 9 欄 | (8,9) (9,9) | — | — | 第 9 欄 | — |
| 8 | 第 8 宮有個數字都排在一條線上。點出這些格子。（不變） | 第 8 宮 | — | — | — | 第 8 宮 | — |
| 9 | 第 4 欄其他格，哪一格能刪掉 3？點它。（不變） | 第 4 欄 | (7,4) (9,4) | — | — | 第 4 欄 | — |
| 10 | 一宮裡某個數字都排在同一列或同一欄…（不變） | — | — | — | — | — | — |

- 座標都是「列, 欄」，從 1 數起。
- 「只看」指 `noteDigit`：其他候選數變淡，圖樣格裡的這個數字會強調（`emphasized`）。
- 第 3 到 5 步都有 `dimOthers`。

## Goals / Non-Goals

**Goals:**

- 宮區塊摒除照畫布排：第 3、4 步的說明欄各累積三句，每拍框住這一拍講的地方。
- 結論講完才講名字，和唯一候選數一致。
- 四個練習框住題目講的宮或欄。

**Non-Goals:**

- 行列區塊摒除和其他課。
- 分拍機制、框、對話框、亮起效果的程式與外觀。
- 遊戲的提示模式、解題演示、遊戲回顧：它們沒有分拍，不受影響。

## Decisions

### 宮區塊摒除和唯一候選數、隱藏唯一數一樣，算 owner 重排過的課

做法：
- `MARKS_BEFORE_BEATS` 拿掉 `pointing.sameLine`、`pointing.remove`、`pointing.notOneLine`。
- 分拍名單測試另列 `pointing.lookAtBox`、`pointing.lineTaken`、`pointing.notOneLine`。
- 這三步也加進 `FRAMED_STEPS`，讓「每拍都有框、對話框指在框裡」的測試涵蓋到。

原因：第 4 步三拍都只看 2（`noteDigit: 2`），舊的 `remove` 步驟沒有，所以最後一拍的盤面不再等於分拍前的標示。這是畫布刻意改的，三步的盤面改由新需求的表格把關。

考慮過的做法：
- 第 4 步不加 `noteDigit`，好保住 `MARKS_BEFORE_BEATS`：不選。畫布 4-1 到 4-3 都只看 2，刪去的那個 2 才看得清楚。

### 步驟的基本標示放整步共用的，拍只加這一拍新的

- 第 3 步：
  - 基本標示：範圍第 3 宮、`noteDigit: 2`、`emphasized: [2]`、`dimOthers`。
  - 各拍：3-1 框第 3 宮；3-2 圖樣加 (1,8)、框那格；3-3 圖樣加 (1,9)、框兩格。
- 第 4 步：
  - 基本標示：範圍第 1 列、圖樣兩格、`emphasized: [2]`、`noteDigit: 2`、`dimOthers`、`technique: "pointing"`。
  - 各拍：第 2 拍加 `eliminated` (1,2) 的 2，其他拍只帶框。
- 第 5 步：標示照舊，只在兩拍加框。

### 練習框住題目講的宮或欄，不放點擊提示

- 四個練習的基本標示加 `framed`：第 9 宮、第 9 欄、第 8 宮、第 4 欄，和既有的範圍相同。
- 都不加 `tapHere`：要先推理才知道點哪一格（照 owner 2026-11-19 對唯一候選數的判斷）。
- 提示照舊，每個練習的最後一層都說出答案。

## Implementation Contract

**行為**
- 進宮區塊摒除，步驟導覽顯示 10 步。第 3、4 步各三拍（1/3、2/3、3/3），第 5 步兩拍。
- 每拍的範圍、圖樣、刪去的候選數、只看的數字、框、對話框指向，照上面 Design Source 的表。
- 第 4 步第 1 拍，範圍從第 3 宮換成第 1 列：第 3 宮不再上色，圖樣兩格保留。
- 第 6 到 9 步框住題目講的宮或欄，沒有點擊提示同心圓。點對、點錯、提示的行為不變。
- 動態效果關閉時，各拍照樣一拍一拍出現，沒有亮起效果（沿用現有行為）。
- WebKit、WebGL 失效時沒有新的分支：這個 change 只改課程資料，畫法沿用。
- 遊戲頁和解題演示不顯示課程，不受影響。

**資料形狀**
- 文字鍵在 `lessons.content.pointing.*` 底下，中英文都要：
  - 新增：`lookAtBoxBeat1`–`lookAtBoxBeat3`、`lineTakenBeat1`–`lineTakenBeat3`。
  - 移除：`lookAtBox`、`sameLineBeat1`、`sameLineBeat2`、`lineTaken`、`removeBeat1`。
  - 其他鍵不變。
- 英文照中文意思寫：
  - `lookAtBoxBeat1`：沿用舊 `lookAtBox` 的句子。
  - `lookAtBoxBeat2`：`One is in row 1, column 8.`
  - `lookAtBoxBeat3`：沿用舊 `sameLineBeat2` 的句子。
  - `lineTakenBeat1`：`A row holds only one 2. Box 3 has taken row 1's, so the other cells of row 1 can't be 2.`
  - `lineTakenBeat2`：`So row 1, column 2 loses its 2.`
  - `lineTakenBeat3`：`This is called pointing, one kind of locked candidates.`

**驗收**
- `lessonContent.test.ts`：
  - 分拍名單加入 `pointing.lookAtBox`、`pointing.lineTaken`、`pointing.notOneLine`；`MARKS_BEFORE_BEATS` 拿掉三條 pointing。
  - `FRAMED_STEPS` 加入這三步。
  - 用 `it.each` 依 Design Source 表，檢查每拍的範圍、圖樣、刪去、框。
  - 四個練習框住題目講的範圍，沒有 `tapHere`。
- 既有的檢查都要通過：
  - `verifyLessonStep`：第 4 步的刪去要是宮區塊摒除找得到的。
  - 「自己找只框題目講的範圍」。
  - 「練習靠提示解得開」。
- `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠。
- dev server 上走過宮區塊摒除一次（中英文、動態效果開與關），再 `npm run deploy:nas` 給 owner 試用。

**範圍**
- 範圍內：`POINTING` 的內容、它的中英文文字、相關測試、規格。
- 範圍外：其他課、`Lesson.ts` / `stepMarks.ts` 的機制、風格樣式、畫面元件。

## Risks / Trade-offs

- [文字鍵改名，舊鍵殘留]：「每個字都有兩種語言」的測試只檢查用到的鍵，抓不到沒用到的舊鍵。所以兩個翻譯檔都手動刪掉舊鍵，再用 `grep` 確認 `pointing` 底下沒有舊鍵殘留。
- [第 3 步第 1 拍的對話框指向 (2,8)，但那一拍沒有改變那格的樣子]：「對話框指在框裡」只要求指向的格子在框內。(2,8) 在第 3 宮框的正中，對話框也不會蓋住要看的第 1 列。
- [第 1 列整列的框壓在圖樣兩格的候選數上]：框的畫法沿用現有樣式；唯一候選數的整列框已經試用通過。

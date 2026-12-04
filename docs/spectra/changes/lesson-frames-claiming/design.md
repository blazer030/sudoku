## Context

lesson-frames（唯一候選數）和 lesson-frames-pointing（宮區塊摒除）定下了其他課要照的排法：
- 講到哪個範圍，就只有它變色。
- 範圍裡有好幾格要看，就框整個範圍；只有一格，就框那一格。
- 先講完結論，最後才講技巧的名字。
- 練習的題目說哪一列、欄、宮，就框它。
- 要先推理才知道點哪一格的練習，不放點擊提示。

owner 也決定一課一個 change。這一課是宮區塊摒除的鏡像：宮區塊摒除從一宮看到一條線，行列區塊摒除從一條線看到一宮。

現況（`CLAIMING`，src/domain/lessons/content/medium.ts）有 10 步：
- `lookAtLine`：整句，範圍是第 3 列，只看 5。
- `sameBox`：兩拍，圖樣一格一格加上 (3,1)、(3,3)。
- `boxTaken`：整句，範圍是第 1 宮，連名字一起講。
- `remove`：一拍，刪去 (2,3) 的 5，`technique: "claiming"`。
- `notOneBox`：兩拍，只看 2，圖樣 (3,3)、(3,7)。
- 四個練習（pick、remove 各兩個），最後是完成。

這些步驟都沒有 `framed`。`sameBox`、`remove`、`notOneBox` 列在測試的 `MARKS_BEFORE_BEATS` 裡（src/__tests__/domain/lessons/content/marksBeforeBeats.ts），要求分拍後最後一拍的盤面等於分拍前的標示。

分工：規劃與驗收在規劃 session，寫程式在開發 session（owner 2026-12-04 的安排）。tasks 第 3 組標明誰做。

## Design Source

- 來源：設計畫布「課程逐步分解」 https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1 的 `project/Claiming.dc.html` 第 1 版，2026-12-04 畫好，owner 同日定案。
- 本機快取：`.spectra/design-cache/lesson-frames-claiming/Claiming.dc.html`（gitignored，不 commit）。
- 畫布只決定這些：步驟、每拍的句子、範圍、圖樣、刪去的候選數、框、對話框指向、例題盤面。顏色、框、對話框的樣子沿用 App 九種風格現有的畫法，不從畫布取值。

| 畫面 | 句子（中文） | 範圍 | 圖樣 | 刪去 | 只看 | 框 | 對話框指向 |
| ---- | ------------ | ---- | ---- | ---- | ---- | -- | ---------- |
| 1-1 | 這次反過來，從一條線看起。第 6 列還沒有 5，候選數裡的 5 只出現在兩格。 | 第 6 列 | 無 | 無 | 5 | 第 6 列 | (6,2) |
| 1-2 | 一個在第 6 列第 1 欄。 | 第 6 列 | (6,1) | 無 | 5 | (6,1) | (6,1) |
| 1-3 | 另一個在第 6 列第 3 欄。兩格都在第 4 宮，所以第 6 列的 5 一定在第 4 宮。 | 第 6 列 | (6,1) (6,3) | 無 | 5 | (6,1)、(6,3)，各一個框 | (6,3) |
| 2-1 | 一宮只能有一個 5。第 4 宮的 5 被第 6 列占走了，這一宮其他格就不能是 5。 | 第 4 宮 | (6,1) (6,3) | 無 | 5 | 第 4 宮 | (6,2) |
| 2-2 | 所以第 5 列第 3 欄可以刪去 5。 | 第 4 宮 | 同上 | (5,3) 的 5 | 5 | (5,3) | (5,3) |
| 2-3 | 這叫行列區塊摒除，是區塊摒除法的另一種。 | 第 4 宮 | 同上 | 同上 | 5 | (6,1)、(6,3)，各一個框 | (6,3) |
| 3-1 | 要在同一宮裡才行。第 6 列的 2 有一格在第 4 宮。 | 第 6 列 | (6,3) | 無 | 2 | (6,3) | (6,3) |
| 3-2 | 另一格在第 6 宮。分在兩宮，哪一宮都不確定，所以什麼都不能刪。 | 第 6 列 | (6,3) (6,7) | 無 | 2 | (6,7) | (6,7) |
| 4 | 看第 7 列。這一列的 5 只剩兩格能放。點出這兩格。（不變） | 第 7 列 | — | — | — | 第 7 列（不放點擊提示） | — |
| 5 | 第 7 列的 5 一定在第 9 宮。第 9 宮其他格…（不變） | 第 9 宮 | (7,7) (7,9) | — | — | 第 9 宮 | — |
| 6 | 第 9 欄有個數字都落在同一宮裡。點出這些格子。（不變） | 第 9 欄 | — | — | — | 第 9 欄 | — |
| 7 | 第 6 宮其他格，哪一格能刪掉 3？點它。（不變） | 第 6 宮 | (4,9) (5,9) | — | — | 第 6 宮 | — |
| 8 | 一列或一欄裡某個數字都落在同一宮…（不變） | — | — | — | — | — | — |

- 座標都是「列, 欄」，從 1 數起。
- 「只看」指 `noteDigit`：其他候選數變淡，圖樣格裡的這個數字會強調（`emphasized`）。
- 第 1 到 3 步都有 `dimOthers`。
- 畫布上的對話框位置是照 `coachPlacement.ts` 的規則推算的示意（390 寬），不是要照抄的數值；實際位置由 App 的規則決定，驗收看「不蓋住這一拍的圖樣格和刪去的格子」。

## Goals / Non-Goals

**Goals:**

- 行列區塊摒除照畫布排：第 1、2 步的說明欄各累積三句，每拍框住這一拍講的地方。
- 結論講完才講名字，和唯一候選數、宮區塊摒除一致。
- 例題移到盤面中間，每一拍的對話框都不蓋住要看的格子。
- 四個練習框住題目講的列、欄、宮。

**Non-Goals:**

- 其他課。
- 框、對話框、亮起效果的外觀；對話框上下左右的擺放規則。
- 課程資料型別和課程畫面的程式：這次只動課程內容、文字和測試。
- 練習的盤面、題目、提示。
- 遊戲的提示模式、解題演示、遊戲回顧：它們沒有分拍，不受影響。

## Decisions

### 行列區塊摒除和唯一候選數、隱藏唯一數、宮區塊摒除一樣，算 owner 重排過的課

做法：
- `MARKS_BEFORE_BEATS` 拿掉 `claiming.sameBox`、`claiming.remove`、`claiming.notOneBox`。
- 分拍名單測試另列 `claiming.lookAtLine`、`claiming.boxTaken`、`claiming.notOneBox`。
- 這三步也加進 `FRAMED_STEPS`，讓「每拍都有框、對話框指在框裡」的測試涵蓋到。

原因：例題換了列和宮，第 2 步三拍都只看 5（舊的 `remove` 步驟沒有 `noteDigit`），所以最後一拍的盤面不再等於分拍前的標示。這是畫布刻意改的，三步的盤面改由新需求的表格把關。

### 例題盤面上三列和中三列對調

做法：`CLAIMING_SHOW_BOARD` 改成 `831526947726419538954378621369201870100607390070893016010982760607135080200764150`（原本的第 4 到 6 列移到最上面，第 1 到 3 列移到中間，第 7 到 9 列不動）。`CLAIMING_SHOW_PATTERN` 變成 (6,1)、(6,3)，刪去變成 (5,3) 的 5。

原因：原本的圖樣在第 3 列、要刪的格子在第 2 列。`coachPlacement.ts` 的規則是上面放不下就放下面，第 2 列的格子上面放不下，對話框只能在下面，會蓋住正下方的圖樣格 (3,3)。移到第 4 到 6 列後，對話框上下都放得下，規則會選蓋住較少的那一邊。

已確認（2026-12-04 用 `TECHNIQUES.claiming().find` 在新盤面上實測）：
- 找到的圖樣是 (6,1)、(6,3)，刪去只有 (5,3) 的 5，和課程要寫的一樣。
- 第 6 列的 5 只在 (6,1)、(6,3)；第 4 宮的 5 在 (5,3)、(6,1)、(6,3)；第 6 列的 2 在 (6,3)、(6,7)。
- 整列對調是數獨的對稱變換，唯一解不變；`verifyLesson` 的測試會再檢查一次。

推算（未在 App 實測，task 3.2 驗收）：390 寬、中文時，八拍的對話框依序在上、上、上、下、上、下、上、上，只有 2-2 會蓋到第 4 宮最上面一列的題目數字（3、6、9，這一拍不看它們）。

考慮過的做法：
- 盤面不動：不選。2-2 的對話框會蓋住圖樣格 (3,3)，剛講完「第 1 宮的 5 被第 3 列占走」就看不到其中一格。
- 只把第 1、3 列對調（圖樣在第 1 列）：不選。講名字那一拍（2-3）的對話框會蓋住剛刪去的格子。
- 改對話框的擺放規則：不選。那是所有課共用的規則，這次不動。

### 步驟的基本標示放整步共用的，拍只加這一拍新的

- 第 1 步 `lookAtLine`：
  - 基本標示：範圍第 6 列、`noteDigit: 5`、`emphasized: [5]`、`dimOthers`。
  - 各拍：1-1 框第 6 列；1-2 圖樣加 (6,1)、框那格；1-3 圖樣加 (6,3)、框 (6,1) 和 (6,3)。
- 第 2 步 `boxTaken`：
  - 基本標示：範圍第 4 宮、圖樣兩格、`emphasized: [5]`、`noteDigit: 5`、`dimOthers`、`technique: "claiming"`。
  - 各拍：2-1 框第 4 宮；2-2 加 `eliminated` (5,3) 的 5、框那格；2-3 框 (6,1) 和 (6,3)。
- 第 3 步 `notOneBox`：基本標示照舊（換成第 6 列），兩拍各加框。

範圍從第 6 列換成第 4 宮是換步驟時發生的，所以不需要「一拍換掉範圍」的寫法。

### 不相連的兩格各畫一個框

1-3 和 2-3 框的是 (6,1) 和 (6,3)，中間隔著題目的 7。`framed` 照樣只列這兩格；`frameRuns` 本來就把相連的格子畫成一個框、不相連的各畫一個，不用改程式。

考慮過的做法：
- 把 (6,2) 也框進去，畫成一個框：不選。那一格是題目的 7，這一拍沒有講它；owner 的規則是「一拍只標它在講的地方」。

### 練習框住題目講的列、欄、宮，不放點擊提示

- 四個練習的基本標示加 `framed`：第 7 列、第 9 宮、第 9 欄、第 6 宮，和既有的範圍相同。
- 都不加 `tapHere`：要先推理才知道點哪一格（照 owner 2026-11-19 對唯一候選數的判斷）。
- 提示照舊，每個練習的最後一層都說出答案。

## Implementation Contract

**行為**
- 進行列區塊摒除，步驟導覽顯示 8 步。第 1、2 步各三拍（1/3、2/3、3/3），第 3 步兩拍。
- 每拍的範圍、圖樣、刪去的候選數、只看的數字、框、對話框指向，照上面 Design Source 的表。
- 第 1、2 步的說明欄一句一句累積；換到第 2 步時從第 2 步的第一句重新開始。
- 換到第 2 步第 1 拍時，第 6 列不再上色，第 4 宮上色並整個框住，圖樣兩格保留。
- 1-3 和 2-3 畫兩個框（第 6 列第 1 欄、第 3 欄各一個），兩個都播亮起效果。
- 每一拍的對話框都不蓋住這一拍的圖樣格和刪去的格子（390 與 320 寬、中英文）。
- 第 4 到 7 步框住題目講的列、欄、宮，沒有點擊提示同心圓。點對、點錯、提示的行為不變。
- 動態效果關閉時，各拍照樣一拍一拍出現，沒有亮起效果（沿用現有行為）。
- WebKit、Firefox、WebGL 失效時沒有新的分支：這次只改課程內容，畫法都是現有的。
- 遊戲頁和解題演示不顯示課程，不受影響。

**資料形狀**
- 文字鍵在 `lessons.content.claiming.*` 底下，中英文都要：
  - 新增：`lookAtLineBeat1`–`lookAtLineBeat3`、`boxTakenBeat1`–`boxTakenBeat3`。
  - 移除：`lookAtLine`、`sameBoxBeat1`、`sameBoxBeat2`、`boxTaken`、`removeBeat1`。
  - 改句子：`notOneBoxBeat1`、`notOneBoxBeat2`（列和宮的號碼；第二拍加「分在兩宮」）。
  - 其他鍵不變。
- 中文句子照 Design Source 的表。
- 英文照中文意思寫：
  - `lookAtLineBeat1`：`Now the other way round, starting from a line. Row 6 has no 5 yet, and only two cells still have 5 as a candidate.`
  - `lookAtLineBeat2`：`One is in row 6, column 1.`
  - `lookAtLineBeat3`：`The other is in row 6, column 3. Both are in box 4, so row 6's 5 will be in box 4.`
  - `boxTakenBeat1`：`A box holds only one 5. Row 6 has taken box 4's, so the other cells of box 4 can't be 5.`
  - `boxTakenBeat2`：`So row 5, column 3 loses its 5.`
  - `boxTakenBeat3`：`This is called claiming, the other kind of locked candidates.`
  - `notOneBoxBeat1`：`This only works in one box. One of row 6's 2s is in box 4.`
  - `notOneBoxBeat2`：`The other is in box 6. Two boxes: neither is taken, so nothing can be removed.`
- 型別不變：三步都是一般的講解步驟，`beat()` 帶 `framed`。

**驗收**
- `lessonContent.test.ts`：
  - 分拍名單加入 `claiming.lookAtLine`、`claiming.boxTaken`、`claiming.notOneBox`；`MARKS_BEFORE_BEATS` 拿掉三條 claiming。
  - `FRAMED_STEPS` 加入這三步。
  - 用 `it.each` 依 Design Source 表，檢查八拍的範圍、圖樣、刪去、框。
  - 三步每一拍只看的數字（5、5、2）。
  - 四個練習框住題目講的範圍，沒有 `tapHere`；第一個練習不標出要找的兩格。
  - 步驟順序是 `lookAtLine`、`boxTaken`、`notOneBox`、pick follow、remove follow、pick alone、remove alone、done。
- 既有的檢查都要通過：
  - `verifyLessonStep`：`boxTaken` 的刪去要是行列區塊摒除在新盤面上找得到的，盤面只有一個解。
  - 反例測試「should show a row whose candidates for a digit lie in more than one box」。
  - 「自己找只框題目講的範圍」、「練習靠提示解得開」。
- 用 `grep` 確認兩個翻譯檔的 `claiming` 底下沒有舊鍵。
- `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠。
- 瀏覽器走查（規劃 session）：中英文、動態效果開與關、390 與 320 寬；九種風格各看一次 1-3 的兩個框；Chromium、WebKit、Firefox 各走一次講解三步。

**範圍**
- 範圍內：`CLAIMING` 的內容與例題盤面、它的中英文文字、相關測試、規格。
- 範圍外：其他課、課程畫面與型別、風格樣式、對話框擺放規則、練習的盤面與提示。

## Risks / Trade-offs

- [對話框位置是推算的]：畫布上的位置照規則算出來，沒在 App 實測。英文句子較長、320 寬時對話框較高，可能換邊。task 3.2 在瀏覽器逐拍看；如果有哪一拍蓋住圖樣格或刪去的格子，回到規劃 session 決定（改指向的格子或回畫布調整），不在開發時自行改規則。
- [2-2 的對話框蓋住第 4 宮最上面一列]：那一列是題目的 3、6、9，這一拍講的是 (5,3) 和它下面的圖樣格，都看得到。
- [一拍兩個框第一次出現在這一課]：`frameRuns` 已經支援，但九種風格的亮起效果同時播兩個還沒看過，task 3.2 逐風格看。
- [文字鍵改名，舊鍵殘留]：「每個字都有兩種語言」的測試只檢查用到的鍵，抓不到沒用到的舊鍵。兩個翻譯檔都手動刪掉舊鍵，再用 `grep` 確認。
- [1-1、2-1 的對話框指向 (6,2)，那一拍沒有改變那格的樣子]：「對話框指在框裡」只要求指向的格子在框內。(6,2) 在兩個圖樣格中間，也在第 4 宮框的底邊中間。
- [例題的列和宮同號]：反例那一步會同時出現「第 6 列」和「第 6 宮」。原本的例題也有「第 3 列」和「第 3 宮」，owner 試用時沒有提過，這次不處理。

## Context

lesson-frames（唯一候選數）、lesson-frames-pointing（宮區塊摒除）、lesson-frames-claiming（行列區塊摒除）定下了其他課要照的排法：
- 講到哪個範圍，就只有它變色。
- 範圍裡有好幾格要看，就框整個範圍；只有一格，就框那一格。相連的格子一個框，不相連的各畫一個框。
- 先講完結論，最後才講技巧的名字；加一步「不是就不行」的反例。
- 練習的題目說哪一列、欄、宮，就框它。
- 要先推理才知道點哪一格的練習，不放點擊提示。

owner 決定一課一個 change。這一課是 lesson-panel-redesign（2026-12-08 封存）之後第一個重排的課：每一句都在對話框裡，沒有說明欄，所以不再有「句子在說明欄累積」這件事。

現況（`NAKED_PAIR`，src/domain/lessons/content/medium.ts）有 9 步：
- `sameTwo`：兩拍，圖樣一格一格加上 (9,2)、(9,8)。
- `oneEach`：整句。
- `othersCannot`：整句，範圍第 9 列。
- `remove`：一拍，刪去 (9,7) 的 5，`technique: "nakedPair"`。
- 四個練習（pick、remove 各兩個），最後是完成。

這些步驟都沒有 `framed`。`sameTwo`、`remove` 列在測試的 `MARKS_BEFORE_BEATS` 裡（src/__tests__/domain/lessons/content/marksBeforeBeats.ts），要求分拍後最後一拍的盤面等於分拍前的標示。

分工：規劃與驗收在規劃 session，寫程式在開發 session。tasks 第 3 組標明誰做。

## Design Source

- 來源：設計畫布「課程逐步分解」 https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1 的 `NakedPair.dc.html` 第 2 版（畫布版本 1797943887-9aa2），2026-12-22 畫好，owner 同日定案。
- 本機快取：`.spectra/design-cache/lesson-frames-naked-pair/NakedPair.dc.html`（gitignored，不 commit）。
- 畫布上的圖是設計 session 把 develop 6b4e5a23 複製一份、照這份排法改完後實拍的（390×844、minimal、中文、動態關閉），所以對話框位置和框就是 App 規則算出來的樣子。
- 畫布只決定這些：步驟、每拍的句子、範圍、圖樣、刪去的候選數、強調的數字、框、對話框指向。顏色、框、對話框、底部列的樣子沿用 App 九種風格現有的畫法，不從畫布取值。

| 畫面 | 句子（中文） | 範圍 | 圖樣 | 刪去 | 強調的數字 | 框 | 對話框指向 |
| ---- | ------------ | ---- | ---- | ---- | ---------- | -- | ---------- |
| 1-1 | 看第 9 列。有兩格的候選數一模一樣。 | 第 9 列 | 無 | 無 | 5、6 | 第 9 列 | (9,5) |
| 1-2 | 第 9 列第 2 欄只有 5 和 6。 | 第 9 列 | (9,2) | 無 | 5、6 | (9,2) | (9,2) |
| 1-3 | 第 9 列第 8 欄也只有 5 和 6。兩格、兩個數字，所以一定一格是 5、一格是 6，只是還不知道誰是誰。 | 第 9 列 | (9,2) (9,8) | 無 | 5、6 | (9,2)、(9,8)，各一個框 | (9,8) |
| 2-1 | 5 和 6 被這兩格占走了，第 9 列其他格就不能是 5 或 6。 | 第 9 列 | (9,2) (9,8) | 無 | 5、6 | 第 9 列 | (9,5) |
| 2-2 | 所以第 9 列第 7 欄可以刪去 5。 | 第 9 列 | 同上 | (9,7) 的 5 | 5、6 | (9,7) | (9,7) |
| 2-3 | 這兩格叫顯性數對。 | 第 9 列 | 同上 | 同上 | 5、6 | (9,2)、(9,8)，各一個框 | (9,8) |
| 3-1 | 兩格的候選數要一模一樣才行。第 1 列第 7 欄是 5 和 7。 | 第 1 列 | (1,7) | 無 | 5、6、7 | (1,7) | (1,7) |
| 3-2 | 第 1 列第 9 欄是 6 和 7。不一樣，就不是數對，什麼都不能刪。 | 第 1 列 | (1,7) (1,9) | 無 | 5、6、7 | (1,9) | (1,9) |
| 4-1 | 數對不一定在列裡。第 4 欄這兩格都只有 1 和 7，也是一組顯性數對；這一欄沒有別的空格，這次沒有要刪的。 | 第 4 欄 | (8,4) (9,4) | 無 | 1、7 | (8,4)、(9,4)，相連一個框 | (8,4) |
| 4-2 | 在同一宮也算。第 1 宮這兩格不同列也不同欄，但都只有 2 和 5，也是一組顯性數對。 | 第 1 宮 | (8,4) (9,4) (1,2) (3,1) | 無 | 1、2、5、7 | (1,2)、(3,1)，各一個框 | (3,1) |
| 5 | 第 8 欄有兩格的候選數一模一樣。點出這兩格。（不變） | 第 8 欄 | — | — | 1、7 | 第 8 欄（不放點擊提示） | — |
| 6 | 第 8 欄其他格，哪一格能刪掉候選數？點它。（不變） | 第 8 欄 | (1,8) (8,8) | — | 1、7 | 第 8 欄 | — |
| 7 | 第 2 宮有一組顯性數對。點出這兩格。（不變） | 第 2 宮 | — | — | 2、5 | 第 2 宮 | — |
| 8 | 第 2 宮其他格，哪一格能刪掉候選數？點它。（不變） | 第 2 宮 | (2,6) (3,6) | — | 2、5 | 第 2 宮 | — |
| 9 | 同一列、欄或宮裡，兩格只能是同樣兩個數字…（不變） | — | — | — | — | — | — |

- 座標都是「列, 欄」，從 1 數起。
- 「強調的數字」是 `emphasized`：圖樣格裡的這些候選數會強調。
- 第 1 到 4 步都有 `dimOthers`。
- 4-1 是這一課最長的對話框（中文四行）。
- 設計 session 量到的（390×844 與 375×667、中英文，minimal）：十拍的對話框都沒有蓋到任何框；第 1、2 步六拍都在第 9 列上方，蓋到的是第 6 到 8 列（這幾拍那些格子是淡的）；第 3 步在第 1 列下方。規劃 session 沒有重量，task 3.2 走查時確認。

## Goals / Non-Goals

**Goals:**

- 顯性數對照畫布排：每拍框住這一拍講的地方。
- 結論講完才講名字，和唯一候選數、宮區塊摒除、行列區塊摒除一致。
- 講解裡就講到「候選數不一樣不是數對」和「欄、宮也算」，練習才出現欄和宮時玩家已經聽過。
- 四個練習框住題目講的欄或宮。

**Non-Goals:**

- 其他課。
- 框、對話框、底部列、亮起效果的外觀；對話框上下左右的擺放規則。
- 課程資料型別和課程畫面的程式：這次只動課程內容、文字和測試。
- 練習的盤面、題目、提示。
- 遊戲的提示模式、解題演示、遊戲回顧：它們沒有分拍，不顯示課程，不受影響；這次沒有遊戲頁和解題演示共用的畫面要動。

## Decisions

### 顯性數對和前面四課一樣，算 owner 重排過的課

做法：
- `MARKS_BEFORE_BEATS` 拿掉 `nakedPair.sameTwo`、`nakedPair.remove`。
- 分拍名單測試另列 `nakedPair.lookAtRow`、`nakedPair.taken`、`nakedPair.notSame`、`nakedPair.anyHouse`。
- 這四步也加進 `FRAMED_STEPS`，讓「每拍都有框、對話框指在框裡」的測試涵蓋到。

原因：步驟重新切過，最後一拍的盤面不再對應分拍前的某一步。四步的盤面改由新需求的表格把關。

### 例題盤面不換，第 9 列的數對留在最下面

`NAKED_PAIR_SHOW_BOARD`、`NAKED_PAIR_SHOW_PATTERN` 不動。

原因：對話框只能站在盤面內，第 9 列下面放不下，所以六拍都放上方、尾巴往下指；設計 session 實拍量過，四種尺寸語言都沒有蓋到第 9 列和任何框。對調列要改所有講解句的座標，換來的只是對話框能放下方。

考慮過的做法：
- 像行列區塊摒除那樣把下三列和中三列對調：不選，理由如上。

### 反例和「欄、宮也算」用同一個例題盤面上現成的格子

- 反例 `notSame`：第 1 列的 (1,7) 是 5 7、(1,9) 是 6 7，都是兩個候選數但不一樣。
- `anyHouse`：第 4 欄的 (8,4)、(9,4) 都是 1 7（這一欄沒有別的空格）；第 1 宮的 (1,2)、(3,1) 都是 2 5，不同列也不同欄（這一宮沒有別的空格）。兩組都沒有可以刪的，4-1 的句子直接說出來。

原因：不用新增盤面，玩家也不用重新認一個盤面。

考慮過的做法：
- 反例用 (8,7)、(9,7)（都是 1 5 7，三個數字兩格）：不選。(9,7) 是上一步剛刪去 5 的那一格，每一步的盤面是獨立的，那一格會變回 1 5 7，容易讓人困惑。

### 步驟的基本標示放整步共用的，拍只加這一拍新的

- 第 1 步 `lookAtRow`：
  - 基本標示：範圍第 9 列、`emphasized: [5, 6]`、`dimOthers`。
  - 各拍：1-1 框第 9 列；1-2 圖樣加 (9,2)、框那格；1-3 圖樣加 (9,8)、框 (9,2) 和 (9,8)。
- 第 2 步 `taken`：
  - 基本標示：範圍第 9 列、圖樣兩格、`emphasized: [5, 6]`、`dimOthers`、`technique: "nakedPair"`。
  - 各拍：2-1 框第 9 列；2-2 加 `eliminated` (9,7) 的 5、框那格；2-3 框 (9,2) 和 (9,8)。
- 第 3 步 `notSame`：
  - 基本標示：範圍第 1 列、`emphasized: [5, 6, 7]`、`dimOthers`。
  - 各拍：3-1 圖樣加 (1,7)、框那格；3-2 圖樣加 (1,9)、只框 (1,9)。
- 第 4 步 `anyHouse`：
  - 基本標示：只有 `dimOthers`，沒有範圍。
  - 4-1：這一拍的 `range` 是第 4 欄（`LessonBeat.range`，從這一拍起換掉範圍），圖樣加 (8,4)、(9,4)，`emphasized` 加 1、7，框這兩格。
  - 4-2：這一拍的 `range` 是第 1 宮，圖樣加 (1,2)、(3,1)，`emphasized` 加 2、5，框這兩格。
  - 圖樣和強調的數字是一拍一拍累加的，所以 4-2 時第 4 欄那組還留著數對的底色；owner 定案的畫面就是這樣。

範圍在同一步裡從第 4 欄換成第 1 宮，用的是 `LessonBeat` 已有的 `range` 欄位（「The range from this beat on, in place of the one before it」），不用改型別。`beat()` 輔助函式不帶 `range`，寫成 `{ ...beat(…), range: columnOf(4) }`，或在 src/domain/lessons/content/helpers.ts 的 `beat()` 加一個可省略的參數，由開發 session 選一種；選後者屬結構性變更，單獨 commit。

### 練習框住題目講的欄、宮，不放點擊提示

- 四個練習的基本標示加 `framed`：第 8 欄、第 8 欄、第 2 宮、第 2 宮，和既有的範圍相同。
- 都不加 `tapHere`：要先推理才知道點哪一格（照 owner 2026-11-19 對唯一候選數的判斷）。
- 提示照舊，每個練習的最後一層都說出答案。
- 跟著做盤面上 (1,8)、(1,9) 同一列也都是 1 7；題目只問第 8 欄，第 8 欄以外的候選數是淡的，點到 (1,9) 時答錯的句子會把人帶回第 8 欄。維持不改。

## Implementation Contract

**行為**
- 進顯性數對，底部列的進度條是 9 段。第 1、2 步各三拍，第 3、4 步各兩拍。
- 每拍的句子、範圍、圖樣、刪去的候選數、強調的數字、框、對話框指向，照上面 Design Source 的表。
- 1-3、2-3、4-2 畫兩個框，4-1 畫一個框（兩格相連）；每個框都播亮起效果。
- 3-2 的主按鈕是「下一步」，4-2 的主按鈕是「換你試試」。
- 4-1 換到 4-2 時，第 4 欄不再上色、第 1 宮上色；第 4 欄的兩格仍是圖樣的底色。
- 每一拍的對話框都不蓋住這一拍的框（390×844 與 375×667、中英文）。
- 第 5 到 8 步框住題目講的欄或宮，沒有點擊提示同心圓。點對、點錯、提示的行為不變。
- 動態效果關閉時，各拍照樣一拍一拍出現，沒有亮起效果（沿用現有行為）。
- WebKit、Firefox、WebGL 失效時沒有新的分支：這次只改課程內容，畫法都是現有的。

**資料形狀**
- 文字鍵在 `lessons.content.nakedPair.*` 底下，中英文都要：
  - 新增：`lookAtRowBeat1`–`lookAtRowBeat3`、`takenBeat1`–`takenBeat3`、`notSameBeat1`、`notSameBeat2`、`anyHouseBeat1`、`anyHouseBeat2`。
  - 移除：`sameTwoBeat1`、`sameTwoBeat2`、`oneEach`、`othersCannot`、`removeBeat1`。
  - 其他鍵（練習的題目、答錯、提示、答對、`takeaway`）不變。
- 中文句子照 Design Source 的表，一字不改。
- 英文照中文意思寫：
  - `lookAtRowBeat1`：`Look at row 9. Two of its cells have exactly the same candidates.`
  - `lookAtRowBeat2`：`Row 9, column 2 has only 5 and 6.`
  - `lookAtRowBeat3`：`Row 9, column 8 has only 5 and 6 too. Two cells, two digits: one is 5 and the other is 6. We just don't know which is which yet.`
  - `takenBeat1`：`These two cells take the 5 and the 6, so no other cell in row 9 can be 5 or 6.`
  - `takenBeat2`：`So row 9, column 7 loses its 5.`
  - `takenBeat3`：`These two cells are called a naked pair.`
  - `notSameBeat1`：`The two cells need exactly the same candidates. Row 1, column 7 has 5 and 7.`
  - `notSameBeat2`：`Row 1, column 9 has 6 and 7. They aren't the same, so this is no pair, and nothing can be removed.`
  - `anyHouseBeat1`：`A pair doesn't have to be in a row. These two cells in column 4 both have only 1 and 7: a naked pair too. The column has no other empty cell, so there is nothing to remove this time.`
  - `anyHouseBeat2`：`A box counts too. These two cells in box 1 share no row or column, but both have only 2 and 5: another naked pair.`
- 型別不變：四步都是一般的講解步驟，`beat()` 帶 `framed`；`anyHouse` 的兩拍另帶 `range`。

**驗收**
- `lessonContent.test.ts`：
  - 分拍名單加入 `nakedPair.lookAtRow`、`taken`、`notSame`、`anyHouse`；`MARKS_BEFORE_BEATS` 拿掉兩條 nakedPair。
  - `FRAMED_STEPS` 加入這四步。
  - 用 `it.each` 依 Design Source 表，檢查十拍的範圍、圖樣、刪去、框、對話框指向。
  - `taken` 帶 `technique: "nakedPair"`。
  - 反例：`notSame` 標的兩格在例題盤面上各有兩個候選數，而且不一樣。
  - `anyHouse`：(8,4)、(9,4) 的候選數都是 1、7 且同欄；(1,2)、(3,1) 的候選數都是 2、5，同宮、不同列、不同欄。
  - 四個練習框住題目講的範圍，沒有 `tapHere`；第一個練習不標出要找的兩格。
  - 步驟順序是 `lookAtRow`、`taken`、`notSame`、`anyHouse`、pick follow、remove follow、pick alone、remove alone、done。
- 既有的檢查都要通過：`verifyLessonStep`（`taken` 的刪去要是顯性數對在例題盤面上找得到的）、「自己找只框題目講的範圍」、「練習靠提示解得開」、每個字都有兩種語言。
- 用 `grep` 確認兩個翻譯檔的 `nakedPair` 底下沒有舊鍵。
- `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠。
- 瀏覽器走查（規劃 session）：見 tasks 3.2。

**範圍**
- 範圍內：`NAKED_PAIR` 的講解步驟與練習的框、它的中英文文字、相關測試、規格。
- 範圍外：其他課、課程畫面與型別、風格樣式、對話框擺放規則、練習的盤面與提示、例題盤面。

## Risks / Trade-offs

- [對話框位置只在 minimal 量過]：設計 session 實拍的是 minimal。其他風格的對話框邊框和字體不同，高度可能差一點。task 3.2 九種風格各看 1-3 和 4-1；有哪一拍蓋住框，回到規劃 session 決定，不在開發時自行改規則。
- [4-1 的句子四行]：是這一課最高的對話框，375×667 英文更高。走查時量它離框和盤面邊緣的距離。
- [4-2 留著第 4 欄那組的底色]：圖樣累加的結果，owner 看過畫面後定案。之後想讓它淡掉要另外決定做法。
- [文字鍵改名，舊鍵殘留]：「每個字都有兩種語言」的測試只檢查用到的鍵，抓不到沒用到的舊鍵。兩個翻譯檔都手動刪掉舊鍵，再用 `grep` 確認。
- [(1,9) 和 (8,9) 在第 9 欄其實是一組 6 7 的數對]：3-2 說的是 (1,7) 和 (1,9) 不是數對，句子沒錯；那一拍第 9 欄是淡的。不處理。
- [1-1、2-1 的對話框指向 (9,5)，那一拍沒有改變那格的樣子]：「對話框指在框裡」只要求指向的格子在框內，(9,5) 在整列框的正中間。

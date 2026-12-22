## Context

唯一候選數、宮區塊摒除、行列區塊摒除、顯性數對、隱性數對五課已經定下其他課要照的排法：
- 一拍只標它在講的地方。看整個範圍就框範圍，看其中幾格就框那幾格；相連的格子一個框，不相連的各畫一個框。
- 先講完結論，最後才講技巧的名字；加一步「不是就不行」的反例。
- 要先推理才知道點哪一格的練習，不放點擊提示。

owner 決定一課一個 change。每一句都在對話框裡（lesson-panel-redesign，2026-12-08 封存）。

現況（`NAKED_SUBSET`，src/domain/lessons/content/medium.ts）有 11 步：
- `threeCells`：三拍，一拍標一格。
- `threeDigits`、`othersCannot`：整句。
- `remove`：一拍，刪去 (1,7) 的 1，`technique: "nakedTriple"`。
- `quad`：兩拍；`quadRemove`：一拍，刪去 (4,9) 的 9，`technique: "nakedQuad"`。
- 四個練習（pick、remove 各兩個），最後是完成。

這些步驟都沒有 `framed`。`nakedSubset.threeCells`、`nakedSubset.remove`、`nakedSubset.quad`、`nakedSubset.quadRemove` 列在測試的 `MARKS_BEFORE_BEATS` 裡（src/__tests__/domain/lessons/content/marksBeforeBeats.ts），要求分拍後最後一拍的盤面等於分拍前的標示。

分工：規劃與驗收在規劃 session，寫程式在開發 session。tasks 第 3 組標明誰做。

## Design Source

- 來源：設計畫布「課程逐步分解」 https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1 的 `NakedSubset.dc.html` 第 2 版（畫布版本 1797968159-5b7e），2026-12-23 定案。
- 本機快取（gitignored，不 commit）在 `.spectra/design-cache/lesson-frames-naked-subset/`：`NakedSubset.dc.html`（畫板）、`copy-v2.json`（中英文句子）、`naked-subset-v2.diff`（設計 session 拍圖用的草稿，供參考；以這份 design 為準）。
- 畫布上的圖是設計 session 把 develop a6a0b82a 複製一份、照這份排法改完後實拍的（390×844、minimal、中文、動態關閉）。
- 畫布只決定這些：步驟、每拍的句子、範圍、圖樣、刪去的候選數、強調的數字、框、對話框指向。顏色、框、對話框、底部列的樣子沿用 App 九種風格現有的畫法，不從畫布取值。

| 畫面 | 句子（中文） | 圖樣 | 刪去 | 框 | 對話框指向 |
| ---- | ------------ | ---- | ---- | -- | ---------- |
| 1-1 | 這次一次看三格。第 1 列有三格，候選數合起來只有三個數字。 | 無 | 無 | 第 1 列 | (1,5) |
| 1-2 | 第 3 欄只有 7 和 8，第 4 欄只有 1 和 8。 | (1,3) (1,4) | 無 | (1,3)、(1,4)，相連一個框 | (1,3) |
| 1-3 | 再加上第 9 欄的 1 和 7，三格合起來只有 1、7、8。 | (1,3) (1,4) (1,9) | 無 | (1,3)(1,4) 一個框、(1,9) 一個框 | (1,9) |
| 1-4 | 不必每格都有全部三個。三格、三個數字，所以一定全部用掉，只是還不知道誰是誰。 | 同上 | 無 | 同上 | (1,4) |
| 2-1 | 1、7、8 被這三格占走了，第 1 列其他格就不能是這三個數字。 | 同上 | 無 | 第 1 列 | (1,5) |
| 2-2 | 所以第 1 列第 7 欄可以刪去 1。 | 同上 | (1,7) 的 1 | (1,7) | (1,7) |
| 2-3 | 這三格叫顯性三數組。 | 同上 | 同上 | (1,3)(1,4) 一個框、(1,9) 一個框 | (1,4) |
| 3-1 | 三格合起來要剛好三個數字才行。看第 2 列這三格。 | 無 | 無 | (2,6)、(2,7)、(2,8)，相連一個框 | (2,7) |
| 3-2 | 合起來有 1、7、8、9 四個數字。三格放不完四個數字，就不是三數組，什麼都不能刪。 | 無 | 無 | 同上 | (2,7) |
| 4-1 | 三格放不下四個數字，但四格放得下。換一個盤面，先看第 4 列的第 1、2、3 欄。 | (4,1) (4,2) (4,3) | 無 | (4,1)、(4,2)、(4,3)，相連一個框 | (4,2) |
| 4-2 | 再加上第 6 欄，四格合起來只有 6、7、8、9。 | (4,1) (4,2) (4,3) (4,6) | 無 | (4,1)(4,2)(4,3) 一個框、(4,6) 一個框 | (4,6) |
| 4-3 | 四個數字被這四格占走，所以第 4 列第 9 欄可以刪去 9。 | 同上 | (4,9) 的 9 | (4,9) | (4,9) |
| 4-4 | 這四格叫顯性四數組。 | 同上 | 同上 | (4,1)(4,2)(4,3) 一個框、(4,6) 一個框 | (4,2) |

- 第 1、2 步的範圍是第 1 列，強調 1、7、8；第 3 步的範圍是第 2 列，不強調任何數字；第 4 步的範圍是第 4 列，強調 6、7、8、9。四步都有 `dimOthers`。
- 第 1 到 3 步用 `NAKED_TRIPLE_SHOW_BOARD`，第 4 步用 `NAKED_QUAD_SHOW_BOARD`。

| 練習 | 題目（中文） | 範圍 | 圖樣 | 框 |
| ---- | ------------ | ---- | ---- | -- |
| 5 跟著做・點格 | 欄裡也找得到顯性三數組。第 1 欄有三格，候選數合起來只有 3、4、9。點出這三格。（前面加一句） | 第 1 欄 | — | 第 1 欄 |
| 6 跟著做・刪候選數 | 這三格占走了 3、4、9。第 1 欄其他格，哪一格能刪掉候選數？點它。（不變） | 第 1 欄 | (1,1) (2,1) (8,1) | 第 1 欄 |
| 7 自己找・點格 | 宮裡也一樣。第 9 宮有一組顯性三數組。點出這三格。（前面加一句） | 第 9 宮 | — | 第 9 宮 |
| 8 自己找・刪候選數 | 第 9 宮其他格，哪一格能刪掉候選數？點它。（不變） | 第 9 宮 | (7,8) (8,8) (9,8) | 第 9 宮 |

- 座標都是「列, 欄」，從 1 數起。
- 「強調」是 `emphasized`：圖樣格裡的這些候選數會強調。
- 量測（390×844 與 375×667、中英文，minimal，各 41 個畫面；設計 session 量，規劃 session 用同一份量測資料重算過）：沒有一張的對話框蓋到框；對話框離底部列最近 12px。其他風格沒有量，task 3.2 走查時確認。

## Goals / Non-Goals

**Goals:**

- 顯性三數組與四數組照畫布排：每拍框住這一拍講的地方，結論講完才講名字。
- 講解裡就講到什麼情況不是三數組，並從它帶到四數組。
- 換盤面時說一聲；第一次出現欄、宮的題目先說一句欄、宮也有。
- 四個練習都有框，不擋住玩家要看的格子。

**Non-Goals:**

- 其他課。
- 框、對話框、底部列、亮起效果的外觀；對話框的擺放規則。
- 課程畫面的程式；標示疊加的行為。
- 練習的盤面、提示、答對答錯的句子；四數組的練習。
- 遊戲的提示模式、解題演示、遊戲回顧：它們不顯示課程，不受影響；這次沒有遊戲頁和解題演示共用的畫面要動。

## Decisions

### 顯性三數組與四數組和前面的課一樣，算 owner 重排過的課

做法：
- `MARKS_BEFORE_BEATS` 拿掉 `nakedSubset` 的四筆。
- 分拍名單測試另列 `nakedSubset.threeCells`、`nakedSubset.taken`、`nakedSubset.notThree`、`nakedSubset.quad`。
- 這四步也加進 `FRAMED_STEPS`，讓「每拍都有框、對話框指在框裡」的測試涵蓋到。

原因：步驟重新切過，最後一拍的盤面不再對應分拍前的某一步。四步的盤面改由新需求的表格把關。

### 反例用同一盤面第 2 列相連的三格

- 第 2 列第 6、7、8 欄是 7 9、1 9、7 8：三格相連、每格都只有兩個候選數，看起來像三數組，合起來卻有四個數字。
- 第 2 列的四個空格合起來剛好是 1、7、8、9，算一組四數組，但這一列沒有別的空格，什麼都刪不到，所以「什麼都不能刪」是對的。句子不提第 4 欄那一格，免得岔開。
- `notThree` 不標圖樣、不強調數字：這三格不是三數組，標了會像在說它們是。

考慮過的做法：第 1 列的第 2、7、9 欄。不選，因為 `taken` 刪去 1 以後，第 2 欄和第 7 欄都只剩 6 和 9，是一組顯性數對。

### 四數組接著反例講，併成一步

- `quad` 和 `quadRemove` 併成 `quad` 四拍，`technique: "nakedQuad"` 在這一步。順序和三數組一樣：看格子、合起來幾個數字、刪去、名字。
- 4-1 接著 3-2 說「三格放不下四個數字，但四格放得下」，也說換了盤面，因為整個盤面和範圍同時換掉，只看對話框的人不一定會發現。
- 不加四數組的練習：做法和三數組相同，兩組三數組練習已經練到。

### 練習都框題目講的整欄或整宮

- 要刪的格子（第 3 列第 1 欄、第 8 列第 9 欄）不在三數組裡，只框三格的話，答案會落在框外。隱性數對第 5 步只框兩格，是因為要刪的就在那兩格裡。
- 都不加 `tapHere`。

### 欄和宮在題目前各加一句，不加示範步

做法和隱性數對一樣：第 5 步題目前加一句欄裡也找得到，第 7 步題目前加一句宮裡也一樣。

## Implementation Contract

**行為**
- 進這一課，底部列的進度條是 9 段。第 1 步四拍、第 2 步三拍、第 3 步兩拍、第 4 步四拍。
- 每拍的句子、範圍、圖樣、刪去、強調的數字、框、對話框指向，照 Design Source 的表。
- 4-4 的主按鈕是「換你試試」；前面各拍都是「下一步」。
- 每一拍的對話框都不蓋住這一拍的框；第 7、8 步的對話框不蓋住第 9 宮（390×844 與 375×667、中英文）。
- 四個練習的框照表，沒有點擊提示同心圓。點對、點錯、提示的行為不變。
- 動態效果關閉時，各拍照樣一拍一拍出現，沒有亮起效果（沿用現有行為）。
- WebKit、Firefox、WebGL 失效時沒有新的分支：這次只改課程內容，畫法都是現有的。

**資料形狀**
- 文字鍵在 `lessons.content.nakedSubset.*` 底下，中英文都要：
  - 新增：`threeCellsBeat4`、`takenBeat1`–`takenBeat3`、`notThreeBeat1`、`notThreeBeat2`、`quadBeat3`、`quadBeat4`。
  - 移除：`threeDigits`、`othersCannot`、`removeBeat1`、`quadRemoveBeat1`。
  - 改句子：`threeCellsBeat1`–`threeCellsBeat3`、`quadBeat1`、`quadBeat2`、`pickPrompt`、`alonePickPrompt`（後兩個是前面各加一句）。
  - 其他鍵不變。
- 中文句子照 Design Source 的表，一字不改（表中括號裡的說明不是句子）。
- 英文：
  - `threeCellsBeat1`：`This time, look at three cells at once. Row 1 has three cells whose candidates hold only three digits between them.`
  - `threeCellsBeat2`：`Column 3 has only 7 and 8, and column 4 has only 1 and 8.`
  - `threeCellsBeat3`：`Add column 9's 1 and 7: together the three cells hold only 1, 7 and 8.`
  - `threeCellsBeat4`：`No cell needs all three. Three cells, three digits: they use them all. We just don't know which goes where yet.`
  - `takenBeat1`：`These three cells take 1, 7 and 8, so no other cell in row 1 can be any of them.`
  - `takenBeat2`：`So row 1, column 7 loses its 1.`
  - `takenBeat3`：`These three cells are called a naked triple.`
  - `notThreeBeat1`：`The three cells must hold exactly three digits between them. Look at these three cells in row 2.`
  - `notThreeBeat2`：`Together they hold 1, 7, 8 and 9: four digits. Three cells can't hold four digits, so this is no triple, and nothing can be removed.`
  - `quadBeat1`：`Three cells can't hold four digits, but four cells can. Here's a new board: start with row 4, columns 1, 2 and 3.`
  - `quadBeat2`：`Add column 6: the four cells hold only 6, 7, 8 and 9.`
  - `quadBeat3`：`These four cells take those four digits, so row 4, column 9 loses its 9.`
  - `quadBeat4`：`These four cells are called a naked quad.`
  - `pickPrompt`：`Naked triples show up in columns too. Three cells in column 1 hold only 3, 4 and 9 between them. Tap those three cells.`
  - `alonePickPrompt`：`Boxes work the same way. Box 9 has a naked triple. Tap its three cells.`
- 型別不變。

**驗收**
- `lessonContent.test.ts`：
  - 分拍名單加入四步，`MARKS_BEFORE_BEATS` 拿掉 `nakedSubset` 的四筆，`FRAMED_STEPS` 加入四步。
  - 用 `it.each` 依 Design Source 表，檢查十三拍的範圍、圖樣、刪去、強調的數字、框、對話框指向、文字鍵（鍵的順序，不是句子內容）。
  - `taken` 帶 `technique: "nakedTriple"`，`quad` 帶 `technique: "nakedQuad"`。
  - 例題盤面：三數組的三格合起來剛好三個數字，四數組的四格合起來剛好四個；`notThree` 框的三格合起來是四個數字。
  - 四個練習的框照表，沒有 `tapHere`；兩個找三數組的練習都不標出要找的三格。
  - 步驟順序是 `threeCells`、`taken`、`notThree`、`quad`、pick follow、remove follow、pick alone、remove alone、done。
- 既有的檢查都要通過：`verifyLessonStep`（`taken`、`quad` 的刪去要是該技巧在例題盤面上找得到的）、「自己找只框題目講的範圍」、「練習靠提示解得開」、每個字都有兩種語言。
- 用 `grep` 確認兩個翻譯檔的 `nakedSubset` 底下沒有舊鍵。
- `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠。
- 瀏覽器與模擬器走查（規劃 session）：見 tasks 3.2。

**範圍**
- 範圍內：`NAKED_SUBSET` 的講解步驟、練習的框與兩個題目、它的中英文文字、相關測試、規格。
- 範圍外：其他課、課程畫面、疊加標示的行為、風格樣式、對話框擺放規則、練習的盤面與提示、例題盤面。

## Risks / Trade-offs

- [對話框位置只在 minimal 量過]：其他風格的邊框和字體不同，高度可能差一點。task 3.2 九種風格都走一遍；有哪一拍蓋住框，回到規劃 session 決定，不在開發時自行改規則。
- [第 5 步題目變長]：375×667 中英文和 390×844 英文，答錯或提示時對話框離底部列 12px（量測）。走查時確認其他風格沒有壓到底部列。
- [3-2 說「什麼都不能刪」，那一列其實是一組四數組]：那一列沒有別的空格，結論不變；已告知 owner。
- [文字鍵改名，舊鍵殘留]：「每個字都有兩種語言」的測試只檢查用到的鍵，抓不到沒用到的舊鍵。兩個翻譯檔都手動刪掉舊鍵，再用 `grep` 確認。

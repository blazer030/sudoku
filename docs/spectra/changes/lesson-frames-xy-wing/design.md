## Context

前面各課已經定下其他課要照的排法：
- 一拍只標它在講的地方。看整個範圍就框範圍，看其中幾格就框那幾格；相連的格子一個框，不相連的各畫一個框。
- 先講完結論，最後才講技巧的名字；加一步「不是就不行」的例子。
- 要先推理才知道點哪一格的練習，不放點擊提示。
- 困難組的連線（X-Wing 定下）：全部用虛線，只在看出形狀的那一拍畫；假設的步驟和練習不畫。

owner 決定一課一個 change。每一句都在對話框裡（lesson-panel-redesign，2026-12-08 封存）。

現況（`XY_WING`，src/domain/lessons/content/hard.ts）有 13 步：
- `pivot` 一拍、`ends` 兩拍、`caseOne` 與 `caseTwo` 各兩拍、`remove` 兩拍（`technique: "xyWing"`）、`findIt` 整句、`findPivot` 整句、`nothingToRemove` 兩拍、`nothingWhy` 整句。
- 四個練習（跟著做點格、刪候選數，自己找點格、刪候選數），最後是完成。

這些步驟都沒有 `framed`，連線從 `ends` 一直畫到刪候選數的練習。相關的測試：
- `marksBeforeBeats.ts` 的 `MARKS_BEFORE_BEATS` 有 `xyWing.pivot`、`ends`、`caseOne`、`caseTwo`、`remove`、`nothingToRemove` 六筆，要求分拍後最後一拍的盤面等於分拍前的標示。
- `lessonContent.test.ts` 有一條檢查「一句拆成兩步、盤面和標示相同」，只有兩個例子，都是 XY-Wing 的（`findIt` 接 `findPivot`、`nothingToRemove` 接 `nothingWhy`）；另有兩條從盤面核對 `findIt` 的十二格和 `nothingWhy` 的「沒有共同數字可刪」。
- `useLessonBeats.test.ts` 和 `useLessonSession.test.ts` 拿 `findPivot` 當「不分拍的講解」的例子。

分工：規劃與驗收在規劃 session，寫程式在開發 session。tasks 第 3 組標明誰做。

## Design Source

- 來源：設計畫布「課程逐步分解」 https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1 的 `XYWing.dc.html` 第 2 版（畫布版本 1798045729-ec9a），2026-12-24 定案。
- 本機快取（gitignored，不 commit）在 `.spectra/design-cache/lesson-frames-xy-wing/`：`XYWing.dc.html`（畫板）、`xy-wing-v2.diff`（設計 session 拍圖用的完整草稿，含課程資料、中英文句子和現有測試的調整，可以直接套在 4198af51 上；以這份 design 為準，新測試要另外寫）。
- 畫布上的圖是設計 session 把 develop 複製一份、套上這份草稿後實拍的（390×844、minimal、中文、動態關閉）。
- 畫布只決定這些：步驟、每拍的句子、範圍、圖樣、亮起的格子、刪去的候選數、連線、強調的數字、框、對話框指向。顏色、框、連線、對話框、底部列的樣子沿用 App 九種風格現有的畫法，不從畫布取值。

| 畫面 | 句子（中文） | 範圍 | 圖樣 | 亮起 | 刪去 | 連線 | 強調 | 框 | 對話框指向 |
| ---- | ------------ | ---- | ---- | ---- | ---- | ---- | ---- | -- | ---------- |
| 1-1 | 這次不是只看一個數字，而是看三格，每格都剛好剩兩個候選數。 | 無 | S | 無 | 無 | 無 | 無 | S | (8,4) |
| 1-2 | 先看第 8 列第 4 欄，是 5 或 7，我們叫它「樞紐」。 | 無 | S | 無 | 無 | 無 | 無 | (8,4) | (8,4) |
| 1-3 | 同一列的第 8 列第 1 欄是 3 或 5，跟樞紐一樣有 5。 | 第 8 列 | S | 無 | 無 | 無 | 5 | (8,1) | (8,1) |
| 1-4 | 同一欄的第 4 列第 4 欄是 3 或 7，跟樞紐一樣有 7。 | 第 4 欄 | S | 無 | 無 | 無 | 7 | (4,4) | (4,4) |
| 1-5 | 這兩格的另一個數字都是 3，我們叫它們「兩端」。 | 無 | S | 無 | 無 | 無 | 3 | E | (4,4) |
| 1-6 | 兩端各跟樞紐共用一個數字：一端共用 5，一端共用 7。 | 無 | S | 無 | 無 | L | 5、7 | S | (4,4) |
| 2-1 | 假設樞紐是 5。 | 無 | (8,1)(8,4) | (8,4) | 無 | 無 | 5 | (8,4) | (8,4) |
| 2-2 | 第 8 列有 5 了，第 8 列第 1 欄就只能是 3。 | 無 | (8,1)(8,4) | (8,1)(8,4) | 無 | 無 | 3 | (8,1) | (8,1) |
| 3-1 | 反過來，假設樞紐是 7。 | 無 | (4,4)(8,4) | (8,4) | 無 | 無 | 7 | (8,4) | (8,4) |
| 3-2 | 第 4 欄有 7 了，第 4 列第 4 欄就只能是 3。 | 無 | (4,4)(8,4) | (4,4)(8,4) | 無 | 無 | 3 | (4,4) | (4,4) |
| 4-1 | 樞紐不是 5 就是 7，所以兩端一定有一格是 3。 | 無 | S | 無 | 無 | 無 | 3 | E | (8,1) |
| 4-2 | 第 4 列第 1 欄跟一端同欄，跟另一端同列。 | 第 4 列、第 1 欄 | S | 無 | 無 | 無 | 3 | (4,1) | (4,1) |
| 4-3 | 同列、同欄或同宮的格子，我們就說它們「看得到」彼此。 | 第 4 列、第 1 欄 | S | 無 | 無 | 無 | 3 | (4,1)(4,4)(8,1) | (4,1) |
| 4-4 | 第 4 列第 1 欄同時看得到兩端。不管哪一端是 3，它都不能是 3，所以它的 3 可以刪去。 | 第 4 列、第 1 欄 | S | 無 | (4,1) 的 3 | 無 | 3 | (4,1) | (4,1) |
| 4-5 | 一個樞紐加兩端，這就是 XY-Wing。 | 第 4 列、第 1 欄 | S | 無 | (4,1) 的 3 | 無 | 3 | S | (8,4) |
| 5-1 | 要找 XY-Wing，先看只剩兩個候選數的格子，這裡都上了色。 | 無 | T | 無 | 無 | 無 | 無 | 無 | (3,4) |
| 5-2 | 選一格當樞紐，再到它的列、欄、宮裡找兩端。 | 第 8 列、第 4 欄、第 8 宮 | T | 無 | 無 | 無 | 無 | (8,4) | (8,4) |
| 5-3 | 兩端各跟樞紐共用一個數字，另一個數字要一樣，像這裡都是 3。 | 第 8 列、第 4 欄、第 8 宮 | T | 無 | 無 | 無 | 無 | E | (8,1) |
| 6-1 | 同一個樞紐也能配別的兩端。第 3 列第 4 欄是 3 或 5，跟樞紐一樣有 5。 | 無 | N | 無 | 無 | 無 | 5 | (3,4)(8,4) | (3,4) |
| 6-2 | 第 8 列第 2 欄是 3 或 7，跟樞紐一樣有 7，所以這三格也是 XY-Wing。 | 無 | N | 無 | 無 | 無 | 7 | (8,2)(8,4) | (8,2) |
| 6-3 | 同時看得到這兩端的，除了樞紐自己，只有第 3 列第 2 欄。 | 第 3 列、第 2 欄 | N | 無 | 無 | 無 | 3 | (3,2) | (3,2) |
| 6-4 | 樞紐沒有 3，第 3 列第 2 欄又已經是 4，所以沒有 3 可以刪。 | 第 3 列、第 2 欄 | N | 無 | 無 | 無 | 3 | (3,2)(8,4) | (3,2) |

- 座標都是「列, 欄」，從 1 數起。
- S 是 XY-Wing 的三格：樞紐 (8,4)，兩端 E 是 (8,1) 和 (4,4)。L 是兩條連線：(8,4)–(8,1) 數字 5，(8,4)–(4,4) 數字 7，都是虛線（`"weak"`）。
- T 是盤面上所有剛好剩兩個候選數的十二格：(3,4)(3,5)(4,1)(4,4)(5,2)(5,5)(7,1)(7,2)(7,5)(8,1)(8,2)(8,4)。
- N 是第 6 步的三格：樞紐 (8,4)，兩端 (3,4) 和 (8,2)。
- 「強調」是 `emphasized` 的數字，只作用在圖樣的格子上。
- 六步都用 `XY_WING_SHOW_BOARD`，都有 `dimOthers: true`，都沒有 `noteDigit`、叉。
- 第 1、4、5、6 步的「範圍」用分拍現有的 `range` 欄位，取代前一拍的；1-5 明寫空的範圍來清掉前一拍的。

| 練習 | 題目（中文） | 範圍 | 圖樣 | 強調 | 框 |
| ---- | ------------ | ---- | ---- | ---- | -- |
| 7 跟著做・點格 | 樞紐是第 4 列第 2 欄（5 或 7）。先點它，再到第 4 列和第 4 宮各找一端，兩端都有 4。 | 第 4 列、第 4 宮 | 無 | 無 | (4,2) |
| 8 跟著做・刪候選數 | 兩端一定有一格是 4。哪一格同時看得到兩端？點它，刪掉 4。 | 無 | (4,2)(4,9)(6,3) | 4 | (4,9)(6,3) |
| 9 自己找・點格 | 這盤有一個 XY-Wing，兩端都有 3。先點樞紐，再點兩端。 | 無 | 無 | 3 | 無 |
| 10 自己找・刪候選數 | 兩端一定有一格是 3。哪一格同時看得到兩端？點它，刪掉 3。 | 無 | (7,3)(4,3)(8,2) | 3 | (4,3)(8,2) |

- 第 7、8 步的盤面不變，答案不變：樞紐 (4,2)、兩端 (4,9)(6,3)，刪 (6,9) 的 4。都有 `dimOthers: true`。
- 第 9、10 步的新盤面（`XY_WING_ALONE_BOARD`，沒有先刪掉的候選數）：`675039084800060907009870365080050700597040806106987500760493058008020470054718600`。樞紐 (7,3) 是 1 或 2，兩端 (4,3) 是 2 或 3、(8,2) 是 1 或 3，刪 (6,2) 的 3。
- 第 7、9 步要先點樞紐（`order` 的 `pivotFirst`，不變）。
- 提示：

| 練習 | 第 1 層 | 第 2 層 | 第 3 層 |
| ---- | ------- | ------- | ------- |
| 7 | `pickHintRow`，範圍第 4 列 | `pickHintBox`，範圍第 4 宮 | `pickHintAnswer`，亮起三格 |
| 8 | `removeHintLines`，範圍第 6 列、第 9 欄 | `removeHintAnswer`，同樣的範圍，亮起 (6,9) | — |
| 9 | `aloneHintPivot`，圖樣 (7,3) | `aloneHintEnds`，圖樣三格，強調 3 | — |
| 10 | `aloneHintHouses`，範圍第 4 宮、第 2 欄 | `aloneHintAnswer`，同樣的範圍，亮起 (6,2) | — |

- 規劃 session 用另外寫的程式核對過盤面（量測）：新盤面只有一個解，整盤只有這一個 XY-Wing（連刪不了東西的也算在內），解題器的下一步就是它；舊盤面有兩個能刪候選數的 XY-Wing。

量測（設計 session 量 390×844 與 375×667、中英文、minimal、blueprint、pixel，共 12 組，各 51 個畫面；規劃 session 用同一份量測資料重算過）：
- 沒有一個畫面的對話框蓋到當下的框，中英文都是。1-6 的兩條連線也沒有被蓋到。
- 5-1 沒有框。12 組裡只有 blueprint 英文 375×667 蓋到上色的格子：(5,2)(5,5) 全部、(4,4) 62%、(4,1) 48%。下一拍對話框就移開了，也可以隱藏對話框。
- 對話框離底部列最近 12px。
- 其他六種風格沒有量，task 3.2 走查時確認。

## Goals / Non-Goals

**Goals:**

- XY-Wing 照畫布排：每拍框住這一拍講的地方，結論講完才講名字。
- 「樞紐」「兩端」「看得到」三個詞都在用到之前先解釋。
- 怎麼找：先看只剩兩個候選數的格子，再選樞紐、找兩端；附一個排得成但刪不了的例子。
- 練習有框，答案只有一組。

**Non-Goals:**

- 其他課；課程清單與提示說明的用詞。
- 框、對話框、連線、底部列、亮起效果的外觀；對話框的擺放規則。
- 課程畫面的程式；標示疊加的行為。
- 例題盤面、跟著做的練習盤面與答案。
- 遊戲的提示模式、解題演示、遊戲回顧：它們不顯示課程，不受影響。

## Decisions

### XY-Wing 算 owner 重排過的課

做法：
- `MARKS_BEFORE_BEATS` 拿掉 `xyWing` 的六筆。
- 分拍名單測試另列 `xyWing.threeCells`、`caseOne`、`caseTwo`、`remove`、`findIt`、`nothingToRemove`。
- `findIt` 以外的五步加進 `FRAMED_STEPS`。`findIt` 第一拍沒有框，不能加，另寫測試（見下一條）。

原因：步驟重新切過，最後一拍的盤面不再對應分拍前的某一步。盤面改由新需求的表格把關。

### 十二格用上色，不用框，對話框指在圖樣裡

- 相鄰的格子共用一個框，框是長方形。(3,4)、(3,5)、(4,4) 排成 L 形，框起來會多圈進有三個以上候選數的 (4,5)，所以 5-1 不框，句子說「這裡都上了色」。
- 規格原本只讓「講整個圖樣的通則、清掉框」的那一拍指在圖樣裡，這次放寬到「上色的格子不適合框」的那一拍。

### 先看三格，連線最後才畫

- 1-1 先說這次看三格、每格兩個候選數，1-2 到 1-4 一格一拍，1-5 講兩端共同的數字，1-6 才畫連線。連線只在看出形狀的這一拍畫，其他拍和練習都不畫，原因和 X-Wing 一樣。
- 強調的數字跟著句子換：1-3 是 5、1-4 是 7、1-5 是 3、1-6 是 5 和 7。

### 兩種假設一步一種，圖樣只有兩格

- 樞紐是 5 只牽動 (8,1)，樞紐是 7 只牽動 (4,4)，另一端不標，免得玩家以為也要看它。不畫連線、不畫叉。

### 「看得到」在刪去之前解釋

- 4-2 說這一格跟兩端同欄、同列，4-3 才給「看得到」這個詞，4-4 用它來刪，4-5 講名字。`technique: "xyWing"` 在這一步。
- 這個詞之後的課和練習都會用到，所以先用例子再給詞。

### 怎麼找和刪不了的例子各合成一步

- 舊的 `findIt`＋`findPivot`、`nothingToRemove`＋`nothingWhy` 各合成一個分拍的步驟。測試裡「一句拆成兩步」的檢查沒有例子了，整條拿掉；它保護的事（同一步的盤面不變）由分拍本身保證。
- 刪不了的例子用同一個樞紐、同一個盤面：同時看得到 (3,4) 和 (8,2) 的只有樞紐自己和 (3,2)，樞紐沒有 3，(3,2) 已經是 4。

### 自己找的練習換新盤面

- 舊盤面有兩個能刪候選數的 XY-Wing，玩家找到另一個會被說錯。新盤面整盤只有一個。
- 用測試把「這個盤面只有一個 XY-Wing」寫下來，以後換盤面才不會改壞。
- 三個盤面的形狀不一樣：例題是一列一欄，跟著做是一列一宮，自己找是一欄一宮。

### 練習的框：第 7 步只框樞紐，第 8、10 步框兩端，第 9 步不框

- 第 7 步題目說了第 4 列和第 4 宮，但兩者重疊，一起框會變成一個把第 4 到 6 列都圈進去的大框，所以上色，只框題目說要先點的樞紐。
- 第 8、10 步問的是「哪一格同時看得到兩端」，框兩端。看提示前不標範圍，因為兩條線的交會處就是答案。
- 第 9 步沒有指明位置，照「Independent practice has one target」不框。

### 不分拍講解的測試改用 Hidden Subset 的 `newBoard`

`findPivot` 沒有了，`useLessonBeats.test.ts` 和 `useLessonSession.test.ts` 的「不分拍的講解」改拿 `MEDIUM_LESSONS.hiddenSubset` 的 `newBoard`（整句，下一步是 `notThree`，第一拍指在第 1 列第 3 欄）。這一課已經重排完，之後不會再動。`caseOne` 的測試不變。

## Implementation Contract

**行為**
- 進這一課，底部列的進度條是 11 段。六步講解依序是六、二、二、五、三、四拍，六步都有重播鈕。
- 每拍的句子、範圍、圖樣、亮起、刪去、連線、強調、框、對話框指向，照 Design Source 的表。
- 6-4 的主按鈕是「換你試試」；前面都是「下一步」。
- 每一拍、每個練習畫面的對話框都不蓋住當下的框（390×844 與 375×667，中英文）。5-1 沒有框，對話框可以蓋到上色的格子。
- 練習的框照表，沒有點擊提示同心圓，沒有連線。點對、點錯、先點到兩端、提示的行為不變。
- 動態效果關閉時，各拍照樣一拍一拍出現，沒有亮起效果（沿用現有行為）。
- WebKit、Firefox、WebGL 失效時沒有新的分支：這次只改課程內容，畫法都是現有的。

**資料形狀**
- 文字鍵在 `lessons.content.xyWing.*` 底下，中英文都要：
  - 新增：`threeCellsBeat1` 到 `threeCellsBeat6`、`removeBeat3`、`removeBeat4`、`removeBeat5`、`findItBeat1` 到 `findItBeat3`、`nothingToRemoveBeat3`、`nothingToRemoveBeat4`、`aloneHintHouses`。
  - 移除：`pivotBeat1`、`endsBeat1`、`endsBeat2`、`findIt`、`findPivot`、`nothingWhy`。
- 講解的中文照 Design Source 的表，一字不改；畫面 1 到 6 依序是 `threeCells`、`caseOne`、`caseTwo`、`remove`、`findIt`、`nothingToRemove`，第幾拍就是 `Beat` 幾。
- 練習和完成要改的中文（其他不變）：
  - `pickPrompt`：樞紐是第 4 列第 2 欄（5 或 7）。先點它，再到第 4 列和第 4 宮各找一端，兩端都有 4。
  - `removePrompt`：兩端一定有一格是 4。哪一格同時看得到兩端？點它，刪掉 4。
  - `removeSuccess`：對了。不管樞紐是 5 還是 7，兩端一定有一格是 4，第 6 列第 9 欄就不能是 4。
  - `alonePickPrompt`：這盤有一個 XY-Wing，兩端都有 3。先點樞紐，再點兩端。
  - `alonePickWrong`：這格不對。找一格樞紐，和兩格都有 3 的兩端。
  - `alonePickSuccess`：找到了，這三格就是 XY-Wing，兩端都有 3。
  - `alonePrompt`：兩端一定有一格是 3。哪一格同時看得到兩端？點它，刪掉 3。
  - `aloneWrong`：這格的 3 還不能刪。它要同時看得到 XY-Wing 的兩端。
  - `aloneSuccess`：抓到了。第 6 列第 2 欄同時看得到兩端，所以不能是 3。越來越熟練了。
  - `aloneHintPivot`：樞紐是第 7 列第 3 欄（1 或 2）。
  - `aloneHintEnds`：兩端是第 4 列第 3 欄（2 或 3）和第 8 列第 2 欄（1 或 3）。
  - `aloneHintHouses`：第 4 列第 3 欄在第 4 宮裡，第 8 列第 2 欄在第 2 欄上。
  - `aloneHintAnswer`：第 6 列第 2 欄同時看得到兩端，它的 3 可以刪。
  - `takeaway`：樞紐不管是哪個數字，兩端一定有一格是它們共有的數字；同時看得到兩端的格子就能刪掉它。
- 要新增或改的英文（其他不變）：
  - `threeCellsBeat1`：`This time it's not one digit but three cells, each with exactly two candidates left.`
  - `threeCellsBeat2`：`Start with row 8, column 4: 5 or 7. We'll call it the pivot.`
  - `threeCellsBeat3`：`In the same row, row 8, column 1 is 3 or 5. It has a 5, like the pivot.`
  - `threeCellsBeat4`：`In the same column, row 4, column 4 is 3 or 7. It has a 7, like the pivot.`
  - `threeCellsBeat5`：`The other digit of these two cells is 3 in both. We'll call them the ends.`
  - `threeCellsBeat6`：`Each end shares one digit with the pivot: one shares 5, the other 7.`
  - `caseOneBeat2`：`Row 8 now has its 5, so row 8, column 1 can only be 3.`
  - `caseTwoBeat1`：`Now say the pivot is 7 instead.`
  - `caseTwoBeat2`：`Column 4 now has its 7, so row 4, column 4 can only be 3.`
  - `removeBeat1`：`The pivot is either 5 or 7, so one of the ends must be 3.`
  - `removeBeat2`：`Row 4, column 1 shares a column with one end and a row with the other.`
  - `removeBeat3`：`Cells that share a row, column or box "see" each other.`
  - `removeBeat4`：`Row 4, column 1 sees both ends. Whichever end is 3, this cell can't be, so its 3 can go.`
  - `removeBeat5`：`One pivot and two ends: that's an XY-Wing.`
  - `findItBeat1`：`To find one, look for cells with two candidates, coloured here.`
  - `findItBeat2`：`Pick one as the pivot, then look for two ends in its row, column and box.`
  - `findItBeat3`：`Each end shares one digit with the pivot, and their other digit has to match: here it's 3.`
  - `nothingToRemoveBeat1`：`The same pivot can take other ends. Row 3, column 4 is 3 or 5, and has a 5 like the pivot.`
  - `nothingToRemoveBeat2`：`Row 8, column 2 is 3 or 7, and has a 7 like the pivot, so these three cells are an XY-Wing too.`
  - `nothingToRemoveBeat3`：`Apart from the pivot itself, only row 3, column 2 sees both of these ends.`
  - `nothingToRemoveBeat4`：`The pivot has no 3, and row 3, column 2 is already 4, so there's no 3 to remove.`
  - `pickPrompt`：`The pivot is row 4, column 2 (5 or 7). Tap it first, then find one end in row 4 and one in box 4. Both ends have a 4.`
  - `alonePickPrompt`：`This board has an XY-Wing whose two ends both have a 3. Tap the pivot first, then the ends.`
  - `alonePickWrong`：`Not this one. Look for a pivot and two ends that both have a 3.`
  - `alonePickSuccess`：`Found it. These three cells are the XY-Wing, and both ends have a 3.`
  - `alonePrompt`：`One end must be 3. Which cell sees both ends? Tap it to remove its 3.`
  - `aloneWrong`：`This 3 can't go yet. The cell has to see both ends of the XY-Wing.`
  - `aloneSuccess`：`Got it. Row 6, column 2 sees both ends, so it can't be 3. You're getting the hang of this.`
  - `aloneHintPivot`：`The pivot is row 7, column 3 (1 or 2).`
  - `aloneHintEnds`：`The ends are row 4, column 3 (2 or 3) and row 8, column 2 (1 or 3).`
  - `aloneHintHouses`：`Row 4, column 3 is in box 4, and row 8, column 2 is in column 2.`
  - `aloneHintAnswer`：`Row 6, column 2 sees both ends, so its 3 can go.`
- 型別不變。字型字集不變。

**驗收**
- `lessonContent.test.ts`：
  - 分拍名單加入六步，`FRAMED_STEPS` 加入 `findIt` 以外的五步，`MARKS_BEFORE_BEATS` 拿掉 `xyWing` 的六筆。
  - 用 `it.each` 依 Design Source 表，檢查二十二拍的範圍、圖樣、亮起、刪去、連線、強調、框、對話框指向、文字鍵（鍵的順序，不是句子內容）。
  - `remove` 帶 `technique: "xyWing"`；整課講解的連線只出現在 `threeCells` 第六拍，兩條都是虛線。
  - `findIt` 第一拍沒有框、對話框指在圖樣裡，後兩拍指在框裡，三拍的句子兩種語言都有。
  - 從盤面的候選數核對：`findIt` 標的就是所有剛好兩個候選數的格子；`nothingToRemove` 的三格排得成 XY-Wing，除了樞紐，同時看得到兩端的只有第 3 列第 2 欄，而且已經填了數字。
  - 練習的框照表，沒有 `tapHere`，沒有 `links`；第 8、10 步在提示前沒有 `range`；第 9 步不標出要找的格子，它的盤面上只有一個 XY-Wing。
  - 步驟順序是六步講解、pick follow、remove follow、pick alone、remove alone、done。
- 既有的檢查都要通過：`verifyLessonStep`、「自己找只框題目講的範圍」、「練習靠提示解得開」、每個字都有兩種語言、`bundledFonts.test.ts`。
- 用 `grep` 確認兩個翻譯檔的 `xyWing` 底下沒有舊鍵。
- `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠。
- 瀏覽器與模擬器走查（規劃 session）：見 tasks 3.2。

**範圍**
- 範圍內：`XY_WING` 的講解步驟、練習的範圍、框與連線、自己找的練習盤面、它的中英文文字、相關測試、規格。
- 範圍外：其他課、課程清單與提示說明的用詞、課程畫面（除了下一條）、疊加標示的行為、風格樣式、字型檔、對話框擺放規則、例題盤面、跟著做的練習盤面。
- 試用後加入（2026-12-24）：`useLessonSession` 的 `tapCell` 在講解步驟一律往下，不管有沒有分拍；練習步驟照舊把點按交給練習。畫面不再自己判斷。

## Risks / Trade-offs

- [對話框位置只在三種風格量過]：其他風格的邊框和字體不同，高度可能差一點。task 3.2 九種風格都走一遍；有哪一拍蓋住框，回到規劃 session 決定，不在開發時自行改規則。
- [5-1 在 blueprint 英文小螢幕會蓋到四個上色的格子]：這一拍只要玩家看出「很多格都剩兩個」，不必每格都看清楚；下一拍就移開，也可以隱藏對話框。
- [換盤面後，自己找的練習難度不同]：新盤面的樞紐和兩端在一欄一宮，形狀和前面不一樣，但提示第一層就說出樞紐。owner 試用時確認。
- [草稿 diff 可以直接套，容易跳過先寫失敗的測試]：tasks 要求每組新測試先失敗後通過；diff 裡有現有測試的調整和 `findIt` 的框的測試，沒有逐拍的表格測試。那條測試的註解把排成 L 形的格子寫成四格，應該是三格。
- [文字鍵改名，舊鍵殘留]：「每個字都有兩種語言」的測試只檢查用到的鍵，抓不到沒用到的舊鍵。兩個翻譯檔都手動刪掉舊鍵，再用 `grep` 確認。

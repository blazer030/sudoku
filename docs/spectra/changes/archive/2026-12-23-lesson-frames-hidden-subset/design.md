## Context

唯一候選數、宮區塊摒除、行列區塊摒除、顯性數對、隱性數對、顯性三數組與四數組六課已經定下其他課要照的排法：
- 一拍只標它在講的地方。看整個範圍就框範圍，看其中幾格就框那幾格；相連的格子一個框，不相連的各畫一個框。
- 先講完結論，最後才講技巧的名字；加一步「不是就不行」的反例。
- 要先推理才知道點哪一格的練習，不放點擊提示。

owner 決定一課一個 change。每一句都在對話框裡（lesson-panel-redesign，2026-12-08 封存）。

現況（`HIDDEN_SUBSET`，src/domain/lessons/content/medium.ts）有 13 步：
- `threeDigits` 三拍、`onlyPlaces` 整句、`remove` 兩拍（`technique: "hiddenTriple"`）。
- `complement` 兩拍、`complementWhy` 與 `complementSize` 整句。
- `quad` 四拍、`quadRemove` 四拍（`technique: "hiddenQuad"`）。
- 四個練習（pick、remove 各兩個），最後是完成。

這些步驟都沒有 `framed`。`hiddenSubset.threeDigits`、`remove`、`complement`、`quad`、`quadRemove` 列在測試的 `MARKS_BEFORE_BEATS` 裡（src/__tests__/domain/lessons/content/marksBeforeBeats.ts），要求分拍後最後一拍的盤面等於分拍前的標示。`lessonContent.test.ts` 的「complementary subsets」用 `remove` 和 `complement` 的完整標示檢查，另有一組檢查 `complementWhy` 後面接 `complementSize`。

分工：規劃與驗收在規劃 session，寫程式在開發 session。tasks 第 3 組標明誰做。

## Design Source

- 來源：設計畫布「課程逐步分解」 https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1 的 `HiddenSubset.dc.html` 第 2 版（畫布版本 1797998849-5ca9），2026-12-23 定案。
- 本機快取（gitignored，不 commit）在 `.spectra/design-cache/lesson-frames-hidden-subset/`：`HiddenSubset.dc.html`（畫板）、`copy-v2.json`（中英文句子）、`hidden-subset-v2.diff`（設計 session 拍圖用的草稿，供參考；以這份 design 為準）。
- 畫布上的圖是設計 session 把 develop bb219aa3 複製一份、照這份排法改完後實拍的（390×844、minimal、中文、動態關閉）。
- 畫布只決定這些：步驟、每拍的句子、範圍、圖樣、刪去的候選數、只亮或強調的數字、框、對話框指向。顏色、框、對話框、底部列的樣子沿用 App 九種風格現有的畫法，不從畫布取值。

| 畫面 | 句子（中文） | 只亮 | 強調 | 圖樣 | 刪去 | 框 | 對話框指向 |
| ---- | ------------ | ---- | ---- | ---- | ---- | -- | ---------- |
| 1-1 | 這次一次找三個數字。先看第 8 列的 5，候選數只出現在第 2 欄和第 8 欄。 | 5 | 無 | 無 | 無 | (8,2)、(8,8) | (8,2) |
| 1-2 | 再看 8：只出現在第 2 欄和第 9 欄。 | 8 | 無 | 無 | 無 | (8,2)、(8,9) | (8,9) |
| 1-3 | 7 在第 2、8、9 欄都有。每個數字不必三格都出現，只要三個數字合起來只在這三格就行。 | 7 | 無 | 無 | 無 | T | (8,8) |
| 1-4 | 第 8 列一定要有 5、7、8，卻只有這三格能放，所以這三格一定是 5、7、8，只是還不知道誰是誰。 | 無 | 5 7 8 | T | 無 | T | (8,8) |
| 2-1 | 這三格被 5、7、8 占走，就放不下別的數字。 | 無 | 5 7 8 | T | 無 | T | (8,8) |
| 2-2 | 所以第 8 列第 8 欄可以刪去 1。 | 無 | 5 7 8 | T | (8,8) 的 1 | (8,8) | (8,8) |
| 2-3 | 第 8 列第 9 欄的 1 也可以刪去。 | 無 | 5 7 8 | T | (8,8)(8,9) 的 1 | (8,9) | (8,9) |
| 2-4 | 這三個數字藏在別的候選數之間，所以叫隱性三數組。 | 無 | 5 7 8 | T | 同上 | T | (8,8) |
| 3-1 | 第 8 列的空格還剩第 4、5、6 欄。 | 無 | 無 | 無 | 同上 | R | (8,5) |
| 3-2 | 這三格合起來只有 1、6、9，正好是一組顯性三數組。 | 無 | 1 6 9 | R | 同上 | R | (8,5) |
| 3-3 | 這不是巧合。拿掉隱性數組的格子，同一列、欄或宮裡剩下的空格，一定是一組顯性數組。 | 無 | 1 5 6 7 8 9 | R 和 T | 同上 | 第 8 列 | (8,5) |
| 3-4 | 顯性三數組的 1、6、9 一樣會刪去這兩個 1，兩組能刪的候選數相同。 | 無 | 同上 | R 和 T | 同上 | (8,8)(8,9) 一個框 | (8,8) |
| 3-5 | 所以找到其中一組就夠了。最多只有九格，兩組裡一定有一組不超過四格，找比較小的那一組就好。 | 無 | 同上 | R 和 T | 同上 | 第 8 列 | (8,5) |
| 4 | 三個數字要剛好只能放在三格才行。換一個盤面，看第 3 欄的 2、3、6。 | 無 | 2 3 6 | Q | 無 | 第 3 欄 | 不分拍，在盤面下方 |
| 5-1 | 它們散在四格：第 1、4、5、7 列。 | 無 | 2 3 6 | Q | 無 | Q | (1,3) |
| 5-2 | 三個數字占不滿四格，就不是隱性三數組，還不能刪。 | 無 | 2 3 6 | Q | 無 | Q | (1,3) |
| 6-1 | 再加上 9：它只出現在第 4 列和第 5 列，還是在這四格裡。 | 9 | 無 | Q | 無 | (4,3)(5,3) 一個框 | (4,3) |
| 6-2 | 四個數字只有這四格能放，所以這四格一定被 2、3、6、9 占走。 | 無 | 2 3 6 9 | Q | 無 | Q | (4,3) |
| 6-3 | 這四格裡，其他候選數都可以刪去。 | 無 | 2 3 6 9 | Q | X | Q | (4,3) |
| 6-4 | 這四格叫隱性四數組。 | 無 | 2 3 6 9 | Q | X | Q | (4,3) |

- T 是三數組的三格 (8,2)、(8,8)、(8,9)：(8,2) 一個框，(8,8)(8,9) 一個框。
- R 是第 8 列剩下的空格 (8,4)、(8,5)、(8,6)，相連一個框。
- Q 是四數組的四格 (1,3)、(4,3)、(5,3)、(7,3)：(1,3) 一個框，(4,3)(5,3) 一個框，(7,3) 一個框。
- X 是 (1,3) 的 5 和 8、(4,3) 的 8、(5,3) 的 5 和 7、(7,3) 的 4 和 5。
- 第 1 到 3 步的範圍是第 8 列，用 `HIDDEN_TRIPLE_SHOW_BOARD`；第 4 到 6 步的範圍是第 3 欄，用 `HIDDEN_QUAD_SHOW_BOARD`。六步都有 `dimOthers`。
- 「只亮」是 `noteDigit`，「強調」是 `emphasized`：圖樣格裡的這些候選數才會強調，沒有圖樣就看不出來。

| 練習 | 題目（中文） | 範圍 | 圖樣 | 框 |
| ---- | ------------ | ---- | ---- | -- |
| 7 跟著做・點格 | 宮裡也找得到隱性三數組。第 6 宮的 1、4、9，合起來只出現在三格。點出這三格。（改寫） | 第 6 宮 | — | 第 6 宮 |
| 8 跟著做・刪候選數 | 這三格留給 1、4、9。哪一格還有別的候選數？點它。（不變） | 第 6 宮 | (4,8) (4,9) (6,8) | (4,8)(4,9) 一個框、(6,8) 一個框 |
| 9 自己找・點格 | 欄裡也一樣。第 8 欄有一組隱性三數組。點出這三格。（前面加一句） | 第 8 欄 | — | 第 8 欄 |
| 10 自己找・刪候選數 | 這三格留給 2、4、8，其他候選數都能刪。每一格各點一下。（不變） | 無 | (1,8) (2,8) (9,8) | (1,8)(2,8) 一個框、(9,8) 一個框 |

- 座標都是「列, 欄」，從 1 數起。
- 量測（390×844 與 375×667、中英文，minimal，各 49 個畫面；設計 session 量，規劃 session 用同一份量測資料重算過）：沒有一張的對話框蓋到框；對話框離底部列最近 12px。其他風格的量測見「第 5、6 步的對話框可以蓋到框」。

## Goals / Non-Goals

**Goals:**

- 隱性三數組與四數組照畫布排：每拍框住這一拍講的地方，結論講完才講名字。
- 從數字找起，讓玩家看到每個數字各出現在哪幾格，並知道不必每個數字三格都有。
- 講清楚隱性和顯性兩組互補：剩下的空格是一組顯性數組、兩組刪的候選數相同、找比較小的那組。
- 講到什麼情況不是隱性三數組，並從它帶到四數組；換盤面時說一聲。
- 四個練習都有框，不擋住玩家要看的格子。

**Non-Goals:**

- 其他課。
- 框、對話框、底部列、亮起效果的外觀；對話框的擺放規則。
- 課程畫面的程式；標示疊加的行為。
- 練習的盤面、提示、答對答錯的句子（第 9 步答錯的句子除外）；四數組的練習。
- 遊戲的提示模式、解題演示、遊戲回顧：它們不顯示課程，不受影響；這次沒有遊戲頁和解題演示共用的畫面要動。

## Decisions

### 隱性三數組與四數組和前面的課一樣，算 owner 重排過的課

做法：
- `MARKS_BEFORE_BEATS` 拿掉 `hiddenSubset` 的五筆。
- 分拍名單測試另列 `hiddenSubset.lookAtDigit`、`taken`、`complement`、`notThree`、`quad`。
- 這五步也加進 `FRAMED_STEPS`，讓「每拍都有框、對話框指在框裡」的測試涵蓋到。`newBoard` 不分拍，不列入，另外測。

原因：步驟重新切過，最後一拍的盤面不再對應分拍前的某一步。盤面改由新需求的表格把關。

### 從數字找起，三個數字的順序是 5、8、7

- 跟隱性數對的 `lookAtDigit` 同一套：前三拍只亮一個數字、不標圖樣，第四拍用 `noteDigit: undefined` 清掉只亮，標出三格並強調三個數字。
- 5 和 8 各在兩格，先看；7 三格都有，放最後，順便說「每個數字不必三格都出現」。

### 互補講五拍，兩組刪的候選數相同要指給玩家看

- `complement` 的基本標示帶著 `taken` 刪去的兩個 1，刪除線留在盤面上，3-4 說「這兩個 1」時才有東西可指。
- 舊的 `complementWhy`、`complementSize` 併成 3-3 到 3-5。3-5 說「最多只有九格，兩組裡一定有一組不超過四格，找比較小的那一組就好」，取代「不必找更大的組合」那句：意思相同，句子短。規格「Complementary subsets」跟著改。

### 換盤面那句自己一步，不分拍

- 分拍的對話框只能放在盤面範圍內（`placeCoach` 的 `board`），框整欄時一定蓋到框；第 1 版在 375×667 英文還蓋住 (4,3) 的 2 和 6。
- 不分拍的講解（`textKey`）由 `explanationTarget` 避開範圍、圖樣和框，對話框落在盤面下方。用現有規則就好，不改擺放的程式。
- `newBoard` 標出 Q 並強調 2、3、6，因為句子要玩家看這三個數字。

### 反例用四數組自己的盤面，加上 9 就接成四數組

- 第 3 欄的 2、3、6 分散在四格，正好少一個數字。`notThree` 說「還不能刪」，`quad` 第一拍加上 9，四個數字、四格，就能刪了。
- `notThree` 標出 Q 並強調 2、3、6：不標圖樣，這三個數字就看不出來。沒有刪去任何候選數。

### 四數組一拍刪完四格

第 2 步已經一格一格示範過刪去；四格一起刪，四個框裡都看得到。`technique: "hiddenQuad"` 在 `quad` 這一步。

### 第 5、6 步的對話框可以蓋到框

- 走查量到（2026-12-23，390×844 與 375×667）：`notThree` 和 `quad` 的對話框夾在第 1 列和第 4 列之間，只有兩格高。字比較寬或行距比較大的風格放不下，會蓋住框裡一部分候選數，最多約 28px（藍圖 375×667）。報紙、賽博、水墨、黑板只有英文的 5-2、6-2；像素、藍圖中文也會，5-1 到 6-4 都可能遇到（6-1 除外）。極簡、觸感、極光沒有。
- owner 2026-12-23 決定維持：「我暫時覺得還好，之前加上可以隱藏對話框的功能就是要避免這種狀況，先維持好了」。玩家按底部列的隱藏鈕就看得到整個盤面。
- 考慮過、沒有選：兩步的對話框都放盤面下方（和 `newBoard` 同一個位置）；放不下才移到下方（通用規則，其他課也要重新檢查）。

### 刪候選數的練習只框三數組的三格

- 要刪的候選數都在這三格裡，題目講的也是「這三格」。顯性三數組框整欄或整宮，是因為要刪的格子在三數組外面。
- 找三格的練習框題目講的第 6 宮、第 8 欄。都不加 `tapHere`。

## Implementation Contract

**行為**
- 進這一課，底部列的進度條是 11 段。第 1 步四拍、第 2 步四拍、第 3 步五拍、第 4 步不分拍（沒有重播鈕）、第 5 步兩拍、第 6 步四拍。
- 每拍的句子、範圍、圖樣、刪去、只亮或強調的數字、框、對話框指向，照 Design Source 的表。
- 6-4 的主按鈕是「換你試試」；前面都是「下一步」。
- 第 1 到 3 步每一拍的對話框都不蓋住這一拍的框；第 5、6 步在部分風格可以蓋到一部分（見 Decisions）；第 4 步的對話框在盤面下方，不蓋住第 3 欄；練習的對話框不蓋住練習的框（390×844 與 375×667、中英文）。
- 四個練習的框照表，沒有點擊提示同心圓。點對、點錯、提示的行為不變。
- 動態效果關閉時，各拍照樣一拍一拍出現，沒有亮起效果（沿用現有行為）。
- WebKit、Firefox、WebGL 失效時沒有新的分支：這次只改課程內容，畫法都是現有的。

**資料形狀**
- 文字鍵在 `lessons.content.hiddenSubset.*` 底下，中英文都要：
  - 新增：`lookAtDigitBeat1`–`lookAtDigitBeat4`、`takenBeat1`–`takenBeat4`、`complementBeat3`–`complementBeat5`、`newBoard`、`notThreeBeat1`、`notThreeBeat2`。
  - 移除：`threeDigitsBeat1`–`threeDigitsBeat3`、`onlyPlaces`、`removeBeat1`、`removeBeat2`、`complementWhy`、`complementSize`、`quadRemoveBeat1`–`quadRemoveBeat4`。
  - 改句子：`complementBeat1`、`complementBeat2`（英文不變）、`quadBeat1`–`quadBeat4`、`pickPrompt`、`alonePickPrompt`、`alonePickWrong`。
  - 其他鍵不變。
- 中文句子照 Design Source 的表，一字不改（表中括號裡的說明不是句子）。`newBoard` 是畫面 4，`notThreeBeat1`–`2` 是 5-1、5-2，`quadBeat1`–`4` 是 6-1 到 6-4。
- `alonePickWrong`（第 9 步答錯）不在畫布上，改成和 1-3 的講法一致：`不是這格。在第 8 欄找三個數字，合起來只出現在三格。`
- 英文：
  - `lookAtDigitBeat1`：`This time, look for three digits at once. Start with 5 in row 8: it's a candidate only in columns 2 and 8.`
  - `lookAtDigitBeat2`：`Now 8: it's only in columns 2 and 9.`
  - `lookAtDigitBeat3`：`7 is in columns 2, 8 and 9. No digit needs all three cells: together, they still fit only these three.`
  - `lookAtDigitBeat4`：`Row 8 needs 5, 7 and 8, but only these three cells can hold them. So these cells must be 5, 7 and 8. We just don't know which goes where yet.`
  - `takenBeat1`：`5, 7 and 8 take these three cells, so there's no room left for anything else.`
  - `takenBeat2`：`So row 8, column 8 loses its 1.`
  - `takenBeat3`：`Row 8, column 9 loses its 1 too.`
  - `takenBeat4`：`These three digits hide among other candidates, so they're called a hidden triple.`
  - `complementBeat1`：`Now look at row 8's remaining empty cells: columns 4, 5 and 6.`
  - `complementBeat3`：`That's no accident. Take away a hidden group's cells, and the empty cells left in its row, column or box always form a naked group.`
  - `complementBeat4`：`The naked triple's 1, 6 and 9 remove these same two 1s: both groups remove the same candidates.`
  - `complementBeat5`：`So finding either group is enough. With nine cells at most, one of the two always has four or fewer: look for the smaller one.`
  - `newBoard`：`Three digits must fit exactly three cells. Here's a new board: look at 2, 3 and 6 in column 3.`
  - `notThreeBeat1`：`They're spread over four cells: rows 1, 4, 5 and 7.`
  - `notThreeBeat2`：`Three digits can't fill four cells: no hidden triple, so nothing goes yet.`
  - `quadBeat1`：`Now add 9: it's only in rows 4 and 5, still inside these four cells.`
  - `quadBeat2`：`Four digits fit only these four cells, so 2, 3, 6 and 9 must take them.`
  - `quadBeat3`：`Every other candidate in these four cells can go.`
  - `quadBeat4`：`These four cells are called a hidden quad.`
  - `pickPrompt`：`Hidden triples show up in boxes too. In box 6, the digits 1, 4 and 9 are candidates in only three cells between them. Tap those three cells.`
  - `alonePickPrompt`：`Columns work the same way. Column 8 has a hidden triple. Tap its three cells.`
  - `alonePickWrong`：`Not this one. In column 8, look for three digits that are candidates in only three cells between them.`
- 型別不變。

**驗收**
- `lessonContent.test.ts`：
  - 分拍名單加入五步，`MARKS_BEFORE_BEATS` 拿掉 `hiddenSubset` 的五筆，`FRAMED_STEPS` 加入五步。
  - 用 `it.each` 依 Design Source 表，檢查十九拍的範圍、圖樣、刪去、只亮與強調的數字、框、對話框指向、文字鍵（鍵的順序，不是句子內容）。
  - `newBoard` 不分拍，範圍、圖樣、強調的數字、框照表，沒有刪去，盤面和 `quad` 相同、和 `complement` 不同。
  - `taken` 帶 `technique: "hiddenTriple"`，`quad` 帶 `technique: "hiddenQuad"`。
  - 例題盤面：只亮的數字在這一列或這一欄的位置，照拍子框的格子；2、3、6 合起來在四格，加上 9 還是同樣四格。
  - 「complementary subsets」改用 `taken` 和 `complement` 第二拍，並檢查剩下三格的數字能刪去的，剛好是 `complement` 標出的那兩個 1。
  - 四個練習的框照表，沒有 `tapHere`；兩個找三數組的練習都不標出要找的三格。
  - 步驟順序是 `lookAtDigit`、`taken`、`complement`、`newBoard`、`notThree`、`quad`、pick follow、remove follow、pick alone、remove alone、done。
- 既有的檢查都要通過：`verifyLessonStep`（`taken`、`quad` 的刪去要是該技巧在例題盤面上找得到的）、「自己找只框題目講的範圍」、「練習靠提示解得開」、每個字都有兩種語言。
- 用 `grep` 確認兩個翻譯檔的 `hiddenSubset` 底下沒有舊鍵。
- `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠。
- 瀏覽器與模擬器走查（規劃 session）：見 tasks 3.2。

**範圍**
- 範圍內：`HIDDEN_SUBSET` 的講解步驟、練習的框與兩個題目、它的中英文文字、相關測試、規格。
- 範圍外：其他課、課程畫面、疊加標示的行為、風格樣式、對話框擺放規則、練習的盤面與提示、例題盤面。

## Risks / Trade-offs

- [第 5、6 步的對話框在六種風格會蓋到框]：owner 接受，玩家可以隱藏對話框。之後想改，選項寫在 Decisions。
- [第 9 步題目變長]：375×667 中英文和 390×844 英文，答錯或提示時對話框離底部列 12px（量測）。走查時確認其他風格沒有壓到底部列。
- [幾句中文最後一行很短]：1-1 在 390 和 375、1-2、4、6-3 在 375 的最後一行只剩一到三個字（量測）。owner 選擇維持原句。
- [第 10 步不會出現 `aloneKeep`]：三格都有能刪的候選數，沒有「這格不用刪」的情況。型別要求這個鍵，句子保留。
- [文字鍵改名，舊鍵殘留]：「每個字都有兩種語言」的測試只檢查用到的鍵，抓不到沒用到的舊鍵。兩個翻譯檔都手動刪掉舊鍵，再用 `grep` 確認。

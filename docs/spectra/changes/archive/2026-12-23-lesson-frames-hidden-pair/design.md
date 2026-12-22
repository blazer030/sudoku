## Context

唯一候選數、宮區塊摒除、行列區塊摒除、顯性數對四課已經定下其他課要照的排法：
- 一拍只標它在講的地方。看整個範圍就框範圍，看其中幾格就框那幾格；相連的格子一個框，不相連的各畫一個框。
- 先講完結論，最後才講技巧的名字；加一步「不是就不行」的反例。
- 要先推理才知道點哪一格的練習，不放點擊提示。

owner 決定一課一個 change。每一句都在對話框裡（lesson-panel-redesign，2026-12-08 封存）。

現況（`HIDDEN_PAIR`，src/domain/lessons/content/medium.ts）有 10 步：
- `firstDigit`、`secondDigit`、`onlyPlaces`、`noRoom`：都是整句，前兩步用 `noteDigit` 只亮 2、只亮 9。
- `remove`：兩拍，刪去 (9,8) 的 4，`technique: "hiddenPair"`。
- 四個練習（pick、remove 各兩個），最後是完成。

這些步驟都沒有 `framed`。`hiddenPair.remove` 列在測試的 `MARKS_BEFORE_BEATS` 裡（src/__tests__/domain/lessons/content/marksBeforeBeats.ts），要求分拍後最後一拍的盤面等於分拍前的標示。

分工：規劃與驗收在規劃 session，寫程式在開發 session。tasks 第 3 組標明誰做。

## Design Source

- 來源：設計畫布「課程逐步分解」 https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1 的 `HiddenPair.dc.html` 第 2 版（畫布版本 1797959625-fe7d），2026-12-23 定案。
- 本機快取（gitignored，不 commit）在 `.spectra/design-cache/lesson-frames-hidden-pair/`：`HiddenPair.dc.html`（畫板）、`copy-v2.json`（中英文句子）、`hidden-pair-v2.diff`（設計 session 拍圖用的草稿，供參考；鍵名和英文以這份 design 為準）。
- 畫布上的圖是設計 session 把 develop 499ca62e 複製一份、照這份排法改完後實拍的（390×844、minimal、中文、動態關閉）。
- 畫布只決定這些：步驟、每拍的句子、範圍、圖樣、刪去的候選數、只亮或強調的數字、框、對話框指向。顏色、框、對話框、底部列的樣子沿用 App 九種風格現有的畫法，不從畫布取值。

| 畫面 | 句子（中文） | 圖樣 | 刪去 | 數字 | 框 | 對話框指向 |
| ---- | ------------ | ---- | ---- | ---- | -- | ---------- |
| 1-1 | 這次從數字找起。第 9 列的 2，候選數只出現在第 6 欄和第 8 欄。 | 無 | 無 | 只亮 2 | (9,6)、(9,8)，各一個框 | (9,6) |
| 1-2 | 再看 9：也只出現在第 6 欄和第 8 欄。 | 無 | 無 | 只亮 9 | (9,6)、(9,8)，各一個框 | (9,8) |
| 1-3 | 第 9 列一定要有 2 和 9，卻只有這兩格能放，所以這兩格一定一格是 2、一格是 9。 | (9,6) (9,8) | 無 | 強調 2、9 | (9,6)、(9,8)，各一個框 | (9,8) |
| 2-1 | 這兩格被 2 和 9 占走，就放不下別的數字。 | (9,6) (9,8) | 無 | 強調 2、9 | (9,6)、(9,8)，各一個框 | (9,8) |
| 2-2 | 所以第 9 列第 8 欄可以刪去 4。 | 同上 | (9,8) 的 4 | 強調 2、9 | (9,8) | (9,8) |
| 2-3 | 這次刪的是數對自己格子裡的候選數。 | 同上 | 同上 | 強調 2、9 | (9,6)、(9,8)，各一個框 | (9,8) |
| 2-4 | 這一對藏在別的候選數之間，所以叫隱性數對。 | 同上 | 同上 | 強調 2、9 | (9,6)、(9,8)，各一個框 | (9,8) |
| 3-1 | 兩個數字要剛好在同樣兩格才行。第 9 列的 1 在第 3 欄和第 7 欄。 | 無 | 無 | 只亮 1 | (9,3)、(9,7)，各一個框 | (9,3) |
| 3-2 | 8 在第 2 欄和第 3 欄，跟 1 只有第 3 欄相同。不是同樣兩格，就不是數對，什麼都不能刪。 | 無 | 無 | 只亮 8 | (9,2)、(9,3)，相連一個框 | (9,2) |

第 1 到 3 步的範圍都是第 9 列，都有 `dimOthers`。

| 練習 | 題目（中文） | 範圍 | 圖樣 | 框 |
| ---- | ------------ | ---- | ---- | -- |
| 4 跟著做・點格 | 欄裡也找得到隱性數對。第 7 欄的 2 和 7，都只出現在兩格。點出這兩格。（前面加一句） | 第 7 欄 | — | 第 7 欄 |
| 5 跟著做・刪候選數 | 這兩格留給 2 和 7。哪一格還有別的候選數？點它。（不變） | 第 7 欄 | (2,7) (7,7) | (2,7)、(7,7)，各一個框 |
| 6 自己找・點格 | 宮裡也一樣。第 3 宮有一組隱性數對。點出這兩格。（前面加一句） | 第 3 宮 | — | 第 3 宮 |
| 7 自己找・刪候選數 | 這兩格留給 3 和 7，其他候選數都能刪。兩格各點一下。（不變） | 無（照舊） | (1,7) (1,9) | 第 3 宮 |

- 座標都是「列, 欄」，從 1 數起。
- 「只亮」是 `noteDigit`：其他候選數變淡。「強調」是 `emphasized`：圖樣格裡的這些候選數會強調。
- 設計 session 量到的（390×844 與 375×667、中英文，minimal）：沒有一張的對話框蓋到框；講解九拍都在第 9 列上方；3-2 英文 375 最高，101px。規劃 session 沒有重量，task 3.2 走查時確認。

## Goals / Non-Goals

**Goals:**

- 隱性數對照畫布排：每拍框住這一拍講的地方，結論講完才講名字。
- 「刪的是數對自己格子裡的候選數」自成一拍，不和刪去擠在一起。
- 講解裡就講到什麼情況不是數對；第一次出現欄、宮的題目先說一句欄、宮也有。
- 四個練習都有框，不擋住玩家要看的格子。

**Non-Goals:**

- 其他課。
- 框、對話框、底部列、亮起效果的外觀；對話框的擺放規則。
- 課程畫面的程式；標示疊加的行為（只補說明與測試）。
- 練習的盤面、提示、答對答錯的句子。
- 遊戲的提示模式、解題演示、遊戲回顧：它們不顯示課程，不受影響；這次沒有遊戲頁和解題演示共用的畫面要動。

## Decisions

### 隱性數對和前面五課一樣，算 owner 重排過的課

做法：
- `MARKS_BEFORE_BEATS` 拿掉 `hiddenPair.remove`。
- 分拍名單測試另列 `hiddenPair.lookAtDigit`、`hiddenPair.taken`、`hiddenPair.notSame`。
- 這三步也加進 `FRAMED_STEPS`，讓「每拍都有框、對話框指在框裡」的測試涵蓋到。

原因：步驟重新切過，最後一拍的盤面不再對應分拍前的某一步。三步的盤面改由新需求的表格把關。

### 同一步裡換「只亮的數字」，用一拍的 noteDigit 取代前一拍的

- 1-1、1-2 各自寫 `noteDigit: 2`、`noteDigit: 9`；3-1、3-2 各自寫 1、8。`mergeMarks` 裡數字類的標示本來就是後一拍取代前一拍。
- 1-3 要 2 和 9 一起看，寫 `noteDigit: undefined` 把前一拍的「只亮 9」清掉。這也是 `mergeMarks` 現在的行為（後面的物件展開時，明寫的 `undefined` 會蓋掉前面的值），型別檢查允許。
- 這個用法是第一次出現，所以在 src/domain/lessons/Lesson.ts 的 `StepMarks.noteDigit` 註解寫明「一拍明寫 undefined 就清掉前一拍的」，並在 stepMarks.test.ts 加一條測試釘住 `addBeat` 的這個行為，免得以後改疊加方式時默默壞掉。

考慮過的做法：
- 1-3 拆成獨立的一步：不選。三拍是一段推論，分步會多一段進度條，也離開 owner 定案的畫面。
- 仿照 `range`、`targets` 在 `LessonBeat` 加一個欄位：不選。多一種寫法，而現有的疊加已經做得到。

### 例題盤面不換，反例用同一列的 1 和 8

第 9 列裡只出現在兩格的候選數是 1（第 3、7 欄）、2（第 6、8 欄）、8（第 2、3 欄）、9（第 6、8 欄），所以 1 和 8 是這一列唯一能用的反例。第 3 欄同時出現在兩拍的框裡，正好說明只有一格相同還不夠；3-2 的句子把這點講出來，因為那時 1 的框已經不在畫面上。

`notSame` 不標圖樣：這兩格不是數對，標了會像在說它們是。

### 練習的框：找數對框欄或宮，刪候選數看對話框會不會擋住

- 第 4、6 步框題目講的第 7 欄、第 3 宮。
- 第 5 步框數對兩格：要刪的就在這兩格裡，對話框在盤面下方，不擋。
- 第 7 步框整個第 3 宮：只框兩格時，對話框會放在第 1 列正下方，蓋住第 3 宮的第 2、3 列，玩家沒辦法再確認 3 和 7 只在這兩格。
- 第 7 步的 `range` 照舊不設：現有測試要求「自己找」的範圍只能是題目點名的列、欄、宮，而這一題沒有點名；框不受這條限制。
- 都不加 `tapHere`。

### 欄和宮在題目前各加一句，不加示範步

講解盤面上欄、宮裡「兩個數字只在同樣兩格」的例子，兩格都沒有別的候選數，其實是顯性數對，拿來示範會和 2-4 的「藏在別的候選數之間」矛盾。改在第 4、6 步的題目前加一句。

## Implementation Contract

**行為**
- 進隱性數對，底部列的進度條是 8 段。第 1 步三拍、第 2 步四拍、第 3 步兩拍。
- 每拍的句子、圖樣、刪去、只亮或強調的數字、框、對話框指向，照 Design Source 的表。
- 1-3 時第 9 列其他候選數不再因為「只亮 9」而變淡。
- 3-2 的主按鈕是「換你試試」；前面各拍都是「下一步」。
- 每一拍的對話框都不蓋住這一拍的框；第 7 步的對話框不蓋住第 3 宮（390×844 與 375×667、中英文）。
- 四個練習的框照表，沒有點擊提示同心圓。點對、點錯、提示的行為不變。
- 動態效果關閉時，各拍照樣一拍一拍出現，沒有亮起效果（沿用現有行為）。
- WebKit、Firefox、WebGL 失效時沒有新的分支：這次只改課程內容，畫法都是現有的。

**資料形狀**
- 文字鍵在 `lessons.content.hiddenPair.*` 底下，中英文都要：
  - 新增：`lookAtDigitBeat1`–`lookAtDigitBeat3`、`takenBeat1`–`takenBeat4`、`notSameBeat1`、`notSameBeat2`。
  - 移除：`firstDigit`、`secondDigit`、`onlyPlaces`、`noRoom`、`removeBeat1`、`removeBeat2`（`onlyPlaces` 的句子不變，改名為 `lookAtDigitBeat3`，和其他課的拍一致）。
  - 改句子：`pickPrompt`、`alonePickPrompt`（前面各加一句）。
  - 其他鍵不變。
- 中文句子照 Design Source 的表，一字不改。
- 英文：
  - `lookAtDigitBeat1`：`This time, start from a digit. In row 9, 2 is a candidate only in columns 6 and 8.`
  - `lookAtDigitBeat2`：`Now 9: it's also a candidate only in columns 6 and 8.`
  - `lookAtDigitBeat3`：`Row 9 needs a 2 and a 9, and only these two cells can hold them. So one of them is 2 and the other is 9.`
  - `takenBeat1`：`2 and 9 take these two cells, so there's no room left for anything else.`
  - `takenBeat2`：`So row 9, column 8 loses its 4.`
  - `takenBeat3`：`This time the candidate goes from the pair's own cell.`
  - `takenBeat4`：`The pair hides among other candidates, so it's called a hidden pair.`
  - `notSameBeat1`：`The two digits must share exactly the same two cells. In row 9, 1 is in columns 3 and 7.`
  - `notSameBeat2`：`8 is in columns 2 and 3: only column 3 is shared with 1. Not the same two cells, so it's no pair, and nothing can be removed.`
  - `pickPrompt`：`Hidden pairs show up in columns too. In column 7, the 2 and the 7 are candidates in only two cells. Tap those two cells.`
  - `alonePickPrompt`：`Boxes work the same way. Box 3 has a hidden pair. Tap its two cells.`
- 型別不變。

**驗收**
- `stepMarks.test.ts`：一拍明寫 `noteDigit: undefined` 會清掉前一拍的；沒寫的話會留著。
- `lessonContent.test.ts`：
  - 分拍名單加入三步，`MARKS_BEFORE_BEATS` 拿掉 `hiddenPair.remove`，`FRAMED_STEPS` 加入三步。
  - 用 `it.each` 依 Design Source 表，檢查九拍的範圍、圖樣、刪去、`noteDigit`、強調的數字、框、對話框指向、文字鍵（鍵的順序，不是句子內容）。
  - `taken` 帶 `technique: "hiddenPair"`。
  - 反例：例題盤面第 9 列的 1 和 8 各只在兩格，而且不是同樣兩格；`notSame` 每拍框的格子就是那個數字的兩格。
  - 四個練習的框照表，沒有 `tapHere`；兩個找數對的練習都不標出要找的兩格。
  - 步驟順序是 `lookAtDigit`、`taken`、`notSame`、pick follow、remove follow、pick alone、remove alone、done。
- 既有的檢查都要通過：`verifyLessonStep`（`taken` 的刪去要是隱性數對在例題盤面上找得到的）、「自己找只框題目講的範圍」、「練習靠提示解得開」、每個字都有兩種語言。
- 用 `grep` 確認兩個翻譯檔的 `hiddenPair` 底下沒有舊鍵。
- `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠。
- 瀏覽器走查（規劃 session）：見 tasks 3.2。

**範圍**
- 範圍內：`HIDDEN_PAIR` 的講解步驟、練習的框與兩個題目、它的中英文文字、`noteDigit` 的註解與測試、相關測試、規格。
- 範圍外：其他課、課程畫面、疊加標示的行為、風格樣式、對話框擺放規則、練習的盤面與提示、例題盤面。

## Risks / Trade-offs

- [對話框位置只在 minimal 量過]：其他風格的邊框和字體不同，高度可能差一點。task 3.2 九種風格都走一遍；有哪一拍蓋住框，回到規劃 session 決定，不在開發時自行改規則。
- [3-2 講 8 時，1 的框已經不在]：「一拍只標它在講的地方」的結果，句子用「跟 1 只有第 3 欄相同」補上。已告知 owner。
- [第 4 步英文題目變長]：375×667 英文答錯和提示時，設計 session 量到對話框離底部列 12px。走查時確認沒有壓到。
- [文字鍵改名，舊鍵殘留]：「每個字都有兩種語言」的測試只檢查用到的鍵，抓不到沒用到的舊鍵。兩個翻譯檔都手動刪掉舊鍵，再用 `grep` 確認。

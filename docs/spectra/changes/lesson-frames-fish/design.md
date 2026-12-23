## Context

前面各課已經定下其他課要照的排法：
- 一拍只標它在講的地方。看整個範圍就框範圍，看其中幾格就框那幾格；相連的格子一個框，不相連的各畫一個框。
- 先講完結論，最後才講技巧的名字；加一步「不是就不行」的反例。
- 要先推理才知道點哪一格的練習，不放點擊提示。
- 困難組的連線（X-Wing 定下）：全部用虛線，只在看出形狀的那一拍畫；練習不畫。

owner 決定一課一個 change。每一句都在對話框裡（lesson-panel-redesign，2026-12-08 封存）。

現況（`FISH`，src/domain/lessons/content/hard.ts）有 12 步：
- `threeRows` 三拍、`threeColumns` 整句、`caseOne` 與 `caseTwo` 各三拍、`remove` 一拍（`technique: "swordfish"`）、`jellyfish` 整句、`jellyfishRemove` 三拍（`technique: "jellyfish"`）。
- 四個練習（跟著做點格、刪候選數，自己找點格、刪候選數），最後是完成。

這些步驟都沒有 `framed`；列用實線、欄用虛線，跟著做刪候選數的練習也有連線。`fish.threeRows`、`caseOne`、`caseTwo`、`remove`、`jellyfishRemove` 列在測試的 `MARKS_BEFORE_BEATS` 裡（src/__tests__/domain/lessons/content/marksBeforeBeats.ts），要求分拍後最後一拍的盤面等於分拍前的標示。`lessonContent.test.ts` 有一條檢查拿 `jellyfish` 當「先看形狀、下一步才刪」的例子。`useLessonBeats.test.ts` 和 `useLessonSession.test.ts` 拿 `threeColumns` 當「不分拍的講解」的例子。

分工：規劃與驗收在規劃 session，寫程式在開發 session。tasks 第 3 組標明誰做。

## Design Source

- 來源：設計畫布「課程逐步分解」 https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1 的 `Fish.dc.html` 第 2 版（畫布版本 1798032449-0eee），2026-12-23 定案。
- 本機快取（gitignored，不 commit）在 `.spectra/design-cache/lesson-frames-fish/`：`Fish.dc.html`（畫板）、`fish-v2.diff`（設計 session 拍圖用的草稿，供參考；以這份 design 為準）。
- 畫布和草稿的第 11 步題目是舊句子。owner 定案時一起改了，以這份 design 的句子為準。
- 畫布上的圖是設計 session 把 develop 複製一份、照這份排法改完後實拍的（390×844、minimal、中文、動態關閉）。
- 畫布只決定這些：步驟、每拍的句子、範圍、圖樣、亮起的格子、刪去的候選數、連線、框、對話框指向。顏色、框、連線、對話框、底部列的樣子沿用 App 九種風格現有的畫法，不從畫布取值。

| 畫面 | 句子（中文） | 範圍 | 圖樣 | 亮起 | 刪去 | 連線 | 框 | 對話框指向 |
| ---- | ------------ | ---- | ---- | ---- | ---- | ---- | -- | ---------- |
| 1-1 | X-Wing 用兩條線，這次換成三條。只看 9：第 1 列的 9 只剩兩個位置，第 1 欄和第 8 欄。 | 第 1 列 | 無 | 無 | 無 | 無 | (1,1)(1,8) | (1,1) |
| 1-2 | 第 3 列的 9 剩第 4 欄和第 8 欄。 | 第 3 列 | 無 | 無 | 無 | 無 | (3,4)(3,8) | (3,4) |
| 1-3 | 第 6 列的 9 剩第 1 欄和第 4 欄。 | 第 6 列 | 無 | 無 | 無 | 無 | (6,1)(6,4) | (6,1) |
| 1-4 | 三列合起來，9 只落在三欄：第 1、4、8 欄。 | 第 1、4、8 欄 | S | 無 | 無 | L | S | (6,1) |
| 2-1 | 假設第 1 列的 9 在第 1 欄。 | 無 | S | (1,1) | 無 | 無 | (1,1) | (1,1) |
| 2-2 | 第 1 欄有 9 了，第 6 列的 9 就只能在第 4 欄。 | 無 | S | (1,1)(6,4) | 無 | 無 | (6,4) | (6,4) |
| 2-3 | 第 4 欄有 9 了，第 3 列的 9 就只能在第 8 欄。 | 無 | S | (1,1)(6,4)(3,8) | 無 | 無 | (3,8) | (3,8) |
| 3-1 | 反過來，假設第 1 列的 9 在第 8 欄。 | 無 | S | (1,8) | 無 | 無 | (1,8) | (1,8) |
| 3-2 | 第 8 欄有 9 了，第 3 列的 9 就只能在第 4 欄。 | 無 | S | (1,8)(3,4) | 無 | 無 | (3,4) | (3,4) |
| 3-3 | 第 4 欄有 9 了，第 6 列的 9 就只能在第 1 欄。 | 無 | S | (1,8)(3,4)(6,1) | 無 | 無 | (6,1) | (6,1) |
| 4-1 | 不管是哪一種，這三欄的 9 都在這六格裡，一欄一個。這三欄的其他格就不能是 9。 | 第 1、4、8 欄 | S | 無 | 無 | 無 | S | (6,4) |
| 4-2 | 所以第 2 列第 8 欄的 9 可以刪去。 | 第 1、4、8 欄 | S | 無 | (2,8) 的 9 | 無 | (2,8) | (2,8) |
| 4-3 | 三列各要一個 9，卻只有這三欄可放，一欄一個，剛好占滿。這就是 Swordfish。 | 第 1、4、8 欄 | S | 無 | (2,8) 的 9 | 無 | S | (6,1) |
| 5-1 | 要找 Swordfish，一樣先選一個數字，再找三列，它的位置合起來剛好落在三欄。 | 第 1、3、6 列 | 無 | 無 | 無 | 無 | S | (6,1) |
| 5-2 | 把第 6 列換成第 2 列，9 就散在五欄：第 1、2、4、5、8 欄。三列占不滿五欄，不能刪。 | 第 1、2、3 列 | 無 | 無 | 無 | 無 | (1,1)(1,8)(2,2)(2,5)(2,8)(3,4)(3,8) | (3,4) |
| 6-1 | 欄也可以這樣找。第 2 欄的 9 有三個位置：第 2、4、5 列。 | 第 2 欄 | C2 | 無 | 無 | 無 | C2 | (5,2) |
| 6-2 | 第 5 欄的 9 也在第 2、4、5 列。 | 第 2、5 欄 | C2、C5 | 無 | 無 | 無 | C2、C5 | (5,5) |
| 6-3 | 第 7 欄的 9 只在第 4、5 列。少一個沒關係，三欄合起來還是只有三列。從欄看，第 2 列就配得上了。 | 第 2、5、7 欄 | C2、C5、C7 | 無 | 無 | 無 | C2、C5、C7 | (5,7) |
| 6-4 | 從欄找起，就刪這三列的其他格。第 2 列第 8 欄的 9 一樣可以刪去。 | 第 2、4、5 列 | C2、C5、C7 | 無 | (2,8) 的 9 | 無 | (2,8) | (2,8) |
| 7-1 | 換一個盤面，這次看四列的 6。第 2 列只剩第 5、9 欄，第 3 列只剩第 1、3 欄。 | 第 2、3 列 | 無 | 無 | 無 | 無 | (2,5)(2,9)(3,1)(3,3) | (3,3) |
| 7-2 | 第 6 列只剩第 1、5 欄，第 7 列只剩第 3、9 欄。 | 第 6、7 列 | 無 | 無 | 無 | 無 | (6,1)(6,5)(7,3)(7,9) | (7,3) |
| 7-3 | 四列合起來，6 只落在四欄：第 1、3、5、9 欄。 | 第 1、3、5、9 欄 | J | 無 | 無 | M | J | (7,3) |
| 8-1 | 四列的 6 占滿這四欄，一欄一個，其他格就不能是 6。 | 第 1、3、5、9 欄 | J | 無 | 無 | 無 | J | (7,3) |
| 8-2 | 所以第 1 列第 9 欄、第 8 列第 3 欄和第 9 欄的 6 都可以刪去。 | 第 1、3、5、9 欄 | J | 無 | R | 無 | (1,9)(8,3)(8,9) | (8,3) |
| 8-3 | 四條線的叫 Jellyfish。道理都一樣：幾條線，就剛好占滿幾條交叉的線。 | 第 1、3、5、9 欄 | J | 無 | R | 無 | 無 | (7,3) |

- 座標都是「列, 欄」，從 1 數起。
- S 是 Swordfish 的六格 (1,1)(1,8)(3,4)(3,8)(6,1)(6,4)。L 是六條連線：(1,1)–(1,8)、(3,4)–(3,8)、(6,1)–(6,4)、(1,1)–(6,1)、(3,4)–(6,4)、(1,8)–(3,8)，數字 9。
- C2 是 (2,2)(4,2)(5,2)，C5 是 (2,5)(4,5)(5,5)，C7 是 (4,7)(5,7)。
- J 是 Jellyfish 的八格 (2,5)(2,9)(3,1)(3,3)(6,1)(6,5)(7,3)(7,9)。M 是八條連線：(2,5)–(2,9)、(3,1)–(3,3)、(6,1)–(6,5)、(7,3)–(7,9)、(3,1)–(6,1)、(3,3)–(7,3)、(2,5)–(6,5)、(2,9)–(7,9)，數字 6。
- R 是 (1,9)、(8,3)、(8,9) 的 6。
- 連線都是虛線（`"weak"`）。
- 相連的格子共用一個框：5-2 的 (1,8)(2,8)(3,8)，6-1 到 6-3 每一欄的第 4、5 列。其他格各畫一個。這是現有 `framed` 的畫法，不用另外處理。
- 第 1 到 6 步用 `SWORDFISH_SHOW_BOARD`，都有 `noteDigit: 9`、`emphasized: [9]`、`dimOthers: true`；第 7、8 步用 `JELLYFISH_SHOW_BOARD`，數字是 6。
- 第 1、5、6、7 步的「範圍」每一拍取代前一拍的，用分拍現有的 `range` 欄位；第 4、8 步的範圍和圖樣放在 `marks`。

| 練習 | 題目（中文） | 範圍 | 圖樣 | 框 |
| ---- | ------------ | ---- | ---- | -- |
| 9 跟著做・點格 | 看第 3、6、9 列的 5。點出 5 所在的六個格子。（不變） | 第 3、6、9 列 | — | 三列各一個框 |
| 10 跟著做・刪候選數 | 第 2、3、6 欄上，還有哪一格的 5 可以刪？點它。（不變） | 第 2、3、6 欄 | (3,3)(3,6)(6,2)(6,3)(9,2)(9,6) | 第 2、3 欄一個框、第 6 欄一個框 |
| 11 自己找・點格 | 這次從欄找：有三欄的 2，合起來只落在三列。點出這六格。（改寫） | 無 | — | 無 |
| 12 自己找・刪候選數 | 第 4、6、9 列上，還有哪一格的 2 可以刪？點它。（改寫） | 第 4、6、9 列 | (4,1)(4,9)(6,1)(6,4)(9,4)(9,9) | 三列各一個框 |

- 第 11、12 步的新盤面（`SWORDFISH_ALONE_BOARD`，沒有先刪掉的候選數）：`940130056013506049652479831070943160436710905091065473024301600180607304360004510`，數字 2。第 11 步要點的六格就是第 12 步的圖樣；第 12 步的答案是 (9,5) 的 2。
- 第 11 步的提示：先 `aloneHintColumns`（範圍第 1、4、9 欄），再 `aloneHintRows`（標出六格）。第 12 步的提示：先 `aloneHintRows`（標出六格），再 `aloneHintAnswer`（亮起 (9,5)）。
- 規劃 session 用另外寫的程式核對過兩個盤面（量測）：例題盤面上 9 的 Swordfish 只有第 1、3、6 列和第 2、5、7 欄兩組，刪的都只有 (2,8)；新盤面上 2 沒有 X-Wing，Swordfish 只有第 1、4、9 欄一組，刪的只有 (9,5)。

量測（設計 session 量 390×844 與 375×667、中英文、minimal、blueprint、pixel，共 12 組，各 50 個畫面；規劃 session 用同一份量測資料重算過）：
- 中文沒有一張的對話框蓋到當下的框。
- 英文有四拍蓋到一個有框的格子：

| 畫面 | 被蓋的格子 | 蓋住多少 | 幾組（英文共 6 組） |
| ---- | ---------- | -------- | ------------------- |
| 5-1 | (3,4) | 100% | 1（blueprint 375×667） |
| 7-2 | (6,5) | 62% | 1（blueprint 375×667） |
| 7-3 | (6,5) | 62%–67% | 4 |
| 8-1 | (6,5) | 62%–67% | 5 |

- 8-3 沒有框；對話框蓋住 (6,5) 62%–67%（12 組都有），英文有三組另外蓋到 (3,3) 12%–39%。
- 對話框離底部列最近 12px（第 10 步，375×667）。
- owner 看過這些數字後定案。其他六種風格、和改寫後的第 11 步題目都沒有量，task 3.2 走查時確認。

## Goals / Non-Goals

**Goals:**

- Swordfish 照畫布排：每拍框住這一拍講的地方，結論講完才講名字。
- 用一句話說清楚為什麼可以刪：三列各要一個，只有三欄可放，剛好占滿。這句話換成四條線也成立，Jellyfish 接著用。
- 怎麼找：三列的位置合起來剛好三欄；附一個散在五欄的反例。
- 從欄找也講一遍，並說明一條線有三個位置、或只有兩個，都可以；自己找的練習就考從欄找。
- 練習有框，答案只有一組。

**Non-Goals:**

- 其他課；課程清單與提示說明的用詞。
- 框、對話框、連線、底部列、亮起效果的外觀；對話框的擺放規則。
- 課程畫面的程式；標示疊加的行為；假設步驟的叉。
- 跟著做的練習盤面、句子與提示。
- 遊戲的提示模式、解題演示、遊戲回顧：它們不顯示課程，不受影響。

## Decisions

### Swordfish 與 Jellyfish 算 owner 重排過的課

做法：
- `MARKS_BEFORE_BEATS` 拿掉 `fish` 的五筆。
- 分拍名單測試另列 `fish.threeRows`、`caseOne`、`caseTwo`、`remove`、`findIt`、`columns`、`fourRows`、`jellyfishRemove`。
- 前七步加進 `FRAMED_STEPS`。`jellyfishRemove` 最後一拍沒有框，不能加，另寫測試（見下一條）。

原因：步驟重新切過，最後一拍的盤面不再對應分拍前的某一步。盤面改由新需求的表格把關。

### 最後一拍講通則，不框，對話框指在圖樣裡

- 8-3 說「幾條線，就剛好占滿幾條交叉的線」，講的是整課的道理，不是盤面上哪幾格，所以不框。圖樣和三個刪去都留著。
- 分拍的標示會疊加，不寫 `framed` 就會留著前一拍的框，所以要明寫 `framed: []`。
- 規格原本要求有框的步驟每拍都指在框裡，這次放寬：拿掉框的那一拍，指在這一步的圖樣裡。

### 占滿的道理先走兩種假設，再用一句話說完

- 兩種假設一步一種，每拍框一格，不畫連線、不畫叉，和 X-Wing 一樣。六格串成一圈，前一拍亮起的格子留著，看得出一路推到哪。
- 4-1 講兩種情況的共同結論，4-2 刪去，4-3 才說「三列各要一個，只有三欄可放，剛好占滿」和名字。`technique: "swordfish"` 在這一步。
- 占滿的說法不靠「每列剛好兩個位置」，所以 5、6、7、8 步都能接著用。

### 連線都用虛線，只在看出形狀的兩拍畫

- 1-4 畫六條，7-3 畫八條，其他拍和練習都不畫，原因和 X-Wing 一樣：實線和虛線的差別到 X 鏈才教，連線也會壓在候選數上。

### 反例用同一個盤面，把一列換掉

- 第 6 列換成第 2 列，三列的 9 就散在五欄，正好用占滿的道理說不能刪。第 5 步不標圖樣，框就夠了。

### 從欄找用同一個盤面，每拍標出那幾格

- 第 2、5、7 欄的 9 合起來只在第 2、4、5 列，刪的也是 (2,8)。第 2、5 欄各有三個位置，第 7 欄只有兩個，正好說明「少一個沒關係」。
- 這一步每拍把框住的格子也標成圖樣，一欄一欄累加，讓對話框避開前面幾拍的格子。
- `columns` 也帶 `technique: "swordfish"`，讓 `verifyLessonStep` 用解題器核對這個刪去。

### Jellyfish 先看形狀，下一步才刪

- `fourRows` 不刪任何候選數，刪去放在下一步，照「Explanation text matches the marked cells」。
- 四列分兩拍講，一拍兩列，不一列一拍：玩家已經看過同樣的說法。

### 自己找的練習換新盤面，改成從欄找

- 一個數字還有 N 條線未定時，k 列排得成，剩下的 N−k 欄也排得成。舊盤面的 4 有六條線未定，三欄排得成就一定有三列也排得成，玩家從列找會被說錯。
- 新盤面的 2 有七條線未定，只有第 1、4、9 欄一組 Swordfish。第 1、2、5、8 列排成的 Jellyfish 也在，但題目說的是三欄六格，不會混淆。
- 用測試把「這個盤面上從列找不到 Swordfish」寫下來，以後換盤面才不會改壞。

### 練習框題目講的列或欄，第 11 步不框

- 第 9、10、12 步的題目都說了是哪幾列或哪幾欄，就框那幾列或那幾欄。
- 第 11 步只說「三欄」，沒有說哪三欄，照「Independent practice has one target」不框。都不加 `tapHere`。
- 第 10 步拿掉連線。

### 不分拍講解的測試改用 XY-Wing 的 `findPivot`

`threeColumns` 沒有了，`useLessonBeats.test.ts` 和 `useLessonSession.test.ts` 的「不分拍的講解」改拿 `XY_WING` 的 `findPivot`（整句，下一步是 `nothingToRemove`，第一拍指在第 3 列第 4 欄）。`caseOne` 的測試不變。

## Implementation Contract

**行為**
- 進這一課，底部列的進度條是 13 段。八步講解依序是四、三、三、三、二、四、三、三拍，八步都有重播鈕。
- 每拍的句子、範圍、圖樣、亮起、刪去、連線、框、對話框指向，照 Design Source 的表。
- 8-3 的主按鈕是「換你試試」；前面都是「下一步」。
- 中文時每一拍的對話框都不蓋住這一拍的框。英文可以蓋到 5-1、7-2、7-3、8-1 的一個有框的格子；8-3 可以蓋到圖樣的格子。練習的對話框不蓋住練習的框（390×844 與 375×667）。
- 練習的框照表，沒有點擊提示同心圓，沒有連線。點對、點錯、提示的行為不變。
- 動態效果關閉時，各拍照樣一拍一拍出現，沒有亮起效果（沿用現有行為）。
- WebKit、Firefox、WebGL 失效時沒有新的分支：這次只改課程內容和字型檔，畫法都是現有的。

**資料形狀**
- 文字鍵在 `lessons.content.fish.*` 底下，中英文都要：
  - 新增：`threeRowsBeat4`、`removeBeat2`、`removeBeat3`、`findItBeat1`、`findItBeat2`、`columnsBeat1`、`columnsBeat2`、`columnsBeat3`、`columnsBeat4`、`fourRowsBeat1`、`fourRowsBeat2`、`fourRowsBeat3`。
  - 移除：`threeColumns`、`jellyfish`。
- 講解的中文照 Design Source 的表，一字不改；畫面 1 到 8 依序是 `threeRows`、`caseOne`、`caseTwo`、`remove`、`findIt`、`columns`、`fourRows`、`jellyfishRemove`，第幾拍就是 `Beat` 幾。
- 練習和完成要改的中文（其他不變）：
  - `alonePickPrompt`：這次從欄找：有三欄的 2，合起來只落在三列。點出這六格。
  - `alonePickWrong`：這格不對。找三欄，2 的位置合起來只落在三列。
  - `alonePickSuccess`：找到了，這六格全落在第 4、6、9 列。
  - `alonePrompt`：第 4、6、9 列上，還有哪一格的 2 可以刪？點它。
  - `aloneWrong`：這格的 2 還不能刪。要刪的 2 在這三列上。
  - `aloneSuccess`：抓到了。第 1、4、9 欄的 2 占滿第 4、6、9 列，第 9 列其他格就不能是 2。線再多也一樣，做得好。
  - `aloneHintRows`：這六格全落在第 4、6、9 列。
  - `aloneHintColumns`：看第 1、4、9 欄的 2。
  - `aloneHintAnswer`：第 9 列第 5 欄的 2 可以刪。
  - `takeaway`：一個數字在三條線上的位置，合起來只落在另外三條線上，就是 Swordfish，四條是 Jellyfish。那幾條交叉線的其他格都能刪掉它。
- 要新增或改的英文（其他不變）：
  - `threeRowsBeat1`：`X-Wing uses two lines; this time it's three. Look only at 9: in row 1 it has just two places, columns 1 and 8.`
  - `threeRowsBeat2`：`Row 3's 9 is left with columns 4 and 8.`
  - `threeRowsBeat3`：`Row 6's 9 is left with columns 1 and 4.`
  - `threeRowsBeat4`：`Taken together, the three rows' 9s fall in just three columns: 1, 4 and 8.`
  - `caseOneBeat2`：`With column 1 holding the 9, row 6's 9 can only be in column 4.`
  - `caseOneBeat3`：`With column 4 holding the 9, row 3's 9 can only be in column 8.`
  - `caseTwoBeat2`：`With column 8 holding the 9, row 3's 9 can only be in column 4.`
  - `caseTwoBeat3`：`With column 4 holding the 9, row 6's 9 can only be in column 1.`
  - `removeBeat1`：`Either way, the three columns' 9s are in these six cells, one a column. So their other cells can't be 9.`
  - `removeBeat2`：`So the 9 in row 2, column 8 can go.`
  - `removeBeat3`：`Each row needs a 9, and only these columns can hold them, one each. That's a Swordfish.`
  - `findItBeat1`：`To find a Swordfish, again pick one digit, then look for three rows whose places together fall in just three columns.`
  - `findItBeat2`：`Swap row 6 for row 2 and the 9s spread over five columns: 1, 2, 4, 5 and 8. Three rows can't fill five columns, so nothing goes.`
  - `columnsBeat1`：`Columns work too. Column 2's 9 has three places: rows 2, 4 and 5.`
  - `columnsBeat2`：`Column 5's 9s are in rows 2, 4 and 5 too.`
  - `columnsBeat3`：`Column 7's are only in rows 4 and 5. One short is fine: together the three columns still use just three rows. Seen from columns, row 2 fits.`
  - `columnsBeat4`：`From columns, the other cells of those three rows lose it: the 9 in row 2, column 8 goes here too.`
  - `fourRowsBeat1`：`A new board, and this time the 6s of four rows. Row 2 is left with columns 5 and 9, row 3 with columns 1 and 3.`
  - `fourRowsBeat2`：`Row 6 is left with columns 1 and 5, row 7 with columns 3 and 9.`
  - `fourRowsBeat3`：`Taken together, the four rows' 6s fall in just four columns: 1, 3, 5 and 9.`
  - `jellyfishRemoveBeat1`：`The four rows' 6s fill these four columns, one a column, so their other cells can't be 6.`
  - `jellyfishRemoveBeat2`：`So the 6s in row 1, column 9 and in row 8, columns 3 and 9 can all go.`
  - `jellyfishRemoveBeat3`：`With four lines it's a Jellyfish. Same idea every time: so many lines fill exactly as many crossing lines.`
  - `alonePickPrompt`：`This time from columns: in three columns, the 2s fall in just three rows. Tap those six cells.`
  - `alonePickWrong`：`Not this one. Find three columns whose 2s fall in just three rows.`
  - `alonePickSuccess`：`Found them. These six cells all fall in rows 4, 6 and 9.`
  - `alonePrompt`：`In rows 4, 6 and 9, which other cell can lose its 2? Tap it.`
  - `aloneWrong`：`This 2 can't go yet. The one to remove is in those three rows.`
  - `aloneSuccess`：`Got it. Columns 1, 4 and 9 fill the 2s of rows 4, 6 and 9, so the rest of row 9 can't be 2. More lines, same idea. Nicely done.`
  - `aloneHintRows`：`These six cells all fall in rows 4, 6 and 9.`
  - `aloneHintColumns`：`Look at the 2s in columns 1, 4 and 9.`
  - `aloneHintAnswer`：`The 2 in row 9, column 5 can go.`
- 型別不變。
- 「係」「叉」加進霞鶩文楷和 Cubic 11 的字集，由 `npm run generate:fonts` 產生。

**驗收**
- `lessonContent.test.ts`：
  - 分拍名單加入八步，`FRAMED_STEPS` 加入前七步，`MARKS_BEFORE_BEATS` 拿掉 `fish` 的五筆。
  - 用 `it.each` 依 Design Source 表，檢查二十五拍的範圍、圖樣、亮起、刪去、連線、框、對話框指向、文字鍵（鍵的順序，不是句子內容）。
  - `remove` 和 `columns` 帶 `technique: "swordfish"`，`jellyfishRemove` 帶 `"jellyfish"`。
  - `jellyfishRemove` 第三拍沒有框，對話框指在圖樣裡。
  - 從盤面的候選數核對 `findIt`、`columns`、`fourRows` 說的話：框的是那幾條線上的所有位置，合起來是句子說的幾條交叉線。
  - 練習的框照表，沒有 `tapHere`，沒有 `links`；第 11 步不標出要找的格子，它的盤面上只有一組 Swordfish。
  - 步驟順序是八步講解、pick follow、remove follow、pick alone、remove alone、done。
- 既有的檢查都要通過：`verifyLessonStep`、「自己找只框題目講的範圍」、「練習靠提示解得開」、每個字都有兩種語言、`bundledFonts.test.ts`。
- 用 `grep` 確認兩個翻譯檔的 `fish` 底下沒有舊鍵。
- `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠。
- 瀏覽器與模擬器走查（規劃 session）：見 tasks 3.2。

**範圍**
- 範圍內：`FISH` 的講解步驟、練習的框與連線、自己找的練習盤面、它的中英文文字、字型字集、相關測試、規格。
- 範圍外：其他課、課程清單與提示說明的用詞、課程畫面、疊加標示的行為、風格樣式、對話框擺放規則、例題盤面、跟著做的練習盤面。

## Risks / Trade-offs

- [對話框位置只在三種風格量過，第 11 步的新題目沒有量]：其他風格的邊框和字體不同，高度可能差一點。task 3.2 九種風格都走一遍；中文有哪一拍蓋住框，或英文蓋到表列以外的框，回到規劃 session 決定，不在開發時自行改規則。
- [英文有四拍蓋到一個有框的格子]：玩家看不全那一格，但句子已經說出列和欄，也可以隱藏對話框。owner 看過量測後定案。
- [例題盤面從列、從欄都找得到，玩家可能以為每次都這樣]：第 5 步的反例和第 11 步只能從欄找的盤面會讓他看到不一定。
- [字型檔重新產生]：`generate:fonts` 會從網路下載來源字型，也可能讓沒有變字集的字型檔產生不同的位元。只 commit 內容真的變了的檔案，並確認沒有少字（`bundledFonts.test.ts`）。
- [文字鍵改名，舊鍵殘留]：「每個字都有兩種語言」的測試只檢查用到的鍵，抓不到沒用到的舊鍵。兩個翻譯檔都手動刪掉舊鍵，再用 `grep` 確認。

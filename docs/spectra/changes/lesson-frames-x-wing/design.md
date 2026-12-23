## Context

中等組各課已經定下其他課要照的排法：
- 一拍只標它在講的地方。看整個範圍就框範圍，看其中幾格就框那幾格；相連的格子一個框，不相連的各畫一個框。
- 先講完結論，最後才講技巧的名字；加一步「不是就不行」的反例。
- 要先推理才知道點哪一格的練習，不放點擊提示。

owner 決定一課一個 change。每一句都在對話框裡（lesson-panel-redesign，2026-12-08 封存）。X-Wing 是困難組第一課，這次也定下困難組連線的畫法。

現況（`X_WING`，src/domain/lessons/content/hard.ts）有 13 步：
- `rowOne`、`rowTwo`、`caseOne`、`caseTwo` 各兩拍，`bothCases` 整句，`remove` 一拍（`technique: "xWing"`），`findIt`、`findMatch` 整句。
- 四個練習（跟著做點格、刪候選數，自己找點格、刪候選數），最後是完成。

這些步驟都沒有 `framed`；列用實線、欄用虛線連起四個角，跟著做刪候選數的練習也有連線。`xWing.rowOne`、`rowTwo`、`caseOne`、`caseTwo`、`remove` 列在測試的 `MARKS_BEFORE_BEATS` 裡（src/__tests__/domain/lessons/content/marksBeforeBeats.ts），要求分拍後最後一拍的盤面等於分拍前的標示。`lessonContent.test.ts` 有兩條檢查用 `findIt`、`findMatch` 的圖樣。`useLessonBeats.test.ts` 和 `useLessonSession.test.ts` 拿 `bothCases` 當「不分拍的講解」的例子。

分工：規劃與驗收在規劃 session，寫程式在開發 session。tasks 第 3 組標明誰做。

## Design Source

- 來源：設計畫布「課程逐步分解」 https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1 的 `XWing.dc.html` 第 2 版（畫布版本 1798016218-258b），2026-12-23 定案。
- 本機快取（gitignored，不 commit）在 `.spectra/design-cache/lesson-frames-x-wing/`：`XWing.dc.html`（畫板）、`copy-v2.json`（中英文句子）、`x-wing-v2.diff`（設計 session 拍圖用的草稿，供參考；以這份 design 為準）。
- 畫布上的圖是設計 session 把 develop 複製一份、照這份排法改完後實拍的（390×844、minimal、中文、動態關閉）。
- 畫布只決定這些：步驟、每拍的句子、範圍、圖樣、亮起的格子、刪去的候選數、連線、框、對話框指向。顏色、框、連線、對話框、底部列的樣子沿用 App 九種風格現有的畫法，不從畫布取值。

| 畫面 | 句子（中文） | 範圍 | 圖樣 | 亮起 | 刪去 | 連線 | 框 | 對話框指向 |
| ---- | ------------ | ---- | ---- | ---- | ---- | ---- | -- | ---------- |
| 1-1 | 這次只看一個數字：4。第 1 列的 4 只剩兩個位置，第 3 欄和第 7 欄。 | 第 1 列 | 無 | 無 | 無 | 無 | (1,3)、(1,7) | (1,3) |
| 1-2 | 第 7 列的 4 也只剩兩個位置，一樣是第 3 欄和第 7 欄。 | 第 7 列 | 無 | 無 | 無 | 無 | (7,3)、(7,7) | (7,3) |
| 1-3 | 這四格對得整整齊齊，正好排成一個長方形。 | 第 1、7 列 | K | 無 | 無 | L | K | (7,3) |
| 2-1 | 第 1 列的 4 一定在這兩格之一。先假設在第 3 欄。 | 無 | K | (1,3) | 無 | 無 | (1,3) | (1,3) |
| 2-2 | 第 3 欄有 4 了，第 7 列的 4 就只能在第 7 欄。 | 無 | K | (1,3)(7,7) | 無 | 無 | (7,7) | (7,7) |
| 3-1 | 反過來，假設第 1 列的 4 在第 7 欄。 | 無 | K | (1,7) | 無 | 無 | (1,7) | (1,7) |
| 3-2 | 第 7 欄有 4 了，第 7 列的 4 就只能在第 3 欄。 | 無 | K | (1,7)(7,3) | 無 | 無 | (7,3) | (7,3) |
| 4-1 | 不管是哪一種，第 3 欄和第 7 欄的 4 都在這四個角上，這兩欄的其他格就不能是 4。 | 第 3、7 欄 | K | 無 | 無 | 無 | K | (1,3) |
| 4-2 | 所以第 9 列第 7 欄的 4 可以刪去。 | 第 3、7 欄 | K | 無 | (9,7) 的 4 | 無 | (9,7) | (9,7) |
| 4-3 | 兩種情況的 4 都站在對角，兩條對角線畫起來像 X，所以叫 X-Wing。 | 第 3、7 欄 | K | 無 | (9,7) 的 4 | 無 | K | (1,7) |
| 5-1 | 要找 X-Wing，先選一個數字，找它只剩兩個位置的列。4 有三列：第 1、2、7 列。 | 第 1、2、7 列 | 無 | 無 | 無 | 無 | (1,3)(1,7)(2,1)(2,9)(7,3)(7,7) | (2,1) |
| 5-2 | 第 1 列和第 2 列用的欄不一樣，排不成長方形，不能刪。 | 第 1、2 列 | 無 | 無 | 無 | 無 | (1,3)(1,7)(2,1)(2,9) | (2,1) |
| 5-3 | 第 1 列和第 7 列用的是同樣兩欄，才是 X-Wing。 | 第 1、7 列 | 無 | 無 | 無 | 無 | K | (7,3) |
| 6-1 | 欄也可以這樣找。第 1 欄的 4 只剩兩個位置，第 2 列和第 9 列。 | 第 1 欄 | 無 | 無 | 無 | 無 | (2,1)(9,1) | (2,1) |
| 6-2 | 第 9 欄的 4 也在第 2 列和第 9 列，又排成一個長方形。從欄看，第 2 列就配得上了。 | 第 1、9 欄 | 無 | 無 | 無 | 無 | (2,1)(2,9)(9,1)(9,9) | (2,9) |
| 6-3 | 從欄找起，就刪這兩列的其他格。第 9 列第 7 欄的 4 一樣可以刪去。 | 第 2、9 列 | 無 | 無 | (9,7) 的 4 | 無 | (9,7) | (9,7) |

- 座標都是「列, 欄」，從 1 數起。
- K 是長方形的四個角 (1,3)(1,7)(7,3)(7,7)，不相連，各畫一個框；其他多格的框也都不相連，各畫一個。
- L 是長方形的四邊：(1,3)–(1,7)、(7,3)–(7,7)、(1,3)–(7,3)、(1,7)–(7,7)，數字 4，四條都是虛線（`"weak"`）。
- 六步都用 `X_WING_SHOW_BOARD`，都有 `noteDigit: 4`、`emphasized: [4]`、`dimOthers: true`。
- 「範圍」每一拍取代前一拍的，用分拍現有的 `range` 欄位，不是 `marks.range`。

| 練習 | 題目（中文） | 範圍 | 圖樣 | 框 |
| ---- | ------------ | ---- | ---- | -- |
| 7 跟著做・點格 | 看第 3 列和第 6 列的 6。點出 6 所在的四個格子。（不變） | 第 3、6 列 | — | 第 3 列一個框、第 6 列一個框 |
| 8 跟著做・刪候選數 | 第 2 欄和第 7 欄上，還有哪一格的 6 可以刪？點它。（不變） | 第 2、7 欄 | (3,2)(3,7)(6,2)(6,7) | 第 2 欄一個框、第 7 欄一個框 |
| 9 自己找・點格 | 數字 1 在兩欄上排成 X-Wing。點出長方形的四個角。（改寫） | 無 | — | 無 |
| 10 自己找・刪候選數 | 第 5 列和第 7 列上，還有哪一格的 1 可以刪？點它。（不變） | 第 5、7 列 | (5,3)(5,4)(7,3)(7,4) | 第 5 列一個框、第 7 列一個框 |

- 量測（設計 session 量 390×844 與 375×667、中英文、minimal、blueprint、pixel，共 12 組，各 41 個畫面；規劃 session 用同一份量測資料重算過）：沒有一張的對話框蓋到當下的框；對話框離底部列最近 12px（第 8 步，blueprint 英文 375×667）。
- 4-2 的對話框蓋住第 7 列兩個角（那一拍沒有框它們）：minimal 38%–44%、blueprint 54%–100%、pixel 46%–100%（量測）。owner 接受。
- 其他六種風格沒有量，task 3.2 走查時確認。

## Goals / Non-Goals

**Goals:**

- X-Wing 照畫布排：每拍框住這一拍講的地方，結論講完才講名字，並說明名字的由來。
- 第 1 步就看出長方形；兩種假設各走一遍；兩種都占住這兩欄，所以其他格可以刪。
- 怎麼找：只剩兩個位置的列，用同樣兩欄才行，附一個排不成的反例。
- 從欄找也講一遍，讓玩家自己找的練習（兩欄排成的 X-Wing）有先看過。
- 三個練習有框，不擋住玩家要看的格子。

**Non-Goals:**

- 其他課；課程清單與提示說明的其他用詞（只把「矩形」換成「長方形」）。
- 框、對話框、連線、底部列、亮起效果的外觀；對話框的擺放規則。
- 課程畫面的程式；標示疊加的行為；假設步驟的叉。
- 練習的盤面、提示的順序與標示。
- 遊戲的提示模式、解題演示、遊戲回顧：它們不顯示課程，畫面不變；只有 X-Wing 的提示說明換一個詞，文字鍵是同一個，用到它的地方一起變。

## Decisions

### X-Wing 和前面的課一樣，算 owner 重排過的課

做法：
- `MARKS_BEFORE_BEATS` 拿掉 `xWing` 的五筆。
- 分拍名單測試另列 `xWing.twoRows`、`caseOne`、`caseTwo`、`remove`、`findIt`、`columns`。
- 這六步也加進 `FRAMED_STEPS`，讓「每拍都有框、對話框指在框裡」的測試涵蓋到。

原因：步驟重新切過，最後一拍的盤面不再對應分拍前的某一步。盤面改由新需求的表格把關。

### 連線四邊都用虛線，只在看出長方形的那一拍畫

- 1-3 說「排成一個長方形」，連線就是長方形的邊。之後的拍子要看格子，連線會壓在候選數上，所以不畫。
- 四邊都用 `"weak"`（畫出來是虛線）：實線和虛線的差別到 X 鏈才教，混用會讓玩家以為有意思。
- 練習不畫連線，`X_WING_FOLLOW_LINKS` 和 `X_WING_SHOW_ROW_LINKS` 沒有用到就刪掉。之後的 Swordfish、XY-Wing 沿用這個畫法。

### 一種假設一步，每拍框一格，不畫叉

- 兩種假設的結論不同（對角的兩格不同），各一步才看得清楚。前一拍亮起的格子留著，第二拍再亮對角那一格。
- 被排除的位置不畫叉：App 目前只能在沒有顯示候選數的格子畫叉，要改程式才行；句子已經說「第 3 欄有 4 了」。

### 先刪去，再用對角線說明名字

- 4-1 講兩種情況的共同結論，4-2 刪去，4-3 說兩條對角線像 X。`technique: "xWing"` 在這一步。
- 對角線不畫出來：連線只畫長方形的邊，再畫對角線會和 1-3 混淆。

### 找法和反例同一步，用同一個盤面

- 4 只剩兩個位置的列正好三列：第 1、7 列配得上，第 2 列配不上。第一拍全部框出來，第二拍留第 1、2 列當反例，第三拍留第 1、7 列。
- 第 5、6 步不標圖樣：這時要玩家看的是候選數的位置，框就夠了。4 沒有變淡（`noteDigit`），看得到。

### 從欄找用同一個盤面，刪掉同一個 4

- 第 1、9 欄的 4 都只在第 2、9 列，自己就是一組 X-Wing，刪的也是第 9 列第 7 欄的 4。第 5 步配不上的第 2 列，從欄看就配得上，正好接起來。
- `columns` 也帶 `technique: "xWing"`，讓 `verifyLessonStep` 用解題器核對這個刪去。

### 練習框題目講的列或欄，第 9 步不框

- 第 7、8、10 步的題目都說了是哪兩列或哪兩欄，就框那兩列或那兩欄。
- 第 9 步只說「兩欄」，沒有說哪兩欄，照「Independent practice has one target」不框。都不加 `tapHere`。

### 課程清單和提示說明也用「長方形」

- owner 2026-12-23 說「開始，矩形也改」。中文訊息裡還有兩處「矩形」：`src/presentation/i18n/messages/lessons/zh-Hant.ts` 的 X-Wing 一行說明，和 `src/presentation/i18n/messages/zh-Hant.ts` 的 X-Wing 提示說明。
- 只換這個詞，句子其他部分、參數和英文都不變。

### 不分拍講解的測試改用 Swordfish 的 `threeColumns`

X-Wing 每一步都分拍了，`useLessonBeats.test.ts` 和 `useLessonSession.test.ts` 的「不分拍的講解」改拿 `FISH` 的 `threeColumns`（整句，下一步是 `caseOne`）。`caseOne` 的測試不變。

## Implementation Contract

**行為**
- 進這一課，底部列的進度條是 11 段。第 1 步三拍、第 2 步兩拍、第 3 步兩拍、第 4 到 6 步各三拍，六步都有重播鈕。
- 每拍的句子、範圍、圖樣、亮起、刪去、連線、框、對話框指向，照 Design Source 的表。
- 6-3 的主按鈕是「換你試試」；前面都是「下一步」。
- 每一拍的對話框都不蓋住這一拍的框；4-2 可以蓋到第 7 列兩個角。練習的對話框不蓋住練習的框（390×844 與 375×667、中英文）。
- 練習的框照表，沒有點擊提示同心圓，沒有連線。點對、點錯、提示的行為不變。
- 動態效果關閉時，各拍照樣一拍一拍出現，沒有亮起效果（沿用現有行為）。
- WebKit、Firefox、WebGL 失效時沒有新的分支：這次只改課程內容和字型檔，畫法都是現有的。

**資料形狀**
- 文字鍵在 `lessons.content.xWing.*` 底下，中英文都要：
  - 新增：`twoRowsBeat1`、`twoRowsBeat2`、`twoRowsBeat3`、`removeBeat2`、`removeBeat3`、`findItBeat1`、`findItBeat2`、`findItBeat3`、`columnsBeat1`、`columnsBeat2`、`columnsBeat3`。
  - 移除：`rowOneBeat1`、`rowOneBeat2`、`rowTwoBeat1`、`rowTwoBeat2`、`bothCases`、`findIt`、`findMatch`。
- 講解的中文照 Design Source 的表，一字不改；畫面 1 到 6 依序是 `twoRows`、`caseOne`、`caseTwo`、`remove`、`findIt`、`columns`，第幾拍就是 `Beat` 幾。
- 練習和完成要改的中文（其他不變）：
  - `pickSuccess`：這四格排成長方形了。
  - `corner`：這是長方形的角，要留著。
  - `removeSuccess`：刪乾淨了。第 2 欄和第 7 欄的 6 只會落在長方形的角上。
  - `alonePickPrompt`：數字 1 在兩欄上排成 X-Wing。點出長方形的四個角。
  - `alonePickWrong`：這格不是長方形的角。先找 1 只剩兩個位置，又剛好對齊的兩欄。
  - `alonePickSuccess`：找到了，這四格排成長方形。
  - `aloneWrong`：這格的 1 還不能刪。要刪的 1 在長方形的兩列上。
  - `aloneHintCorners`：第 5 列、第 7 列上的這四格排成長方形。
  - `takeaway`：一個數字在兩條線上都只剩兩個位置，又排成長方形，另外兩條線的其他格就能刪掉它。
- 課程以外要改的中文：
  - 課程清單的 X-Wing 一行說明：一個數字在兩條線上排成長方形
  - X-Wing 的提示說明：{baseLines}的 {digit} 只能放在{coverLines}，剛好排成長方形，{coverLines}的 {digit} 一定在長方形的角上，所以{targets}可以刪去 {digit}。
- 要新增或改的英文（其他不變）：
  - `twoRowsBeat1`：`Look at just one digit this time: 4. In row 1, 4 has only two places left: columns 3 and 7.`
  - `twoRowsBeat2`：`In row 7, 4 also has only two places, columns 3 and 7 again.`
  - `twoRowsBeat3`：`These four cells line up neatly, making a rectangle.`
  - `caseOneBeat1`：`Row 1's 4 must be in one of these two cells. First, say it's in column 3.`
  - `caseOneBeat2`：`Column 3 has its 4 now, so row 7's 4 can only be in column 7.`
  - `caseTwoBeat2`：`Column 7 has its 4 now, so row 7's 4 can only be in column 3.`
  - `removeBeat1`：`Either way, the 4s of columns 3 and 7 sit on these four corners, so their other cells can't be 4.`
  - `removeBeat2`：`So row 9, column 7 loses its 4.`
  - `removeBeat3`：`Both ways, the 4s sit on opposite corners. The two diagonals make an X: an X-Wing.`
  - `findItBeat1`：`To find an X-Wing, take a digit and look for rows where it has only two places. For 4, that's rows 1, 2 and 7.`
  - `findItBeat2`：`Rows 1 and 2 use different columns: no rectangle, so nothing goes.`
  - `findItBeat3`：`Rows 1 and 7 use the same two columns: that's an X-Wing.`
  - `columnsBeat1`：`Columns work the same way. In column 1, 4 has only two places: rows 2 and 9.`
  - `columnsBeat2`：`Column 9's 4s are in rows 2 and 9 too: another rectangle. Seen from columns, row 2 fits.`
  - `columnsBeat3`：`From columns, the other cells of those two rows lose it: the 4 in row 9, column 7 goes here too.`
- 型別不變。
- 「站」加進霞鶩文楷和 Cubic 11 的字集，由 `npm run generate:fonts` 產生。

**驗收**
- `lessonContent.test.ts`：
  - 分拍名單和 `FRAMED_STEPS` 加入六步，`MARKS_BEFORE_BEATS` 拿掉 `xWing` 的五筆。
  - 用 `it.each` 依 Design Source 表，檢查十六拍的範圍、圖樣、亮起、刪去、連線、框、對話框指向、文字鍵（鍵的順序，不是句子內容）。
  - `remove` 和 `columns` 都帶 `technique: "xWing"`。
  - 例題盤面：`findIt` 第一拍框的，就是範圍裡每一列 4 的所有位置，每列剛好兩個；盤面上 4 剛好兩個位置的列就是這三列；第二拍的兩列用的欄不同；第三拍的兩列用的欄相同。
  - `columns` 第二拍框的，就是第 1、9 欄 4 的所有位置，每欄剛好兩個，而且在同樣兩列。
  - 練習的框照表，沒有 `tapHere`，沒有 `links`；找四個角的練習都不標出要找的格子。
  - 步驟順序是 `twoRows`、`caseOne`、`caseTwo`、`remove`、`findIt`、`columns`、pick follow、remove follow、pick alone、remove alone、done。
- 既有的檢查都要通過：`verifyLessonStep`（`remove`、`columns` 的刪去要是 X-Wing 在例題盤面上找得到的）、「自己找只框題目講的範圍」、「練習靠提示解得開」、每個字都有兩種語言、`bundledFonts.test.ts`。
- 用 `grep` 確認兩個翻譯檔的 `xWing` 底下沒有舊鍵，`src/` 底下沒有「矩形」。
- `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠。
- 瀏覽器與模擬器走查（規劃 session）：見 tasks 3.2。

**範圍**
- 範圍內：`X_WING` 的講解步驟、練習的框與連線、它的中英文文字、課程清單與提示說明的「矩形」一詞、字型字集、相關測試、規格。
- 範圍外：其他課、課程清單與提示說明的其他用詞、課程畫面、疊加標示的行為、風格樣式、對話框擺放規則、練習的盤面與提示順序、例題盤面。

## Risks / Trade-offs

- [對話框位置只在三種風格量過]：其他風格的邊框和字體不同，高度可能差一點。task 3.2 九種風格都走一遍；有哪一拍蓋住框，回到規劃 session 決定，不在開發時自行改規則。
- [4-2 蓋住第 7 列兩個角]：玩家那一拍看不到長方形的下半邊，但前一拍剛看過，也可以隱藏對話框。owner 接受。
- [提示說明長了兩個字]：「矩形」換成「長方形」兩次，提示面板多兩個字（從句子算的），可能多一行。task 3.2 在 375 寬看過 X-Wing 提示。
- [字型檔重新產生]：`generate:fonts` 會從網路下載來源字型，也可能讓沒有變字集的字型檔產生不同的位元。只 commit 內容真的變了的檔案，並確認沒有少字（`bundledFonts.test.ts`）。
- [文字鍵改名，舊鍵殘留]：「每個字都有兩種語言」的測試只檢查用到的鍵，抓不到沒用到的舊鍵。兩個翻譯檔都手動刪掉舊鍵，再用 `grep` 確認。

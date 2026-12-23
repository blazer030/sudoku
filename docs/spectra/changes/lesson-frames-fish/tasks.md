## 1. 講解照畫布重排

- [x] 1.1 實作「Swordfish and Jellyfish is told as the owner laid it out」的前四步，以及「Arguments light up a beat at a time, each told beside its cell」分拍名單的對應部分（design：Swordfish 與 Jellyfish 算 owner 重排過的課；占滿的道理先走兩種假設，再用一句話說完；連線都用虛線，只在看出形狀的兩拍畫；不分拍講解的測試改用 XY-Wing 的 `findPivot`）：
  - 行為：`threeRows` 四拍、`caseOne` 三拍、`caseTwo` 三拍、`remove` 三拍；每拍的範圍、圖樣、亮起、刪去、連線、框、對話框指向照 design 的 Design Source 表 1-1 到 4-3。
  - 改 `FISH`（src/domain/lessons/content/hard.ts）：舊的 `threeColumns` 併進 `threeRows` 第四拍；`caseOne`、`caseTwo` 加框、拿掉連線；`remove` 改成三拍（`technique: "swordfish"` 留在這一步）。`SWORDFISH_SHOW_BOARD` 不動；沒有用到的常數刪掉。
  - 中英文照 design「資料形狀」新增或改 `threeRowsBeat1`–`4`、`caseOneBeat2`、`caseOneBeat3`、`caseTwoBeat2`、`caseTwoBeat3`、`removeBeat1`–`3`，刪掉 `threeColumns`（中文一字不改）。
  - 驗收：
    - `lessonContent.test.ts` 新增 `it.each`，依 Design Source 表逐拍檢查這十三拍的範圍、圖樣、亮起、刪去、連線、框、對話框指向、文字鍵（先失敗後通過）；四步的拍數；`remove` 帶 `swordfish`；這四步的連線只出現在 `threeRows` 第四拍，六條都是虛線。
    - 分拍名單另列 `fish.threeRows`、`caseOne`、`caseTwo`、`remove`，`marksBeforeBeats.ts` 拿掉這四步的四筆（`jellyfishRemove` 的一筆留到 1.2），`FRAMED_STEPS` 加入這四步；兩個測試檔裡列出「owner 重排過的課」的註解補上 Swordfish 與 Jellyfish。
    - `useLessonBeats.test.ts`、`useLessonSession.test.ts` 裡用 `threeColumns` 的地方改用 `XY_WING` 的 `findPivot`，後者的下一步是 `nothingToRemove` 第一拍，指在第 3 列第 4 欄；`caseOne` 的測試不改斷言。
    - `verifyLessonStep` 對 `remove` 通過。
- [x] 1.2 實作「Swordfish and Jellyfish is told as the owner laid it out」的找法、從欄找與 Jellyfish，以及「Counter-examples and search tips」和「Beats are verified against the full marks」（design：反例用同一個盤面，把一列換掉；從欄找用同一個盤面，每拍標出那幾格；Jellyfish 先看形狀，下一步才刪；最後一拍講通則，不框，對話框指在圖樣裡） [after: 1.1]：
  - 行為：`findIt` 兩拍、`columns` 四拍、`fourRows` 三拍、`jellyfishRemove` 三拍，照 design 的 Design Source 表 5-1 到 8-3。
  - 改 `FISH`：新增 `findIt`、`columns`（帶 `technique: "swordfish"`）；舊的 `jellyfish` 改成分拍的 `fourRows`；`jellyfishRemove` 三個候選數在第二拍一起刪，第三拍 `framed: []`（`technique: "jellyfish"` 不變）。`JELLYFISH_SHOW_BOARD` 不動。
  - 中英文新增 `findItBeat1`–`2`、`columnsBeat1`–`4`、`fourRowsBeat1`–`3`，改 `jellyfishRemoveBeat1`–`3`，刪掉 `jellyfish`。
  - `npm run generate:fonts` 把「係」「叉」加進霞鶩文楷和 Cubic 11；只 commit 內容真的變了的字型檔。
  - 驗收：
    - 1.1 的 `it.each` 加上這十二拍（先失敗後通過）；四步的拍數；`columns` 帶 `swordfish`、`jellyfishRemove` 帶 `jellyfish`；整課講解的連線只出現在 `threeRows` 第四拍（六條）和 `fourRows` 第三拍（八條），都是虛線。
    - 分拍名單加入這四步，`marksBeforeBeats.ts` 拿掉 `fish.jellyfishRemove`，`FRAMED_STEPS` 加入 `findIt`、`columns`、`fourRows`。
    - 新增測試：`jellyfishRemove` 前兩拍的對話框指在框裡，第三拍沒有框、指在圖樣裡，三拍的句子兩種語言都有。
    - 新增測試（從盤面的候選數算，不抄答案）：`findIt` 第一拍框的就是範圍裡三列 9 的所有位置，合起來三欄；第二拍也是所有位置，合起來五欄，沒有刪去。`columns` 第三拍框的就是第 2、5、7 欄 9 的所有位置，合起來三列，其中一欄只有兩個。`fourRows` 第三拍框的就是第 2、3、6、7 列 6 的所有位置，合起來四欄。
    - 「先看形狀、下一步才刪」的測試改用 `fourRows` 和 `jellyfishRemove`，斷言不變。
    - `verifyLessonStep` 對 `columns`、`jellyfishRemove` 通過；`bundledFonts.test.ts` 通過。
    - 用 `grep` 確認兩個翻譯檔的 `fish` 底下沒有 design「資料形狀」列為移除的鍵。

## 2. 練習

- [x] 2.1 實作「Swordfish and Jellyfish is told as the owner laid it out」的練習與總結（design：自己找的練習換新盤面，改成從欄找；練習框題目講的列或欄，第 11 步不框） [after: 1.2]：
  - 行為：四個練習依序框第 3、6、9 列，第 2、3、6 欄，不框，第 4、6、9 列，沒有點擊提示；跟著做刪候選數的練習沒有連線；第 11、12 步用新盤面和數字 2，提示順序照 design；總結照 design；整課是 13 步。
  - 改 `SWORDFISH_ALONE_BOARD` 和相關常數；中英文改 `alone` 開頭的九個鍵，中文另改 `takeaway`。
  - 驗收：
    - `lessonContent.test.ts` 新增測試：四個練習的框照規格的範例表、`tapHere` 未設定、沒有 `links`；第 11 步不標出要找的格子（這些先失敗後通過）；步驟順序是 `threeRows`、`caseOne`、`caseTwo`、`remove`、`findIt`、`columns`、`fourRows`、`jellyfishRemove`、pick follow、remove follow、pick alone、remove alone、done（1.2 後就已成立，用來防止以後改壞）。
    - 新增測試（從盤面的候選數算）：第 11 步要點的格子就是第 1、4、9 欄 2 的所有位置，合起來三列；盤面上還沒有 2 的列，任三列的位置合起來都多於三欄；還沒有 2 的欄，除了這三欄，任三欄合起來都多於三列（舊盤面會失敗）。
    - 現有的「自己找只框題目講的範圍」、「練習靠提示解得開」、`verifyLessonStep`、`bundledFonts.test.ts` 都通過。

## 3. 收尾

- [x] 3.1 全部檢查（開發 session） [after: 2.1]：
  - 行為：這個 change 的每個 commit 都是全綠的，develop 上沒有 push。
  - 驗收：`npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠；`spectra validate lesson-frames-fish` 通過；回報 commit 雜湊。
- [ ] 3.2 瀏覽器與模擬器走查（規劃 session） [after: 3.1]：
  - 行為：每一拍的框和 Design Source 表一致；中文每一拍的對話框都不蓋住這一拍的框，英文只在 5-1、7-2、7-3、8-1 蓋到一個有框的格子；練習的對話框不蓋住練習的框，也沒有壓到底部列；連線只出現在 1-4 和 7-3，都是虛線；8-3 的主按鈕是「換你試試」；進度條 13 段；第 11 步改寫後的題目沒有被切掉。
  - 驗收：
    - dev server 上走過這一課每一拍、每個練習的題目、答錯（並確認有出現答錯的句子）、每層提示、答對；中英文、動態效果開與關、390×844 與 375×667；九種風格都走一遍；Chromium、WebKit、Firefox 都走過；沒有 console 錯誤。
    - 霞鶩文楷和 Cubic 11 的風格上，6-3 的「係」、8-3 的「叉」和旁邊的字是同一個字型。
    - Android 模擬器上用 debug APK 走過整課，iOS 模擬器的 Safari 走過整課；回報寫明裝置、系統版本，以及沒測到的部分。
    - 截圖回報。有哪一拍蓋住表列以外的框，就回規劃 session 決定，不自行改擺放規則。
- [ ] 3.3 部署 NAS 測試站給 owner 試用（規劃 session） [after: 3.2]：
  - 行為：NAS 測試站是這個 change 的版本，develop 沒有 push。
  - 驗收：回報 NAS 上版本的 commit 雜湊；owner 試用確認後才勾選。

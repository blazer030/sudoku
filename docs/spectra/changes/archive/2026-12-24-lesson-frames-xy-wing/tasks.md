## 1. 講解照畫布重排

- [x] 1.1 實作「XY-Wing is told as the owner laid it out」的前四步，以及「Arguments light up a beat at a time, each told beside its cell」分拍名單的對應部分（design：XY-Wing 算 owner 重排過的課；先看三格，連線最後才畫；兩種假設一步一種，圖樣只有兩格；「看得到」在刪去之前解釋；不分拍講解的測試改用 Hidden Subset 的 `newBoard`）：
  - 行為：`threeCells` 六拍、`caseOne` 兩拍、`caseTwo` 兩拍、`remove` 五拍；每拍的範圍、圖樣、亮起、刪去、連線、強調、框、對話框指向照 design 的 Design Source 表 1-1 到 4-5。
  - 先單獨 commit 測試的調整（不改行為）：`useLessonBeats.test.ts`、`useLessonSession.test.ts` 裡用 `findPivot` 的地方改用 `MEDIUM_LESSONS.hiddenSubset` 的 `newBoard`，後者的下一步是 `notThree` 第一拍，指在第 1 列第 3 欄；`caseOne` 的測試不改斷言。
  - 改 `XY_WING`（src/domain/lessons/content/hard.ts）：舊的 `pivot` 和 `ends` 併成 `threeCells`；`caseOne`、`caseTwo` 加框、拿掉連線、圖樣只留兩格；`remove` 改成五拍（`technique: "xyWing"` 留在這一步）。`XY_WING_SHOW_BOARD` 不動；沒有用到的常數刪掉。
  - 中英文照 design「資料形狀」新增或改 `threeCellsBeat1`–`6`、`caseOneBeat2`、`caseTwoBeat1`、`caseTwoBeat2`、`removeBeat1`–`5`，刪掉 `pivotBeat1`、`endsBeat1`、`endsBeat2`（中文一字不改）。
  - 驗收：
    - `lessonContent.test.ts` 新增 `it.each`，依 Design Source 表逐拍檢查這十五拍的範圍、圖樣、亮起、刪去、連線、強調、框、對話框指向、文字鍵（先失敗後通過）；四步的拍數；`remove` 帶 `xyWing`；這四步的連線只出現在 `threeCells` 第六拍，兩條都是虛線。
    - 分拍名單另列 `xyWing.threeCells`、`caseOne`、`caseTwo`、`remove`，`marksBeforeBeats.ts` 拿掉 `pivot`、`ends`、`caseOne`、`caseTwo`、`remove` 五筆（`nothingToRemove` 的一筆留到 1.2），`FRAMED_STEPS` 加入這四步；兩個測試檔裡列出「owner 重排過的課」的註解補上 XY-Wing。
    - `verifyLessonStep` 對 `remove` 通過。
- [x] 1.2 實作「XY-Wing is told as the owner laid it out」的找法與刪不了的例子，以及「Counter-examples and search tips」和「Beats are verified against the full marks」（design：十二格用上色，不用框，對話框指在圖樣裡；怎麼找和刪不了的例子各合成一步） [after: 1.1]：
  - 行為：`findIt` 三拍、`nothingToRemove` 四拍，照 design 的 Design Source 表 5-1 到 6-4。
  - 改 `XY_WING`：`findIt` 和 `findPivot` 併成分拍的 `findIt`；`nothingToRemove` 和 `nothingWhy` 併成四拍的 `nothingToRemove`，拿掉連線。
  - 中英文新增 `findItBeat1`–`3`、`nothingToRemoveBeat3`、`nothingToRemoveBeat4`，改 `nothingToRemoveBeat1`、`nothingToRemoveBeat2`，刪掉 `findIt`、`findPivot`、`nothingWhy`。
  - 驗收：
    - 1.1 的 `it.each` 加上這七拍（先失敗後通過）；兩步的拍數；整課講解的連線只出現在 `threeCells` 第六拍。
    - 分拍名單加入這兩步，`marksBeforeBeats.ts` 拿掉 `xyWing.nothingToRemove`，`FRAMED_STEPS` 加入 `nothingToRemove`，不加 `findIt`（註解說明原因）。
    - 新增測試：`findIt` 第一拍沒有框、對話框指在圖樣裡，後兩拍指在框裡，三拍的句子兩種語言都有。
    - 「一句拆成兩步、盤面和標示相同」的測試拿掉：它的兩個例子都合成一步了。
    - 現有核對十二格的測試不改斷言、仍然通過；核對「沒有共同數字可刪」的測試改用 `nothingToRemove`，並新增斷言（從盤面算）：除了樞紐，同時看得到兩端的只有第 3 列第 2 欄，而且它已經填了數字。
    - 用 `grep` 確認兩個翻譯檔的 `xyWing` 底下沒有 design「資料形狀」列為移除的鍵。

## 2. 練習

- [x] 2.1 實作「XY-Wing is told as the owner laid it out」的練習與總結（design：自己找的練習換新盤面；練習的框：第 7 步只框樞紐，第 8、10 步框兩端，第 9 步不框） [after: 1.2]：
  - 行為：四個練習的範圍、圖樣、強調、框照 design 的練習表，提示照提示表；都沒有點擊提示和連線；第 9、10 步用新盤面和數字 3；總結照 design；整課是 11 步。
  - 改 `XY_WING_ALONE_BOARD` 和相關常數，刪掉練習用的連線常數；中英文照 design「資料形狀」改練習和完成的句子，新增 `aloneHintHouses`。
  - 驗收：
    - `lessonContent.test.ts` 新增測試：四個練習的框照規格的範例表、`tapHere` 未設定、沒有 `links`；第 8、10 步的標示沒有 `range`；第 9 步不標出要找的格子（框和連線的部分先失敗後通過）；步驟順序是 `threeCells`、`caseOne`、`caseTwo`、`remove`、`findIt`、`nothingToRemove`、pick follow、remove follow、pick alone、remove alone、done（1.2 後就已成立，用來防止以後改壞）。
    - 新增測試（從盤面的候選數算）：自己找的盤面上，三格各剩兩個候選數、排得成 XY-Wing 的組合只有一組，就是題目要的三格（舊盤面會失敗）。
    - 現有的「自己找只框題目講的範圍」、「練習靠提示解得開」、`verifyLessonStep`、`bundledFonts.test.ts` 都通過。

## 3. 收尾

- [x] 3.1 全部檢查（開發 session） [after: 2.1]：
  - 行為：這個 change 的每個 commit 都是全綠的，develop 上沒有 push。
  - 驗收：`npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠；`spectra validate lesson-frames-xy-wing` 通過；回報 commit 雜湊。
- [x] 3.2 瀏覽器與模擬器走查（規劃 session） [after: 3.1]：
  - 行為：每一拍的框和 Design Source 表一致；每一拍和每個練習畫面的對話框都不蓋住當下的框，也沒有壓到底部列；連線只出現在 1-6，兩條虛線，沒有被對話框蓋住；5-1 沒有框，十二格都上色；6-4 的主按鈕是「換你試試」；進度條 11 段。
  - 驗收：
    - dev server 上走過這一課每一拍、每個練習的題目、答錯（並確認有出現答錯的句子）、先點到兩端、每層提示、答對；中英文、動態效果開與關、390×844 與 375×667；九種風格都走一遍；Chromium、WebKit、Firefox 都走過；沒有 console 錯誤。
    - Android 模擬器上用 debug APK 走過整課，iOS 模擬器的 Safari 走過整課；回報寫明裝置、系統版本，以及沒測到的部分。
    - 截圖回報。有哪一拍蓋住框，就回規劃 session 決定，不自行改擺放規則。
- [x] 3.3 部署 NAS 測試站給 owner 試用（規劃 session） [after: 3.2]：
  - 行為：NAS 測試站是這個 change 的版本，develop 沒有 push。
  - 驗收：回報 NAS 上版本的 commit 雜湊；owner 試用確認後才勾選。
- [x] 3.4 修正試用時發現的缺陷：整句講完的講解步驟，點盤面會往下（規劃 session） [after: 3.3]：
  - 行為：在沒有分拍的講解步驟點盤面，和點對話框、按「下一步」一樣到下一步；分拍的步驟和練習步驟不變。
  - 驗收：`LessonScreen.test.ts`（規則第 1 步點盤面到第 2 步）與 `useLessonSession.test.ts`（隱性三數組與四數組的 `newBoard`）各一條測試，修正前都失敗；17 課每個講解步驟都點過盤面與對話框；全部測試、型別檢查、lint 通過。

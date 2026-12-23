## 1. 講解照畫布重排

- [x] 1.1 實作「X-Wing is told as the owner laid it out」的前四步，以及「Arguments light up a beat at a time, each told beside its cell」分拍名單的對應部分（design：X-Wing 和前面的課一樣，算 owner 重排過的課；連線四邊都用虛線，只在看出長方形的那一拍畫；一種假設一步，每拍框一格，不畫叉；先刪去，再用對角線說明名字；不分拍講解的測試改用 Swordfish 的 `threeColumns`）：
  - 行為：`twoRows` 三拍、`caseOne` 兩拍、`caseTwo` 兩拍、`remove` 三拍；每拍的範圍、圖樣、亮起、刪去、連線、框、對話框指向照 design 的 Design Source 表 1-1 到 4-3。
  - 改 `X_WING`（src/domain/lessons/content/hard.ts）：舊的 `rowOne`、`rowTwo` 併成 `twoRows`；`caseOne`、`caseTwo` 加框、拿掉連線；舊的 `bothCases`、`remove` 併成 `remove`（`technique: "xWing"` 在這一步）。`X_WING_SHOW_BOARD` 不動；沒有用到的常數刪掉。
  - 中英文新增 `twoRowsBeat1`–`3`、`removeBeat2`、`removeBeat3`，改 `caseOneBeat1`、`caseOneBeat2`、`caseTwoBeat2`、`removeBeat1`，刪掉 `rowOneBeat1`、`rowOneBeat2`、`rowTwoBeat1`、`rowTwoBeat2`、`bothCases`（句子照 design，中文一字不改）。
  - `npm run generate:fonts` 把「站」加進霞鶩文楷和 Cubic 11；只 commit 內容真的變了的字型檔。
  - 驗收：
    - `lessonContent.test.ts` 新增 `it.each`，依 Design Source 表逐拍檢查十拍的範圍、圖樣、亮起、刪去、連線、框、對話框指向、文字鍵（先失敗後通過）；四步的拍數；`remove` 帶 `xWing`；連線只出現在 `twoRows` 第三拍，四條都是虛線。
    - 分拍名單另列 `xWing.twoRows`、`caseOne`、`caseTwo`、`remove`，`marksBeforeBeats.ts` 拿掉 `xWing` 的五筆，`FRAMED_STEPS` 加入這四步；兩個測試檔裡列出「owner 重排過的課」的註解補上 X-Wing。
    - `useLessonBeats.test.ts`、`useLessonSession.test.ts` 裡用 `bothCases` 的地方改用 `FISH` 的 `threeColumns`；`caseOne` 的測試不改斷言。
    - `styleCoverage.test.ts` 裡提到 X-Wing 的 `caseOne` 連線的註解改成不靠這一課的說法，斷言不變。
    - `verifyLessonStep` 對 `remove` 通過；`bundledFonts.test.ts` 通過。
- [x] 1.2 實作「X-Wing is told as the owner laid it out」的找法與從欄找，以及「Counter-examples and search tips」（design：找法和反例同一步，用同一個盤面；從欄找用同一個盤面，刪掉同一個 4） [after: 1.1]：
  - 行為：`findIt` 三拍、`columns` 三拍，照 design 的 Design Source 表 5-1 到 6-3。
  - 改 `X_WING`：舊的 `findIt`、`findMatch` 併成分拍的 `findIt`；新增 `columns`（帶 `technique: "xWing"`）。
  - 中英文新增 `findItBeat1`–`3`、`columnsBeat1`–`3`，刪掉 `findIt`、`findMatch`。
  - 驗收：
    - 1.1 的 `it.each` 加上這六拍（先失敗後通過）；兩步的拍數；`columns` 帶 `xWing`。
    - 原本檢查 `findIt`、`findMatch` 圖樣的兩條測試改成檢查 `findIt` 的拍子：第一拍框的就是範圍裡每一列 4 的所有位置、每列剛好兩個，盤面上 4 剛好兩個位置的列就是這三列；第二拍的兩列用的欄不同、沒有刪去；第三拍的兩列用的欄相同。
    - 新增測試：`columns` 第二拍框的就是第 1、9 欄 4 的所有位置，每欄剛好兩個，在同樣兩列。
    - 分拍名單和 `FRAMED_STEPS` 加入 `xWing.findIt`、`xWing.columns`。
    - `verifyLessonStep` 對 `columns` 通過。
    - 用 `grep` 確認兩個翻譯檔的 `xWing` 底下沒有 design「資料形狀」列為移除的鍵。

## 2. 練習的框與用詞

- [x] 2.1 實作「X-Wing is told as the owner laid it out」的練習部分（design：練習框題目講的列或欄，第 9 步不框） [after: 1.2]：
  - 行為：四個練習依序框第 3、6 列，第 2、7 欄，不框，第 5、7 列，沒有點擊提示；跟著做刪候選數的練習沒有連線；中文的「矩形」都改成「長方形」，句子照 design；盤面和提示的順序不變；整課是 11 步。
  - 驗收：
    - `lessonContent.test.ts` 新增測試：四個練習的框照規格的範例表、`tapHere` 未設定、沒有 `links`；兩個找四個角的練習不標出要找的格子；步驟順序是 `twoRows`、`caseOne`、`caseTwo`、`remove`、`findIt`、`columns`、pick follow、remove follow、pick alone、remove alone、done（框和連線的測試先失敗後通過；步驟順序在 1.2 後就已成立，用來防止以後改壞）。
    - 用 `grep` 確認 `contentHardZhHant.ts` 的 `xWing` 底下沒有「矩形」。
    - 現有的「自己找只框題目講的範圍」、「練習靠提示解得開」都通過。
- [x] 2.2 課程清單的 X-Wing 一行說明和 X-Wing 的提示說明，中文也說「長方形」（design：課程清單和提示說明也用「長方形」） [after: 2.1]：
  - 行為：兩句照 design「資料形狀」列的中文，只換這個詞；參數和英文不變。
  - 驗收：`grep -rn` 在 `src/` 底下找不到「矩形」；`useHintExplanation.test.ts` 和 `bundledFonts.test.ts` 通過。不新增檢查句子內容的測試。

## 3. 收尾

- [x] 3.1 全部檢查（開發 session） [after: 2.2]：
  - 行為：這個 change 的每個 commit 都是全綠的，develop 上沒有 push。
  - 驗收：`npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠；`spectra validate lesson-frames-x-wing` 通過；回報 commit 雜湊。
- [x] 3.2 瀏覽器與模擬器走查（規劃 session） [after: 3.1]：
  - 行為：課程清單和 X-Wing 提示說明的中文是「長方形」，375 寬時沒有被切掉；每一拍的框和 Design Source 表一致；每一拍的對話框都不蓋住這一拍的框，練習的對話框不蓋住練習的框，也沒有壓到底部列；連線只出現在 1-3，四條都是虛線；6-3 的主按鈕是「換你試試」；進度條 11 段。
  - 驗收：
    - dev server 上走過這一課每一拍、每個練習的題目、答錯（並確認有出現答錯的句子）、每層提示、答對；中英文、動態效果開與關、390×844 與 375×667；九種風格都走一遍；Chromium、WebKit、Firefox 都走過；沒有 console 錯誤。
    - 霞鶩文楷和 Cubic 11 的風格上，4-3 的「站」和旁邊的字是同一個字型。
    - Android 模擬器上用 debug APK 走過整課，iOS 模擬器的 Safari 走過整課；回報寫明裝置、系統版本，以及沒測到的部分。
    - 截圖回報。有哪一拍蓋住框，就回規劃 session 決定，不自行改擺放規則。
- [ ] 3.3 部署 NAS 測試站給 owner 試用（規劃 session） [after: 3.2]：
  - 行為：NAS 測試站是這個 change 的版本，develop 沒有 push。
  - 驗收：回報 NAS 上版本的 commit 雜湊；owner 試用確認後才勾選。

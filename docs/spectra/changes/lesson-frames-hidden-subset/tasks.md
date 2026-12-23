## 1. 講解照畫布重排

- [x] 1.1 實作「Hidden Subset is told as the owner laid it out」的三數組講解與「Complementary subsets」，以及「Arguments light up a beat at a time, each told beside its cell」分拍名單的對應部分（design：隱性三數組與四數組和前面的課一樣，算 owner 重排過的課；從數字找起，三個數字的順序是 5、8、7；互補講五拍，兩組刪的候選數相同要指給玩家看）：
  - 行為：三數組的講解變成三步十三拍（`lookAtDigit` 四拍、`taken` 四拍、`complement` 五拍）；每拍的範圍、圖樣、刪去、只亮或強調的數字、框、對話框指向照 design 的 Design Source 表。
  - 改 `HIDDEN_SUBSET`（src/domain/lessons/content/medium.ts）：舊的 `threeDigits`、`onlyPlaces` 併成 `lookAtDigit`；舊的 `remove` 改成 `taken`（`technique: "hiddenTriple"` 在這一步）；舊的 `complement`、`complementWhy`、`complementSize` 併成 `complement`，基本標示帶著刪去的兩個 1。`HIDDEN_TRIPLE_SHOW_BOARD` 不動；沒有用到的常數刪掉。
  - 中英文新增 `lookAtDigitBeat1`–`4`、`takenBeat1`–`4`、`complementBeat3`–`5`，改 `complementBeat1`、`complementBeat2`，刪掉 `threeDigitsBeat1`–`3`、`onlyPlaces`、`removeBeat1`、`removeBeat2`、`complementWhy`、`complementSize`（句子照 design，中文一字不改）。
  - 驗收：
    - `lessonContent.test.ts` 新增 `it.each`，依 Design Source 表逐拍檢查十三拍的範圍、圖樣、刪去、只亮與強調的數字、框、對話框指向、文字鍵（先失敗後通過）；三步的拍數；`taken` 帶 `hiddenTriple`。
    - 新增測試：`lookAtDigit` 前三拍框的格子，就是只亮的數字在第 8 列的所有位置。
    - 「complementary subsets」改用 `taken` 和 `complement` 第二拍，並檢查剩下三格的數字在這一列能刪去的，剛好是標出的那兩個 1；`complementWhy` 接 `complementSize` 那一組檢查刪掉。
    - 分拍名單另列 `hiddenSubset.lookAtDigit`、`taken`、`complement`，`marksBeforeBeats.ts` 拿掉 `hiddenSubset.threeDigits`、`remove`、`complement`，`FRAMED_STEPS` 加入這三步；兩個測試檔裡列出「owner 重排過的課」的註解補上這一課。
    - `verifyLessonStep` 對 `taken` 通過。
- [x] 1.2 實作「Hidden Subset is told as the owner laid it out」的換盤面、反例與四數組講解（design：換盤面那句自己一步，不分拍；反例用四數組自己的盤面，加上 9 就接成四數組；四數組一拍刪完四格） [after: 1.1]：
  - 行為：`newBoard` 整句、`notThree` 兩拍、`quad` 四拍，照 design 的 Design Source 表。
  - 改 `HIDDEN_SUBSET`：新增 `newBoard`（用 `textKey`，沒有 `beats`）和 `notThree`；舊的 `quad`、`quadRemove` 併成 `quad`（`technique: "hiddenQuad"` 在這一步）。`HIDDEN_QUAD_SHOW_BOARD` 不動。
  - 中英文新增 `newBoard`、`notThreeBeat1`、`notThreeBeat2`，改 `quadBeat1`–`4`，刪掉 `quadRemoveBeat1`–`4`。
  - 驗收：
    - 1.1 的 `it.each` 加上 `notThree` 和 `quad` 的六拍（先失敗後通過）；兩步的拍數；`quad` 帶 `hiddenQuad`。
    - 新增測試：`newBoard` 沒有 `beats`，框整個第 3 欄，圖樣是那四格，強調 2、3、6，沒有刪去，盤面和 `quad` 相同、和 `complement` 不同；第 3 欄的 2、3、6 合起來在四格，加上 9 還是同樣四格。
    - 分拍名單和 `FRAMED_STEPS` 加入 `hiddenSubset.notThree`、`hiddenSubset.quad`，`marksBeforeBeats.ts` 拿掉 `hiddenSubset.quad`、`hiddenSubset.quadRemove`。
    - `verifyLessonStep` 對 `quad` 通過。
    - 用 `grep` 確認兩個翻譯檔的 `hiddenSubset` 底下沒有 design「資料形狀」列為移除的鍵。

## 2. 練習的框與題目

- [x] 2.1 實作「Hidden Subset is told as the owner laid it out」的練習部分（design：刪候選數的練習只框三數組的三格） [after: 1.2]：
  - 行為：四個練習依序框第 6 宮、三數組的三格、第 8 欄、三數組的三格，沒有點擊提示；`pickPrompt`、`alonePickPrompt` 照 design 改，中英文都有；盤面、提示、答對答錯的句子不變；整課是 11 步。
  - 驗收：
    - `lessonContent.test.ts` 新增測試：四個練習的框照規格的範例表、`tapHere` 未設定；兩個找三數組的練習不標出要找的三格；步驟順序是 `lookAtDigit`、`taken`、`complement`、`newBoard`、`notThree`、`quad`、pick follow、remove follow、pick alone、remove alone、done（框的測試先失敗後通過；步驟順序在 1.2 後就已成立，用來防止以後改壞）。
    - 現有的「自己找只框題目講的範圍」、「練習靠提示解得開」都通過。

## 3. 收尾

- [x] 3.1 全部檢查（開發 session） [after: 2.1]：
  - 行為：這個 change 的每個 commit 都是全綠的，develop 上沒有 push。
  - 驗收：`npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠；`spectra validate lesson-frames-hidden-subset` 通過；回報 commit 雜湊。
- [x] 3.2 瀏覽器與模擬器走查（規劃 session） [after: 3.1]：
  - 行為：每一拍的框和 Design Source 表一致；第 1 到 3 步每一拍的對話框都不蓋住這一拍的框（第 5、6 步在部分風格會蓋到一部分，owner 2026-12-23 決定維持；design：第 5、6 步的對話框可以蓋到框），第 4 步的對話框在盤面下方、不蓋住第 3 欄，練習的對話框不蓋住練習的框，也沒有壓到底部列；第 4 步換了盤面，沒有重播鈕；6-4 的主按鈕是「換你試試」；進度條 11 段。
  - 驗收：
    - dev server 上走過這一課每一拍、每個練習的題目、答錯（點空格，並確認有出現答錯的句子）、每層提示、答對；中英文、動態效果開與關、390×844 與 375×667；九種風格都走一遍；Chromium、WebKit、Firefox 都走過；沒有 console 錯誤。
    - Android 模擬器上用 debug APK 走過整課，iOS 模擬器的 Safari 走過整課；回報寫明裝置、系統版本，以及沒測到的部分。
    - 截圖回報。有哪一拍蓋住框，就回規劃 session 決定，不自行改擺放規則。
- [x] 3.3 部署 NAS 測試站給 owner 試用（規劃 session） [after: 3.2]：
  - 行為：NAS 測試站是這個 change 的版本，develop 沒有 push。
  - 驗收：回報 NAS 上版本的 commit 雜湊；owner 試用確認後才勾選。

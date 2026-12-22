## 1. 講解照畫布重排

- [x] 1.1 實作「Naked Subset is told as the owner laid it out」的三數組講解，以及「Arguments light up a beat at a time, each told beside its cell」分拍名單的對應部分（design：顯性三數組與四數組和前面的課一樣，算 owner 重排過的課；反例用同一盤面第 2 列相連的三格）：
  - 行為：三數組的講解變成三步九拍（`threeCells` 四拍、`taken` 三拍、`notThree` 兩拍）；每拍的範圍、圖樣、刪去、強調的數字、框、對話框指向照 design 的 Design Source 表。
  - 改 `NAKED_SUBSET`（src/domain/lessons/content/medium.ts）：舊的 `threeCells`、`threeDigits` 併成 `threeCells`；舊的 `othersCannot`、`remove` 併成 `taken`（`technique: "nakedTriple"` 在這一步）；新增 `notThree`。`NAKED_TRIPLE_SHOW_BOARD` 不動。
  - 中英文改 `threeCellsBeat1`–`3`，新增 `threeCellsBeat4`、`takenBeat1`–`3`、`notThreeBeat1`–`2`，刪掉 `threeDigits`、`othersCannot`、`removeBeat1`（句子照 design，中文一字不改）。
  - 驗收：
    - `lessonContent.test.ts` 新增 `it.each`，依 Design Source 表逐拍檢查九拍的範圍、圖樣、刪去、強調的數字、框、對話框指向、文字鍵（先失敗後通過）；三步的拍數；`taken` 帶 `nakedTriple`。
    - 分拍名單另列 `nakedSubset.threeCells`、`taken`、`notThree`，`marksBeforeBeats.ts` 拿掉 `nakedSubset.threeCells`、`nakedSubset.remove`，`FRAMED_STEPS` 加入這三步；兩個測試檔裡列出「owner 重排過的課」的註解補上這一課。
    - 新增測試：例題盤面上，三數組的三格合起來剛好三個數字；`notThree` 框的三格合起來是四個數字。
    - `verifyLessonStep` 對 `taken` 通過。
- [x] 1.2 實作「Naked Subset is told as the owner laid it out」的四數組講解（design：四數組接著反例講，併成一步） [after: 1.1]：
  - 行為：四數組的講解是一步四拍 `quad`，照 design 的 Design Source 表；第一拍接著反例講，並說換了盤面。
  - 改 `NAKED_SUBSET`：舊的 `quad`、`quadRemove` 併成 `quad`（`technique: "nakedQuad"` 在這一步）。`NAKED_QUAD_SHOW_BOARD` 不動。
  - 中英文改 `quadBeat1`、`quadBeat2`，新增 `quadBeat3`、`quadBeat4`，刪掉 `quadRemoveBeat1`。
  - 驗收：
    - 1.1 的 `it.each` 加上四數組的四拍（先失敗後通過）；`quad` 是四拍，帶 `nakedQuad`；四格合起來剛好四個數字。
    - 分拍名單和 `FRAMED_STEPS` 加入 `nakedSubset.quad`，`marksBeforeBeats.ts` 拿掉 `nakedSubset.quad`、`nakedSubset.quadRemove`。
    - `verifyLessonStep` 對 `quad` 通過。
    - 用 `grep` 確認兩個翻譯檔的 `nakedSubset` 底下沒有 `threeDigits`、`othersCannot`、`removeBeat1`、`quadRemoveBeat1`。

## 2. 練習的框與題目

- [x] 2.1 實作「Naked Subset is told as the owner laid it out」的練習部分（design：練習都框題目講的整欄或整宮；欄和宮在題目前各加一句，不加示範步） [after: 1.2]：
  - 行為：四個練習依序框第 1 欄、第 1 欄、第 9 宮、第 9 宮，沒有點擊提示；兩個找三數組的題目（`pickPrompt`、`alonePickPrompt`）前面各多一句，中英文都有；盤面、提示、答對答錯的句子不變；整課是 9 步。
  - 驗收：
    - `lessonContent.test.ts` 新增測試：四個練習的框照規格的範例表、`tapHere` 未設定；兩個找三數組的練習不標出要找的三格；步驟順序是 `threeCells`、`taken`、`notThree`、`quad`、pick follow、remove follow、pick alone、remove alone、done（框的測試先失敗後通過；步驟順序在 1.2 後就已成立，用來防止以後改壞）。
    - 現有的「自己找只框題目講的範圍」、「練習靠提示解得開」都通過。

## 3. 收尾

- [x] 3.1 全部檢查（開發 session） [after: 2.1]：
  - 行為：這個 change 的每個 commit 都是全綠的，develop 上沒有 push。
  - 驗收：`npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠；`spectra validate lesson-frames-naked-subset` 通過；回報 commit 雜湊。
- [ ] 3.2 瀏覽器與模擬器走查（規劃 session） [after: 3.1]：
  - 行為：每一拍的框和 Design Source 表一致；每一拍的對話框都不蓋住這一拍的框，第 7、8 步的對話框不蓋住第 9 宮，也沒有壓到底部列；4-1 換了盤面；4-4 的主按鈕是「換你試試」；進度條 9 段。
  - 驗收：
    - dev server 上走過這一課每一拍、每個練習的題目、答錯（點空格，並確認有出現答錯的句子）、每層提示、答對；中英文、動態效果開與關、390×844 與 375×667；九種風格都走一遍；Chromium、WebKit、Firefox 都走過；沒有 console 錯誤。
    - Android 模擬器上用 debug APK 走過整課，iOS 模擬器的 Safari 走過整課；回報寫明裝置、系統版本，以及沒測到的部分。
    - 截圖回報。有哪一拍蓋住框，就回規劃 session 決定，不自行改擺放規則。
- [ ] 3.3 部署 NAS 測試站給 owner 試用（規劃 session） [after: 3.2]：
  - 行為：NAS 測試站是這個 change 的版本，develop 沒有 push。
  - 驗收：回報 NAS 上版本的 commit 雜湊；owner 試用確認後才勾選。

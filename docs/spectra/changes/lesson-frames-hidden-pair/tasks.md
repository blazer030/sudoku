## 1. 講解照畫布重排

- [x] 1.1 釘住「一拍明寫 undefined 就清掉前一拍只亮的數字」（design：同一步裡換「只亮的數字」，用一拍的 noteDigit 取代前一拍的）：
  - 行為：`addBeat` 的現有行為有說明也有測試；App 的畫面不變。
  - src/domain/lessons/Lesson.ts 的 `StepMarks.noteDigit` 註解寫明這個用法。
  - 驗收：`stepMarks.test.ts` 新增測試：後一拍的 `noteDigit` 取代前一拍的；明寫 `undefined` 會清掉；沒寫會留著。這是釘住既有行為，測試一寫就會通過，暫時改壞 `mergeMarks` 確認抓得到再還原。單獨 commit。
- [x] 1.2 實作「Hidden Pair is told as the owner laid it out」的講解部分，以及「Arguments light up a beat at a time, each told beside its cell」的分拍名單（design：隱性數對和前面五課一樣，算 owner 重排過的課；例題盤面不換，反例用同一列的 1 和 8） [after: 1.1]：
  - 行為：隱性數對的講解變成三步九拍（`lookAtDigit` 三拍、`taken` 四拍、`notSame` 兩拍）；每拍的圖樣、刪去、只亮或強調的數字、框、對話框指向照 design 的 Design Source 表。
  - 改 `HIDDEN_PAIR`（src/domain/lessons/content/medium.ts）：舊的 `firstDigit`、`secondDigit`、`onlyPlaces` 併成 `lookAtDigit`；舊的 `noRoom`、`remove` 併成 `taken`（`technique: "hiddenPair"` 在這一步）；新增 `notSame`。`HIDDEN_PAIR_SHOW_BOARD` 不動。
  - 中英文新增 `lookAtDigitBeat1`–`3`、`takenBeat1`–`4`、`notSameBeat1`–`2`，刪掉 `firstDigit`、`secondDigit`、`onlyPlaces`、`noRoom`、`removeBeat1`、`removeBeat2`（句子照 design 的資料形狀，中文一字不改）。
  - 驗收：
    - `lessonContent.test.ts` 新增 `it.each`，依 Design Source 表逐拍檢查九拍的範圍、圖樣、刪去、`noteDigit`、強調的數字、框、對話框指向、文字鍵（先失敗後通過）。
    - 分拍名單另列 `hiddenPair.lookAtDigit`、`taken`、`notSame`，`marksBeforeBeats.ts` 拿掉 `hiddenPair.remove`，`FRAMED_STEPS` 加入這三步。
    - 新增測試：例題盤面第 9 列的 1 和 8 各只在兩格，而且不是同樣兩格；`notSame` 每拍框的就是那個數字的兩格。
    - `verifyLessonStep` 對 `taken` 通過。
    - 用 `grep` 確認兩個翻譯檔的 `hiddenPair` 底下沒有舊鍵。

## 2. 練習的框與題目

- [x] 2.1 實作「Hidden Pair is told as the owner laid it out」的練習部分（design：練習的框：找數對框欄或宮，刪候選數看對話框會不會擋住；欄和宮在題目前各加一句，不加示範步） [after: 1.2]：
  - 行為：四個練習依序框第 7 欄、(2,7) 與 (7,7) 兩格、第 3 宮、第 3 宮，沒有點擊提示；兩個找數對的題目前各多一句；盤面、提示、答對答錯的句子不變；第 7 步的 `range` 照舊不設；整課是 8 步。
  - 驗收：
    - `lessonContent.test.ts` 新增測試：四個練習的框照規格的範例表、`tapHere` 未設定；兩個找數對的練習不標出要找的兩格；步驟順序是 `lookAtDigit`、`taken`、`notSame`、pick follow、remove follow、pick alone、remove alone、done（先失敗後通過）。
    - 現有的「自己找只框題目講的範圍」、「練習靠提示解得開」都通過。

## 3. 收尾

- [x] 3.1 全部檢查（開發 session） [after: 2.1]：
  - 行為：這個 change 的每個 commit 都是全綠的，develop 上沒有 push。
  - 驗收：`npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠；`spectra validate lesson-frames-hidden-pair` 通過；回報 commit 雜湊。
- [x] 3.2 瀏覽器走查（規劃 session） [after: 3.1]：
  - 行為：每一拍的框和 Design Source 表一致；每一拍的對話框都不蓋住這一拍的框，第 7 步的對話框不蓋住第 3 宮；1-1 只亮 2、1-2 只亮 9、1-3 兩個都強調；3-2 的主按鈕是「換你試試」；進度條 8 段。
  - 驗收：dev server 上走過隱性數對每一拍、每個練習的題目、答錯、每層提示、答對；中英文、動態效果開與關、390×844 與 375×667；九種風格都走一遍；Chromium、WebKit、Firefox 都走過；沒有 console 錯誤；截圖回報。有哪一拍蓋住框，就回規劃 session 決定，不自行改擺放規則。
- [ ] 3.3 部署 NAS 測試站給 owner 試用（規劃 session） [after: 3.2]：
  - 行為：NAS 測試站是這個 change 的版本，develop 沒有 push。
  - 驗收：回報 NAS 上版本的 commit 雜湊；owner 試用確認後才勾選。

## 1. 講解照畫布重排

- [x] 1.1 實作「Naked Pair is told as the owner laid it out」的講解部分，以及「Arguments light up a beat at a time, each told beside its cell」的分拍名單（design：顯性數對和前面四課一樣，算 owner 重排過的課；例題盤面不換，第 9 列的數對留在最下面；反例和「欄、宮也算」用同一個例題盤面上現成的格子；步驟的基本標示放整步共用的，拍只加這一拍新的）：
  - 行為：顯性數對的講解變成四步十拍（`lookAtRow` 三拍、`taken` 三拍、`notSame` 兩拍、`anyHouse` 兩拍）；每拍的範圍、圖樣、刪去、強調的數字、框、對話框指向照 design 的 Design Source 表；`anyHouse` 的兩拍各自換範圍（第 4 欄、第 1 宮）。
  - 改 `NAKED_PAIR`（src/domain/lessons/content/medium.ts）：舊的 `sameTwo`、`oneEach` 併成 `lookAtRow`；舊的 `othersCannot`、`remove` 併成 `taken`（`technique: "nakedPair"` 在這一步）；新增 `notSame`、`anyHouse`。`NAKED_PAIR_SHOW_BOARD` 不動。
  - 中英文新增 `lookAtRowBeat1`–`3`、`takenBeat1`–`3`、`notSameBeat1`–`2`、`anyHouseBeat1`–`2`，刪掉 `sameTwoBeat1`、`sameTwoBeat2`、`oneEach`、`othersCannot`、`removeBeat1`（句子照 design 的資料形狀，中文一字不改）。
  - 若選擇在 `beat()` 加可省略的範圍參數，那是結構性變更，先單獨 commit，前後測試都綠。
  - 驗收：
    - `lessonContent.test.ts` 新增 `it.each`，依 Design Source 表逐拍檢查十拍的範圍、圖樣、刪去、框、對話框指向（先失敗後通過）。
    - 分拍名單另列 `nakedPair.lookAtRow`、`taken`、`notSame`、`anyHouse`，`marksBeforeBeats.ts` 拿掉兩條 nakedPair，`FRAMED_STEPS` 加入這四步。
    - 新增測試：`notSame` 標的兩格各有兩個候選數且不一樣；`anyHouse` 的 (8,4)、(9,4) 候選數都是 1、7 且同欄，(1,2)、(3,1) 都是 2、5、同宮、不同列也不同欄。
    - `verifyLessonStep` 對 `taken` 通過。
    - 用 `grep` 確認兩個翻譯檔的 `nakedPair` 底下沒有舊鍵。

## 2. 練習框住題目講的範圍

- [x] 2.1 實作「Naked Pair is told as the owner laid it out」的練習部分（design：練習框住題目講的欄、宮，不放點擊提示） [after: 1.1]：
  - 行為：四個練習各框住題目講的範圍（第 8 欄、第 8 欄、第 2 宮、第 2 宮），沒有點擊提示；盤面、題目、提示不變；整課是 9 步。
  - 四個練習的基本標示加 `framed`，不加 `tapHere`。
  - 驗收：
    - `lessonContent.test.ts` 新增測試：四個練習的框照規格的範例表、`tapHere` 未設定；第一個練習不標出要找的兩格；步驟順序是 `lookAtRow`、`taken`、`notSame`、`anyHouse`、pick follow、remove follow、pick alone、remove alone、done（先失敗後通過）。
    - 現有的「自己找只框題目講的範圍」、「練習靠提示解得開」都通過。

## 3. 收尾

- [ ] 3.1 全部檢查（開發 session） [after: 2.1]：
  - 行為：這個 change 的每個 commit 都是全綠的，develop 上沒有 push。
  - 驗收：`npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠；`spectra validate lesson-frames-naked-pair` 通過；回報 commit 雜湊。
- [ ] 3.2 瀏覽器走查（規劃 session） [after: 3.1]：
  - 行為：每一拍的框和 Design Source 表一致；每一拍的對話框都不蓋住這一拍的框；1-3、2-3、4-2 是兩個框、4-1 是一個框，都播亮起效果；3-2 的主按鈕是「下一步」、4-2 是「換你試試」；進度條 9 段。
  - 驗收：dev server 上走過顯性數對每一拍、每個練習的題目、答錯、每層提示、答對；中英文、動態效果開與關、390×844 與 375×667；九種風格各看一次 1-3 和 4-1；Chromium、WebKit、Firefox 各走一次講解四步；沒有 console 錯誤；截圖回報。有哪一拍蓋住框，就回規劃 session 決定，不自行改擺放規則。
- [ ] 3.3 部署 NAS 測試站給 owner 試用（規劃 session） [after: 3.2]：
  - 行為：NAS 測試站是這個 change 的版本，develop 沒有 push。
  - 驗收：回報 NAS 上版本的 commit 雜湊；owner 試用確認後才勾選。

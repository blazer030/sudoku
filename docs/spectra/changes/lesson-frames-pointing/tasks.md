## 1. 講解照畫布重排

- [x] 1.1 實作「Pointing is told as the owner laid it out」的講解部分，以及「Arguments light up a beat at a time, each told beside its cell」的分拍名單（design：宮區塊摒除和唯一候選數、隱藏唯一數一樣，算 owner 重排過的課）：
  - 改 `POINTING`：舊的 `lookAtBox`、`sameLine` 併成 `lookAtBox` 三拍；舊的 `lineTaken`、`remove` 併成 `lineTaken` 三拍（`technique: "pointing"` 移到這一步）；`notOneLine` 兩拍加框。
  - 標示照 design「步驟的基本標示放整步共用的，拍只加這一拍新的」，以及 Design Source 表。
  - 中英文新增 `lookAtBoxBeat1`–`3`、`lineTakenBeat1`–`3`，刪掉 `lookAtBox`、`sameLineBeat1`、`sameLineBeat2`、`lineTaken`、`removeBeat1`。
  - 驗收：
    - `lessonContent.test.ts` 新增 `it.each`，依 Design Source 表逐拍檢查範圍、圖樣、刪去、框（先失敗後通過）。
    - 分拍名單另列 `pointing.lookAtBox`、`lineTaken`、`notOneLine`，`marksBeforeBeats.ts` 拿掉三條 pointing，`FRAMED_STEPS` 加入這三步。
    - `verifyLessonStep` 對 `lineTaken` 通過。
    - 用 `grep` 確認兩個翻譯檔的 `pointing` 底下沒有舊鍵。

## 2. 練習框住題目講的範圍

- [x] 2.1 實作「Pointing is told as the owner laid it out」的練習部分（design：練習框住題目講的宮或欄，不放點擊提示） [after: 1.1]：
  - 四個練習的基本標示加 `framed`：第 9 宮、第 9 欄、第 8 宮、第 4 欄。
  - 不加 `tapHere`；提示不變。
  - 驗收：
    - `lessonContent.test.ts` 新增測試，檢查四個練習的框和範例表一樣、`tapHere` 未設定（先失敗後通過）。
    - 現有的「自己找只框題目講的範圍」、「練習靠提示解得開」都通過。

## 3. 收尾

- [x] 3.1 全部檢查與本機走查 [after: 2.1]：
  - `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠；`spectra validate lesson-frames-pointing` 通過。
  - dev server 上走過宮區塊摒除一次（中英文、動態效果開與關），確認每拍的框、對話框位置和 Design Source 表一致，第 3、4 步的說明欄各累積三句。
  - 驗收：檢查結果與截圖。
- [ ] 3.2 部署 NAS 測試站給 owner 試用 [after: 3.1]：
  - commit 到 develop（不 push），部署 NAS 測試站。
  - 驗收：回報 NAS 上版本的 commit 雜湊；owner 試用確認後才勾選。

## 1. 講解照畫布重排

- [x] 1.1 實作「Claiming is told as the owner laid it out」的講解部分，以及「Arguments light up a beat at a time, each told beside its cell」的分拍名單（design：行列區塊摒除和唯一候選數、隱藏唯一數、宮區塊摒除一樣，算 owner 重排過的課；例題盤面上三列和中三列對調；步驟的基本標示放整步共用的，拍只加這一拍新的；不相連的兩格各畫一個框）：
  - 行為：行列區塊摒除的講解變成三步八拍，例題在第 6 列與第 4 宮；每拍的範圍、圖樣、刪去、只看的數字、框、對話框指向照 design 的 Design Source 表。
  - `CLAIMING_SHOW_BOARD` 換成 design 寫的新盤面，`CLAIMING_SHOW_PATTERN` 變成 (6,1)、(6,3)。
  - 改 `CLAIMING`：舊的 `lookAtLine`、`sameBox` 併成 `lookAtLine` 三拍；舊的 `boxTaken`、`remove` 併成 `boxTaken` 三拍（`technique: "claiming"` 移到這一步）；`notOneBox` 兩拍換成第 6 列並加框。
  - 中英文新增 `lookAtLineBeat1`–`3`、`boxTakenBeat1`–`3`，改 `notOneBoxBeat1`、`notOneBoxBeat2`，刪掉 `lookAtLine`、`sameBoxBeat1`、`sameBoxBeat2`、`boxTaken`、`removeBeat1`（句子照 design 的資料形狀）。
  - 驗收：
    - `lessonContent.test.ts` 新增 `it.each`，依 Design Source 表逐拍檢查八拍的範圍、圖樣、刪去、框（先失敗後通過）；三步每一拍只看的數字是 5、5、2。
    - 分拍名單另列 `claiming.lookAtLine`、`boxTaken`、`notOneBox`，`marksBeforeBeats.ts` 拿掉三條 claiming，`FRAMED_STEPS` 加入這三步。
    - `verifyLessonStep` 對 `boxTaken` 通過；反例測試「should show a row whose candidates for a digit lie in more than one box」通過。
    - 用 `grep` 確認兩個翻譯檔的 `claiming` 底下沒有舊鍵。

## 2. 練習框住題目講的範圍

- [x] 2.1 實作「Claiming is told as the owner laid it out」的練習部分（design：練習框住題目講的列、欄、宮，不放點擊提示） [after: 1.1]：
  - 行為：四個練習各框住題目講的範圍（第 7 列、第 9 宮、第 9 欄、第 6 宮），沒有點擊提示；盤面、題目、提示不變；整課是 8 步。
  - 四個練習的基本標示加 `framed`，不加 `tapHere`。
  - 驗收：
    - `lessonContent.test.ts` 新增測試：四個練習的框照範例表、`tapHere` 未設定；第一個練習不標出要找的兩格；步驟順序是 `lookAtLine`、`boxTaken`、`notOneBox`、pick follow、remove follow、pick alone、remove alone、done（先失敗後通過）。
    - 現有的「自己找只框題目講的範圍」、「練習靠提示解得開」都通過。

## 3. 收尾

- [x] 3.1 全部檢查（開發 session） [after: 2.1]：
  - 行為：這個 change 的每個 commit 都是全綠的，develop 上沒有 push。
  - 驗收：`npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠；`spectra validate lesson-frames-claiming` 通過；回報 commit 雜湊。
- [ ] 3.2 瀏覽器走查（規劃 session） [after: 3.1]：
  - 行為：每一拍的框和 Design Source 表一致；每一拍的對話框都不蓋住這一拍的圖樣格和刪去的格子；1-3、2-3 是兩個框，兩個都播亮起效果；第 1、2 步的說明欄各累積三句。
  - 驗收：dev server 上走過行列區塊摒除，中英文、動態效果開與關、390 與 320 寬；九種風格各看一次 1-3 的兩個框；Chromium、WebKit、Firefox 各走一次講解三步；沒有 console 錯誤；截圖回報。有哪一拍蓋住要看的格子，就回規劃 session 決定，不自行改擺放規則。
- [ ] 3.3 部署 NAS 測試站給 owner 試用（規劃 session） [after: 3.2]：
  - 行為：NAS 測試站是這個 change 的版本，develop 沒有 push。
  - 驗收：回報 NAS 上版本的 commit 雜湊；owner 試用確認後才勾選。

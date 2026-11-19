## 1. 分拍機制：一拍換掉亮起的數字

- [x] 1.1 實作「A beat can put its own lit digits in place of those before it」（design：一拍用 `targets` 欄位換掉亮起的數字）：`LessonBeat` 加可選 `targets`，`addBeat` 有給就取代之前的 `targets`（空陣列清掉），沒給照舊累加 `marks.targets`；`beat()` helper 不變，用展開加欄位（同 `range` 的寫法）。驗收：`src/__tests__/domain/lessons/stepMarks.test.ts` 新增三條測試（取代、清掉、沒給照舊累加）先失敗後通過，全部測試仍綠（其他課沒用到 `targets`，`MARKS_BEFORE_BEATS` 各條不變）。

## 2. 唯一候選數照畫布重排

- [x] 2.1 實作「Naked Single is told as the owner laid it out」的講解部分 [after: 1.1]：`NAKED_SINGLE` 前 5 步換成 `lookAtCell`（一拍）、`houses`（三拍，每拍用 `range` 與 `targets` 換成那個範圍和它的數字）、`onlyDigit`（兩拍：第 1 拍 range 為三個範圍、targets 為八格、answers 第 4 列第 5 欄放 9；第 2 拍 `targets: []`）；第 4 列第 5 欄在三步的基本標示 `lit`（design：問的那格放在步驟的基本標示）；框照 design「範圍裡有好幾個數字就框整條」與 Design Source 表；新增中英文文字鍵 `lookAtCellBeat1`、`housesBeat1`–`housesBeat3`、`onlyDigitBeat1`、`onlyDigitBeat2`，刪掉舊鍵 `lookAtCell`、`row`、`column`、`box`、`onlyDigit`。驗收：`lessonContent.test.ts` 新增 `it.each` 依 Design Source 表檢查每拍的範圍、亮起、框；「should tell in beats exactly the steps chosen for them」名單加入 `nakedSingle.lookAtCell`、`houses`、`onlyDigit`；`FRAMED_STEPS` 加入這三步，讓「對話框指在框裡」測試涵蓋；`grep` 確認舊鍵已從兩個翻譯檔刪除。
- [x] 2.2 實作「Naked Single is told as the owner laid it out」的練習部分 [after: 2.1]：跟著做第 3 列第 4 欄的基本標示加 `framed` 與 `tapHere`；自己找第 8 列加 `framed: rowOf(8)`；兩個練習各加三層提示，標示照 design「練習的提示一次只顯示一層」，最後一層 `lit` 並 `selects` 答案格；新增中英文文字鍵 `followHintHouses`、`followHintDigits`、`followHintAnswer`、`aloneHintCells`、`aloneHintCell`、`aloneHintAnswer`，英文照 design 的句子。驗收：`lessonContent.test.ts` 新增測試檢查兩個練習各三層提示、最後一層選起答案格（第 3 列第 4 欄、第 8 列第 1 欄）；現有的「should have practice that can be solved, by a hint's lead」、「should leave a player on their own to find the place」、`verifyLessonStep` 檢查都通過。

- [x] 2.3 跟著做拿掉點擊提示 [after: 2.2]：owner 2026-11-19 試用後決定第 4 步不放同心圓（那格要先看周圍才知道填什麼，同心圓會讓人想先點），取代 2.2 的 `tapHere`；畫布 `NakedSingle.dc.html` 改為第 3 版。驗收：`lessonContent.test.ts`「should frame row 3, column 4 when following, without showing where to tap」先失敗後通過。

## 3. 規格與收尾

- [x] 3.1 「Arguments light up a beat at a time, each told beside its cell」的分拍名單與例外已在這個 change 的 delta spec 更新；確認程式裡的課程內容與之一致 [after: 2.2]。驗收：`spectra validate lesson-frames` 通過，`lessonContent.test.ts` 的分拍名單測試與規格列的步驟名稱相同。
- [x] 3.2 全部檢查與本機走查 [after: 3.1]：`npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠；dev server 上用 Chromium、WebKit、Firefox 各走一次唯一候選數（中英文、動態效果開與關），確認每拍的框、亮起、對話框位置與 Design Source 表一致、說明欄第 2 步累積三句，並留截圖。驗收：三個引擎的截圖與檢查結果。
- [ ] 3.3 部署 NAS 測試站給 owner 試用 [after: 3.2]：commit 到 develop（不 push），`npm run deploy:nas`。驗收：NAS 版本的 commit 雜湊回報給 owner；owner 試用確認後才勾選。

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
- [ ] 3.2 部署 NAS 測試站給 owner 試用 [after: 6.2]：
  - commit 到 develop（不 push），部署 NAS 測試站。第 1 版已在 2026-12-04 部署過一次；畫布第 2 版的前兩步做完（6.2）再部署一次給 owner 試用。
  - 驗收：回報 NAS 上版本的 commit 雜湊；owner 試用確認後才勾選。

## 4. 第 1 步分拍（畫布第 2 版）

- [x] 4.1 實作「Pointing is told as the owner laid it out」的 `toCandidates` 三拍 [after: 3.1]：
  - `POINTING` 第 1 步改成三拍：1-1 範圍與框 (1,2)、指 (1,2)；1-2 範圍換成第 1 列、框第 1 列、指 (1,2)；1-3 範圍清空、框整個盤面、指 (1,5)。
  - 中英文新增 `toCandidatesBeat1`–`3`，刪掉 `toCandidates`（句子照 design 的資料形狀）。
  - 驗收：
    - `lessonContent.test.ts` 的分拍名單加入 `pointing.toCandidates`，`FRAMED_STEPS` 加入它，逐拍表加入三拍的範圍與框（先失敗後通過）。
    - 用 `grep` 確認兩個翻譯檔沒有 `toCandidates:` 舊鍵。

## 5. 設定選項清單共用（結構性）

- [ ] 5.1 把設定頁各組的選項清單搬到共用模組（design：設定畫面用設定頁的元件和同一份選項清單） [after: 3.1]：
  - 新增 `src/presentation/pages/settings/settingsToggles.ts`，放每一組的 id、標題鍵、圖示和選項（鍵名、圖示）；`Settings.vue` 改從這裡讀，再自己接上設定 store 的值和 setter。
  - 行為不變，單獨一個 refactor commit。
  - 驗收：`Settings.test.ts` 搬移前後都通過；`npx vue-tsc --noEmit`、`npm run lint` 綠。

## 6. 設定步驟（畫布第 2 版的第 2 步）

- [ ] 6.1 實作「An explanation can be told on the Settings screen」的資料與畫面（design：設定步驟是講解步驟的一種，盤面隱藏但留在原位；框和對話框沿用各風格的課程框） [after: 5.1]：
  - `Lesson.ts` 新增 `SettingsShowStep`、`SettingsBeat`、`LessonSettingsGroup`、`LessonToggleId`；`stepMarks.marksWithBeats` 對設定步驟只回傳基本標示。
  - `useLessonSession` 給出這一拍的對話框目標（盤面的格子，或設定的框）與設定的框（框哪些選項、換框的 key、是否播亮起效果）。
  - 新增 `LessonSettingsScene.vue`：`SettingsGroup` + `OptionTile`（全部 `pressed`），內層 `inert`、整體 `aria-hidden`，點它往下一拍；框是 `data-skin="step-frame"`、`data-shape="run"` 的元素；放在盤面（或風格框）的位置與大小，太高時等比縮小。
  - `LessonScreen.vue`：設定步驟時盤面 `visibility: hidden`，在盤面位置顯示設定畫面。
  - `coachPlacement.ts` 抽出放在方框旁邊的計算，`useCoachPlacement` 接受設定的框當目標，上下邊界是設定畫面頂端到說明欄頂端。
  - 驗收（先失敗後通過）：
    - `coachPlacement.test.ts` 既有測試不改照樣通過，新增設定框的左、中、右對齊與上下選邊。
    - `LessonScreen.test.ts`：設定步驟顯示四個選項、都打開、盤面隱藏；每拍框的選項；點選項往下一拍且設定不變；切換語言時選項文字跟著換。
- [ ] 6.2 實作「Pointing is told as the owner laid it out」的 `autoNotes` 三拍 [after: 6.1, 4.1]：
  - `POINTING` 第 2 步改成設定步驟：`settings: "input"`，三拍框 `autoNotesAtStart` → `autoRemoveNotes` → 兩個一起。
  - 中英文新增 `autoNotesBeat1`–`3`，刪掉 `autoNotes`。
  - 驗收：
    - `lessonContent.test.ts` 分拍名單加入 `pointing.autoNotes`，檢查三拍框的選項照表、每拍都有框（先失敗後通過）。
    - 全部檢查綠；dev server 上走過第 1、2 步（中英文、動態效果開與關、390 與 320 寬、九種風格各看一次第 2 步），截圖回報。

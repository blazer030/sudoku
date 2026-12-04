## Why

唯一候選數照畫布重排、試用通過後（lesson-frames，2026-11-23 封存），owner 決定其他課一課一個 change，下一課是宮區塊摒除。它原本有 12 步：「看第 3 宮的 2」和「兩格都在第 1 列」分成兩步，「第 1 列的 2 被占走」和「刪去 2」也分成兩步。翻到下一步時，上一步的句子就不在說明欄上了。而且這幾步沒有框，玩家得自己對照句子找格子。owner 2026-12-04 在設計畫布「課程逐步分解」（https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1）的 `Pointing.dc.html` 第 1 版定案了新排法。

第 1 版部署 NAS 後，owner 覺得前兩步（講候選數、講自動筆記）也該有教學步驟，尤其是設定那邊，不一定要一直顯示盤面。原本第 2 步還寫「在設定打開自動筆記」，但設定裡沒有叫這個名字的選項，實際是「開局自動筆記」和「自動移除筆記」。owner 同一天定案了畫布第 2 版的前兩步。

## What Changes

- 宮區塊摒除從 12 步改成 10 步、19 個畫面：
  - 第 1 步 `toCandidates` 三拍：指第 1 列第 2 欄講什麼是候選數（框那格）→ 第 1 列已經有 4 到 9，所以只剩 1、2、3（範圍換成第 1 列，框整列）→ 從這裡開始多數技巧是刪掉候選數（框整個盤面）。
  - 第 2 步 `autoNotes` 不顯示盤面，改在盤面的位置畫設定頁「操作」那一組的四個選項（全部打開、不能點）。三拍：框「開局自動筆記」並說明候選數在遊戲裡叫筆記 → 框「自動移除筆記」→ 兩個一起框，說兩個預設都打開，但技巧要刪的候選數還是要自己找。
  - 第 3 步 `lookAtBox` 三拍：看第 3 宮的 2（框第 3 宮）→ 一個在第 1 列第 8 欄（框那格）→ 另一個在第 1 列第 9 欄，兩格都在第 1 列（框兩格）。說明欄一句一句累積。
  - 第 4 步 `lineTaken` 三拍：第 1 列的 2 被第 3 宮占走（範圍換成第 1 列，框整列）→ 第 1 列第 2 欄刪去 2（框那格）→ 講名字「宮區塊摒除」（框排成一條線的兩格）。和唯一候選數一樣，先講完結論再講名字。
  - 第 5 步 `notOneLine` 兩拍不變，只加框：第一拍框並排的兩格，第二拍框第 3 列第 9 欄。
  - 四個練習：題目說哪一宮、哪一欄就框它。都要先推理才知道點哪一格，所以不放點擊提示。提示照舊，每個練習的最後一層都說出答案。
- 課程新增一種講解步驟：在盤面的位置畫設定頁的一組選項，一拍框幾個選項，對話框指著框。選項直接用設定頁的選項元件和同一份選項清單（圖示、名稱、說明），盤面隱藏但留在原位，所以說明欄不會移動。
- 文字：第 1、2 步拆成三拍，設定名稱照 App 寫；第 3 步第 2 拍縮短成「一個在第 1 列第 8 欄。」；原本一整句的 `lineTaken` 拆成兩拍，名字放到第三拍。英文照中文意思寫。
- 玩家看得到：宮區塊摒除的講解會變。這次歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」那一行下，不加新行。
- 視覺風格：九種風格都會畫到新的設定步驟。選項用設定頁的元件，框用各風格現有的課程框（`data-skin~="step-frame"`），對話框也沿用，所以不新增任何風格樣式；每種風格的設定頁長什麼樣，這一步就長什麼樣。

## Non-Goals

- 其他還沒在畫布定案的課（行列區塊摒除以後各自開 change）。「填數字與筆記」那一課也寫「在設定打開自動筆記」，記在 Spectra 待辦，輪到那一課重排時再改。
- 一拍換掉範圍（`range`）的功能已經有了；宮區塊摒除用不到 `targets` 取代。
- 框、對話框、亮起效果的外觀或動畫。
- 設定步驟的選項不能點，也不會改到玩家的設定。
- 不 push；實作完部署 NAS 測試站給 owner 試用。

## Capabilities

### New Capabilities

（無）

### Modified Capabilities

- `technique-lessons`：宮區塊摒除的分拍步驟換成畫布排的五步（講候選數、講設定、看第 3 宮、第 1 列被占走、不在同一條線）；新增「Pointing is told as the owner laid it out」需求，寫明步驟、每拍的範圍、圖樣、刪去的候選數、框，以及練習的框；新增「An explanation can be told on the Settings screen」需求，寫明設定步驟怎麼顯示、怎麼框、不能點。

## Impact

- 課程資料型別：src/domain/lessons/Lesson.ts、src/domain/lessons/stepMarks.ts
- 課程內容：src/domain/lessons/content/medium.ts（POINTING）、src/domain/lessons/content/helpers.ts（新增 `wholeBoard()`）
- 課程畫面：src/presentation/pages/lessons/LessonScreen.vue、src/presentation/pages/lessons/useLessonSession.ts、src/presentation/pages/lessons/useCoachPlacement.ts、src/presentation/pages/lessons/coachPlacement.ts、新的 src/presentation/pages/lessons/LessonSettingsScene.vue、src/presentation/pages/lessons/useBoardPlace.ts（量盤面位置）、src/presentation/pages/lessons/settingsSceneLayout.ts（縮放與框的計算）
- 設定頁：src/presentation/pages/settings/Settings.vue 的選項清單搬到共用模組 src/presentation/pages/settings/settingsToggles.ts
- 文字：src/presentation/i18n/messages/lessons/contentMediumZhHant.ts、src/presentation/i18n/messages/lessons/contentMediumEn.ts
- 測試：src/__tests__/domain/lessons/content/lessonContent.test.ts、src/__tests__/domain/lessons/content/marksBeforeBeats.ts、課程畫面與設定頁的元件測試
- 規格：docs/spectra/specs/technique-lessons/spec.md（封存時套用）

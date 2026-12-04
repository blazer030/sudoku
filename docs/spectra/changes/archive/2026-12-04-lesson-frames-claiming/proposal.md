## Why

宮區塊摒除照畫布重排、owner 試用通過後（lesson-frames-pointing，2026-12-04 封存），下一課是行列區塊摒除。它現在有 10 步：「看第 3 列的 5」和「兩格都在第 1 宮」分成兩步，「第 1 宮的 5 被占走」和「刪去 5」也分成兩步，翻到下一步時上一步的句子就不在說明欄上了；這幾步也沒有框，玩家得自己對照句子找格子。owner 2026-12-04 在設計畫布「課程逐步分解」（https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1）的 `Claiming.dc.html` 第 1 版定案了新排法（「設計稿沒問題」）。

## What Changes

- 行列區塊摒除從 10 步改成 8 步、13 個畫面，排法和宮區塊摒除對稱，只是反過來從一條線看到一宮：
  - 第 1 步 `lookAtLine` 三拍：看第 6 列的 5（框整列）→ 一個在第 6 列第 1 欄（框那格）→ 另一個在第 6 列第 3 欄，兩格都在第 4 宮（框兩格）。說明欄一句一句累積。
  - 第 2 步 `boxTaken` 三拍：第 4 宮的 5 被第 6 列占走（範圍換成第 4 宮，框整個宮）→ 第 5 列第 3 欄刪去 5（框那格）→ 講名字「行列區塊摒除」（框落在同一宮的兩格）。先講完結論再講名字。
  - 第 3 步 `notOneBox` 兩拍，加框：第一拍框第 6 列第 3 欄，第二拍框第 6 列第 7 欄。
  - 四個練習：題目說哪一列、欄、宮就框它。都要先推理才知道點哪一格，所以不放點擊提示。盤面、句子、提示都照舊。
- 例題盤面換位置：同一個盤面，上面三列和中間三列對調。原本的第 3 列、第 1 宮、第 3 宮變成第 6 列、第 4 宮、第 6 宮，內容一樣。原因：原本要刪的格子在第 2 列，對話框只能放它下面，會蓋住正下方落在同一宮的那一格；移到中間後對話框上下都有位置，每一拍要看的格子都不會被蓋住。
- 文字：第 1 步第 2 拍縮短成「一個在第 6 列第 1 欄。」；第 3 拍的結論改成「第 6 列的 5 一定在第 4 宮」，和宮區塊摒除的說法對稱；原本一整句的 `boxTaken` 拆成兩拍，名字放到第三拍；反例第二拍加上「分在兩宮」。英文照中文意思寫。
- 玩家看得到：行列區塊摒除的講解會變。歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」那一行下，不加新行。
- 視覺風格：不新增任何風格樣式。框、對話框、亮起效果都沿用九種風格現有的課程畫法；這一課第一次出現「一拍裡兩個不相連的框」（第 6 列第 1、3 欄，中間隔著題目的 7），九種風格都要看過。

## Non-Goals

- 其他還沒在畫布定案的課（顯性數對以後各自開 change）。
- 框、對話框、亮起效果的外觀或動畫；對話框放上面或下面的規則。
- 練習的盤面、題目、提示、點對點錯的句子。
- 不 push；實作完部署 NAS 測試站給 owner 試用。

## Capabilities

### New Capabilities

（無）

### Modified Capabilities

- `technique-lessons`：分拍名單裡行列區塊摒除的步驟換成 `lookAtLine`、`boxTaken`、`notOneBox`，並列入 owner 重排過的課；新增「Claiming is told as the owner laid it out」需求，寫明步驟、每拍的範圍、圖樣、刪去的候選數、框，以及練習的框。

## Impact

- 課程內容：src/domain/lessons/content/medium.ts（CLAIMING 與它的例題盤面）
- 文字：src/presentation/i18n/messages/lessons/contentMediumZhHant.ts、src/presentation/i18n/messages/lessons/contentMediumEn.ts
- 測試：src/__tests__/domain/lessons/content/lessonContent.test.ts、src/__tests__/domain/lessons/content/marksBeforeBeats.ts
- 規格：docs/spectra/specs/technique-lessons/spec.md（封存時套用）
- 不動：課程資料型別、課程畫面、風格樣式、設定頁

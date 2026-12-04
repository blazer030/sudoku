## Why

唯一候選數照畫布重排、試用通過後（lesson-frames，2026-11-23 封存），owner 決定其他課一課一個 change，下一課是宮區塊摒除。它現在有 12 步：「看第 3 宮的 2」和「兩格都在第 1 列」分成兩步，「第 1 列的 2 被占走」和「刪去 2」也分成兩步。翻到下一步時，上一步的句子就不在說明欄上了。而且這幾步沒有框，玩家得自己對照句子找格子。owner 2026-12-04 在設計畫布「課程逐步分解」（https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1）的 `Pointing.dc.html` 第 1 版定案了新排法。

## What Changes

- 宮區塊摒除從 12 步改成 10 步、15 個畫面：
  - 前兩步（講候選數、講自動筆記）不變，也不框，因為講的是整個盤面。
  - 第 3 步 `lookAtBox` 三拍：看第 3 宮的 2（框第 3 宮）→ 一個在第 1 列第 8 欄（框那格）→ 另一個在第 1 列第 9 欄，兩格都在第 1 列（框兩格）。說明欄一句一句累積。
  - 第 4 步 `lineTaken` 三拍：第 1 列的 2 被第 3 宮占走（範圍換成第 1 列，框整列）→ 第 1 列第 2 欄刪去 2（框那格）→ 講名字「宮區塊摒除」（框排成一條線的兩格）。和唯一候選數一樣，先講完結論再講名字。
  - 第 5 步 `notOneLine` 兩拍不變，只加框：第一拍框並排的兩格，第二拍框第 3 列第 9 欄。
  - 四個練習：題目說哪一宮、哪一欄就框它。都要先推理才知道點哪一格，所以不放點擊提示。提示照舊，每個練習的最後一層都說出答案。
- 文字：第 3 步第 2 拍縮短成「一個在第 1 列第 8 欄。」（第 3 宮前一句已經講過）；原本一整句的 `lineTaken` 拆成兩拍，名字放到第三拍。英文照中文意思寫。
- 玩家看得到：宮區塊摒除的講解會變。這次歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」那一行下，不加新行。
- 不改任何視覺風格：框、對話框和亮起效果沿用九種風格現有的畫法，畫面不受風格影響。

## Non-Goals

- 其他還沒在畫布定案的課（行列區塊摒除以後各自開 change）。
- 分拍機制本身：一拍換掉範圍（`range`）的功能已經有了；宮區塊摒除用不到 `targets` 取代。
- 框、對話框、亮起效果的外觀或動畫。
- 不 push；實作完部署 NAS 測試站給 owner 試用。

## Capabilities

### New Capabilities

（無）

### Modified Capabilities

- `technique-lessons`：宮區塊摒除的分拍步驟換成畫布排的三步（看第 3 宮、第 1 列被占走、不在同一條線）；新增「Pointing is told as the owner laid it out」需求，寫明步驟、每拍的範圍、圖樣、刪去的候選數、框，以及練習的框。

## Impact

- 課程內容：src/domain/lessons/content/medium.ts（POINTING）
- 文字：src/presentation/i18n/messages/lessons/contentMediumZhHant.ts、src/presentation/i18n/messages/lessons/contentMediumEn.ts
- 測試：src/__tests__/domain/lessons/content/lessonContent.test.ts、src/__tests__/domain/lessons/content/marksBeforeBeats.ts
- 規格：docs/spectra/specs/technique-lessons/spec.md（封存時套用）

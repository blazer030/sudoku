## Why

隱藏唯一數改成「一拍一個框、對話框指著格子」後（lesson-sequential-highlight，2026-11-17 封存），owner 要其他 15 課也照同一套規則重新排過。owner 2026-11-18 決定一課一課看：每一課先在設計畫布「課程逐步分解」（https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1）逐步、逐拍定案，定案一課就在這個 change 實作一課。第一課是唯一候選數：它現在的列、欄、宮是三個各一句的步驟，看到第三句時前兩句已經不在說明欄上，玩家要自己記住出現過哪些數字。

## What Changes

- 唯一候選數照畫布 `NakedSingle.dc.html` 第 3 版重排成 6 步、9 個畫面：
  - 問那一格（一拍）。
  - 列、欄、宮併成一步三拍，說明欄一句一句累積。
  - 「只剩 9」和講名字併成一步兩拍。
  - 跟著做（框第 3 列第 4 欄，不放點擊提示）、自己找（框第 8 列）、完成。
- 唯一候選數的跟著做和自己找各加三層提示，最後一層說出答案；原本兩步都沒有提示。
- 分拍機制多一個設定：一拍可以換掉之前亮起的數字（像現在可以換掉範圍一樣）。owner 的規則是講到哪個範圍，就只有它和它的數字亮，上一拍的不亮。
- owner 2026-11-18 補充的框規則寫進規格：一列或一欄裡有好幾個要看的數字，就框整列、整欄；範圍裡只有一個要看的格子，就框那一格。
- 之後每定案一課，用 spectra-ingest 把那一課加進這個 change（新的需求、任務），再實作。
- 玩家看得到：唯一候選數的講解和練習會變。`UNRELEASED_CHANGES` 已經有「技巧教學內容優化」，這次歸在那一行下，不加新行。
- 框與亮起效果沿用九種風格現有的畫法，這個 change 不改任何風格的樣式。

## Non-Goals

- 還沒在畫布定案的其他 14 課（填數字與筆記另有 change 規劃，見 .spectra/todos.json）。
- 不改框、對話框、點擊提示的外觀或動畫。
- 不 push；實作完部署 NAS 測試站給 owner 試用。

## Capabilities

### New Capabilities

（無）

### Modified Capabilities

- `technique-lessons`: 唯一候選數改成分拍（從「保持整句」的課程名單移到分拍名單）；新增「唯一候選數照 owner 排的講」需求，含步驟、每拍的範圍與框、提示；一拍可以換掉之前亮起的數字。

## Impact

- 課程內容：src/domain/lessons/content/basicsAndEasy.ts（NAKED_SINGLE）
- 分拍機制：src/domain/lessons/Lesson.ts（LessonBeat）、src/domain/lessons/stepMarks.ts（addBeat）、src/domain/lessons/content/helpers.ts
- 文字：src/presentation/i18n/messages/lessons/contentZhHant.ts、src/presentation/i18n/messages/lessons/contentEn.ts
- 測試：src/__tests__/domain/lessons/stepMarks.test.ts、src/__tests__/domain/lessons/content/lessonContent.test.ts
- 視覺風格：不依風格而變，九種風格沿用現有的框與亮起效果

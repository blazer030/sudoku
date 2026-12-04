## Why

「填數字與筆記」是第一課，教的是操作，但它的筆記練習用的是說明欄裡一顆課程專用的「筆記」鈕，遊戲裡沒有這顆；玩家進了遊戲，看到的是盤面下方的「復原／筆記／提示」。owner 2026-12-04 要求這一課盡量還原遊戲：講到筆記時出現遊戲那一排按鈕，順便介紹三個的功能。這一課原本就提到自動筆記（而且把設定的名稱寫錯），所以宮區塊摒除講自動筆記的那一步搬過來；owner 2026-12-05 再決定宮區塊摒除開頭講候選數的那一步也一起拿掉。

## What Changes

- 「填數字與筆記」照設計畫布「課程逐步分解」的 `FillingInControls.dc.html`（重排第 1 版，owner 2026-12-05 定案）重排：8 步變 11 步、14 個畫面。
  - 第 1–4 步（填數字、填數字練習、點數字亮起、亮起練習）內容不變；盤面下方留著按鈕那一排的位置，但不顯示按鈕。
  - 第 5 步講筆記，兩拍：先框第 3 列第 3 欄，再框「筆記」鈕。遊戲的「復原／筆記／提示」從這一步開始出現。
  - 第 6 步練習改用那一排真的「筆記」鈕；說明欄裡課程專用的「筆記」鈕拿掉。點擊提示（同心圓）先在「筆記」鈕上，打開後才移到要寫的格子。
  - 第 7 步講「復原」（框住它），第 8 步是新的練習：盤面上已經寫了 2、7，按一次「復原」，7 消失。
  - 第 9 步講「提示」：框住它，並在按鈕上方顯示遊戲的提示選單（檢查衝突、揭示一格），只顯示、不能按，不加遊戲那層灰底。
  - 第 10 步在設定畫面講「開局自動筆記」和「自動移除筆記」，三拍，從宮區塊摒除搬來；這一步不顯示按鈕。設定的名稱照設定畫面寫。
  - 第 11 步完成，總結加上復原與提示。
- 宮區塊摒除拿掉開頭兩步（`toCandidates`、`autoNotes`），10 步變 8 步，直接從 `lookAtBox` 開始；其餘各步不變。
- 課程畫面新增「遊戲的按鈕列」：和遊戲用同一個元件；一步可以把其中一顆框起來、讓對話框指著它，練習可以要玩家按其中一顆。
- 新的練習種類「復原」，以及盤面上可以帶著玩家寫的筆記（第 7–9 步、第 11 步）。
- 拿掉 `lesson-toggle` 這個 skin hook 與六種風格為它寫的規則。
- 玩家看得到：歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」，不另加一行。
- 風格：九種風格都會出現按鈕列、按鈕的框、提示選單，這三樣都用各風格已有的畫法（遊戲的按鈕、課程的框、遊戲的提示選單卡片），不新增風格專屬的設計；九種風格都要驗收。

## Non-Goals (optional)

（見 design.md 的 Goals / Non-Goals。）

## Capabilities

### New Capabilities

（無）

### Modified Capabilities

- `technique-lessons`: 「填數字與筆記」改成 11 步並出現遊戲的按鈕列；課程可以顯示、框住、要玩家按遊戲的按鈕；新增復原練習；宮區塊摒除變 8 步；設定畫面那一步的例子從宮區塊摒除換成填數字與筆記；筆記鈕的外觀改成遊戲按鈕的外觀。
- `lesson-board-marks`: 點擊提示除了格子，也可以放在按鈕列的一顆按鈕上。

## Impact

- Affected specs: `technique-lessons`、`lesson-board-marks`
- Affected code:
  - Modified:
    - src/domain/lessons/Lesson.ts
    - src/domain/lessons/practice.ts
    - src/domain/lessons/stepMarks.ts
    - src/domain/lessons/verifyLesson.ts
    - src/domain/lessons/content/basicsAndEasy.ts
    - src/domain/lessons/content/medium.ts
    - src/presentation/i18n/messages/lessons/contentZhHant.ts
    - src/presentation/i18n/messages/lessons/contentEn.ts
    - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
    - src/presentation/i18n/messages/lessons/contentMediumEn.ts
    - src/presentation/pages/lessons/LessonScreen.vue
    - src/presentation/pages/lessons/LessonPanel.vue
    - src/presentation/pages/lessons/useLessonSession.ts
    - src/presentation/pages/lessons/useCoachPlacement.ts
    - src/presentation/pages/lessons/coachPlacement.ts
    - src/presentation/pages/game/GameScreen.vue
    - src/presentation/pages/game/components/HintMenuPopup.vue
    - src/style/styles/ink/skin.css
    - src/style/styles/cyber/skin.css
    - src/style/styles/aurora/skin.css
    - src/style/styles/pixel/skin.css
    - src/style/styles/chalkboard/skin.css
    - src/style/styles/blueprint/skin.css
    - src/__tests__/style/styleCoverage.test.ts
    - src/__tests__/domain/lessons/practice.test.ts
    - src/__tests__/domain/lessons/content/lessonContent.test.ts
    - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
    - CLAUDE.md
  - Moved（結構性，行為不變）:
    - src/presentation/pages/game/components/GameControls.vue → src/presentation/components/game-controls/GameControls.vue
    - src/presentation/pages/game/components/ControlButton.vue → src/presentation/components/game-controls/ControlButton.vue
  - New:
    - src/presentation/components/hint-menu/HintMenuCard.vue
    - src/presentation/pages/lessons/LessonControls.vue
    - .spectra/design-cache/lesson-filling-in-controls/FillingInControls.dc.html
    - .spectra/design-cache/lesson-filling-in-controls/Pointing.dc.html
- 資料與相依套件：沒有新的相依套件；不動存檔格式、課程進度（課程 id 不變，已完成的課仍算完成）。

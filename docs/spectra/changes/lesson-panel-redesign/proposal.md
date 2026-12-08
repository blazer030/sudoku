## Summary

課程畫面拿掉說明欄：每一步的句子都放進對話框，底部只留一條導覽列，並加上「跳到完成」。

## Motivation

- 375×667 的視窗在「填數字與筆記」加了「復原／筆記／提示」按鈕列之後，說明欄只剩一行（量到 23px），第 5 到 9 步要捲動才看得完。
- 分拍的講解同一句話出現兩次：對話框一次、說明欄一次。玩家的眼睛要在盤面和畫面底部之間來回。
- 課程裡的提示選單畫在「提示」鈕上方、沒有灰底，和遊戲裡從底部浮起的樣子不同，教的和玩家之後看到的不一樣。
- owner 2026-12-05 在設計畫布「課程逐步分解」的畫板「說明欄重新設計」第 3 版定案（方向 B、底部列第 1 種）。

## Proposed Solution

17 課全部適用。

- **句子全部在對話框**：分拍講解、整段講解、練習題目、答錯、課程提示、解完的成功句、卡住的提醒句，都由對話框說。對話框不再顯示拍數。說明欄的卡片和累積句子的段落拿掉。**BREAKING**（對規格而言）：規格「The panel keeps the sentences told so far」移除。
- **對話框放哪裡**（owner：「只要有要看盤面的部份就可以指著盤面，單純說明就固定在底部列上方」）：這一句有盤面上要看的地方，就帶尾巴指著它；沒有可指的，就固定在底部列上方、和底部列同寬、不帶尾巴。指著盤面卻上下都放不下（會蓋到懸浮數字鍵或這一步要看的格子）時，退回固定位置。
- **底部列**：一張卡片分三層。最上面是標題列：階段標籤、重播鈕（分拍的步驟才有），右端是隱藏對話框的按鈕；中間一條分段進度條，每步一段；下面是按鈕列：左邊「上一步」圖示鈕、右邊主按鈕，練習時主按鈕左邊一顆淺色「提示」。不再有左右箭頭和圓點。
- **暫時隱藏對話框**：標題列右端的按鈕把對話框收起來，讓玩家看整個盤面；只管眼前這一句，句子一換就自動回來。
- **跳到完成**：標題列右邊的灰字。第一次上這一課時按下先問一句，確認後直接到完成卡片，這一課算完成；已經上完的課重看時不問。
- **拿掉「跳到練習」**（取消先前的設計）。
- **提示選單照遊戲**：「填數字與筆記」的 `hint` 那一步，選單帶灰底從底部浮起、蓋住底部列，框住選單，對話框在選單正上方，選單下方一行「點任一處繼續」。
- **「填數字與筆記」的練習不放課程「提示」鈕**；其他課照舊。遊戲的「提示」和課程的「提示」都不改名、不改樣子。
- **英文標題列**：XYZ-Wing and WXYZ-Wing 在課程畫面的標題列用短標題「XYZ & WXYZ-Wing」，課程清單照舊用全名。

風格：九種風格都受影響（底部列、進度條、固定位置的對話框、確認框、灰底上的提示選單都要有各風格的樣子）。

玩家看得到這個改動；`UNRELEASED_CHANGES` 已有課程相關的一行就併進去，沒有就加一行（中英文）。

## Non-Goals (optional)

（design.md 會寫，這裡不重複。）

## Alternatives Considered (optional)

- 方向 A（說明欄留著、只縮小）與方向 C（說明欄只在不看盤面的步驟出現）：owner 在第 1 版選了 B，A、C 已從畫板拿掉。
- 底部列第 2 種（文字按鈕＋數字）與第 3 種（圖示＋圓點）：owner 選第 1 種。
- 練習時對話框一律固定在底部列上方（畫板的 a）或一律指著盤面（畫板的 b）：owner 定的是依「這一句有沒有要看盤面的地方」決定。

## Impact

- Affected specs: `technique-lessons`（修改多條、移除一條、新增數條）、`lesson-board-marks`（修改對話框與各風格的要求）
- Affected code:
  - Modified:
    - src/presentation/pages/lessons/LessonScreen.vue
    - src/presentation/pages/lessons/LessonCoach.vue
    - src/presentation/pages/lessons/LessonControls.vue
    - src/presentation/pages/lessons/useLessonSession.ts
    - src/presentation/pages/lessons/useCoachPlacement.ts
    - src/presentation/pages/lessons/coachPlacement.ts
    - src/domain/lessons/Lesson.ts
    - src/domain/lessons/practice.ts
    - src/domain/lessons/content/basicsAndEasy.ts
    - src/presentation/i18n/messages/lessons/zh-Hant.ts
    - src/presentation/i18n/messages/lessons/en.ts
    - src/style/styles/ 底下九種風格的 skin.css
    - src/__tests__/style/styleCoverage.test.ts
    - CLAUDE.md
  - New:
    - src/presentation/pages/lessons/LessonBar.vue
    - src/presentation/pages/lessons/LessonSkipDialog.vue
    - src/presentation/pages/lessons/coachTarget.ts
    - src/presentation/pages/lessons/LessonHintMenu.vue
    - src/presentation/pages/lessons/lessonTitleFit.ts
    - src/presentation/pages/lessons/useLessonSkip.ts
  - Removed:
    - src/presentation/pages/lessons/LessonPanel.vue

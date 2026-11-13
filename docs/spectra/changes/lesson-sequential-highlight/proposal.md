## Why

技巧教學有些講解步驟的文字是順著一條推論、一格接一格講下去（「如果樞紐是 5，第 8 列第 1 欄就只能是 3」、XY 鏈一路推下去），但盤面一進到這步就把所有格子同時亮出來，玩家得自己對照列欄，才知道文字講到哪一格。lesson-refinement 把能拆的步驟都拆了，這些步驟拆了會打斷推論，所以留給這個 change：讓格子照文字的順序依序亮起。

做設計稿時也看到：紙本與黑板的「亮起」格（answer）沒有框，播完停住時四個角只差底色深淺，看不出文字講的是哪兩格。owner 決定這兩種風格也加框（圈），跟其他 7 種一致，一起在這個 change 做。

## What Changes

- **依序亮起**：講解步驟可以把它的標示分成依序出現的幾拍。一進到這步，先顯示這步的基本標示，接著照文字講到的順序一拍一拍加上去，最後停在完整畫面；完整畫面跟現在這步的樣子一樣（紙本、黑板另加下面的框或圈）。
- **重播鈕**：有依序亮起的步驟，面板最上面一列的階段標籤旁有一個重播鈕，按下從第一拍重新播一次。沒有依序亮起的步驟不顯示這個鈕。
- **動態效果關閉時**：設定的動態效果關閉，或系統要求減少動態時，各拍仍照順序出現，只是不帶亮起的效果；格子直接換樣子，不再有 300ms 的顏色漸變（遊戲提示模式、解題演示、遊戲回顧的 hint 盤面也一樣）；重播鈕照樣能用。
- **9 種風格各自的亮起效果**：每拍加上去的格子用該風格自己的效果亮起，owner 從設計稿挑定：極簡收束光圈、實體方塊按下回彈、紙本螢光筆劃過、8-bit 游標跳入、賽博龐克掃描鎖定、水墨圓相落筆、黑板粉筆圈點、藍圖十字定位、極光光暈綻放。效果本身是框或圈的（極簡、8-bit、水墨、黑板）直接收成框或圈；其他風格的框等效果結束才出現，底色在亮起那一刻就換。
- **紙本、黑板的亮起格加框**：紙本的 answer 格在有候選數時加一個手畫的鉛筆方框（整個一起出現），黑板的 answer 格加一個歪橢圓粉筆圈（白板是麥克筆），都畫在候選數與它的小圈下面。answer 是共用標示，所以講解、練習、遊戲提示模式、解題演示、遊戲回顧的盤面都會跟著有；只有課程依序亮起那一拍的格子會延後出框。
- **套用的步驟**：lesson-refinement 設計裡列為「等動畫」的步驟（顯性三數組 `threeCells`、隱性三數組 `remove`、X-Wing 與 Swordfish 的 `caseOne`／`caseTwo`、XY-Wing 的 `ends`／`caseOne`／`caseTwo`、W-Wing 的 `caseOne`／`caseTwo`、XYZ-Wing 的 `ends`、X 鏈的 `ends`、XY 鏈的 `cells`／`start`／`middle`／`ends`），逐步對照文案排出每拍的順序。
- **驗證跟著擴充**：內容測試確認每個依序亮起的步驟，所有拍疊完後跟原本的標示相同，且解題器對刪除的檢查照舊。

**影響的風格**：亮起效果 9 種風格各自設計（minimal、tactile、paper、pixel、cyber、ink、chalkboard、blueprint、aurora）；完整畫面除了 paper、chalkboard 的 answer 格多了框（圈）之外不變。**玩家看得到**：歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」那一行，不另加；紙本、黑板提示格的框（圈）也歸在這一行。

## Capabilities

### New Capabilities

無。

### Modified Capabilities

- `technique-lessons`：一格接一格推論的講解步驟依序亮起，有重播鈕，動態效果關閉時仍照順序出現、沒有顏色漸變；內容驗證涵蓋依序亮起的步驟。
- `lesson-board-marks`：依序亮起的格子用各風格挑定的亮起效果與框的時機；紙本、黑板的 answer 格加框（圈），在每個顯示步驟的盤面上都有；動態效果關閉時 hint 格子沒有顏色漸變。

## Impact

- **課程模型**：`src/domain/lessons/Lesson.ts`（講解步驟的標示可分拍）。
- **課程內容**：`src/domain/lessons/content/medium.ts`、`src/domain/lessons/content/hard.ts`。
- **驗證**：`src/domain/lessons/verifyLesson.ts`，`src/__tests__/domain/lessons/content/lessonContent.test.ts`。
- **盤面呈現與播放**：`src/presentation/pages/lessons/lessonCellView.ts`、`src/presentation/pages/lessons/useLessonSession.ts`、`src/presentation/pages/lessons/LessonPanel.vue`、`src/presentation/pages/lessons/LessonScreen.vue`，新的播放 composable 放在 `src/presentation/pages/lessons/`。
- **共用格子**：`src/presentation/components/board-cell/Cell.vue`（`data-step-joining`、動態效果關閉時不帶顏色漸變）、`src/presentation/components/board-cell/BoardCell.vue`（略過 `*-step-join-*` 的 `animationend`）；遊戲提示模式、解題演示、遊戲回顧的盤面跟著受影響。
- **風格**：`src/style/styles/<id>/skin.css` 各加亮起效果與框的時機；`paper/skin.css`、`chalkboard/skin.css` 加 answer 格的框（圈）；`src/style/index.css` 的減少動態區塊。
- **文案**：重播鈕的無障礙名稱，`src/presentation/i18n/messages/lessons/en.ts`、`src/presentation/i18n/messages/lessons/zh-Hant.ts`。
- **設計稿**：數獨風格研究畫布（`feature/style-research` 分支的 `docs/style-research/`）的「依序亮起・X-Wing 情況一」設計板，owner 挑定的版本 ddf8c6d2。
- 不需要新的相依套件。

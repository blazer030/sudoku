## Context

第 1 版（步驟 3 到 10）已實作並部署 NAS（task 1.1 到 3.1）。owner 試用後要求前兩步也加教學，畫布第 2 版只改前兩步，其他照第 1 版。

lesson-frames（2026-11-23 封存）照畫布重排了唯一候選數，也定下其他課要照的框規則：
- 講到哪個範圍，就只有它變色。
- 範圍裡有好幾格要看，就框整個範圍；只有一格，就框那一格。
- 練習的題目說哪一列、欄、宮，就框它。
- 要先推理才知道點哪一格的練習，不放點擊提示。

owner 也決定之後一課一個 change。

現況（`POINTING`，src/domain/lessons/content/medium.ts）有 12 步：
- `toCandidates`、`autoNotes`：整句，沒有標示。
- `lookAtBox`：整句，範圍是第 3 宮，只看 2。
- `sameLine`：兩拍，圖樣一格一格加上 (1,8)、(1,9)。
- `lineTaken`：整句，範圍是第 1 列，連名字一起講。
- `remove`：一拍，刪去 (1,2) 的 2，`technique: "pointing"`。
- `notOneLine`：兩拍，只看 3。
- 四個練習（pick、remove 各兩個），最後是完成。

這些步驟都沒有 `framed`。`sameLine`、`remove`、`notOneLine` 列在測試的 `MARKS_BEFORE_BEATS` 裡，要求分拍後最後一拍的盤面等於分拍前的標示。

## Design Source

- 來源：設計畫布「課程逐步分解」 https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1 的 `project/Pointing.dc.html`。第 1 版 2026-11-24 畫好、owner 2026-12-04 定案；第 2 版只改第 1、2 步，owner 2026-12-04 定案。
- 本機快取：`.spectra/design-cache/lesson-frames-pointing/Pointing.dc.html`（gitignored，不 commit）。
- 畫布只決定這些：步驟、每拍的句子、範圍、圖樣、刪去的候選數、框、對話框指向。顏色、框、對話框的樣子沿用 App 九種風格現有的畫法，不從畫布取值。

| 畫面 | 句子（中文） | 範圍 | 圖樣 | 刪去 | 只看 | 框 | 對話框指向 |
| ---- | ------------ | ---- | ---- | ---- | ---- | -- | ---------- |
| 1-1 | 格子裡的小數字叫候選數，是這一格還可能填的數字。 | (1,2) | 無 | 無 | 無 | (1,2) | (1,2) |
| 1-2 | 第 1 列已經有 4 到 9，所以這一格只能填 1、2、3。 | 第 1 列 | 無 | 無 | 無 | 第 1 列 | (1,2) |
| 1-3 | 從這裡開始，多數技巧不是直接填數字，而是刪掉候選數。 | 無 | 無 | 無 | 無 | 整個盤面 | (1,5) |
| 2-1 | 遊戲裡，候選數寫成筆記。打開「開局自動筆記」，每局一開始就會填好。 | 設定畫面 | — | — | — | 開局自動筆記 | 框 |
| 2-2 | 打開「自動移除筆記」，填入數字後，同列、同欄、同宮不可能的筆記會自動清掉。 | 設定畫面 | — | — | — | 自動移除筆記 | 框 |
| 2-3 | 這兩個預設都是打開的。不過技巧要刪的候選數，還是要靠你自己找。 | 設定畫面 | — | — | — | 開局自動筆記、自動移除筆記 | 框 |
| 3-1 | 看第 3 宮的 2。這一宮還沒有 2，候選數裡的 2 只出現在兩格。 | 第 3 宮 | 無 | 無 | 2 | 第 3 宮 | (2,8) |
| 3-2 | 一個在第 1 列第 8 欄。 | 第 3 宮 | (1,8) | 無 | 2 | (1,8) | (1,8) |
| 3-3 | 另一個在第 1 列第 9 欄。兩格都在第 1 列，所以第 3 宮的 2 一定在第 1 列。 | 第 3 宮 | (1,8) (1,9) | 無 | 2 | (1,8) (1,9) | (1,9) |
| 4-1 | 一列只能有一個 2。第 1 列的 2 被第 3 宮占走了，這一列其他格就不能是 2。 | 第 1 列 | (1,8) (1,9) | 無 | 2 | 第 1 列 | (1,8) |
| 4-2 | 所以第 1 列第 2 欄可以刪去 2。 | 第 1 列 | 同上 | (1,2) 的 2 | 2 | (1,2) | (1,2) |
| 4-3 | 這叫宮區塊摒除，是區塊摒除法的一種。 | 第 1 列 | 同上 | 同上 | 2 | (1,8) (1,9) | (1,9) |
| 5-1 | 要在同一條線上才行。第 3 宮的 3 有兩格在第 1 列。（不變） | 第 3 宮 | (1,8) (1,9) | 無 | 3 | (1,8) (1,9) | (1,8) |
| 5-2 | 另一格在第 3 列。分在兩列、兩欄…（不變） | 第 3 宮 | 加 (3,9) | 無 | 3 | (3,9) | (3,9) |
| 6 | 看第 9 宮。這一宮的 1 只剩兩格能放。點出這兩格。（不變） | 第 9 宮 | — | — | — | 第 9 宮（不放點擊提示） | — |
| 7 | 第 9 宮的 1 一定在第 9 欄。第 9 欄其他格…（不變） | 第 9 欄 | (8,9) (9,9) | — | — | 第 9 欄 | — |
| 8 | 第 8 宮有個數字都排在一條線上。點出這些格子。（不變） | 第 8 宮 | — | — | — | 第 8 宮 | — |
| 9 | 第 4 欄其他格，哪一格能刪掉 3？點它。（不變） | 第 4 欄 | (7,4) (9,4) | — | — | 第 4 欄 | — |
| 10 | 一宮裡某個數字都排在同一列或同一欄…（不變） | — | — | — | — | — | — |

- 座標都是「列, 欄」，從 1 數起。
- 第 2 步不顯示盤面：在盤面的位置畫設定頁「操作」那一組（標題、圖示、卡片、四個選項：懸浮數字鍵、快速填入、開局自動筆記、自動移除筆記），四個都是打開的樣子，和 App 的預設一樣。
- 畫布的對話框位置是示意：1-2、1-3 指的格子照上表（1-2 指「這一格」(1,2)，1-3 指第 1 列中間）；設定步驟的對話框放在框的上方或下方，照和盤面一樣的規則選。
- 「只看」指 `noteDigit`：其他候選數變淡，圖樣格裡的這個數字會強調（`emphasized`）。
- 第 3 到 5 步都有 `dimOthers`。

## Goals / Non-Goals

**Goals:**

- 第 1 步先講什麼是候選數、為什麼是這幾個，再講接下來要刪候選數。
- 第 2 步在設定畫面上指出兩個設定，名稱照 App 寫，也說出候選數在遊戲裡叫筆記。
- 宮區塊摒除照畫布排：第 3、4 步的說明欄各累積三句，每拍框住這一拍講的地方。
- 結論講完才講名字，和唯一候選數一致。
- 四個練習框住題目講的宮或欄。

**Non-Goals:**

- 行列區塊摒除和其他課。
- 框、對話框、亮起效果的外觀。
- 讓設定步驟的選項可以點、或改到玩家的設定。
- 「填數字與筆記」那一課的同樣寫法（記在 Spectra 待辦）。
- 遊戲的提示模式、解題演示、遊戲回顧：它們沒有分拍，不受影響。

## Decisions

### 宮區塊摒除和唯一候選數、隱藏唯一數一樣，算 owner 重排過的課

做法：
- `MARKS_BEFORE_BEATS` 拿掉 `pointing.sameLine`、`pointing.remove`、`pointing.notOneLine`。
- 分拍名單測試另列 `pointing.lookAtBox`、`pointing.lineTaken`、`pointing.notOneLine`。
- 這三步也加進 `FRAMED_STEPS`，讓「每拍都有框、對話框指在框裡」的測試涵蓋到。

原因：第 4 步三拍都只看 2（`noteDigit: 2`），舊的 `remove` 步驟沒有，所以最後一拍的盤面不再等於分拍前的標示。這是畫布刻意改的，三步的盤面改由新需求的表格把關。

考慮過的做法：
- 第 4 步不加 `noteDigit`，好保住 `MARKS_BEFORE_BEATS`：不選。畫布 4-1 到 4-3 都只看 2，刪去的那個 2 才看得清楚。

### 步驟的基本標示放整步共用的，拍只加這一拍新的

- 第 3 步：
  - 基本標示：範圍第 3 宮、`noteDigit: 2`、`emphasized: [2]`、`dimOthers`。
  - 各拍：3-1 框第 3 宮；3-2 圖樣加 (1,8)、框那格；3-3 圖樣加 (1,9)、框兩格。
- 第 4 步：
  - 基本標示：範圍第 1 列、圖樣兩格、`emphasized: [2]`、`noteDigit: 2`、`dimOthers`、`technique: "pointing"`。
  - 各拍：第 2 拍加 `eliminated` (1,2) 的 2，其他拍只帶框。
- 第 5 步：標示照舊，只在兩拍加框。

### 練習框住題目講的宮或欄，不放點擊提示

- 四個練習的基本標示加 `framed`：第 9 宮、第 9 欄、第 8 宮、第 4 欄，和既有的範圍相同。
- 都不加 `tapHere`：要先推理才知道點哪一格（照 owner 2026-11-19 對唯一候選數的判斷）。
- 提示照舊，每個練習的最後一層都說出答案。

### 設定步驟是講解步驟的一種，盤面隱藏但留在原位

做法：
- `Lesson.ts` 新增 `SettingsShowStep`：`kind: "show"`、`settings: "input"`（要畫哪一組設定）、`beats` 是 `SettingsBeat`（`textKey`、`framed`：這一拍框的選項，用設定的鍵名）。`ShowStep` 加入這一種；另兩種的 `settings` 是 `undefined`，好用它分辨。
- 它照樣帶 `board` 和 `marks`（宮區塊摒除用講解的盤面、`marks: {}`）：盤面留在原位、只是看不見，說明欄和步驟導覽的位置不會因為換成設定畫面而跳動，回到第 1 步或往第 3 步時盤面也不用重新排版。`verifyLesson` 照樣檢查這個盤面。
- `stepMarks.marksWithBeats` 對設定步驟只回傳基本標示：它的拍不在盤面上加東西。
- 分拍的流程（下一拍、上一拍、重播、說明欄累積句子、跳到練習）不分種類，照講解步驟走。

原因：分拍、說明欄、導覽都已經是講解步驟的行為，做成講解步驟的一種，這些不用重寫。

考慮過的做法：
- 另開一種步驟 `kind: "settings"`，不帶盤面：不選。所有讀 `step.board` 的地方（盤面格子、驗證）和判斷講解步驟的地方都要多一個分支，盤面消失也會讓說明欄跳動。
- 在盤面的格子裡畫設定：不選。會被風格的盤面樣式（賽博龐克的裁切、藍圖的軸標、紙本的紋理）蓋到。

### 設定畫面用設定頁的元件和同一份選項清單

- 設定頁每一組的選項（鍵名和圖示）、組的標題鍵和圖示，從 `Settings.vue` 搬到 `src/presentation/pages/settings/settingsToggles.ts`，設定頁和課程都從這裡讀。先做這個搬移（結構性變更，行為不變），另一個 commit。
- 課程的 `LessonSettingsScene.vue` 用 `SettingsGroup` 和 `OptionTile`，排法和設定頁一樣（兩欄格子），每個選項都是打開的樣子（`pressed`）。
- 整個設定畫面加 `inert`：選項不能點、不能用鍵盤聚焦，也不會改到玩家的設定。對話框的句子講的就是要看的選項，所以畫面本身對輔助工具隱藏（`aria-hidden`），不重複朗讀。
- 設定畫面放在盤面的位置，大小和盤面（有風格框時是框）一樣；內容比盤面高時（320 寬的手機、英文說明較長）整個等比縮小到放得下，不超出去蓋到說明欄。
- 盤面用 `visibility: hidden` 隱藏，不用 `v-if`，所以位置不變。

### 框和對話框沿用各風格的課程框

- 框是一個 `data-skin="step-frame"`、`data-shape="run"` 的元素，圍住這一拍框的選項（往外留一點空隙，不壓在選項上）。九種風格的框畫法和亮起效果都直接套用，`styleCoverage.test.ts` 的既有檢查不變。
- 亮起效果照盤面的框：往前走到帶新框的那一拍、動態效果開著時才播（`data-frame-joining`）；往回走、動態效果關閉時不播。
- 對話框：`coachPlacement.ts` 抽出「放在一個方框旁邊」的計算，盤面的格子和設定的框都用它。對齊照框在設定畫面的左、中、右；上下照盤面的規則選放得下、蓋住較少的那一邊，被框的選項權重 1、其他選項 0.25。設定步驟的上下邊界是設定畫面的頂端到說明欄的頂端，所以下方有空間時對話框可以放在選項下面。

## Implementation Contract

**行為**
- 進宮區塊摒除，步驟導覽顯示 10 步。第 1 到 4 步各三拍（1/3、2/3、3/3），第 5 步兩拍。
- 第 2 步看不到盤面，盤面的位置是設定頁「操作」那一組，四個選項都打開；點選項沒有反應，按 Tab 也不會停在選項上；點對話框、點設定畫面以外的盤面位置或按下一步，照樣往下一拍。
- 從第 2 步回到第 1 步、或往第 3 步，盤面原地出現，說明欄位置不變。
- 每拍的範圍、圖樣、刪去的候選數、只看的數字、框、對話框指向，照上面 Design Source 的表。
- 第 4 步第 1 拍，範圍從第 3 宮換成第 1 列：第 3 宮不再上色，圖樣兩格保留。
- 第 6 到 9 步框住題目講的宮或欄，沒有點擊提示同心圓。點對、點錯、提示的行為不變。
- 動態效果關閉時，各拍照樣一拍一拍出現，沒有亮起效果（沿用現有行為）。
- WebKit、WebGL 失效時沒有新的分支：設定畫面只用一般的版面和現有的框樣式。
- 遊戲頁和解題演示不顯示課程，不受影響。

**資料形狀**
- 文字鍵在 `lessons.content.pointing.*` 底下，中英文都要：
  - 新增：`toCandidatesBeat1`–`toCandidatesBeat3`、`autoNotesBeat1`–`autoNotesBeat3`、`lookAtBoxBeat1`–`lookAtBoxBeat3`、`lineTakenBeat1`–`lineTakenBeat3`。
  - 移除：`toCandidates`、`autoNotes`、`lookAtBox`、`sameLineBeat1`、`sameLineBeat2`、`lineTaken`、`removeBeat1`。
  - 其他鍵不變。
- 英文照中文意思寫：
  - `lookAtBoxBeat1`：沿用舊 `lookAtBox` 的句子。
  - `lookAtBoxBeat2`：`One is in row 1, column 8.`
  - `lookAtBoxBeat3`：沿用舊 `sameLineBeat2` 的句子。
  - `lineTakenBeat1`：`A row holds only one 2. Box 3 has taken row 1's, so the other cells of row 1 can't be 2.`
  - `lineTakenBeat2`：`So row 1, column 2 loses its 2.`
  - `lineTakenBeat3`：`This is called pointing, one kind of locked candidates.`
  - `toCandidatesBeat1`：`The small digits in a cell are its candidates: the digits it could still hold.`
  - `toCandidatesBeat2`：`Row 1 already has 4 to 9, so this cell can only be 1, 2 or 3.`
  - `toCandidatesBeat3`：`From here on, most techniques don't fill in a digit: they remove candidates.`
  - `autoNotesBeat1`：`In a game, candidates are written as notes. Turn on Auto Notes at Start in Settings, and every game starts with them filled in.`
  - `autoNotesBeat2`：`Turn on Auto-Clear Notes, and when you fill in a digit, the notes it rules out in its row, column and box are cleared.`
  - `autoNotesBeat3`：`Both are on by default. But the candidates a technique removes are still yours to find.`
  - 英文的設定名稱照 `settings.toggles.*.label` 的英文，和其他英文課程一樣不加引號。
- 型別：
  - `SettingsBeat { textKey: string; framed: readonly LessonToggleId[] }`
  - `SettingsShowStep extends ShowStepBase { settings: LessonSettingsGroup; beats: readonly SettingsBeat[]; textKey?: undefined }`
  - `LessonSettingsGroup = "input"`；`LessonToggleId` 是 `floatingDigitPad`、`doubleTapFill`、`autoNotesAtStart`、`autoRemoveNotes`（設定的鍵名；`domain` 不 import 設定的程式，只寫鍵名）。

**驗收**
- `lessonContent.test.ts`：
  - 分拍名單加入 `pointing.toCandidates`、`pointing.autoNotes`、`pointing.lookAtBox`、`pointing.lineTaken`、`pointing.notOneLine`；`MARKS_BEFORE_BEATS` 拿掉三條 pointing。
  - `FRAMED_STEPS` 加入 `toCandidates` 和第 3 到 5 步。
  - 第 1 步三拍的範圍、框、對話框指向照表；第 2 步是設定步驟，三拍框的選項照表，每拍都有框。
  - 用 `it.each` 依 Design Source 表，檢查每拍的範圍、圖樣、刪去、框。
  - 四個練習框住題目講的範圍，沒有 `tapHere`。
- 既有的檢查都要通過：
  - `verifyLessonStep`：第 4 步的刪去要是宮區塊摒除找得到的。
  - 「自己找只框題目講的範圍」。
  - 「練習靠提示解得開」。
- `LessonScreen.test.ts`：第 2 步顯示設定畫面（四個選項、都打開、`inert`），盤面隱藏；每拍框的選項照表；點選項不改設定；對話框顯示這一拍的句子。
- `coachPlacement.test.ts`：抽出的「放在方框旁邊」對盤面格子的結果和原本一樣（既有測試不改），設定的框照左、中、右對齊。
- `Settings.test.ts` 既有測試在搬移前後都通過。
- `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠。
- dev server 上走過宮區塊摒除一次（中英文、動態效果開與關），再 `npm run deploy:nas` 給 owner 試用。

**範圍**
- 範圍內：`POINTING` 的內容、它的中英文文字、設定步驟（型別、課程畫面、對話框位置）、設定選項清單的共用模組、相關測試、規格。
- 範圍外：其他課、風格樣式、設定頁的外觀與行為、分拍機制的其他部分。

## Risks / Trade-offs

- [設定畫面縮小後字變小]：320 寬的手機或英文說明較長時，設定畫面會等比縮小到放進盤面的位置，字會比設定頁小一點。不縮的話會蓋到說明欄。試用時請 owner 看小螢幕。
- [設定步驟的盤面看不見但還在]：它照樣是可點的盤面元素；畫面上被設定畫面蓋住，點到的是設定畫面（`inert`，點了等於點畫面，照分拍的規則往下一拍）。

- [文字鍵改名，舊鍵殘留]：「每個字都有兩種語言」的測試只檢查用到的鍵，抓不到沒用到的舊鍵。所以兩個翻譯檔都手動刪掉舊鍵，再用 `grep` 確認 `pointing` 底下沒有舊鍵殘留。
- [第 3 步第 1 拍的對話框指向 (2,8)，但那一拍沒有改變那格的樣子]：「對話框指在框裡」只要求指向的格子在框內。(2,8) 在第 3 宮框的正中，對話框也不會蓋住要看的第 1 列。
- [第 1 列整列的框壓在圖樣兩格的候選數上]：框的畫法沿用現有樣式；唯一候選數的整列框已經試用通過。

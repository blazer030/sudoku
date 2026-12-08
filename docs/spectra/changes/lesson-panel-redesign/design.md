## Context

課程畫面（`src/presentation/pages/lessons/LessonScreen.vue`）現在由上到下是：標題列、盤面、（有的課）遊戲的「復原／筆記／提示」按鈕列、說明欄（`LessonPanel.vue`）。說明欄是一張卡片，裡面有階段標籤、重播鈕、步驟導覽（左右箭頭和圓點，`StepNavigator`）、句子（`StepExplanation`）和兩顆按鈕（次要：「提示」或「跳到練習」；主要：「下一步」或「換你試試」）。

分拍的講解另外有對話框（`LessonCoach.vue`）站在盤面上的格子旁邊，說這一拍的句子並顯示拍數；同一句也累積在說明欄裡。整段講解、練習題目、答錯、提示、成功句只在說明欄。

375×667 的視窗在有按鈕列的課裡，說明欄只剩一行。owner 2026-12-05 在畫布上定案改成「句子全在對話框，底部只留導覽列」。

限制：

- 盤面的大小和位置不能動（含有按鈕列的課保留的按鈕列位置）。
- 九種風格都要有樣子；驗收最窄 375 寬。
- 大尺寸（高 720 以上或寬超過 640）和沒動的頁面（遊戲、解題演示、遊戲回顧）不能變。
- `StepNavigator`、`StepExplanation`、`StepTag` 是解題演示和遊戲回顧也在用的共用元件，不能為課程改壞。

## Design Source

- 來源：設計畫布「課程逐步分解」（https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1）的畫板 `LessonPanelRedesign.dc.html` 第 3 版，畫布版本 1796449490-56be，2026-12-05 取得。底部列的三層排法和隱藏對話框的按鈕照同一張畫板的第 5 版（畫布版本 1796475182-692c，2026-12-05 取得，快取已換成這一版；第 3、4 版仍在畫板下方）。
- 快取：`.spectra/design-cache/lesson-panel-redesign/LessonPanelRedesign.dc.html`
- 畫板用 minimal 風格的淺色主題畫；其他風格照各自的卡片、按鈕、標籤語言做，不照抄顏色。
- 畫板上的 y 值是照 `index.css` 算的，沒有在手機上量過；以下數值以元件自己的尺寸為準，位置由版面算出。

| 項目 | 390×844 | 375×667（視窗高低於 720） |
| --- | --- | --- |
| 底部列外框 | 左右各離畫面 20px（頁面的 `px-5`），高 118px，卡片樣子（圓角 16px） | 同左，高 95px |
| 底部列由上到下 | 上留白 10、標題列 30、間隔 8、進度條 4、間隔 10、按鈕列 44、下留白 12；左右內距 14 | 上留白 6、標題列 30、間隔 5、進度條 4、間隔 6、按鈕列 36、下留白 8；左右內距 14 |
| 標題列 | 高 30px：階段標籤、重播鈕靠左，隱藏鈕靠右端 | 同左 |
| 隱藏鈕 | 30×30 圓形，和重播鈕同一種安靜的圓鈕；顯示中圖示 `EyeOff`，隱藏中圖示 `Eye` 並亮起（minimal：主色底、主色圖示、一圈主色細框，像遊戲裡打開的「筆記」；各風格用自己「打開中」的畫法） | 同左 |
| 進度條 | 高 4px，每步一段、段距 3px、圓角 2px，在標題列和按鈕列之間 | 同左 |
| 進度條顏色（minimal） | 現在這步 `#176037`（primary）、走過的 `#9DC3AB`、還沒到的 `#E1DFD9` | 同左 |
| 按鈕列 | 高 44px，間距 6px；只有「上一步」、提示、主按鈕 | 高 36px |
| 「上一步」圖示鈕 | 44×44，圓角 14px，底色前景色 5%，圖示 `ChevronLeft`；不能按時不透明度 0.3 | 36×36 |
| 階段標籤 | 現有的 `StepTag`（13px 粗體、圓角膠囊、內距 4px 10px），在標題列最左邊 | 同左 |
| 重播鈕 | 30×30 圓形，圖示 `RotateCcw`，緊跟標籤，間距 6px | 同左 |
| 課程「提示」鈕 | 高 36px，內距 0 12px，圓角 12px，底色前景色 6%，14px／600；卡住時亮起：底 `#E3EFE7`、字 `#176037`、外圈 4px 的 primary 18%、內框 1.5px primary | 高 32px，其餘同左 |
| 主按鈕 | 和那一排同高，內距 0 14px，左邊多 4px，圓角 14px，primary 底、15px／600；不能按時不透明度 0.4 | 同左 |
| 「跳到完成」 | 標題列右邊，14px／500，灰字 `#6B6862`（foreground-secondary），不換行 | 同左 |
| 對話框（共用） | 內距 9px 12px、14px／行高 20px、邊框 1.5px（各風格照現有的 coach） | 同左 |
| 對話框的第二行 | 題目下方隔 6px；答錯是錯誤色加 `CircleAlert`、提示是 primary 加 `Lightbulb`、提醒句是 `#8A4B0F`（minimal）加圖示 | 同左 |
| 固定位置的對話框 | 左右和底部列對齊（寬 350px），下緣離底部列上緣 12px，往上長，沒有尾巴 | 寬 335px |
| 指著盤面的對話框 | 寬度照現有規則（格線寬的 0.727，上限 255px）、尾巴照各風格 | 同左 |
| 提示選單 | 灰底 `bg-scrim/30`；卡片下緣離視窗底 24px（含安全區），水平置中；和遊戲同樣的灰底與卡片，但位置比遊戲低（遊戲的卡片在 `bottom-safe-24`，即 6rem，因為下方有數字鍵） | 同左 |
| 「點任一處繼續」 | 選單卡片下方一行小字，置中，站在一個 `scrim` 65% 的小膠囊上（選單的灰底只有 30%，白字直接放上去在淺色風格只有約 2:1；審查後改的） | 同左 |
| 確認框 | `DialogShell` 的卡片：寬 342px、內距 32px、圓角 24px、圖示塊 64×64 圓角 16px（圖示 `SkipForward`）、標題 24px／700、內文 14px／行高 20px、主按鈕高 52px（帶同一個圖示）、文字按鈕高 44px | 同左 |

## Goals / Non-Goals

**Goals:**

- 每一步只有一個地方說話：對話框。
- 375×667 上，有按鈕列的課也看得到完整的句子，不用捲動。
- 底部列只管「去哪裡」：往回、往前、提示、這是第幾步。
- 玩家可以一步跳到完成，並算上完這一課。
- 課程裡的提示選單和遊戲長得一樣。

**Non-Goals:**

- 不改任何一課的內容、盤面、步驟數和句子（除了新增的確認框、「跳到完成」、「點任一處繼續」、隱藏鈕的名稱、英文短標題，以及英文階段名稱從 Follow along／On your own 改成 Guided／Solo，好讓標籤在 375 寬放得下）。
- 不改遊戲頁、解題演示、遊戲回顧；它們繼續用 `StepNavigator`、`StepExplanation`、`StepTag`。
- 不做「看這一步全部句子」的地方：回看靠「上一步」一拍一拍倒回。
- 不在別處補拍數。
- 不改遊戲的「提示」和課程的「提示」的名稱與樣子。
- 320 寬的版面不調整、不驗收。
- 分拍講解的對話框位置規則（六個位置）不改。

## Decisions

### 句子全部由對話框說，說明欄拿掉

`LessonPanel.vue` 刪除；`LessonScreen.vue` 不再用 `StepExplanation` 和 `StepNavigator`。對話框在每一步（完成步驟除外）都出現一個：

- 分拍講解：這一拍的句子（和現在一樣）。
- 整段講解：這一步的句子。
- 練習：題目一直留著；題目下方最多再接一行，依序擇一：答錯的理由、課程提示、卡住的提醒句。解完後整個換成成功句。答錯時若同時在提醒，提醒句接在答錯那一行後面（和現在說明欄的規則相同）；提示出現時不接提醒句。

對話框不顯示拍數（`LessonCoach` 的 `number`、`count` 兩個 prop 和 `.lesson-coach-count` 拿掉）。

講解步驟的對話框是按鈕，點了往前一拍（和現在一樣）；練習步驟的對話框不是按鈕、不接受焦點。

為什麼不留說明欄：owner 選了方向 B；兩處說同一句話是這次要解決的問題。

### 對話框指著盤面，還是固定在底部列上方

owner 的規則：「只要有要看盤面的部份就可以指著盤面，單純說明就固定在底部列上方」。

用一個純函式決定這一句的目標（新檔 `src/presentation/pages/lessons/coachTarget.ts`，輸入是步驟、拍、練習狀態、目前訊息；不碰 DOM）。結果是下列之一：

| 情況 | 目標 |
| --- | --- |
| 分拍講解的一拍 | 和現在一樣：拍的 `points`、它框的控制鈕，或設定畫面的框 |
| 顯示提示選單的步驟 | 提示選單（對話框在選單正上方、尾巴朝下） |
| 整段講解，步驟有標示 | 盤面：指 `pattern` 最下面的一格（同一列取最右）；沒有 `pattern` 就依序改用 `framed`、`answers`、`lit`、`targets`、`range` 裡最下面最右的一格 |
| 整段講解，步驟沒有任何標示 | 固定位置 |
| 練習是用控制鈕做的（筆記練習、復原練習） | 那顆控制鈕，從頭到尾不換 |
| 練習的題目，步驟有 `tapHere` | 第一個 `tapHere` 的格子 |
| 練習的題目，沒有 `tapHere` 但有 `framed` 或 `range` | 那個範圍：指範圍最下面最右的一格 |
| 練習的題目，都沒有（自己找、整盤都可能） | 固定位置 |
| 練習正在顯示答錯的理由 | 玩家剛點的那一格；這次答錯沒有格子就照題目的目標 |
| 練習正在顯示提示，提示有 `marks` | 提示標示裡最下面最右的一格（先 `lit`，再 `range`） |
| 練習解完 | 最後答對的那一格（填的、點的或刪的）；沒有就照題目的目標 |

答錯時要知道玩家剛點哪一格：`PracticeState` 加 `missed: CellReference | null`，由 `practiceReducer` 在產生答錯訊息的點格子動作時記下，下一個動作清掉（填錯數字時用現有的 `wrong.cell`）。

指著盤面時怎麼放（整段講解和練習用；分拍講解照舊不動）：

1. 要避開的東西合成一組矩形：這一步要看的格子（整段講解是 `range`、`pattern`、`framed`、`answers` 和連線的外接矩形；練習是目標格子或範圍、被選取的格子）和懸浮數字鍵（開著的時候）。
2. 先試放在要避開的外接矩形下方，尾巴朝上指著目標格子；下緣不能超過底部列上緣往上 12px（這一步顯示按鈕列時，是按鈕列上緣往上 8px；按鈕列只留位置沒顯示時，仍以底部列為準）。
3. 放不下就試上方，尾巴朝下；上緣不能高過標題列下緣。
4. 兩邊都放不下，退回固定位置（沒有尾巴）。
5. 水平以目標格子為中心，離畫面左右邊緣至少 12px。

固定位置：左右和底部列對齊，下緣離底部列上緣 12px，往上長，沒有尾巴。有按鈕列的課在按鈕列顯示的步驟，固定位置會蓋到按鈕列；這種情況目前只有用控制鈕做的練習（目標就是控制鈕），不會走到固定位置。若將來有這種步驟，檢查課程內容的測試要擋下來（見 Implementation Contract）。

替代方案：練習一律固定（畫板 a）較簡單，也從不蓋東西，但離要看的格子遠；一律指盤面（畫板 b）在 375×667 的填數字練習會蓋到數字鍵。owner 定的是混合。

### 底部列是一個新元件

新檔 `src/presentation/pages/lessons/LessonBar.vue`，取代說明欄。一張卡片，由上到下三層（owner 2026-12-05 看了畫板第 5 版後選的做法 (a)，矮螢幕用 (c) 的尺寸；原話：「我想吧這個部份放到上面一點，就是進度條的上面，變成像一個 Title 的部份」「主要是我覺得都塞在下面會有點亂」）。這個決定取代原本「標籤和重播在按鈕那一排、進度條在上緣」的排法。

標題列（由左到右）：

- 階段標籤：現有的 `StepTag`，帶進度（例如「跟著做 1／2」）。
- 重播鈕：只有超過一拍的步驟才有，回到第一拍。
- 彈性空白。
- 隱藏鈕：見「暫時隱藏對話框」。

進度條在標題列和按鈕列之間。

按鈕列（由左到右）：

- 「上一步」圖示鈕（`aria-label` 用新的 i18n 鍵 `lessons.common.actions.previous`）：第一步的第一拍不能按；其他時候等於現在的 `session.previous()`（分拍先回上一拍，從第一拍回到上一步的最後一拍）。
- 彈性空白。
- 課程「提示」鈕：只在練習步驟、而且這個練習有提示時出現；提示用完或解完後停用。卡住時帶 `data-nudge`（`flash` 或 `still`），樣子照現有規則。
- 主按鈕：`data-testid="lesson-primary"` 保留。字是「下一步」，下一步是練習且這一步的拍都講完時是「換你試試」；練習沒解完時停用。

高度：118px；視窗高低於 720px 時 95px（按鈕列 36px、提示鈕 32px）。比原本的 80／70 高 38／25px，多出來的高度全部從盤面和底部列之間的空間拿，盤面不動。

進度條：每步一段，走過的、現在這步、還沒到的三種樣子；`role="progressbar"`，`aria-valuenow`／`aria-valuemax` 是第幾步／總步數，`aria-label` 用階段標籤那句以外的新鍵 `lessons.common.stepOf`（「第 {step} 步，共 {total} 步」）。進度條不能點（原本的圓點可以點著跳步，這次拿掉；回看靠「上一步」）。

新的 `data-skin`：底部列 `card lesson-bar`、隱藏鈕 `lesson-hide`（隱藏中帶 `aria-pressed="true"`）、進度條的段 `lesson-progress`（帶 `data-state`：`past`、`now`、`rest`）、上一步 `lesson-back`、提示 `button lesson-hint`、主按鈕 `button`。九種風格的 `skin.css` 各自畫，並加進 `styleCoverage.test.ts` 的 `REQUIRED_SELECTORS`；`CLAUDE.md` 的「Skin hooks」補上這幾個。

為什麼不沿用 `StepNavigator`：它是箭頭加圓點，解題演示和遊戲回顧還在用；課程的排法不同，共用只會多出分支。

### 暫時隱藏對話框

owner 2026-12-05 試用後提出：「有些教學雖然是有指定格子，不過同時可能也還要看一下盤面，所以我在想最好可以加一個功能是可以暫時隱藏教學框」；他選了「底部列加按鈕」，位置選標題列的右端，圖示選眼睛，規則照畫板第 4 版的建議。

- 按鈕 `data-testid="lesson-hide"`，在標題列右端，位置不隨標籤寬度或重播鈕有無而變。放右端而不是緊跟在重播後面，是因為跟在後面時重播一出現按鈕就會往右跳 36px。
- 按下：對話框和尾巴不見；盤面的框與標示、懸浮數字鍵、按鈕列、底部列都不變。再按一次：對話框回到原位。
- 隱藏只管眼前這一句。句子一換就自動回來：換下一拍、回上一拍、重播、換步驟、答錯、提示、卡住的提醒句接上去、解完。換語言、換風格、視窗大小改變不會讓它回來。
- 固定在底部列上方的對話框一樣能隱藏。
- 隱藏中練習照常作答；講解靠主按鈕往前，點盤面也照舊往下一拍（對話框不在，點不到它）。
- 同一格、同一個理由再點一次，句子沒有變，對話框維持隱藏；點別的格子就算理由相同也會回來。選格子、開數字鍵、切筆記這類不換句子的動作不會讓它回來。
- 顯示提示選單的那一步和完成卡片沒有這顆按鈕（不是變灰，是不出現）。隱藏不跨步驟、不存檔，下次進課從顯示開始。
- 無障礙：`aria-pressed` 表示開關；名稱固定是新的 i18n 鍵 `lessons.common.actions.hideTip`（中：隱藏說明；英：Hide tip），不跟著狀態換。畫板原本寫兩個名稱（隱藏說明／顯示說明），但和 `aria-pressed` 一起用時讀螢幕會念成「顯示說明，已按下」，互相矛盾；遊戲的 `ControlButton` 也是名稱固定。圖示照畫板跟著狀態換。
- 圖示：顯示中 `EyeOff`、隱藏中 `Eye`，九種風格都已經有自己的畫法，不新畫。已知的代價：遊戲提示選單的「揭示一格」也用 `Eye`；owner 知道並選了眼睛。
- 實作：隱藏是 `LessonScreen` 的畫面狀態，不進 `useLessonSession` 和 domain；用「對話框現在說的內容」當鍵，內容一變就清掉。

### 跳到完成先問一句，確認後算完成

標題列右邊加「跳到完成」（`data-testid="lesson-skip"`），完成步驟不顯示。

- 這一課還沒上完（`lessonStore.isFinished` 為否）：開確認框（新檔 `LessonSkipDialog.vue`，用 `DialogShell`，比照 `LessonNoticeDialog.vue`）。主按鈕「跳到完成」→ 到完成步驟；文字按鈕「繼續上課」、點灰底、系統返回鍵 → 關掉確認框，留在原本那一拍。
- 這一課已經上完：不問，直接到完成步驟。

到完成步驟用 session 的新方法 `skipToEnd()`：把 `stepIndex` 設成最後一步，不檢查中間的練習有沒有解完（`goTo` 的 `canReach` 不適用）。之後的流程和上完一樣：`LessonScreen` 現有的 `watch(isDone)` 會呼叫 `lessonStore.finish`，完成卡片照舊。完成步驟的盤面照現有規則顯示最後一個練習的盤面，玩家沒做的練習就是沒填的樣子。

句子（新 i18n 鍵，在 `lessons.common.skip` 底下）：

| 鍵 | 中文 | 英文 |
| --- | --- | --- |
| `action` | 跳到完成 | Skip to end |
| `title` | 跳過剩下的步驟？ | Skip to the end? |
| `body` | 剩下的講解和練習都會跳過，這一課會算完成。 | The remaining steps will be skipped, and this lesson will count as finished. |
| `confirm` | 跳到完成 | Skip to end |
| `cancel` | 繼續上課 | Keep going |

### 拿掉跳到練習

`useLessonSession` 的 `canSkipToPractice`、`skipToPractice`、`nextPracticeIndex` 和 i18n 的 `lessons.common.actions.skipToPractice` 刪除。

### 提示選單在課程裡照遊戲浮起

`LessonControls.vue` 現在把 `HintMenuCard` 畫在按鈕列上方、沒有灰底。改成：顯示提示選單的步驟，在課程畫面上蓋一層灰底與卡片：卡片下緣離視窗底 24px（含安全區），水平置中；和遊戲同樣的灰底與卡片，但位置比遊戲低（遊戲的卡片在 `bottom-safe-24`，即 6rem，因為下方有數字鍵），蓋住底部列。卡片下方一行「點任一處繼續」（新鍵 `lessons.common.tapToContinue`，英文 Tap anywhere to continue）。

- 整層只展示：卡片內層 `inert`、對輔助科技隱藏；外層接點擊，點任何地方（灰底、卡片、對話框）都往前一拍。這是記憶裡的「外層接點擊、內層 inert」寫法，驗證要用真的指標點擊。
- 鍵盤：底部列被蓋住時不接受焦點；對話框仍是按鈕，在灰底上面，Enter 往前一拍。
- 課程的框改框住選單卡片（各風格的課程框），「提示」控制鈕不框。
- 對話框在卡片正上方、尾巴朝下指著卡片中間（現有 `placeCoachByControl` 對選單的做法，換成新位置的卡片）。
- 選單的卡片仍和遊戲共用 `HintMenuCard`；遊戲的選單不動。

**Supersedes**: lesson-filling-in-controls / 提示選單和遊戲共用卡片，只顯示不能按

### 填數字與筆記的練習沒有課程提示

`PracticeStep` 的 `hints` 是空陣列時，`hintsFor` 對填數字的練習會自動產生提示。加一個欄位 `noHint?: true`：有它的練習 `hintsFor` 回傳空陣列，底部列不顯示「提示」鈕，也不會有卡住的提醒。「填數字與筆記」的四個練習都標上，並刪掉它們的提示內容和中英文的 `fillHint`、筆記練習的提示鍵、`undoHint`。檢查課程內容的測試新增：`noHint` 的練習不能帶 `hints`。

其他課的練習一律有提示鈕（提示用完才停用）。

### 英文標題列用短標題

i18n 加可選的 `lessons.shortNames`（只有 `xyzWing`：英文「XYZ & WXYZ-Wing」；中文不加）。課程畫面的標題列先找短標題，沒有就用 `lessons.names`。課程清單、完成卡片照舊用全名。標題列維持三欄 `1fr auto 1fr`，右欄放「跳到完成」，標題置中。

標題放不下時自動縮小字。owner 2026-12-05 的原話：「標題太長自動縮小字就好」。標題和「返回」、「跳到完成」各至少隔 8px；因為標題在畫面上置中，兩邊都以較寬的那個動作計算。字級從風格原本的大小往下縮，下限 13px，到下限還放不下才用省略號。右邊照舊是「Skip to end」，XYZ 的英文短標題照留。只有課程畫面的標題這樣做，別頁的標題不動（`lessonTitleFit.ts`）。

### 版面：盤面不動，底部列取代說明欄的位置

`LessonScreen.vue` 現在用 `flex-[5_1_0px]`（盤面上方）和 `flex-[2_1_calc(219px+…)]`（說明欄區）分配高視窗多出來的空間，219px 是說明欄最高的高度。說明欄變成固定高的底部列後，如果照新的高度重算，盤面會往下移。**盤面的位置要和這個 change 之前完全一樣**，所以這兩個 flex 值和 219px 都不改，只是那一區裡現在放的是底部列（貼底）；多出來的空白就是固定位置的對話框用的地方。

動畫與引擎：對話框進場的上浮、框的亮起、提示鈕的閃爍都只在動態效果允許時播；關閉時直接出現。這個 change 不用任何引擎專屬的功能（沒有 mask 參照、沒有 WebGL），三個引擎行為相同。

## Implementation Contract

**行為**（規格的 requirement 是準則，這裡是交接重點）：

- 每一步（完成步驟除外）畫面上恰好一個 `data-testid="lesson-coach"`，裡面有這一步現在要說的句子；畫面上沒有 `lesson-panel`、`lesson-explanation`、`lesson-secondary`、`lesson-dot-*`、`lesson-next`、`lesson-previous`（改為 `lesson-back`）。
- 對話框帶 `data-place`：`board`（帶尾巴）或 `docked`（固定、沒有尾巴元素）。
- 練習的對話框裡，題目是 `data-testid="lesson-prompt"`；第二行是 `lesson-wrong`（`role="alert"`）、`lesson-hint` 或 `lesson-nudge`，同一時間最多一行（答錯加提醒時提醒句在 `lesson-wrong` 那一行裡，照舊）。
- 對話框所在的層維持 `aria-live="polite"`；語言切換時句子跟著換。
- 底部列 `data-testid="lesson-bar"`，由上到下是標題列 `lesson-bar-title`（內含 `lesson-tag`、多拍才有的 `lesson-replay`、右端的 `lesson-hide`）、`lesson-progress`（`role="progressbar"`）、按鈕列 `lesson-bar-actions`（內含 `lesson-back`、有提示的練習才有的 `lesson-hint-button`、`lesson-primary`）。
- `lesson-hide` 帶 `aria-pressed`；隱藏中畫面上沒有看得見的 `lesson-coach`，句子一換就回來。顯示提示選單的步驟沒有 `lesson-hide`。
- `lesson-skip` 在標題列；確認框 `lesson-skip-dialog`，按鈕 `lesson-skip-confirm`、`lesson-skip-cancel`。
- 顯示提示選單的步驟：`lesson-hint-menu` 這一層蓋住整個畫面，裡面有灰底（`data-skin="dialog-scrim"`）、`HintMenuCard`、`lesson-tap-to-continue`。

**資料形狀**：

- `PracticeState.missed: CellReference | null`。
- `PracticeStep.noHint?: true`。
- `useLessonSession` 新增 `skipToEnd(): void`；移除 `canSkipToPractice`、`skipToPractice`。
- `coachTarget.ts` 匯出 `resolveCoachTarget(input): CoachTarget`，`CoachTarget` 多兩種：`{ kind: "cells"; point: CellReference; avoid: readonly CellReference[] }`（整段講解和練習）與 `{ kind: "docked" }`；`hintMenu` 併入現有的 `control` 類或另立 `{ kind: "hintMenu" }`，由實作決定，但規格的行為不變。
- `coachPlacement.ts` 新增放置函式（下方、上方、退回固定），輸入包含要避開的矩形、標題列下緣、底部列（或按鈕列）上緣；回傳 `CoachPlacement` 或表示固定位置的值。純函式，有單元測試。

**失敗時**：

- 量不到盤面或底部列（元件還沒掛上）時，對話框先不顯示（現有的 `invisible`），量到再放；不丟錯。
- 兩邊都放不下一律退回固定位置，不縮小字、不截斷句子。
- 固定位置的對話框高度超過盤面下緣到底部列之間的空間時，往上蓋到盤面下緣（不縮字、不捲動、不截斷）。底部列加高後，375×667 上會發生（畫板第 5 版量的與算的，45 句停在固定位置的話、九種風格）：英文每種風格有 0 到 4 句壓進盤面最後一列格子，最多 11.4px（pixel），都是 W-Wing、XY 鏈、XYZ-Wing「自己找」答錯後的長句；中文沒有任何一句壓到格子，部分風格有 5 到 8 句碰到盤面外框。390×844 都放得下。owner 2026-12-05 接受，理由是隱藏鈕就在對話框正下方。有按鈕列的課不走固定位置。

**驗收**：

- `npx vitest run`、`npx vue-tsc --noEmit`、`npm run lint` 全綠。
- 檢查課程內容的測試（`lessonContent.test.ts`）新增：每一課每一步都解得出一個目標；顯示按鈕列的步驟不會解成固定位置。
- `coachPlacement.test.ts`：下方、上方、退回固定、水平夾邊、避開數字鍵，各有案例。
- 瀏覽器走查（這個 session 做）：390×844 與 375×667、Chromium／WebKit／Firefox、九種風格、中英文、動態開與關；17 課每一步的對話框都不蓋到這一步要看的格子和懸浮數字鍵；盤面的矩形每一步都和 d86b05ba 相同；遊戲頁、解題演示、遊戲回顧在 390×844、375×667、768×1024、1280×800 的元素矩形和 d86b05ba 相同。

**範圍**：

- 範圍內：`src/presentation/pages/lessons/` 的畫面與 session、`src/domain/lessons/` 的 `Lesson.ts`、`practice.ts`、「填數字與筆記」的內容、課程的 i18n、九種風格的 skin、相關測試、`CLAUDE.md` 的 Skin hooks、`UNRELEASED_CHANGES`（併入既有的「技巧教學內容優化」那一行，不新增）。
- 範圍外：其他課的內容與句子、`step-presentation/` 的共用元件、遊戲頁與其提示選單、課程清單、完成卡片的樣子、Android 原生程式。

## Risks / Trade-offs

- [底部列加高 38／25px，375×667 英文少數長句的固定位置對話框壓到盤面最後一列約三分之一格] → owner 接受；隱藏鈕可以收起它。走查腳本會把這些報成「蓋到格子」，驗收時對照畫板第 5 版的清單，清單以外的才算問題。
- [隱藏鈕和「揭示一格」同一個眼睛圖示] → owner 選的；兩者不會同時在畫面上（提示選單那一步沒有隱藏鈕）。
- [矮螢幕的按鈕列只有 36px 高，比一般 44px 的點擊目標小] → owner 選了 (c) 的尺寸；主按鈕和「上一步」寬度不變。
- [對話框一下在盤面上、一下在底部列上方，同一課裡會換位置] → owner 知道並接受（定案第 2 點）；位置只在換句子時變，同一句不會動。
- [拿掉說明欄後，回看前面的句子只能倒回] → owner 定案。
- [拿掉圓點後不能直接跳到某一步] → 有「上一步」「下一步」和「跳到完成」；這是底部列第 1 種的代價，owner 選的。
- [`DialogShell`、`HintMenuCard`、`StepTag` 是共用元件，改到會影響別頁] → 這個 change 不改它們的程式，只在課程裡用；驗收時比對別頁的矩形。
- [畫板的 y 值沒在手機量過] → 實作後由這個 session 在三個引擎量矩形，並部署到 NAS 給 owner 在手機上看。
- [九種風格的底部列和進度條都是新樣子，沒有逐一的設計稿] → 照各風格現有的卡片、按鈕、標籤、步驟圓點的語言做；實作後出九張截圖給 owner 看，要調再調。
- [「跳到完成」算完成，玩家可能沒學就打勾] → 第一次有確認框說明「這一課會算完成」；owner 定案。

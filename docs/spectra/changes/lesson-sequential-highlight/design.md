## Context

課程的講解步驟（`ShowStep`）用一份 `StepMarks` 標出格子，`lessonCellViews` 把它換成每格的 `StepCellView`，由共用的 `Cell` 元件畫出；`Cell` 在 `hint` 模式下已有 300ms 的顏色漸變（`transition-colors duration-300`）。連線由 `StepLinkOverlay` 畫。

lesson-refinement 的設計把一格接一格推論的步驟列為「等動畫」，見它封存的 design.md「文字講到的格子要對得上標示」。這 17 步目前的標示（2026-11-13 從課程內容印出）：

| 步驟 | 現在的標示 | 文字的順序 |
| --- | --- | --- |
| nakedSubset `threeCells` | `pattern` 三格 | 逐格講三格的候選數 |
| hiddenSubset `remove` | `range`、`pattern` 三格、`eliminated` | 三格，再講刪 |
| xWing `caseOne`／`caseTwo` | `pattern` 四角、`links`、`lit` 兩角 | 先一角，再推出對角 |
| fish `caseOne`／`caseTwo` | `pattern` 六格、`links`、`lit` 三格 | 一格推下一格 |
| xyWing `ends` | `pattern` 樞紐與兩端、`links` | 一端，再另一端 |
| xyWing `caseOne`／`caseTwo` | 加 `lit` 樞紐與一端 | 樞紐，再那一端 |
| wWing `caseOne`／`caseTwo` | `pattern`、`targets`、`lit` 兩格 | 一格推下一格 |
| xyzWing `ends` | `pattern` 三格、`links` | 一端，再另一端 |
| xChain `ends` | `pattern` 四格、`links`、`lit` 兩端 | 一端，再另一端 |
| xyChain `cells` | `pattern` 六格、`links` 五條 | 沿鏈逐格 |
| xyChain `start`／`middle`／`ends` | `pattern` 六格、`links`、`lit` 兩到三格 | 沿鏈逐格 |

`lit`、提示的答案格、練習時選中或填對的格子，都畫成 `answer` 這個共用標示（`highlightOf`）。7 種風格的 answer 格有框（極簡、實體方塊的主題色框，賽博龐克的黃框，極光的光框，8-bit 的游標角，水墨的圓相，藍圖的實線框），紙本與黑板沒有：紙本在格子有標出的候選數時用 `[data-variant="answer"]:has([data-note-highlight])::after { content: none }` 關掉整格的鉛筆圈，只用粗筆圈候選數；黑板的 answer 格是 `box-shadow: none`，只有一層淡底（`--chalkboard-answer-wash`，黑板 8%、白板 15%）。所以 X-Wing `caseOne` 播完時，紙本與黑板的四角只差底色深淺，看不出文字講的是哪兩格。

owner 2026-11-12 定案：進到這步自動播一次、停在完整畫面，另加重播鈕；動態效果關閉時仍照順序出現，只是不帶效果；亮起的效果 9 種風格各自設計，先做設計稿給 owner 挑。2026-11-13 owner 從設計稿挑定（見「各風格的亮起效果由 owner 從設計稿挑」），並決定紙本、黑板的 answer 格加框（圈）併進這個 change。

owner 2026-11-14 在 NAS 測試站試用第一版（每 700ms 自動加一拍、說明在盤面下方）後，覺得效果不如預期：眼睛要在上面的格子和下面的說明之間來回，還是不知道要注意哪裡；自動的節奏也跟每個人的閱讀速度對不上。設計稿畫了四種「說明跟著拍走」的做法，owner 選了 D（對話框指著格子＋說明欄），並經過幾輪回饋定下對話框的位置、箭頭與圓角（見下面各決策）。課程已經在線上，owner 要這一版盡量做到完美，多花時間沒關係。

## Design Source

- **來源（第一版：亮起效果與框）**：數獨風格研究畫布（artifact 72nsZrRhPbd5nfnKt8UnWE）的「依序亮起・X-Wing 情況一」設計板，當時在 `feature/style-research` 分支、現已併進 develop 的 `docs/style-research/project/StepJoin.dc.html`，owner 挑定的版本是 commit ddf8c6d2（2026-11-13）。產生器是 `docs/style-research/generator/stepjoin.py`，每個效果的 CSS 都在它的 `STYLES` 與 `FRAMES` 裡。
- **快取**：`.spectra/design-cache/lesson-sequential-highlight/StepJoin.dc.html`（gitignore，不 commit）。
- **盤面**：設計板的盤面與樣式取自 App 本身（X-Wing `caseOne` 的課程盤面從開發版擷取，配上正式建置的樣式），完整畫面就是各風格現在的課程標示。
- **關鍵數值**：

| 項目 | 值 |
| --- | --- |
| 拍的間隔 | 700ms（第一版；D 改成點一下前進，見「點一下前進一拍」） |
| 效果長度上限 | 650ms（都小於一拍） |
| 極簡 A 收束光圈 | ::after，inset 0、border-radius 繼承、box-shadow `inset 0 0 0 2px` 主題色，scale 1.35→1、opacity 0→1（45%）→1，450ms `cubic-bezier(.2,.8,.2,1)` both |
| 實體方塊 A 按下回彈 | 格子本身 35% 時 `translateY(3px) scale(.95)`；::after `inset 0 3px 7px rgba(0,0,0,.38)` 35% 全顯再淡掉；450ms `cubic-bezier(.3,.7,.4,1)` |
| 紙本 A 螢光筆劃過 | ::before inset `22% -3px`、主題色 32%、圓角 `3px 6px 4px 7px`、rotate −3°，z-index −1、格子 isolation；clip-path 由左到右 0–45%，45–100% 淡掉；650ms ease-out both |
| 8-bit A 游標跳入 | 游標 ::before inset −19px→−7px，`steps(3, jump-end)`；`pixel-blink` 延後 300ms 接上 |
| 賽博龐克 A 掃描鎖定 | ::before 2px 訊號色線、光暈 `0 0 8px` 與 `0 0 2px`，left/right −2px，top 0→`100% - 2px`，15%–85% 全顯；420ms `cubic-bezier(.4,0,.6,1)` both |
| 水墨 A 圓相落筆 | 圓相 ::after 加錐形遮罩 `conic-gradient(from 200deg, #000 var(--ink-step-join-sweep), transparent 0)`，`--ink-step-join-sweep` 以 `@property`（`<angle>`，初值 360deg）0→360deg；550ms `cubic-bezier(.5,0,.3,1)` both |
| 黑板 A 粉筆圈點 | 歪橢圓粉筆圈 ::after 加錐形遮罩 `from 300deg`，`--chalkboard-step-join-sweep` 0→360deg；650ms ease-out both |
| 藍圖 A 十字定位 | ::before inset −14px，兩條 1px 主題色十字線；scale 1.8 rotate 45°→55% scale 1 rotate 0 全顯→scale .6 淡掉；450ms `cubic-bezier(.3,.7,.4,1)` both |
| 極光 A 光暈綻放 | ::before inset −10px、圓形、`radial-gradient` 主題色 70%→25%（45%）→透明（70%），z-index 0；scale .3→1.3，30% 全顯後淡掉；600ms ease-out both |
| 紙本 answer 框（鉛筆方框） | ::after inset 0、rotate 0、`animation: none`，遮罩 SVG（viewBox 40）路徑 `M2.4 2.7C12 2 27 2.5 37.5 2.2C37.9 12 37.3 27 37.7 37.6C27 38 13 37.4 2.5 37.8C2.1 27 2.6 13 2.2 3.4`，線寬 2.2、圓端；主題色，z-index −1 |
| 黑板 answer 圈（歪橢圓粉筆圈） | 格子 isolation；::after inset 1px、z-index −1、`border-radius: 48% 52% 45% 55% / 55% 45% 52% 48%`、`box-shadow: inset 0 0 0 2.4px` 主題色、`rotate(-9deg)` |
| 框等效果時的隱藏動畫 | `<style>-step-join-hold`：`from, to { opacity: 0 }`，長度＝效果長度 |
| box-shadow 框的延後 | `transition-property` 加上 box-shadow，box-shadow 的 duration 0s、delay＝效果長度，其餘顏色屬性維持 300ms |

**設計稿 D（說明跟著拍走）**

- **來源**：同一個畫布的「說明跟著拍走・點一下前進（四種做法）」兩塊設計板，develop 的 `docs/style-research/project/StepCoach390.dc.html`（390 × 844）與 `StepCoach320.dc.html`（320 × 568），owner 2026-11-14 選定的版本是 commit e196dede。產生器是 `docs/style-research/generator/stepcoach.py`：各風格對話框的數值在它的 `STYLES`，箭頭在 `tail_svg`，位置在 `style_place`、`place_bubble`，共用 CSS 在 `COACH_CSS`，互動在 `SCRIPT`，短句在 `STEPS`；每句在最高風格下的實測高度在 `generator/stepcoach/bubble-heights.json`。
- **快取**：`.spectra/design-cache/lesson-sequential-highlight/StepCoach390.dc.html`、`StepCoach320.dc.html`（gitignore，不 commit）。
- **共用數值**：

| 項目 | 值 |
| --- | --- |
| 對話框寬 | 格線寬 × 72.7%，最多 255px（390 寬 255px、320 寬 205px） |
| 對話框內距、字 | padding 9px 12px；14px、行高 20px；內容與計數的間距 8px，底部對齊 |
| 計數 | 12px、行高 20px、字重 600、次要文字色、等寬數字（`tabular-nums`） |
| 離格子 | 13px（上方或下方） |
| 離螢幕左右邊 | 至少 12px |
| 側邊箭頭 | 離對話框那一端 1/5 寬（第 1、9 欄停在留白允許的最內側） |
| 進場 | 180ms ease-out，從 opacity 0、translateY(3px)；動態效果關閉時沒有 |
| 層 | 對話框層 z-index 30，`pointer-events: none`；對話框 `pointer-events: auto` |
| 說明欄的現在這句 | 文字色前景、底色 `--color-primary-light`、`box-shadow: inset 0 -2px 0` 主題色、圓角 3px、左右內距 2px、`box-decoration-break: clone` |
| 說明欄講過的句子 | 次要文字色 |
| 矮螢幕的提示 | 13px、行高 1.6、次要文字色 |

- **各風格的對話框**（b 是邊框寬；箭頭 w × h 是寬與高；line、fill 是邊框與底色）：

| 風格 | 箭頭 | b | w × h | 圓角 | line | fill | 其他 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 極簡 | 平滑 | 1.5px | 16 × 9 | 12px | `--color-primary` | `--color-card` | 陰影 `0 6px 18px`（16%） |
| 實體方塊 | 平滑 | 2px | 16 × 9 | 12px | 前景 26% 混卡片色 | `--color-card` | 上緣 1px 白色高光、陰影 `0 10px 22px -6px`（32%） |
| 紙本 | 平滑 | 1.5px | 16 × 10 | 5px 4px 6px 4px | 主題色 72% 混前景 | `--color-card` | 硬陰影 `3px 4px 0` 次要文字色 30% |
| 8-bit | 階梯（4px 一格，3 格寬） | 4px | 12 × 8 | 0 | `--color-foreground` | `--color-card` | 硬陰影 `4px 4px 0` 前景 35%；padding 8px 10px |
| 賽博龐克 | 平滑 | 1.5px | 16 × 9 | 0 | `--color-accent` | `--color-card` | 光暈 `0 0 3px` 青色 55% |
| 水墨 | 平滑 | 1px | 16 × 9 | 3px | `--color-border` | `--color-card` | 陰影 `0 14px 28px -14px`（42%） |
| 黑板 | 平滑 | 2px | 16 × 10 | `--chalkboard-wob`（9／14／10／16px） | `--color-border` | `--color-background` | 陰影 `0 10px 24px -14px` 陰影色 60% |
| 藍圖 | 雙線（內線 1.5px，前景色） | 1px | 18 × 10 | 0 | `--color-border` | `--color-background` | 內框 `inset 0 0 0 3.25px` 背景色＋`inset 0 0 0 4.75px` 前景色；陰影 `0 18px 30px -18px` 陰影色 45%；padding 11px 14px |
| 極光 | 平滑 | 1.5px | 16 × 9 | 16px | 主題色 55% 混背景色 | `--color-background` 上疊 `--aurora-glass-dialog-fill` | 光暈 `0 8px 28px` 主題色 30% |

## Goals / Non-Goals

**Goals:**

- 一格接一格推論的講解步驟，格子照文字講到的順序一拍一拍出現，每拍一句短句出現在那一格旁邊的對話框裡，玩家點一下才前進；最後停在跟改動前一樣的完整畫面（紙本、黑板另加 answer 的框或圈）。
- 說明欄一句一句長出來，想回頭看前面講了什麼找得到；螢幕矮時說明欄只放講過的句子，不跟對話框重複。
- 對話框在 9 種風格裡都照該風格的卡片語彙、圓角完整、箭頭跟外框連成一條，不擋住那一格，不跑出螢幕，賽博龐克盤面的切角保留。
- 每種風格有自己的亮起效果（已完成）；效果本身是框或圈的直接收成框或圈，其他的等效果結束才出框。
- 紙本、黑板的 answer 格跟其他 7 種風格一樣有框（圈）（已完成）。
- 動態效果關閉時一樣點著走，只是不播任何動畫（細節見「動態效果關閉時一樣點著走」）。
- 完整畫面由內容測試證明跟改動前相同，刪除仍由解題器驗證；每一拍都有短句與它指著的那一格。

**Non-Goals:**

- 練習步驟（跟著做、自己找）與提示：不分拍、沒有對話框。
- 遊戲的提示模式、解題演示、遊戲回顧：不分拍、不出現課程的說明泡泡，也不延後出框；它們因共用格子而跟著改的地方另有決策記錄。
- 連線的各風格效果：連線隨它的那一拍出現，沿用現在的畫法，不另做各風格設計。
- 改變步驟的切法：步驟數不變，只把一步的說明拆成一拍一句。
- 在格子旁標小編號：lesson-refinement 已不採用。
- 紙本 answer 格沒有候選數時（只有數字）的整格鉛筆圈：維持現狀。

## Decisions

### 標示分拍：基本標示加上依序疊上的幾拍，每拍一句、指著一格

`ShowStep` 有一個選填的 `beats`。第一版（已實作）是 `readonly StepMarks[]`：進到這步先顯示 `marks`（基本標示），接著每一拍用 `mergeMarks` 疊上去；完整畫面是 `marks` 疊上所有拍。作者照文字順序寫出每一拍，例如 X-Wing `caseOne`：`marks` 是四角、連線和其他設定，兩拍是 `{ lit: [第 1 列第 3 欄] }`、`{ lit: [第 7 列第 7 欄] }`。

owner 選定設計稿 D 之後（2026-11-14），每一拍除了標示，還要有自己的一句短句和對話框指著的那一格，所以 `beats` 改成 `readonly LessonBeat[]`：

```ts
interface LessonBeat {
    marks: StepMarks;      // 這一拍疊上去的標示（同第一版）
    textKey: string;       // 這一拍的短句
    points: CellReference; // 對話框的箭頭指著的格子：這一拍加入的那一格
}
```

`fullMarks` 改成 `beats.map(beat => beat.marks).reduce(mergeMarks, marks)`，完整畫面不變（`marksBeforeBeats.ts` 的固定值照舊比對）。有 `beats` 的步驟不再有整句的 `textKey`：說明就是各拍短句接起來（中文直接接、英文以一個空格接），所以 `ShowStep` 分成沒有分拍（有 `textKey`）與有分拍（有 `beats`，沒有 `textKey`）兩種，型別上不會兩個都有或都沒有。原本 17 句整句的文案在兩種語言裡移除。

`mergeMarks` 接起 `links`、`refuted`、`supposed`（已完成），連線也能分拍出現。

不採用的做法：
- 一份「格子順序」清單，等到輪到的格子才給它標示：一格在完整畫面裡可能同時有 `pattern` 和 `lit`，輪到前該顯示哪一層要另訂規則，X-Wing 的角會先消失再出現。分拍寫法每拍加什麼由作者寫明，沒有猜測。
- 把整步拆成多個步驟：lesson-refinement 已判定會打斷推論。
- 從這一拍改了樣子的格子自動推出箭頭指哪一格：一拍改到的格子可能不只一格（刪除、連線兩端），由作者寫明 `points`，內容測試確認它是這一拍改了樣子的格子之一。

### 點一下前進一拍（取代「進到這步自動播一次」）

**Supersedes**「播放：進到這步自動播一次，停在完整畫面」（第一版，每 700ms 自動加一拍，任務 4.1 已實作）。owner 2026-11-14 試用後：自動的節奏跟每個人的閱讀速度對不上，改成玩家點一下才前進。

`useLessonBeats` 改成手動，管理目前在第幾拍（1 起算）：
- 進到有 `beats` 的步驟就是第 1 拍（基本標示疊上第一拍），不再有「只有基本標示」的畫面，也沒有計時器（`BEAT_MS` 移除）。
- **前進**：點對話框、點盤面（課程講解步驟的格子本來就不能點）、按面板的「下一步」、按步驟導覽的右箭頭，都是前進一拍；在最後一拍前進就換到下一步。
- **後退**：步驟導覽的左箭頭回上一拍；在第 1 拍時回上一步，上一步若有分拍就停在它的最後一拍。
- **重播**：階段標籤旁的重播鈕回到第 1 拍。
- 用步驟圓點跳到某一步、或從練習回來，都從那一步的第 1 拍開始。
- 沒有 `beats` 的步驟照舊，導覽與「下一步」照舊換步。

亮起效果（`joining`）只在往前走時有：前進、重播、跳到某一步的第 1 拍；後退回到的那一拍直接是它的樣子，不再播一次效果。

不採用的做法：自動播放加上暫停鍵（還是要對節奏）；第一版的 700ms 自動播放（owner 試用後否決）。

### 對話框指著格子，說明欄一句一句長出來（設計稿 D）

owner 2026-11-14 從設計稿四種做法裡選 D：眼睛可以一直留在那一格旁邊，想回頭看前面講了什麼也找得到。

- **對話框**：每一拍一個，內容是這一拍的短句，右下角是「第幾拍／共幾拍」（例如 `1/2`）。整個對話框是一個按鈕，點了前進。數值見「Design Source」。
- **說明欄（螢幕夠高時）**：顯示到目前這一拍為止的短句，接成一段；現在這句用亮起格的顏色標著（主題色淺底、底下 2px 主題色線），前面的句子變淡（次要文字色）。走完最後一拍，說明欄就是整段完整的說明。
- **說明欄（螢幕矮時）**：說明欄只放得下一兩行，照上面的做法裡面只看得到正在講的那句，跟對話框一字不差。所以這時說明欄只放「講過的句子」：第 1 拍是一行提示「講過的句子會留在這裡」，之後每點一下，剛才那句就從對話框移進說明欄，最新的在最下面，往上捲看得到更早的。「螢幕矮」沿用頁面現有的矮螢幕界線：視窗高度不到 720px（課程標題已用 `max-height: 719.98px` 換小字）。這條界線是實作時訂的，設計稿只畫了 390 × 844 與 320 × 568 兩種；兩者剛好落在界線兩側。
- **說明欄的捲動**：說明欄的段落由下往上長（`flex-direction: column-reverse`），段落超出說明欄時，最新的那句留在看得到的地方。
- **報讀**：正在講的那句由對話框報讀（`aria-live="polite"`），有分拍的步驟，說明欄不再另外報讀，免得同一句唸兩次。

不採用的做法（設計稿上的對照）：A（只有對話框，說明欄走完才出現整段：想回頭看要等走完）、B（對話框固定在盤面上下、用虛線連到格子：虛線常要穿過大半個盤面）、C（只在說明欄分段標色：眼睛還是要上下來回）。

### 對話框的位置：6 種，水平看欄、垂直看哪邊擋得少

owner 2026-11-14 幾輪回饋定案（不要對話框跑出去讓賽博龐克的切角消失；分左中右；箭頭不要太靠邊；圓角不要縮）：
- **水平**：格子在第 1–3 欄靠左、第 4–6 欄置中、第 7–9 欄靠右。置中時箭頭在對話框正中間；靠左時箭頭在離對話框左端 1/5 寬的地方，對話框往右延伸；靠右相反。格子太靠螢幕邊時（實際只有第 1、9 欄），對話框停在離螢幕左右邊 12px 的地方，箭頭只往內移到這個留白允許的位置。箭頭尖端一律對準格子中心。
- **垂直**：放格子下方（對話框頂端離格子底 13px）或上方（底端離格子頂 13px）。只在整個對話框放得進盤面外框（`BoardFrame` 包住的整塊盤面，藍圖連同它的圖框）的那一側裡挑；兩側都放得進時，算對話框蓋到這一拍標出的東西多少，挑少的那側：每一格 `pattern`、`answer`、`target`、`wrong` 算 1（依重疊面積比例），`scope` 算 0.25，這一拍有刪去候選數的格子算 2；連線每條取 13 個等距點，落在對話框裡的每點算 0.15。一樣多時放上方。兩側都放不進時，放超出比較少的那側。
- **寬度**：對話框寬是盤面格線寬的 72.7%，最多 255px（設計稿量得：390 寬手機格線 352px、對話框 255px；320 寬手機格線 282px、對話框 205px）。高度由內容決定，在畫面上實際量。
- **重新計算**：換拍、換步、盤面尺寸改變（`ResizeObserver`）、換語言或風格（字型變了高度也變）時重算位置。

不採用的做法：
- 連續夾邊（對話框盡量置中、碰邊才推回來）：箭頭位置每格都不一樣，靠邊時箭頭擠進圓角。
- 對話框整個待在格線裡：第 1、9 欄的箭頭只能離對話框邊半格，要嘛縮圓角、要嘛箭頭貼角（owner 兩次否決）。
- 解除賽博龐克盤面的裁切讓對話框超出（`data-coach-past`）：盤面切角大部分時間變直角（owner 否決）。

### 對話框畫在盤面裁切層之外

賽博龐克的盤面和格線各有一層 `clip-path`。對話框若畫在盤面裡，靠邊時會被裁掉。所以對話框層放在盤面之外。設計稿建議在 `BoardFrame` 外面包一個 `position: relative` 的容器；實作時改成掛在 `LessonScreen` 的根元素上（根元素加 `relative`，對話框層 `absolute inset-0`，`pointer-events: none`，對話框本身 `pointer-events: auto`）：盤面在頁面的 flex 欄裡，多包一層會改變它的排法，掛在根元素上則盤面完全不動。位置用目標格、第 1 列第 1 欄與第 9 列第 9 欄格子的 `getBoundingClientRect()` 減去根元素的 `getBoundingClientRect()` 算出格線與格子中心；盤面外框是藍圖的圖框（`board-frame`）或盤面本身；離螢幕邊 12px 的限制用根元素相對於視窗的位置算。盤面的 clip-path 與切角完全不動，對話框與它的光暈也不會被裁。

對話框只在課程用，所以元件與定位放在 `src/presentation/pages/lessons/`；遊戲頁與解題演示沒有對話框（「game 與 Walkthrough 共用的東西放同一個模組」這條規則不適用）。

### 對話框與箭頭是同一條外框，照各風格的卡片語彙

owner 2026-11-14：箭頭不能疊在對話框上、讓邊框從底下穿過去；黑板也要有邊框。各風格的對話框不用 App 的卡片樣式（那些外框多半是陰影或半透明底，箭頭蓋不住也接不上），改成實心底色加真正的 border，照該風格卡片的語彙，數值見「Design Source」。箭頭是一個 SVG：填色蓋掉接合處那段邊框，兩側的線用同色、同寬、圓端接回邊框，看起來是一條連續的外框；朝下時翻轉同一個 SVG。箭頭有三種形狀：平滑（多數風格）、階梯（8-bit，4px 一格）、雙線（藍圖，內外兩條線都接上）。

- 每種風格用 App 卡片原本的圓角（owner 不要縮圓角）。
- 賽博龐克的卡片是切角，切角要用 clip-path，會連箭頭一起切掉，所以對話框改成直角加青色邊框與光暈（光暈 3px，不碰盤面的裁切）。
- 實體方塊不加卡片厚厚的底邊（箭頭朝下時會跟底邊打架），只用柔和陰影；紙本錯開的硬陰影不延伸到箭頭下；8-bit 用完整的 4px 方框；藍圖外線 1px；極光不透明（玻璃疊在背景色上）；黑板用平的粉筆線，黑板模式白粉筆、白板模式麥克筆色，底色是不透明的黑板（白板）色。
- 這些跟 App 卡片的差異 owner 在設計板上看過（2026-11-14「整體還不錯」）。
- 設計稿裡幾個寫死的顏色（實體方塊的白色高光、陰影用的黑），實作時換成色票（樣式表不准寫死顏色）。

已知的取捨：320 寬時第 1、9 欄，黑板與極光的箭頭邊緣碰到圓角開頭 0.3–2.3px（外框仍連成一條）；owner 看過，留白維持 12px。

### 每拍的短句

17 步的說明改寫成一拍一句，中英文都要，每句單獨讀也通順（玩家可能只看到格子旁那一句），照 CLAUDE.md 的中文規則（列／欄／宮、技巧名稱）。設計稿已寫好 X-Wing `caseOne`、XY 鏈 `cells`、隱性三數組 `remove` 三步；其餘 14 步實作時寫；owner 2026-11-14 授權由實作決定，在測試站驗收時一起看。每句的長度要放得進 320 寬手機的對話框（205px）與它上下的空間（設計稿為了 XY 鏈第 4 拍把英文改短過）。

短句表（每列一拍；箭頭指的格子以「列,欄」記，從 1 起算）：

| 步驟 | 拍 | 格子 | 中文 | English |
| --- | --- | --- | --- | --- |
| nakedSubset `threeCells` | 1 | 1,3 | 看第 1 列這三格。第 3 欄是 7 或 8。 | Look at three cells in row 1. Column 3 could be 7 or 8. |
| | 2 | 1,4 | 第 4 欄是 1 或 8。 | Column 4 could be 1 or 8. |
| | 3 | 1,9 | 第 9 欄是 1 或 7。 | Column 9 could be 1 or 7. |
| hiddenSubset `remove` | 1 | 8,8 | 這三格只能放 5、7、8，所以第 8 列第 8 欄刪去 1。 | These three cells must take 5, 7 and 8, so row 8, column 8 loses its 1. |
| | 2 | 8,9 | 第 8 列第 9 欄的 1 也刪去。 | Row 8, column 9 loses its 1 too. |
| xWing `caseOne` | 1 | 1,3 | 假設第 1 列的 4 在第 3 欄。 | Say row 1's 4 is in column 3. |
| | 2 | 7,7 | 那第 7 列的 4 就只能在第 7 欄。 | Then row 7's 4 can only be in column 7. |
| xWing `caseTwo` | 1 | 1,7 | 反過來，假設第 1 列的 4 在第 7 欄。 | The other way round: say row 1's 4 is in column 7. |
| | 2 | 7,3 | 那第 7 列的 4 就在第 3 欄。 | Then row 7's 4 is in column 3. |
| fish `caseOne` | 1 | 1,1 | 假設第 1 列的 9 在第 1 欄。 | Say row 1's 9 is in column 1. |
| | 2 | 6,4 | 第 6 列的 9 就只能在第 4 欄。 | Then row 6's 9 can only be in column 4. |
| | 3 | 3,8 | 第 3 列的 9 也只能在第 8 欄。 | And row 3's 9 can only be in column 8. |
| fish `caseTwo` | 1 | 1,8 | 反過來，假設第 1 列的 9 在第 8 欄。 | The other way round: say row 1's 9 is in column 8. |
| | 2 | 3,4 | 第 3 列的 9 就在第 4 欄。 | Then row 3's 9 is in column 4. |
| | 3 | 6,1 | 第 6 列的 9 就在第 1 欄。 | And row 6's 9 is in column 1. |
| xyWing `ends` | 1 | 8,1 | 樞紐跟第 8 列第 1 欄在同一列，這一端是 3 或 5。 | The pivot shares its row with row 8, column 1: this end is 3 or 5. |
| | 2 | 4,4 | 樞紐也跟第 4 列第 4 欄在同一欄，這一端是 3 或 7。兩端都有 3。 | It shares its column with row 4, column 4: 3 or 7. Both ends have a 3. |
| xyWing `caseOne` | 1 | 8,4 | 假設樞紐是 5。 | Say the pivot is 5. |
| | 2 | 8,1 | 那第 8 列第 1 欄就不能是 5，只能是 3。 | Then row 8, column 1 can't be 5, so it's 3. |
| xyWing `caseTwo` | 1 | 8,4 | 換成樞紐是 7。 | Now say the pivot is 7. |
| | 2 | 4,4 | 那第 4 列第 4 欄就不能是 7，只能是 3。 | Then row 4, column 4 can't be 7, so it's 3. |
| wWing `caseOne` | 1 | 9,4 | 假設第 9 列第 4 欄是 8。 | Say row 9, column 4 is 8. |
| | 2 | 5,4 | 同一欄的第 5 列第 4 欄就不能是 8，只能是 5。 | Then row 5, column 4, in the same column, can't be 8, so it's 5. |
| wWing `caseTwo` | 1 | 9,7 | 假設第 9 列第 7 欄是 8。 | Say row 9, column 7 is 8. |
| | 2 | 8,7 | 同一欄的第 8 列第 7 欄就不能是 8，只能是 5。 | Then row 8, column 7, in the same column, can't be 8, so it's 5. |
| xyzWing `ends` | 1 | 7,9 | 樞紐跟第 7 列第 9 欄在同一列，這一端是 3 或 5。 | The pivot shares its row with row 7, column 9: this end is 3 or 5. |
| | 2 | 9,1 | 樞紐也跟第 9 列第 1 欄在同一欄，這一端是 3 或 9。這三格都有 3。 | It shares its column with row 9, column 1: 3 or 9. All three cells have a 3. |
| xChain `ends` | 1 | 1,6 | 所以鏈的兩端至少有一格是 7。這是一端：第 1 列第 6 欄。 | So at least one end of the chain is 7. One end is row 1, column 6. |
| | 2 | 5,8 | 這是另一端：第 5 列第 8 欄。 | The other end is row 5, column 8. |
| xyChain `cells` | 1 | 2,5 | XY 鏈走的是只有兩個候選數的格子，從第 2 列第 5 欄開始：6 或 9。 | An XY-Chain runs through cells with two candidates. It starts at row 2, column 5: 6 or 9. |
| | 2 | 2,7 | 第 2 列第 7 欄跟上一格同一列，共用 6。 | Row 2, column 7 shares a row and the 6 with the last cell. |
| | 3 | 3,9 | 第 3 列第 9 欄跟上一格同一宮，共用 9。 | Row 3, column 9 shares a box and the 9 with the last cell. |
| | 4 | 5,9 | 第 5 列第 9 欄跟上一格同一欄，共用 6。 | Row 5, column 9 shares a column and the 6 with the last cell. |
| | 5 | 7,9 | 第 7 列第 9 欄也在這一欄，跟上一格共用 5。 | Row 7, column 9 shares that column too, and the 5. |
| | 6 | 7,1 | 最後是第 7 列第 1 欄，跟上一格同一列，共用 2。六格首尾相連。 | Last, row 7, column 1 shares a row and the 2. Six cells, end to end. |
| xyChain `start` | 1 | 2,5 | 假設第一格第 2 列第 5 欄不是 9，那它就是 6。 | Say the first cell, row 2, column 5, isn't 9. Then it's 6. |
| | 2 | 2,7 | 下一格第 2 列第 7 欄就不能是 6，只能是 9。 | So the next, row 2, column 7, can't be 6: it's 9. |
| xyChain `middle` | 1 | 3,9 | 這個 9 讓第 3 列第 9 欄是 6。 | That 9 makes row 3, column 9 a 6. |
| | 2 | 5,9 | 這個 6 讓第 5 列第 9 欄是 5。 | That 6 makes row 5, column 9 a 5. |
| | 3 | 7,9 | 這個 5 讓第 7 列第 9 欄是 2。 | That 5 makes row 7, column 9 a 2. |
| xyChain `ends` | 1 | 2,5 | 假設第 2 列第 5 欄不是 9。 | Say row 2, column 5 isn't 9. |
| | 2 | 7,1 | 那第 7 列第 1 欄就是 9。所以兩端至少有一格是 9。 | Then row 7, column 1 is. So at least one end is 9. |

訊息鍵：`lessons.content.<lesson>.<step>Beat<n>`（例如 `lessons.content.xWing.caseOneBeat1`）。最長的一句是 XY 鏈 `cells` 第 1 拍，設計稿已在 320 寬量過放得下；用設計稿的字寬估算，其他句都不比它長（中文的 xyzWing `ends` 第 2 拍估起來一樣長），實際放不放得下由 11.2 的掃描量。

### 動態效果關閉時一樣點著走

**Supersedes**「動態效果關閉時照順序出現」（第一版：拍的間隔與順序不變）。改成點一下前進後，動態效果關閉時一樣點著走；只是新加入的格子不帶亮起效果（直接換成那一拍的樣子），對話框沒有進場動畫，格子沒有顏色漸變。原因不變：順序本身就是在幫玩家對照文字，不是裝飾。WebKit、Gecko、Chromium 三種引擎都只用 CSS 動畫、transition、`getBoundingClientRect` 與 `ResizeObserver`（Safari 13.1 起都有）；錐形遮罩的角度用 `@property` 註冊（Safari 16.4、Firefox 128 起支援），不支援的引擎遮罩停在初值 360deg，圓相與粉筆圈直接整個出現，不會不見。

### 動態效果關閉時拿掉格子的顏色漸變

owner 2026-11-13 定案：動態效果關閉（設定的動態效果關閉，或系統要求減少動態）時，`Cell` 不再給 hint 格子 `transition-colors duration-300`，格子直接換底色。`Cell` 是共用的，所以遊戲的提示模式、解題演示、遊戲回顧的 hint 盤面在動態效果關閉時也一樣直接換。動態效果允許時維持 300ms 漸變。這只動這一個漸變；`src/style/index.css` 減少動態區塊的其他規則（提示答案格的 `hint-reveal-glow` 仍保留）不變。

### 亮起效果的掛點：`data-step-joining`

`StepCellView` 加一個選填的 `joining`：這一拍新加入（標示有變）的格子為真，下一拍、後退或重播時清掉；後退回到的那一拍不播效果。`Cell` 在 `joining` 時給格子 `data-step-joining`，各風格在 `skin.css` 用這個屬性畫亮起效果；只在動態效果允許時給，所以減少動態不用另寫規則，`src/style/index.css` 的減少動態區塊仍要涵蓋它（`reducedMotion.test.ts`）。

效果的動畫名稱一律是 `<style>-step-join-…`（包含等框用的 `<style>-step-join-hold`），`BoardCell` 從偽元素收到的 `animationend` 會結算數字的出現，所以 `BoardCell` 要像略過 `*-group-*` 一樣略過 `*-step-join-*`。

### 各風格的亮起效果由 owner 從設計稿挑

owner 2026-11-13 從設計稿（ddf8c6d2）挑定：9 種風格都用 A。效果只動畫格子本身與它的偽元素，不加新元素，長度都不超過一拍。數值見「Design Source」的表。

| 風格 | 效果 | 時長 | 做法 | 收尾 |
| --- | --- | --- | --- | --- |
| 極簡 | 收束光圈 | 450ms | ::after 一圈跟格子框同樣子的主題色內框，從 1.35 倍收到格子大小，邊收邊變實 | 效果就是框：收到定位時停住不淡，格子自己的框（box-shadow）同時接手 |
| 實體方塊 | 按下回彈 | 450ms | 格子本身下沉 3px、略縮再彈回；::after 內陰影在按下時出現再淡掉 | 不是框：框（box-shadow）延後 450ms |
| 紙本 | 螢光筆劃過 | 650ms | ::before 一道主題色螢光筆從左劃到右（前 45%）再淡掉，畫在格子內容下方 | 不是框：鉛筆方框（::after）延後 650ms，整個一起出現 |
| 8-bit | 游標跳入 | 300ms | 游標 ::before 從外圈分三步跳進定位 | 效果就是框：跳到定位就是游標，閃爍在 300ms 接上 |
| 賽博龐克 | 掃描鎖定 | 420ms | ::before 一條帶光暈的訊號色線從格子頂端掃到底 | 不是框：黃框（box-shadow）延後 420ms |
| 水墨 | 圓相落筆 | 550ms | 圓相 ::after 以錐形遮罩照筆順從起筆處畫出 | 效果就是框：畫完即是圓相，直接留下 |
| 黑板 | 粉筆圈點 | 650ms | 歪橢圓粉筆圈 ::after 以錐形遮罩照筆順畫出（白板是麥克筆） | 效果就是圈：畫完直接留下 |
| 藍圖 | 十字定位 | 450ms | ::before 兩條十字線從格子外往中心收、對準後淡掉 | 不是框：實線框（::after）延後 450ms |
| 極光 | 光暈綻放 | 600ms | ::before 主題色柔光從中心綻放到格子外再退去，數字在光上面 | 不是框：光框（box-shadow）延後 600ms |

不採用的候選（都在設計板上）：各風格的 B（極簡輕彈、實體方塊浮起落下、紙本大圈收小、8-bit 反白閃兩下、賽博龐克故障閃入、水墨墨暈、黑板粉塵拍落、藍圖尺寸線展開、極光光帶掃過），以及對照用的水墨淡墨刷過、藍圖三步吸附、8-bit 點陣掃入。

### 框的出現時機：效果本身是框就直接收成框，其他等效果結束

owner 2026-11-13 兩輪回饋定案：效果本身就是框或圈的動畫（極簡、8-bit、水墨、黑板），動畫結束時直接就是留下來的框，中間不能有空白、閃斷或淡出再淡入；其他效果（實體方塊、紙本、賽博龐克、藍圖、極光）播放時不顯示 answer 的框，效果結束才出現，框整個一起出現，不由左到右描。底色不延後：亮起那一刻就開始換（動態效果允許時有 300ms 漸變），效果期間也看得出是哪一格。候選數的小圈或圓點在基本標示時就有，不延後。

做法，只掛在 `[data-step-joining]` 上：
- 框是格子本身 box-shadow 的風格（極簡、實體方塊、賽博龐克、極光）：`transition-property` 加上 box-shadow，box-shadow 的 duration 0s、delay 等於效果長度，其餘顏色屬性維持 300ms。極簡的效果是框，所以它的 ::after 光圈停在跟框一樣的樣子，等 450ms 時格子的框正好接手。
- 框是偽元素的風格（紙本的鉛筆方框 ::after、藍圖的實線框 ::after）：給那個偽元素一段跟效果等長的 `<style>-step-join-hold`（全程 opacity 0）。
- 效果本身就是框的風格（8-bit 的游標、水墨的圓相、黑板的粉筆圈）：效果直接動畫那個偽元素，不另外等。

只有課程依序亮起那一拍新加入的格子帶 `data-step-joining`，所以提示模式、解題演示、遊戲回顧的 answer 框照舊立刻出現；動態效果關閉時也沒有 `data-step-joining`，框跟著那一拍立刻出現。

不採用的做法：
- 所有效果都等結束才出框：極簡、8-bit 的效果本來就是框的動畫，等的那段空白讓 owner 覺得怪（第二輪回饋）。
- 由效果描出框（紙本由左到右描、藍圖三步吸附）：owner 要框整個一起出現；三步吸附留在設計板對照。

### 紙本與黑板的亮起格加框

owner 2026-11-13 定案，併進這個 change：紙本、黑板的 answer 格跟其他 7 種風格一樣有框（圈），統一之後，文字講到要注意哪幾格時一眼看得出來。

- **紙本：鉛筆方框**。只換掉現在關掉的那一層：`[data-variant="answer"]:has([data-note-highlight])::after` 從 `content: none` 改成沿格線手畫的方框（遮罩 SVG，同一支主題色的筆），`animation: none` 讓它整個一起出現。框在格子的 ::after、z-index −1（紙本 answer 格原本就是 isolation），在候選數與它的粗筆小圈下方；線只占格子最外 0.5–2.7px（設計板量得），靠在格子左緣的候選數，小圈會貼到框線，但框在下面，加上紙本原有的紙色光暈，數字與小圈都不被蓋掉。沒有候選數的 answer 格維持原本的整格鉛筆圈。
- **黑板：歪橢圓粉筆圈**。跟粉筆圈點畫的同一個圈：四邊鼓得不一樣、轉 −9°，線寬 2.4px，黑板是黃粉筆、白板是麥克筆（都是主題色）。畫在 answer 格的 ::after（課程與 hint 盤面不帶 `data-selected` 的選取圈，這層空著；遊戲盤面的選取圈只在 `:not([data-hint-mode])` 時出現），格子設 isolation、圈放在 z-index −1：在淡底之上、候選數與它的粉筆圈之下。`--chalkboard-answer-wash` 不變。

answer 是共用標示：講解步驟的 `lit`、練習時選中與填對的格子、遊戲提示模式的答案格、解題演示與遊戲回顧標出的格子，在紙本、黑板都會跟著有框（圈）。

不採用的做法：
- 紙本螢光筆邊（box-shadow 半透明邊）、黑板粉筆直框與手繪歪框、黑板開口粉筆圈：都在設計板上，owner 選了鉛筆方框與歪橢圓粉筆圈；黑板的方框 owner 覺得怪。
- 把框畫在候選數上面：會蓋到候選數與它的小圈，這正是紙本原本關掉整格圈的原因。

### 重播鈕放在階段標籤旁

有 `beats` 的講解步驟，在 `LessonPanel` 的階段標籤旁（實作時從講解文字旁移過來，見「實作時的調整」）顯示一個重播鈕，用現有的 `RotateCcw` 圖示，帶 `data-testid="lesson-replay"` 與兩種語言的無障礙名稱，按下回到第 1 拍（第一版是回到基本標示再自動播）。沒有 `beats` 的步驟不顯示。

### 實作時的調整（2026-11-13）

- **沒有框的格子（pattern）也會亮起**：顯性三數組 `threeCells`、XY-Wing 與 XYZ-Wing 的 `ends`、XY 鏈的 `cells` 每拍加的是 pattern 格，隱性三數組 `remove` 每拍加的是刪除；這些格子完整畫面沒有框。效果本身是框的風格在這些格子上照樣播，但收尾不留下：極簡的光圈收到格子邊緣時淡掉、8-bit 的游標跳進定位後在 450ms 消失、水墨的圓相畫完後淡掉、黑板畫一個粉筆圈再淡掉（設計板「現況」那一版）。框的延後（box-shadow transition、`<style>-step-join-hold`）只掛在 answer 格上：`[data-variant="answer"][data-step-joining]`。
- **只用 transform 與 opacity 做動畫**（樣式表測試的規則）：賽博龐克的掃描線改成一層格子高的漸層光帶（2px 線、上下各 6px 光暈），用 `translateY(calc(100% - 2px))` 從頂端移到底端，不再動 `top`；8-bit 的游標改成從 `scale(1.5)` 分三步收到 `scale(1)`（手機的格子上約等於從外 12px 處跳進），不再動 `inset`。
- **實體方塊的內陰影**用 `--color-shadow` 的 38%，不寫死黑色（樣式表不准寫死顏色）。
- **分拍的寫法**：隱性三數組 `remove` 的前一步已經標出三格，所以基本標示保留三格，兩拍是第 8 列第 8 欄、第 8 列第 9 欄的刪除，照文字順序；XY 鏈 `start`、`middle` 的連線隨它通到的那格出現，`ends` 的前一步已經畫齊連線，所以基本標示保留全部連線，兩拍只亮兩端。
- **重播鈕放在階段標籤右邊**（面板最上面那一列，標籤與步驟導覽之間），不放在講解文字旁：7.1 量過，放在講解文字旁會吃掉文字的寬度，612 個組合裡有 63 個（多在 320 寬的中文）因此多一行而要捲動；移到標籤旁後 612 個組合都不再因它捲動，也不擠出導覽。代價是 320 寬的英文，標籤「Explanation」會縮成「Expla…」（標籤原本就設計成在擠的時候縮字），待 owner 在測試站確認。

### 驗收掃描的結果（2026-11-14，任務 11.2）

- 用 Playwright 1.52（配本機已有的 Chromium 1169、WebKit 2158、Firefox 1482）在三種引擎各跑一次：9 種風格（各自的模式，共 15 種）× 中英文 × 390 × 844 與 320 × 568，走過 17 步每一拍，每種引擎 2520 次量測。量：對話框離螢幕左右至少 12px、箭頭尖端對準格子中心（1px 內）、上下在盤面外框內、不蓋到那一格。
- 第一輪抓到一個缺陷：每拍換一個新的對話框，但只有第一個被監看大小，字型載入後換行變高時沒有重新定位，320 寬的英文約 70 次蓋到格子；修好（5d3a9768）後三種引擎都只剩水墨淺色英文的 7–10 次，是切換風格後 260ms 內水墨的英文字型還沒載入的過渡；等 1.5 秒重量，三種引擎都是零。
- 動態效果開、關與系統減少動態在三種引擎都照規格：開時前進的那拍有 `data-step-joining` 與進場動畫、後退沒有；關與減少動態時都沒有，也沒有顏色漸變。
- 盤面的位置：對話框層掛在根元素上，沒有包住盤面，所以沒有另外量盤面前後的位置。

## Implementation Contract

**玩家看到的行為：**
- 進到 17 個分拍步驟之一：就是第 1 拍，格子用該風格的效果亮起，對話框出現在那一格旁邊、箭頭指著它，寫著這一拍的短句與「1/n」；說明欄出現第一句（螢幕矮時是提示「講過的句子會留在這裡」）。
- 點對話框、點盤面、按「下一步」或導覽右箭頭：前進一拍，新的格子亮起、對話框移到新的格子旁；說明欄多一句（螢幕矮時，剛才那句移進說明欄）。最後一拍再前進就換到下一步。
- 導覽左箭頭：回上一拍，不播效果；第 1 拍時回上一步（有分拍就停在它的最後一拍）。重播鈕：回到第 1 拍。
- 走完時：完整畫面跟改動前一樣，只有紙本、黑板的 answer 格多了鉛筆方框、歪橢圓粉筆圈；說明欄（螢幕夠高時）是整段完整說明。
- 對話框：6 種位置，水平看欄、垂直挑擋得少且放得進盤面外框的一側；不蓋那一格；離螢幕左右至少 12px；9 種風格照各自的卡片語彙，圓角完整，箭頭跟外框是同一條線；賽博龐克的盤面切角與裁切都在。
- 動態效果關閉或系統要求減少動態：一樣點著走；沒有亮起效果、沒有對話框進場動畫、沒有 300ms 顏色漸變，框立刻出現。
- 遊戲的提示模式、解題演示、遊戲回顧，以及其他講解步驟、練習步驟：沒有分拍與對話框；紙本、黑板的 answer 格同樣多了框（圈）。

**資料形狀：**
- `LessonBeat = { marks: StepMarks; textKey: string; points: CellReference }`；有分拍的 `ShowStep` 有 `beats: readonly LessonBeat[]`、沒有 `textKey`，沒有分拍的有 `textKey`、沒有 `beats`。
- 完整畫面 = `beats.map(beat => beat.marks).reduce(mergeMarks, marks)`；`mergeMarks` 接起 `links`、`supposed`、`refuted`。
- `useLessonBeats`：目前第幾拍（1 起算）、總拍數、前進、後退、重播、這一拍是不是往前走來的（決定 `joining`）。
- `StepCellView.joining?: boolean`，只有課程盤面會設；`Cell` 在 `hint.joining` 且動態效果允許時輸出 `data-step-joining`；`hint` 存在且動態效果允許時才帶 `transition-colors duration-300`。
- 對話框的位置由一個純函式算出（輸入：格子位置、格線與盤面外框的矩形、容器相對視窗的位置、對話框的寬高、這一拍的標示與連線；輸出：水平對齊、上下、左上角座標、箭頭在對話框上的位置），元件只負責量與畫。
- 動畫名稱：`<style>-step-join-…`（含 `<style>-step-join-hold`）；對話框的進場動畫名稱 `lesson-coach-in`。

**驗收：**
- 內容測試：17 個步驟都有 `beats`；每步完整畫面的 `lessonCellViews` 與連線，跟改動前的標示相同；每拍的 `textKey` 在兩種語言都有；每拍的 `points` 是這一拍改了樣子的格子之一；`verifyLessonStep` 用完整畫面驗證。
- `useLessonBeats` 的測試：進入是第 1 拍；前進、後退、重播、跨步的行為照上面；沒有計時器。
- 對話框位置的單元測試：第 1、3、4、6、7、9 欄的水平對齊與箭頭位置；離螢幕 12px 的夾邊；上下的挑法（只挑放得進的、擋得少的、一樣多放上方、都放不進挑超出少的）。
- 課程畫面測試：點對話框、點盤面、按「下一步」、導覽左右箭頭、重播鈕的行為；說明欄的段落（螢幕夠高與矮）；切換語言時短句與提示跟著換。
- `styleCoverage.test.ts`：每種風格都有 `[data-step-joining]` 與對話框的規則；`reducedMotion.test.ts` 涵蓋 `[data-step-joining]` 與對話框的進場動畫；寫死顏色的檢查通過。
- 9 種風格（各自的模式）、390 × 844 與 320 × 568、中英文、動態效果開關：對話框位置、箭頭、圓角、外框跟設計稿 D 一致，不出螢幕，賽博龐克切角在；在 Chromium、WebKit、Firefox 各看一次。

**範圍：**
- 在內：17 個步驟的分拍與短句、點著走、對話框與它的位置、說明欄、重播、`data-step-joining` 與 9 種風格的效果與框的時機、對話框的 9 種風格、紙本與黑板 answer 格的框（圈）、動態效果關閉時拿掉 hint 格子的顏色漸變、設計稿。
- 不在內：練習與提示的分拍、遊戲頁與解題演示的分拍與對話框、連線的各風格效果、步驟的切法、紙本沒有候選數的 answer 格。

## Risks / Trade-offs

- [短句太長，320 寬的對話框放不下或上下都超出盤面] → 短句照設計稿的實測高度寫，對話框高度在畫面上實際量；位置演算法在兩側都放不進時挑超出少的那側，驗收時 320 × 568 中英文逐拍看。
- [對話框蓋住這一拍還沒講到、但下一拍要看的格子] → 對話框只存在於這一拍，下一拍換位置；挑側時把這一步標出的格子與連線算進去。
- [包一層定位容器改了盤面位置] → 容器是 `position: relative` 的單純包裝，驗收時量盤面、格線、說明欄在包之前之後的位置一致。
- [字型還沒載入時量到的高度不對] → 換風格、換語言、字型載入（各風格的字型閘標記改變）與盤面尺寸改變時重算。
- [分拍寫錯，完整畫面跟原本不同] → 內容測試把改動前的標示寫成固定值，逐步比對完整畫面（已完成）。
- [亮起效果的 `animationend` 誤結算數字的出現] → 動畫名稱用 `<style>-step-join-…`，`BoardCell` 略過（已完成）。
- [點很快時，上一拍的效果還沒播完] → 效果都在 700ms 內結束（`styleCoverage.test.ts` 綁住這個上限）；下一拍的格子各自重新開始效果，上一拍的格子 `joining` 清掉後停在它的樣子。
- [紙本、黑板的框（圈）改了提示模式、解題演示、遊戲回顧的樣子] → owner 已知並同意。
- [`@property` 不支援的舊引擎] → 遮罩角度停在初值 360deg，圓相與粉筆圈直接整個出現。

## Migration Plan

純前端，沒有存檔或設定的資料變動，不需要遷移。內容與型別照「先加、再搬、再拿掉」：先讓 `beats` 改成每拍有短句與箭頭格（整句的 `textKey` 暫時留著），畫面改用短句後，再拿掉整句的 `textKey` 與文案。回退時移除對話框與手動前進即回到第一版的畫面；紙本、黑板的框（圈）與顏色漸變各自在 skin.css 與 `Cell` 裡，可以分開回退。

## Open Questions

- 無。第一版「拍的間隔最後是多少」已不適用（改成點一下前進）。

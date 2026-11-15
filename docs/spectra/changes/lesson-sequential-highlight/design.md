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
- 說明欄一句一句長出來，想回頭看前面講了什麼找得到；螢幕矮時一樣，放不下就捲動。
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
- **說明欄（螢幕矮時）**：（2026-11-16 起由「說明欄在矮螢幕不再另做」取代，下面是原本的做法）說明欄只放得下一兩行，照上面的做法裡面只看得到正在講的那句，跟對話框一字不差。所以這時說明欄只放「講過的句子」：第 1 拍是一行提示「講過的句子會留在這裡」，之後每點一下，剛才那句就從對話框移進說明欄，最新的在最下面，往上捲看得到更早的。「螢幕矮」沿用頁面現有的矮螢幕界線：視窗高度不到 720px（課程標題已用 `max-height: 719.98px` 換小字）。這條界線是實作時訂的，設計稿只畫了 390 × 844 與 320 × 568 兩種；兩者剛好落在界線兩側。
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

### 第二輪：所有課程重新檢視（owner 2026-11-15）

owner 在測試站看了 D 之後：「有些地方感覺能用卻沒有用」，例如 X-Wing 一開始「第 1 列的 4 只剩兩個位置」可以指出是哪兩格，刪除候選數的步驟也可以指出刪的是哪一格（「刪除筆記是更難找到的」）；owner 認為應該在這次改動完成，不另開。所以 17 課的講解步驟全部重新看過一次，照下面的標準再分拍 51 步（95 拍），共 68 步、137 拍。

**挑選標準**
- **分拍**：句子點名「這一步才標出來的格子」——排除它的那個數字、被排除的格子、組成樣式的格子、答案格、刪去候選數的格子。每一拍指著它講到的那一格；一句同時講到相鄰的幾格（「第 1 列的三格」）就是一拍，指著中間那格或第一格。
- **維持整句**：只介紹一個區域（列、欄、宮）；整個樣式一起說、沒有新的格子（「所以這兩格一定一格是 5、一格是 6」）；講道理、名稱或總結（「這叫宮區塊摒除」「只填確定必須在那裡的數字」）；找法的說明（X-Wing、XY-Wing 的 `findIt`）。

**只有一拍的步驟**：刪除步驟多半只刪一格，句子也只有一句，就是一拍：對話框指著刪的那一格，不顯示「1/1」，也沒有重播鈕（同一句重播沒有意義）。說明欄照分拍步驟的規則。

**接著講的一拍**：一格講完還有一句說明（名稱、道理）時，可以多一拍不加標示，對話框留在上一拍那一格，例如隱藏唯一數 `onlyCell` 的「這就叫隱藏唯一數」。內容測試的規則跟著改：每一拍指著它改了樣子的格子；不加任何標示與連線的那一拍，指著上一拍的格子。

**這次分拍的步驟**
- 隱藏唯一數：`firstRow`、`secondRow`、`onlyCell`、`rowColumn`、`rowBox`、`rowOnly`、`boxesFirst`、`supposeFits`、`supposeFollows`、`supposeFails`。
- 宮區塊摒除：`sameLine`、`remove`、`notOneLine`；行列區塊摒除：`sameBox`、`remove`、`notOneBox`。
- 顯性數對：`sameTwo`、`remove`；隱性數對：`remove`。
- 顯性數組：`remove`、`quad`、`quadRemove`；隱性數組：`threeDigits`、`complement`、`quad`、`quadRemove`。
- X-Wing：`rowOne`、`rowTwo`、`remove`；Swordfish 與 Jellyfish：`threeRows`、`remove`、`jellyfishRemove`。
- XY-Wing：`pivot`、`remove`、`nothingToRemove`；W-Wing：`pair`、`linkRow`、`remove`。
- XYZ-Wing：`pivot`、`caseFive`、`caseNine`、`casePivot`、`remove`、`wxyz`、`wxyzRemove`。
- X 鏈：`strongRow`、`strongColumn`、`follow`、`remove`；XY 鏈：`last`、`remove`。

**維持整句的課與步驟**
- 規則：三步都只介紹一個區域。
- 填數字和筆記：另開改動換成遊戲的真實版面（`.spectra/todos.json`），這次不動。
- 唯一候選數：整課只盯著一格，那一格亮著、其他都變淡，不用再指。
- 其他課裡的整句：`lookAtBox`、`lookAtRow`、`lookAtLine` 這類只框一個區域的開場；`onlyCertain`、`tapToLight` 這類總結與小技巧；`lineTaken`、`boxTaken`、`oneEach`、`othersCannot`、`onlyPlaces`、`noRoom`、`threeDigits`（顯性數組）、`complementWhy`、`complementSize`、`bothCases`、`findIt`、`findMatch`、`threeColumns`、`jellyfish`、`findPivot`、`nothingWhy`、`weak` 沒有新的格子要指。
- 隱性數對的 `firstDigit`、`secondDigit` 講到兩格，但這兩步沒有標出格子（只淡掉其他候選數）；要指就得改完整畫面，這次的規則是完整畫面不變，所以維持整句。

**寫法上的取捨**
- 完整畫面不變：51 步改動前的標示由產生器寫進 `marksBeforeBeats.ts`，內容測試逐步比對。
- 刪除步驟的短句拿掉「原本有 1、2、3」這類候選數清單：對話框就指著那一格，看得到它的候選數；這樣句子才放得進 320 寬的對話框。
- 隱藏唯一數 `supposeFits` 的順序倒過來：先「假設在第 8 列第 4 欄放 7」（那一拍放上假設的 7），再接「但放得下不代表就是答案」。
- XY-Wing `remove` 原本 46 字，拆成兩拍：「第 4 列第 1 欄跟一端同列、跟另一端同欄」與「它同時看得到兩端，所以它的 3 可以刪去」。
- WXYZ-Wing `wxyz` 第 2 拍一次加上另外三格，對話框指著第 4 列第 1 欄（三格裡居中的那格）。
- **只框進範圍的格子不亮起**（owner 2026-11-15 試用回饋）：隱藏唯一數 `firstRow` 第 1 拍同時框出第 1 列與標出那個 7，原本第 1 列在第 1 宮外的 6 格也播亮起效果，「也不是一列，也不是一格」。改成：一拍只是框進範圍（scope）或解除變淡的格子不算 `joining`，只有它點名的格子亮起；內容測試也要求每一拍指著的格子是它亮起的格子。同樣受影響的還有 `secondRow`、`rowColumn`、`rowBox`、X-Wing `rowTwo`、X 鏈 `strongColumn`。

短句表（第二輪；格式同上）：

| 步驟 | 拍 | 格子 | 中文 | English |
| --- | --- | --- | --- | --- |
| hiddenSingle `firstRow` | 1 | 1,7 | 第 1 列已經有 7。 | Row 1 already has a 7. |
| | 2 | 1,2 | 所以第 1 宮在第 1 列的三格都不能放 7。 | So the three cells of box 1 in row 1 can't be 7. |
| hiddenSingle `secondRow` | 1 | 2,5 | 第 2 列也有 7。 | Row 2 has a 7 too. |
| | 2 | 2,3 | 所以第 2 列第 3 欄同樣不能放 7。 | So row 2, column 3 can't be 7 either. |
| hiddenSingle `onlyCell` | 1 | 3,3 | 第 1 宮只剩第 3 列第 3 欄能放 7。 | Only row 3, column 3 is left for the 7 in box 1. |
| | 2 | 3,3 | 這格自己可能是 2 或 7，但 7 只能來這裡。 | It could be 2 or 7, but 7 can only go here. |
| | 3 | 3,3 | 這就叫隱藏唯一數，也有人叫摒除法。 | That's a hidden single, which some call crosshatching. |
| hiddenSingle `rowColumn` | 1 | 5,4 | 第 4 欄有 6。 | Column 4 has a 6. |
| | 2 | 9,4 | 所以第 9 列第 4 欄不能放 6。 | So row 9, column 4 can't be 6. |
| hiddenSingle `rowBox` | 1 | 8,9 | 第 9 宮也有 6。 | Box 9 has a 6 too. |
| | 2 | 9,8 | 所以第 9 列在第 9 宮的三格也不能放 6。 | So row 9's three cells in box 9 can't be 6 either. |
| hiddenSingle `rowOnly` | 1 | 9,2 | 第 9 列只剩第 2 欄能放 6。 | Only row 9, column 2 is left for row 9's 6. |
| | 2 | 9,2 | 第 7 宮還有兩格放得下 6，但看這一列就確定了。 | Box 7 still has two places for a 6, but the row settles it. |
| hiddenSingle `boxesFirst` | 1 | 8,9 | 不過還是先看宮。第 9 宮有 6。 | Still, look at boxes first. Box 9 has a 6. |
| | 2 | 9,8 | 一宮和一條線有三格重疊，所以它一次排除第 9 列的三格；兩條線只交會一格。 | A box and a line share three cells, so it rules out three in row 9. Two lines share one. |
| hiddenSingle `supposeFits` | 1 | 8,4 | 假設在第 8 列第 4 欄放 7：它的列、欄、宮都沒有 7。 | Say we put a 7 in row 8, column 4: its row, column and box have no 7. |
| | 2 | 8,4 | 但放得下不代表就是答案。 | But a digit that fits isn't always right. |
| hiddenSingle `supposeFollows` | 1 | 6,4 | 這樣第 4 欄就有 7 了，第 6 列第 4 欄不能放 7。 | Then column 4 has a 7, so row 6, column 4 can't be 7. |
| | 2 | 6,3 | 第 6 列的 7 只剩一個位置：第 6 列第 3 欄。 | Row 6's 7 has only one place left: row 6, column 3. |
| hiddenSingle `supposeFails` | 1 | 3,3 | 第 3 列第 3 欄原本是第 1 宮唯一能放 7 的格子，現在第 3 欄已經有 7。 | Row 3, column 3 was box 1's only place for a 7, and now column 3 has a 7. |
| | 2 | 8,4 | 第 1 宮的 7 沒地方放了，所以一開始的 7 是錯的。 | Box 1 has nowhere for its 7, so the first 7 was wrong. |
| pointing `sameLine` | 1 | 1,8 | 第 3 宮候選數裡的 2，一個在第 1 列第 8 欄。 | Box 3's 2s: one is a candidate in row 1, column 8. |
| | 2 | 1,9 | 另一個在第 1 列第 9 欄。兩格都在第 1 列，所以第 3 宮的 2 一定在第 1 列。 | The other is in row 1, column 9. Both are in row 1, so box 3's 2 will be in row 1. |
| pointing `remove` | 1 | 1,2 | 第 1 列的 2 一定在第 3 宮裡，所以第 1 列第 2 欄可以刪去 2。 | Row 1's 2 has to be in box 3, so row 1, column 2 loses its 2. |
| pointing `notOneLine` | 1 | 1,8 | 要在同一條線上才行。第 3 宮的 3 有兩格在第 1 列。 | This only works on one line. Two of box 3's 3s are in row 1. |
| | 2 | 3,9 | 另一格在第 3 列。分在兩列、兩欄，哪一條線都不確定，所以什麼都不能刪。 | The third is in row 3. Two rows, two columns: no line is taken, so nothing can be removed. |
| claiming `sameBox` | 1 | 3,1 | 第 3 列候選數裡的 5，一個在第 3 列第 1 欄。 | Row 3's 5s: one is a candidate in row 3, column 1. |
| | 2 | 3,3 | 另一個在第 3 列第 3 欄。兩格都在第 1 宮，所以第 1 宮的 5 一定在第 3 列。 | The other is in row 3, column 3. Both are in box 1, so box 1's 5 will be in row 3. |
| claiming `remove` | 1 | 2,3 | 第 1 宮的 5 一定在第 3 列，所以第 2 列第 3 欄可以刪去 5。 | Box 1's 5 has to be in row 3, so row 2, column 3 loses its 5. |
| claiming `notOneBox` | 1 | 3,3 | 要在同一宮裡才行。第 3 列的 2 有一格在第 1 宮。 | This only works in one box. One of row 3's 2s is in box 1. |
| | 2 | 3,7 | 另一格在第 3 宮。哪一宮都不確定，所以什麼都不能刪。 | The other is in box 3. Neither box is taken, so nothing can be removed. |
| nakedPair `sameTwo` | 1 | 9,2 | 第 9 列第 2 欄的候選數只有 5 和 6。 | Row 9, column 2 has only 5 and 6 as candidates. |
| | 2 | 9,8 | 第 9 列第 8 欄也只有 5 和 6。 | Row 9, column 8 has only 5 and 6 too. |
| nakedPair `remove` | 1 | 9,7 | 5 已經被這組數對占走，所以第 9 列第 7 欄可以刪去 5。 | The pair has taken the 5, so row 9, column 7 loses it. |
| hiddenPair `remove` | 1 | 9,8 | 第 9 列第 8 欄只能是 2 或 9，所以可以刪去 4。 | Row 9, column 8 must be 2 or 9, so it loses its 4. |
| | 2 | 9,8 | 這次刪的是數對自己格子裡的候選數。 | This time the candidate goes from the pair's own cell. |
| nakedSubset `remove` | 1 | 1,7 | 1 已經被這組三數組占走，所以第 1 列第 7 欄可以刪去 1。 | The triple has taken the 1, so row 1, column 7 loses it. |
| nakedSubset `quad` | 1 | 4,2 | 四格也是一樣。先看第 4 列的第 1、2、3 欄。 | Four cells work the same way. Start with row 4, columns 1, 2 and 3. |
| | 2 | 4,6 | 再加上第 6 欄，四格合起來只有 6、7、8、9，這就是顯性四數組。 | Add column 6: the four hold only 6, 7, 8 and 9. That's a naked quad. |
| nakedSubset `quadRemove` | 1 | 4,9 | 第 4 列其他格不能再有這四個數字，所以第 4 列第 9 欄可以刪去 9。 | No other cell in row 4 can have those four digits, so row 4, column 9 loses its 9. |
| hiddenSubset `threeDigits` | 1 | 8,2 | 看第 8 列的 5、7、8，它們只出現在三格。第一格在第 2 欄。 | Look at 5, 7 and 8 in row 8. They fit only three cells. The first is column 2. |
| | 2 | 8,8 | 第二格在第 8 欄。 | The second is column 8. |
| | 3 | 8,9 | 第三格在第 9 欄。 | The third is column 9. |
| hiddenSubset `complement` | 1 | 8,5 | 再看第 8 列其他的空格：第 4、5、6 欄。 | Now look at row 8's other empty cells: columns 4, 5 and 6. |
| | 2 | 8,5 | 三格加起來只有 1、6、9，這是顯性三數組。 | Between them they hold only 1, 6 and 9: a naked triple. |
| hiddenSubset `quad` | 1 | 1,3 | 四個數字也是一樣。第 3 欄的 2、3、6、9 只出現在四格，第一格在第 1 列。 | Four digits work the same way. In column 3, 2, 3, 6 and 9 fit only four cells. The first is row 1. |
| | 2 | 4,3 | 第二格在第 4 列。 | The second is row 4. |
| | 3 | 5,3 | 第三格在第 5 列。 | The third is row 5. |
| | 4 | 7,3 | 第四格在第 7 列。這就是隱性四數組。 | The fourth is row 7. That's a hidden quad. |
| hiddenSubset `quadRemove` | 1 | 1,3 | 這四格只能是 2、3、6、9，其他候選數都可以刪去。第 1 列第 3 欄刪去 5 和 8。 | These four cells can only be 2, 3, 6 or 9, so every other candidate goes. Row 1, column 3 loses 5 and 8. |
| | 2 | 4,3 | 第 4 列第 3 欄刪去 8。 | Row 4, column 3 loses 8. |
| | 3 | 5,3 | 第 5 列第 3 欄刪去 5 和 7。 | Row 5, column 3 loses 5 and 7. |
| | 4 | 7,3 | 第 7 列第 3 欄刪去 4 和 5。 | Row 7, column 3 loses 4 and 5. |
| xWing `rowOne` | 1 | 1,3 | 只看數字 4。第 1 列的 4 只剩兩個位置，一個在第 3 欄。 | Look only at 4. In row 1, 4 has just two places left. One is column 3. |
| | 2 | 1,7 | 另一個在第 7 欄。 | The other is column 7. |
| xWing `rowTwo` | 1 | 7,3 | 第 7 列的 4 也只剩兩個位置，一個一樣在第 3 欄。 | In row 7, 4 also has just two places. One is column 3 again. |
| | 2 | 7,7 | 另一個也一樣在第 7 欄。 | The other is column 7 again. |
| xWing `remove` | 1 | 9,7 | 所以這兩欄的其他格不能是 4：第 9 列第 7 欄的 4 可以刪去。 | So the other cells of these two columns can't be 4: remove the 4 from row 9, column 7. |
| fish `threeRows` | 1 | 1,1 | Swordfish 是同樣的道理，換成三條線。只看數字 9：第 1 列的 9 只剩兩個位置。 | A Swordfish is the same idea with three lines. Look only at 9: in row 1 it has just two places. |
| | 2 | 3,4 | 第 3 列的 9 也只剩兩個位置。 | Row 3's 9 has just two places too. |
| | 3 | 6,1 | 第 6 列的 9 也一樣。 | So does row 6's. |
| fish `remove` | 1 | 2,8 | 兩種情況都會把這三欄的 9 占滿，所以第 2 列第 8 欄的 9 可以刪去。 | Either way these three rows fill the three columns' 9s, so remove the 9 from row 2, column 8. |
| fish `jellyfishRemove` | 1 | 1,9 | 所以這四欄其他格的 6 都可以刪去，像第 1 列第 9 欄。 | So the other cells of those four columns lose their 6, like row 1, column 9. |
| | 2 | 8,3 | 還有第 8 列第 3 欄。 | And row 8, column 3. |
| | 3 | 8,9 | 還有第 8 列第 9 欄。 | And row 8, column 9. |
| xyWing `pivot` | 1 | 8,4 | 看第 8 列第 4 欄。它只能是 5 或 7，我們叫它「樞紐」。 | Look at row 8, column 4. It can only be 5 or 7. We'll call it the pivot. |
| xyWing `remove` | 1 | 4,1 | 不管哪一種，兩端總有一格是 3。第 4 列第 1 欄跟一端同列、跟另一端同欄。 | Either way one end is 3. Row 4, column 1 shares a row with one end and a column with the other. |
| | 2 | 4,1 | 它同時看得到兩端，所以它的 3 可以刪去。 | It sees both ends, so its 3 can go. |
| xyWing `nothingToRemove` | 1 | 3,4 | 同一個樞紐也能配第 3 列第 4 欄（3 或 5）， | The same pivot can also pair with row 3, column 4 (3 or 5)… |
| | 2 | 8,2 | 再加上第 8 列第 2 欄（3 或 7），也組成 XY-Wing。 | …and row 8, column 2 (3 or 7). That's an XY-Wing too. |
| wWing `pair` | 1 | 5,4 | 第 5 列第 4 欄只能是 5 或 8。 | Row 5, column 4 can only be 5 or 8. |
| | 2 | 8,7 | 第 8 列第 7 欄也只能是 5 或 8。兩格不同列、不同欄也不同宮，彼此看不到。 | Row 8, column 7 can only be 5 or 8 too. The two share no line or box. |
| wWing `linkRow` | 1 | 9,4 | 再看 8。第 9 列的 8 只剩兩個位置，一個在第 4 欄。 | Now look at 8. In row 9 it has just two places. One is column 4. |
| | 2 | 9,7 | 另一個在第 7 欄，所以一定有一格是 8。 | The other is column 7, so one of the two is 8. |
| wWing `remove` | 1 | 5,7 | 不管哪一種，兩端總有一格是 5。第 5 列第 7 欄同時看得到兩端，它的 5 可以刪去。 | Either way one end is 5. Row 5, column 7 sees both ends, so its 5 can go. |
| xyzWing `pivot` | 1 | 7,1 | XYZ-Wing 很像 XY-Wing，只是樞紐有三個候選數：第 7 列第 1 欄。 | An XYZ-Wing is like an XY-Wing, but the pivot has three candidates: row 7, column 1. |
| | 2 | 7,1 | 它可能是 3、5 或 9。 | It can be 3, 5 or 9. |
| xyzWing `caseFive` | 1 | 7,1 | 假設樞紐是 5。 | Say the pivot is 5. |
| | 2 | 7,9 | 那第 7 列第 9 欄就不能是 5，只能是 3。 | Then row 7, column 9 can't be 5, so it's 3. |
| xyzWing `caseNine` | 1 | 7,1 | 換成樞紐是 9。 | Now say the pivot is 9. |
| | 2 | 9,1 | 那第 9 列第 1 欄就不能是 9，只能是 3。 | Then row 9, column 1 can't be 9, so it's 3. |
| xyzWing `casePivot` | 1 | 7,1 | 如果樞紐是 3，它自己就是 3。 | And if the pivot is 3, it's a 3 itself. |
| | 2 | 7,1 | 所以這三格裡一定有一格是 3。 | So one of these three cells must be 3. |
| xyzWing `remove` | 1 | 7,2 | 第 7 列第 2 欄同時看得到這三格，它的 3 可以刪去。 | Row 7, column 2 sees all three, so its 3 can go. |
| xyzWing `wxyz` | 1 | 3,1 | 多一格就是 WXYZ-Wing：樞紐第 3 列第 1 欄有四個候選數。 | A WXYZ-Wing adds one cell: the pivot, row 3, column 1, has four candidates. |
| | 2 | 4,1 | 加上跟它相連的三格，不管樞紐是哪個，這四格裡總有一格是 6。 | With the three cells joined to it, whatever the pivot is, one of these four is 6. |
| xyzWing `wxyzRemove` | 1 | 1,1 | 第 1 列第 1 欄同時看得到這四格，它的 6 可以刪去。 | Row 1, column 1 sees all four, so its 6 can go. |
| xChain `strongRow` | 1 | 1,6 | 只看數字 7。第 1 列的 7 只剩兩個位置，一個在第 6 欄。 | Look only at 7. In row 1 it has just two places. One is column 6. |
| | 2 | 1,7 | 另一個在第 7 欄，一定有一格是 7。實線就是這個意思。 | The other is column 7, so one of them must be 7. A solid line means just that. |
| xChain `strongColumn` | 1 | 2,8 | 第 8 欄的 7 也只剩兩個位置，一個在第 2 列。 | In column 8, 7 also has just two places. One is row 2. |
| | 2 | 5,8 | 另一個在第 5 列，同樣畫一條實線。 | The other is row 5. That's another solid line. |
| xChain `follow` | 1 | 1,7 | 假設第 1 列第 6 欄不是 7，第 1 列第 7 欄就是。 | Say row 1, column 6 isn't 7. Then row 1, column 7 is. |
| | 2 | 5,8 | 那第 2 列第 8 欄就不是，第 5 列第 8 欄就是。 | So row 2, column 8 isn't, and row 5, column 8 is. |
| xChain `remove` | 1 | 5,6 | 第 5 列第 6 欄同時看得到兩端，它的 7 可以刪去。 | Row 5, column 6 sees both ends, so its 7 can go. |
| xyChain `last` | 1 | 7,1 | 這個 2 傳到最後一格：第 7 列第 1 欄不能是 2，只能是 9。 | And that 2 reaches the last cell: row 7, column 1 can't be 2, so it's 9. |
| xyChain `remove` | 1 | 7,5 | 第 7 列第 5 欄同時看得到兩端，它的 9 可以刪去。 | Row 7, column 5 sees both ends, so its 9 can go. |

### 第三輪：隱藏唯一數逐步設計（owner 2026-11-15）

owner 在測試站看了第二輪的隱藏唯一數，覺得「反而變的有點怪，不太順」，例如第 1 列的 7 那一拍，右邊 6 格都在播動畫，「也不是一列，也不是一格」。owner 改成先在設計稿上逐步確認：「課程逐步分解」設計畫布（Design 成品 `AayidBfjE7dXC3wf3ehwu1`，畫板「隱藏唯一數」與「填數字與筆記」），每一步、每一拍各一張，標編號；owner 一張一張指出要改的地方，第 6 版定案（「我覺得這一版可以」）。

**框：這一拍要看的地方**（取代「亮起的是這一拍改了樣子的格子」）
- 每一拍（沒有分拍的步驟就是整步）標出它要看的地方，用「框」畫：相連的格子一個框（整宮、整列、相鄰的三格），不相連的各一個框，不再一格一格畫。
- 要看的是整個範圍（「看第 1 宮」「第 9 列還沒有 6」），就框那個範圍；要看的是範圍裡的某一格（「第 1 列已經有 7」，看的是那格 7），範圍只變色、不框，框那一格。owner：「如果關注點在某個範圍的某一格，那那個範圍可以變色，但不要有框。」
- 亮起效果播在框上：這一拍往前走來時，框用該風格的效果出現（極簡收束光圈、實體方塊按下、紙本螢光筆、8-bit 游標跳入、賽博龐克掃描、水墨圓相、黑板粉筆圈、藍圖十字定位、極光光暈，owner 2026-11-13 選的九種，改成畫在整個框上，owner 2026-11-15 選「各風格效果移到框上」）。框留到下一拍；後退回到的那一拍框直接在，不播效果；動態效果關閉時框直接出現。
- 框是蓋在格線上的一層，每段一個 `data-skin~="step-frame"` 元素（`data-shape` 是 `cell` 或 `run`），用它自己的 `data-frame-joining` 播效果：各風格舊的格子效果規則寫成 `[data-skin~="board"] [data-step-joining]`，框若也用 `data-step-joining` 會被那些規則一起套到（水墨的淡出把框收成透明）。點擊提示的顏色是新的色票 `tap-ripple`（每個主題都一樣的淡藍）。
- 自己有框的格子只框一次：答案格和錯誤格本來就有自己的框，單獨被框（旁邊沒有其他被框的格子）時，不再另外畫步驟框，由格子自己的框當這一拍的框，亮起效果也由那一格自己播（帶 `joining`）。練習裡選中被單獨框住的那一格時也一樣，框讓給選中格自己的框。owner 2026-11-15 在第 4 步看到兩層框（答案格的框加上步驟框）後改的。
- 有框的拍不再用 `joining` 標格子（框取代它），上面那種自己有框的格子除外；還沒逐步設計的課照第二輪的做法（標改了樣子的格子），等各課在設計畫布上定案再換成框（先加、再搬、再拿掉）。
- 一拍只標它在講的地方：上一拍講過的數字不再亮著（例如第 3 步「第 2 列也有 7」時，第 1 列的 7 不再高亮），範圍跟著這一拍走（第 10 步「這樣第 4 欄就有 7 了」框第 4 欄，下一拍「第 6 列的 7 只剩一個位置」換成第 6 列）。所以一拍可以換掉範圍：`LessonBeat.range` 有給時，從這一拍起取代原本的範圍（空的就是沒有範圍）。

**點擊提示**
- 要玩家點的地方，用淡藍色的同心圓從那一格往外擴散、重複播放；所有風格共用一種。owner：「動態效果關閉的時候不要停止效果，因為這個不動可能就不知道在幹麼了」，所以它不受減少動態的規則管。
- 點了那一格（或答對）就消失。有同心圓的練習，原本「點第幾列第幾欄」的提示就不用了。
- 用在：隱藏唯一數新的「先點任何一個 3」、填數字與筆記的填數字、點數字亮起、寫筆記三個練習。

**隱藏唯一數：19 步改成 17 步**
| 新 | 原本 | 內容 |
| -- | ---- | ---- |
| 1 | 1 `lookAtBox` | 一拍，對話框指著第 1 宮，框第 1 宮 |
| 2 | 2 `firstRow` | 第 1 列變色；1 拍框那格 7，2 拍三個 × 一個框（7 仍亮著）；不再框第 1 宮 |
| 3 | 3 `secondRow` | 第 2 列變色；1 拍框那格 7，2 拍框那個 ×；第 1 列的 7 不再亮 |
| 4 | 4 `onlyCell` | 第 1 宮變色，三拍都框答案那格；其他的 7 不再亮 |
| 5 | 5 `lookAtRow` | 一拍，對話框指著第 9 列，框第 9 列 |
| 6 | 6 `rowColumn` | 只有第 4 欄變色（不再框第 9 列）；1 拍框那格 6，2 拍框那個 × |
| 7 | 7 `rowBox` | 第 9 宮變色；1 拍框那格 6，2 拍三個 × 一個框；第 4 欄的 6 不再亮 |
| 8 | 8 `rowOnly` | 一拍（拿掉「第 7 宮還有兩格」那拍），第 9 列變色、框答案那格 |
| — | 9 `boxesFirst` | 拿掉：跟第 7 步重複，沒有多教什麼 |
| 9 | 10 `supposeFits` | 1 拍第 8 列、第 4 欄、第 8 宮變色，框假設的 7；2 拍拿掉範圍，只框那個 7 |
| 10 | 11 `supposeFollows` | 1 拍第 4 欄變色，框第 6 列第 4 欄的 ×；2 拍改成第 6 列變色，框第 6 列第 3 欄 |
| 11 | 12 `supposeFails` | 1 拍第 3 欄變色，框第 3 列第 3 欄的 ×；2 拍第 1 宮變色，框推翻的 7 |
| 12 | 13 `onlyCertain` | 框那一格 |
| 13 | 新 | 練習：先點任何一個 3，同心圓在第 7 列第 4 欄的 3 |
| 14 | 16 | 練習：第 2 宮的 3，框第 2 宮 |
| 15 | 17 | 練習：第 7 列的 8，框第 7 列 |
| 16 | 18 | 自己找 5 |
| 17 | 19 | 完成 |

原本的 14 `tapToLight`、15 `light`（點數字讓相同數字亮起）搬到填數字與筆記：那是操作，跟填數字、寫筆記放一起比較順。

**填數字與筆記：6 步改成 8 步**：填數字（框那格）、填數字練習（框那格，同心圓）、點數字亮起（四個 7 各框一格；句尾改成「想知道一個數字已經放在哪些地方時很好用」，不提隱藏唯一數，因為基礎課可以任意順序學）、點 3 的練習（同心圓，不再有提示；答對拿掉「接下來就好找了」）、筆記（框那格）、筆記練習（框那格，同心圓）、自動筆記、完成（總結加上「點已有的數字，相同的數字會亮起來」）。

**新的短句**
| 鍵 | 中文 | English |
| -- | ---- | ------- |
| hiddenSingle `lookAtBoxBeat1`（原 `lookAtBox`） | 看第 1 宮。這一宮還沒有 7，7 該放哪一格？ | Look at box 1. It has no 7 yet. Which cell can the 7 go in? |
| hiddenSingle `lookAtRowBeat1`（原 `lookAtRow`） | 隱藏唯一數也會出現在列和欄。第 9 列還沒有 6，哪一個空格放得下？ | Hidden singles turn up in rows and columns too. Row 9 has no 6 yet. Which of its empty cells can take one? |
| hiddenSingle `lightAnyPrompt` | 先點任何一個 3，讓所有的 3 亮起來。 | First, tap any 3 to light them all. |
| hiddenSingle `lightAnySuccess` | 所有的 3 都亮起來了。接著找第 2 宮的 3。 | All the 3s are lit. Now find box 2's 3. |
| fillingIn `tapToLight` | 小技巧：點盤面上已有的數字，相同的數字都會亮起來，像這裡的 7。想知道一個數字已經放在哪些地方時很好用。 | Tip: tap a digit on the board and every match lights up, like these 7s. It's handy for seeing where a digit already is. |
| fillingIn `lightPrompt`、`lightWrong` | 從隱藏唯一數搬來，文字不變 | Moved from Hidden Single, unchanged |
| fillingIn `lightSuccess` | 所有的 3 都亮起來了。 | All the 3s are lit. |
| fillingIn `takeaway` | 用數字鍵填數字；點已有的數字，相同的數字會亮起來；用筆記記下一格還有哪些可能。 | Digits go in with the pad, a tapped digit lights up its matches, and notes hold what a cell can still be. |

拿掉的文案：hiddenSingle `rowOnlyBeat2`、`boxesFirstBeat1`、`boxesFirstBeat2`，以及搬走的 `tapToLight`、`lightPrompt`、`lightSuccess`、`lightHintColumn`、`lightHintAnswer`（`lightWrong` 兩課都留）。

**驗收（2026-11-15，任務 13.5）**：隱藏唯一數每一拍 × 9 種風格 × 中英文 × 390 × 844 與 320 × 568，Chromium、WebKit、Firefox 各 1200 次，只有 ink 英文 320 寬的第 5、7 步各一次「蓋到格子」，是字型還沒載完量到的高度，等 1.5 秒重量三種引擎都是 0。九種風格逐拍的截圖放在驗收成品 `1Ym4sfVbFmYQ4T3rhwiwA6`。

**驗證跟著改**：隱藏唯一數的完整畫面是 owner 逐步重新定的，不再跟改動前相同，`marksBeforeBeats.ts` 拿掉它的 10 步；內容測試加上：有框的拍，對話框指著的格子在框裡。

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

有 `beats` 的講解步驟，在 `LessonPanel` 的階段標籤旁（實作時從講解文字旁移過來，見「實作時的調整」）顯示一個重播鈕，用現有的 `RotateCcw` 圖示，帶 `data-testid="lesson-replay"` 與兩種語言的無障礙名稱，按下回到第 1 拍（第一版是回到基本標示再自動播）。沒有 `beats` 或只有一拍的步驟不顯示。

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
- 第二輪（2026-11-15，任務 12.4）：同一支腳本加上隱藏唯一數、區塊摒除、數對五課，走過 68 步每一拍，每種引擎 8280 次量測。三種引擎各有約 30 次「蓋到格子」，全在水墨淺色、切換風格後 260ms 內，跟第一輪同樣是字型還沒載入的過渡；水墨等 1.5 秒重量（每種引擎 552 次），三種引擎都是零。

### 說明欄在矮螢幕不再另做（2026-11-16）

Supersedes：「說明欄（螢幕矮時）」只放講過的句子、第 1 拍顯示「講過的句子會留在這裡」的做法。

owner 在 NAS 試用時看到矮螢幕第 1 拍的「講過的句子會留在這裡」，覺得奇怪：「我覺得還是一樣的顯示方式，不夠大就讓他可捲就行，而且字也在上面都有了」。所以矮螢幕的說明欄跟高螢幕一樣，顯示到這一拍為止的句子、現在這句標色；放不下時說明欄照原本就有的方式捲動（段落由下往上長，最新的那句留在看得到的地方，上緣的漸層表示上面還有）。正在講的那句會同時出現在對話框與說明欄，owner 接受這個重複。提示句的兩種語言文案與判斷矮螢幕的 `useShortWindow` 一併拿掉。

## Implementation Contract

**玩家看到的行為：**
- 進到 68 個分拍步驟之一：就是第 1 拍，格子用該風格的效果亮起，對話框出現在那一格旁邊、箭頭指著它，寫著這一拍的短句與「1/n」（只有一拍的步驟不顯示計數）；說明欄出現第一句（螢幕矮時也一樣）。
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
- 內容測試：68 個步驟都有 `beats`；每步完整畫面的 `lessonCellViews` 與連線，跟改動前的標示相同；每拍的 `textKey` 在兩種語言都有；每拍的 `points` 是這一拍改了樣子的格子之一，不加標示的那一拍指著上一拍的格子；`verifyLessonStep` 用完整畫面驗證。
- `useLessonBeats` 的測試：進入是第 1 拍；前進、後退、重播、跨步的行為照上面；沒有計時器。
- 對話框位置的單元測試：第 1、3、4、6、7、9 欄的水平對齊與箭頭位置；離螢幕 12px 的夾邊；上下的挑法（只挑放得進的、擋得少的、一樣多放上方、都放不進挑超出少的）。
- 課程畫面測試：點對話框、點盤面、按「下一步」、導覽左右箭頭、重播鈕的行為；說明欄的段落（螢幕夠高與矮）；切換語言時短句與提示跟著換。
- `styleCoverage.test.ts`：每種風格都有 `[data-step-joining]` 與對話框的規則；`reducedMotion.test.ts` 涵蓋 `[data-step-joining]` 與對話框的進場動畫；寫死顏色的檢查通過。
- 9 種風格（各自的模式）、390 × 844 與 320 × 568、中英文、動態效果開關：對話框位置、箭頭、圓角、外框跟設計稿 D 一致，不出螢幕，賽博龐克切角在；在 Chromium、WebKit、Firefox 各看一次。

**範圍：**
- 在內：68 個步驟的分拍與短句（第二輪見「第二輪：所有課程重新檢視」）、點著走、對話框與它的位置、說明欄、重播、`data-step-joining` 與 9 種風格的效果與框的時機、對話框的 9 種風格、紙本與黑板 answer 格的框（圈）、動態效果關閉時拿掉 hint 格子的顏色漸變、設計稿。
- 第三輪（「第三輪：隱藏唯一數逐步設計」）也在內：框與它在九種風格的效果、點擊提示、`LessonBeat.range`、隱藏唯一數 17 步與填數字與筆記 8 步的內容。
- 不在內：隱藏唯一數以外改變步驟的完整畫面、練習與提示的分拍、遊戲頁與解題演示的分拍與對話框、連線的各風格效果、步驟的切法、紙本沒有候選數的 answer 格。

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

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

## Design Source

- **來源**：數獨風格研究畫布（artifact 72nsZrRhPbd5nfnKt8UnWE）的「依序亮起・X-Wing 情況一」設計板，`feature/style-research` 分支 `docs/style-research/project/StepJoin.dc.html`，owner 挑定的版本是 commit ddf8c6d2（2026-11-13）。產生器是同分支的 `docs/style-research/generator/stepjoin.py`，每個效果的 CSS 都在它的 `STYLES` 與 `FRAMES` 裡。
- **快取**：`.spectra/design-cache/lesson-sequential-highlight/StepJoin.dc.html`（gitignore，不 commit）。
- **盤面**：設計板的盤面與樣式取自 App 本身（X-Wing `caseOne` 的課程盤面從開發版擷取，配上正式建置的樣式），完整畫面就是各風格現在的課程標示。
- **關鍵數值**：

| 項目 | 值 |
| --- | --- |
| 拍的間隔 | 700ms |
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

## Goals / Non-Goals

**Goals:**

- 一格接一格推論的講解步驟，格子照文字講到的順序出現，最後停在跟現在一樣的完整畫面（紙本、黑板另加 answer 的框或圈）。
- 自動播一次，可以重播；動態效果關閉時順序照舊，只是不帶效果，也不帶顏色漸變。
- 每種風格有自己的亮起效果，照 owner 挑定的實作；效果本身是框或圈的，直接收成框或圈，其他的等效果結束才出框。
- 紙本、黑板的 answer 格跟其他 7 種風格一樣有框（圈），在每個顯示步驟的盤面上都看得出是哪幾格。
- 完整畫面由內容測試證明跟改動前相同，刪除仍由解題器驗證。

**Non-Goals:**

- 練習步驟（跟著做、自己找）與提示：不依序亮起。
- 遊戲的提示模式、解題演示、遊戲回顧：不依序亮起，也不延後出框；只會因為 answer 是共用標示，在紙本、黑板跟著有框（圈），以及動態效果關閉時沒有顏色漸變。
- 連線的各風格效果：連線隨它的那一拍出現，沿用現在的畫法，不另做各風格設計。
- 改寫文案或拆步驟：文案不動，只排順序。
- 在格子旁標小編號：lesson-refinement 已不採用。
- 紙本 answer 格沒有候選數時（只有數字）的整格鉛筆圈：維持現狀，這次只把有候選數時關掉的那一層換成方框。

## Decisions

### 標示分拍：基本標示加上依序疊上的幾拍

`ShowStep` 加一個選填的 `beats: readonly StepMarks[]`。進到這步先顯示 `marks`（基本標示），接著每一拍用現有的 `mergeMarks` 疊上去；完整畫面是 `marks` 疊上所有拍。作者照文字順序寫出每一拍，例如 X-Wing `caseOne`：`marks` 是四角、連線和其他設定，`beats` 是 `[{ lit: [第 1 列第 3 欄] }, { lit: [第 7 列第 7 欄] }]`。

`mergeMarks` 現在把 `links` 整個換成後者的，要改成跟其他格子清單一樣接起來，這樣連線也能分拍出現；`refuted`、`supposed` 也一併接起來。現有呼叫者只把提示的標示疊上步驟，提示的標示目前都沒有 `links`、`supposed`、`refuted`，改成接起來不改變現有畫面（實作時以 `lessonCellView` 的測試與現有內容測試確認）。

不採用的做法：
- 一份「格子順序」清單，等到輪到的格子才給它標示：一格在完整畫面裡可能同時有 `pattern` 和 `lit`，輪到前該顯示哪一層要另訂規則，X-Wing 的角會先消失再出現。分拍寫法每拍加什麼由作者寫明，沒有猜測。
- 把整步拆成多個步驟：lesson-refinement 已判定會打斷推論。

### 播放：進到這步自動播一次，停在完整畫面

新的 composable `useLessonBeats`（放在 `src/presentation/pages/lessons/`）管理目前顯示到第幾拍：
- 進到有 `beats` 的步驟時，顯示 0 拍（只有基本標示），之後每隔一拍的間隔加一拍，直到全部顯示；
- 離開這步（換步、離開課程）時停掉計時，回到這步時從頭再播一次；
- 重播：回到 0 拍，從頭再播。播到一半按重播也是從頭。
- 沒有 `beats` 的步驟永遠是完整畫面。

拍的間隔先定 700ms（估計值，第一拍也在進入後 700ms），讓一句話讀到下一格時格子剛好亮起；在測試站上照實際閱讀速度調，調整後記在這裡。`useLessonSession` 的 `marks` 改用「基本標示疊上已顯示的拍」。

### 動態效果關閉時照順序出現

`useMotionAllowed()` 為否時，拍的間隔與順序不變，只是新加入的格子不帶亮起效果（直接換成那一拍的樣子）。原因：順序本身就是在幫玩家對照文字，不是裝飾；owner 定案要保留。WebKit、Gecko、Chromium 三種引擎都只用 CSS 動畫、transition 與計時器；錐形遮罩的角度用 `@property` 註冊（Safari 16.4、Firefox 128 起支援），不支援的引擎遮罩停在初值 360deg，圓相與粉筆圈直接整個出現，不會不見。

### 動態效果關閉時拿掉格子的顏色漸變

owner 2026-11-13 定案：動態效果關閉（設定的動態效果關閉，或系統要求減少動態）時，`Cell` 不再給 hint 格子 `transition-colors duration-300`，格子直接換底色。`Cell` 是共用的，所以遊戲的提示模式、解題演示、遊戲回顧的 hint 盤面在動態效果關閉時也一樣直接換。動態效果允許時維持 300ms 漸變。這只動這一個漸變；`src/style/index.css` 減少動態區塊的其他規則（提示答案格的 `hint-reveal-glow` 仍保留）不變。

### 亮起效果的掛點：`data-step-joining`

`StepCellView` 加一個選填的 `joining`：這一拍新加入（標示有變）的格子為真，下一拍或重播時清掉。`Cell` 在 `joining` 時給格子 `data-step-joining`，各風格在 `skin.css` 用這個屬性畫亮起效果；只在動態效果允許時給，所以減少動態不用另寫規則，`src/style/index.css` 的減少動態區塊仍要涵蓋它（`reducedMotion.test.ts`）。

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

有 `beats` 的講解步驟，在 `LessonPanel` 的階段標籤旁（實作時從講解文字旁移過來，見「實作時的調整」）顯示一個重播鈕，用現有的 `RotateCcw` 圖示（每種風格的圖示集都已經畫了），帶 `data-testid="lesson-replay"` 與兩種語言的無障礙名稱。沒有 `beats` 的步驟不顯示，所以不佔版面；有的步驟要確認 320 寬、兩種語言、9 種風格下講解文字不因此換行變多到要捲動。

### 實作時的調整（2026-11-13）

- **沒有框的格子（pattern）也會亮起**：顯性三數組 `threeCells`、XY-Wing 與 XYZ-Wing 的 `ends`、XY 鏈的 `cells` 每拍加的是 pattern 格，隱性三數組 `remove` 每拍加的是刪除；這些格子完整畫面沒有框。效果本身是框的風格在這些格子上照樣播，但收尾不留下：極簡的光圈收到格子邊緣時淡掉、8-bit 的游標跳進定位後在 450ms 消失、水墨的圓相畫完後淡掉、黑板畫一個粉筆圈再淡掉（設計板「現況」那一版）。框的延後（box-shadow transition、`<style>-step-join-hold`）只掛在 answer 格上：`[data-variant="answer"][data-step-joining]`。
- **只用 transform 與 opacity 做動畫**（樣式表測試的規則）：賽博龐克的掃描線改成一層格子高的漸層光帶（2px 線、上下各 6px 光暈），用 `translateY(calc(100% - 2px))` 從頂端移到底端，不再動 `top`；8-bit 的游標改成從 `scale(1.5)` 分三步收到 `scale(1)`（手機的格子上約等於從外 12px 處跳進），不再動 `inset`。
- **實體方塊的內陰影**用 `--color-shadow` 的 38%，不寫死黑色（樣式表不准寫死顏色）。
- **分拍的寫法**：隱性三數組 `remove` 的前一步已經標出三格，所以基本標示保留三格，兩拍是第 8 列第 8 欄、第 8 列第 9 欄的刪除，照文字順序；XY 鏈 `start`、`middle` 的連線隨它通到的那格出現，`ends` 的前一步已經畫齊連線，所以基本標示保留全部連線，兩拍只亮兩端。
- **重播鈕放在階段標籤右邊**（面板最上面那一列，標籤與步驟導覽之間），不放在講解文字旁：7.1 量過，放在講解文字旁會吃掉文字的寬度，612 個組合裡有 63 個（多在 320 寬的中文）因此多一行而要捲動；移到標籤旁後 612 個組合都不再因它捲動，也不擠出導覽。代價是 320 寬的英文，標籤「Explanation」會縮成「Expla…」（標籤原本就設計成在擠的時候縮字），待 owner 在測試站確認。

## Implementation Contract

**玩家看到的行為：**
- 進到上表 17 個步驟之一：先看到基本標示，接著照文字順序每 700ms 多一拍，最後停在完整畫面；完整畫面跟現在一樣，只有紙本、黑板的 answer 格多了鉛筆方框、歪橢圓粉筆圈。
- 每一拍新加入的格子用該風格挑定的效果亮起；效果本身是框（極簡、8-bit、水墨、黑板）的直接收成框，其他風格的框等效果結束才出現，底色在亮起那一刻就開始換。
- 按階段標籤旁的重播鈕：回到基本標示，再依序播一次。
- 動態效果關閉或系統要求減少動態：順序與間隔相同，格子直接換樣子，沒有亮起效果，沒有 300ms 顏色漸變，框立刻出現。
- 遊戲的提示模式、解題演示、遊戲回顧：不依序亮起，框立刻出現；紙本、黑板的 answer 格同樣多了框（圈）；動態效果關閉時沒有 300ms 顏色漸變。
- 其他講解步驟、練習步驟：沒有依序亮起；紙本、黑板的 answer 格同樣多了框（圈）。

**資料形狀：**
- `ShowStep.beats?: readonly StepMarks[]`。完整畫面 = `beats.reduce(mergeMarks, marks)`。
- `mergeMarks` 接起 `links`、`supposed`、`refuted`，其餘不變。
- `StepCellView.joining?: boolean`，只有課程盤面會設。
- `Cell` 在 `hint.joining` 且動態效果允許時輸出 `data-step-joining`；`hint` 存在且動態效果允許時才帶 `transition-colors duration-300`。
- 動畫名稱：`<style>-step-join-…`，包含 `<style>-step-join-hold`。

**驗收：**
- 內容測試：17 個步驟都有 `beats`；每步完整畫面的 `lessonCellViews` 與連線，跟改動前的標示算出來的相同（把改動前的標示寫進測試當固定值）；`verifyLessonStep` 用完整畫面驗證，刪除仍由解題器檢查。
- `useLessonBeats` 的測試（假計時器）：進入時 0 拍，每 700ms 加一拍，停在最後一拍；換步停止；重播從 0 開始；動態效果關閉時順序與時間相同。
- `lessonCellView` 的測試：`joining` 只標在這一拍新加入的格子。
- `Cell` 的測試：動態效果允許時 hint 格子有 `transition-colors`，關閉時沒有。
- 課程畫面測試：有 `beats` 的步驟顯示 `lesson-replay`，沒有的不顯示；切換語言時重播鈕的名稱跟著換。
- `styleCoverage.test.ts` 的 `REQUIRED_SELECTORS` 每種風格都有 `[data-step-joining]` 的規則，紙本有 answer 格帶候選數時的 ::after 框、黑板有 answer 格的 ::after 圈；`reducedMotion.test.ts` 涵蓋 `[data-step-joining]`。
- 9 種風格、動態效果開關各看一次：效果與收尾跟上表一致，完整畫面跟改動前相同（紙本、黑板多框）；紙本、黑板（兩種模式）在提示模式、解題演示、遊戲回顧各看一次框（圈）。

**範圍：**
- 在內：上表的步驟、播放與重播、`data-step-joining` 與 9 種風格的效果與框的時機、紙本與黑板 answer 格的框（圈）、動態效果關閉時拿掉 hint 格子的顏色漸變、設計稿。
- 不在內：練習與提示的依序亮起、遊戲頁與解題演示的依序亮起、連線的各風格效果、文案改寫、紙本沒有候選數的 answer 格。

## Risks / Trade-offs

- [700ms 不合實際閱讀速度] → 在測試站上照實際閱讀調，調整後的值記進「播放」一節；效果最長 650ms，間隔調短到 650ms 以下時要一起縮短效果。
- [分拍寫錯，完整畫面跟原本不同] → 內容測試把改動前的標示寫成固定值，逐步比對完整畫面。
- [`mergeMarks` 改成接起連線，影響提示] → 提示的標示目前沒有連線、假設或推翻的格子；以現有測試與新加的 `mergeMarks` 測試確認。
- [亮起效果的 `animationend` 誤結算數字的出現] → 動畫名稱用 `<style>-step-join-…`，`BoardCell` 略過這個名稱，並加測試。
- [重播鈕讓講解文字換行變多] → 在 320 寬、兩種語言、9 種風格下檢查。
- [紙本、黑板的框（圈）改了提示模式、解題演示、遊戲回顧的樣子] → owner 已知並同意（answer 是共用標示）；驗收時在三個盤面各看一次。
- [靠格子邊緣的候選數小圈貼到框（圈）] → 框（圈）在候選數下方，設計板已確認不蓋掉；驗收時在 X-Wing 情況一的左緣候選數 4 上看。
- [延後出框用 transition 時，同一格的其他 transition 被覆寫] → 只覆寫 `[data-step-joining]` 格子的 transition，列出全部顏色屬性維持 300ms；以 9 種風格動態效果開時的目視確認。
- [`@property` 不支援的舊引擎] → 遮罩角度停在初值 360deg，圓相與粉筆圈直接整個出現。

## Migration Plan

純前端，沒有存檔或設定的資料變動，不需要遷移。回退時移除 `beats` 即回到現在的完整畫面；紙本、黑板的框（圈）與顏色漸變的改動各自在 skin.css 與 `Cell` 裡，可以分開回退。

## Open Questions

- 拍的間隔最後是多少：先 700ms，測試站上調。

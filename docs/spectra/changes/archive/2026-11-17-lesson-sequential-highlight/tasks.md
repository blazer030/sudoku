## 1. 設計稿

- [x] 1.1 完成「各風格的亮起效果由 owner 從設計稿挑」的設計稿：
  - 在 `feature/style-research` 分支（worktree `.worktrees/style-research`）的數獨風格研究畫布加一塊即時的設計板。
  - 每種風格至少兩個候選效果，用 X-Wing `caseOne` 的盤面照「標示分拍」實際播放（間隔 700ms），有重播鈕和動態效果開關。
  - 發布到畫布 artifact 72nsZrRhPbd5nfnKt8UnWE，把連結給 owner。
  - 驗證：畫布上 9 種風格都能播放、重播，動態效果關閉時照順序直接換樣子。
- [x] 1.2 [after: 1.1] 記下 owner 挑定的效果：每種風格的效果名稱、時長、做法寫進 design.md「各風格的亮起效果由 owner 從設計稿挑」一節。驗證：9 種風格都有記錄，且每個時長都不超過一拍的間隔。

## 2. 模型與驗證

- [x] 2.1 依「標示分拍：基本標示加上依序疊上的幾拍」讓 `mergeMarks` 也接起 `links`、`supposed`、`refuted`：
  - 在 `src/__tests__/presentation/pages/lessons/lessonCellView.test.ts` 先寫測試，兩份標示各有連線、假設或推翻的格子時，結果包含兩份的全部（新測試先失敗）。
  - 改完後，提示模式、課程的現有測試全綠，證明提示的畫面不變。
- [x] 2.2 [after: 2.1] 完成 Beats are verified against the full marks 的固定值：
  - 在 `src/__tests__/domain/lessons/content/lessonContent.test.ts` 把 17 個步驟目前的 `marks` 寫成固定值。
  - 測試：每步完整畫面（`marks` 疊上所有 `beats`）的 `lessonCellViews` 與連線，跟固定值算出來的相同。
  - 測試：17 個步驟每一步都要有 `beats`。這條在第 3 組完成前會失敗，先以 `it.todo` 佔位，第 3 組完成時改成正式測試。
  - 驗證：完整畫面的比對現在就通過（還沒有 `beats` 時，完整畫面就是 `marks`）。
- [x] 2.3 [after: 2.2] 在 `src/domain/lessons/Lesson.ts` 為 `ShowStep` 加 `beats?: readonly StepMarks[]`，並讓 `verifyLessonStep` 用完整畫面驗證刪除、答案與假設。
  - 先在 `src/__tests__/domain/lessons/verifyLesson.test.ts` 寫一個步驟，只有某一拍帶了答案以外的數字，確認它被回報（新測試先失敗）。
  - 驗證：全部內容測試綠。

## 3. 內容分拍

- [x] 3.1 [after: 2.3] 照文字順序為中等組的步驟加上 `beats`（Arguments light up in the order the text tells them）：顯性三數組 `threeCells`、隱性三數組 `remove`。
  - 先對照兩種語言的文案排出每拍。
  - 驗證：2.2 的完整畫面比對通過。
- [x] 3.2 [after: 2.3] 照文字順序為困難組的魚與翼加上 `beats`：X-Wing 與 Swordfish 的 `caseOne`／`caseTwo`、XY-Wing 的 `ends`／`caseOne`／`caseTwo`、W-Wing 的 `caseOne`／`caseTwo`、XYZ-Wing 的 `ends`。
  - 每拍只寫文字在那一刻講到的格子與連線。
  - 驗證：2.2 的完整畫面比對通過。
- [x] 3.3 [after: 2.3] 照文字順序為鏈加上 `beats`：X 鏈的 `ends`，XY 鏈的 `cells`／`start`／`middle`／`ends`。連線隨它兩端的格子出現。
  - 完成 3.1 到 3.3 後，把 2.2 的「17 步都要有 `beats`」從 `it.todo` 改成正式測試。
  - 驗證：全部內容測試綠。

## 4. 播放

- [x] 4.1 [after: 2.3] 依「播放：進到這步自動播一次，停在完整畫面」新增 `src/presentation/pages/lessons/useLessonBeats.ts`：
  - 進到有 `beats` 的步驟顯示 0 拍，每 700ms 加一拍，停在最後一拍。
  - 換步就停止計時，回到這步從頭播。
  - `replay()` 回到 0 拍再播；沒有 `beats` 的步驟永遠是完整畫面。
  - 依「動態效果關閉時照順序出現」，動態效果關閉時順序與時間相同。
  - 驗證：先在 `src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts` 用假計時器寫以上每一點（新測試先失敗）。
- [x] 4.2 [after: 4.1] `useLessonSession` 的 `marks` 改成「基本標示疊上已顯示的拍」，並讓 `lessonCellViews` 對這一拍標示有變的格子設 `joining`。
  - 驗證：先在 `lessonCellView.test.ts` 寫測試，`joining` 只出現在這一拍新加入的格子；`useLessonSession.test.ts` 加測試，進入 X-Wing `caseOne` 時先是基本標示、700ms 後多一格亮起（新測試先失敗）。
- [x] 4.3 [after: 4.2] 依「亮起效果的掛點：`data-step-joining`」讓 `Cell` 在 `hint.joining` 且 `useMotionAllowed()` 為真時輸出 `data-step-joining`，並讓 `BoardCell` 略過 `*-step-join-*` 動畫的 `animationend`。
  - 驗證：先寫 `Cell` 的測試，動態效果開關各一個；`BoardCell` 的測試，`<style>-step-join-…` 的 `animationend` 不結算數字的出現（新測試先失敗）。
- [x] 4.4 [after: 4.3] 依「動態效果關閉時拿掉格子的顏色漸變」完成 Step cells change colour at once with motion off：讓 `Cell` 只在有 `hint` 且 `useMotionAllowed()` 為真時帶 `transition-colors duration-300`；遊戲提示模式、解題演示、遊戲回顧的 hint 盤面跟著一樣。
  - 驗證：先在 `Cell` 的測試寫兩個案例：動態效果關閉時 hint 格子沒有 `transition-colors`，允許時有（新測試先失敗）；全部測試綠。

## 5. 重播鈕

- [x] 5.1 [after: 4.1] 依「重播鈕放在階段標籤旁」在 `LessonPanel` 為有 `beats` 的講解步驟加 `RotateCcw` 重播鈕（`data-testid="lesson-replay"`），按下呼叫 `replay()`；`src/presentation/i18n/messages/lessons/en.ts`、`zh-Hant.ts` 加它的無障礙名稱。
  - 驗證：先在 `src/__tests__/presentation/pages/lessons/LessonScreen.test.ts` 寫三個測試：有 `beats` 的步驟顯示重播鈕，沒有的不顯示；按下回到基本標示；切換語言名稱跟著換（新測試先失敗）。

## 6. 各風格的亮起效果

- [x] 6.1 [after: 1.2, 4.3, 6.2] 完成 Each style lights the joining cells its own way 與 A joining cell's frame lands with its effect：
  - 照 design.md「各風格的亮起效果由 owner 從設計稿挑」的表（9 種風格都用 A）與「Design Source」的數值，在 9 種風格的 `src/style/styles/<id>/skin.css` 為 `[data-step-joining]` 寫效果，動畫名稱用 `<style>-step-join-…`；水墨、黑板的錐形遮罩角度用 `@property` 註冊。
  - 依「框的出現時機：效果本身是框就直接收成框，其他等效果結束」：極簡、實體方塊、賽博龐克、極光用延後的 box-shadow transition；紙本、藍圖給框的 ::after 一段 `<style>-step-join-hold`；8-bit、水墨、黑板由效果直接畫框。
  - 在 `src/style/index.css` 的減少動態區塊涵蓋它。
  - `src/__tests__/style/styleCoverage.test.ts` 的 `REQUIRED_SELECTORS` 加 `[data-step-joining]`，`reducedMotion.test.ts` 涵蓋它。
  - 驗證：兩個測試先失敗再轉綠；在開發版的 X-Wing `caseOne`，9 種風格各看一次框出現的時機跟 design.md 的表一致（極簡收到邊緣時框接手、沒有空白）。
- [x] 6.2 [after: 1.2] 依「紙本與黑板的亮起格加框」完成 Paper and chalkboard frame the answer cell：
  - 紙本：`src/style/styles/paper/skin.css` 把 answer 格有標出候選數時關掉的 ::after 換成鉛筆方框（遮罩 SVG、`animation: none`、z-index −1），沒有候選數的 answer 格維持整格的鉛筆圈。
  - 黑板：`src/style/styles/chalkboard/skin.css` 的 answer 格設 isolation，::after 畫歪橢圓粉筆圈（z-index −1，在候選數與它的粉筆圈下方），黑板、白板兩種模式都用主題色。
  - `REQUIRED_SELECTORS` 加紙本與黑板 answer 格的 ::after 規則。
  - 驗證：`styleCoverage.test.ts` 先失敗再轉綠；在開發版的課程、遊戲提示模式、解題演示、遊戲回顧各看一次紙本與黑板（兩種模式）的框（圈），候選數與小圈沒有被蓋到。

## 7. 驗收

- [x] 7.1 [after: 3.3, 4.4, 5.1, 6.1, 6.2] 依「重播鈕放在階段標籤旁」在 360×640 與 320 寬、兩種語言、9 種風格下走過 17 個步驟，動態效果開、關各一次。驗證：講解文字不因重播鈕而要捲動；完整畫面跟改動前相同，只有紙本、黑板的 answer 格多了框（圈）；動態效果關閉時沒有亮起效果與顏色漸變。

> 變更紀錄（2026-11-14，owner 選定設計稿 D）：
> - 原 7.2「部署到 NAS 測試站，照實際閱讀速度調拍的間隔」取消，沒有完成：改成點一下前進後已沒有間隔可調，由 11.3 的 owner 試用取代。
> - 已完成的 4.1（每 700ms 自動加一拍）被「點一下前進一拍」取代，由 9.1 改寫。
> - 已完成的 2.3、3.1–3.3 的 `beats` 形狀（只有標示）由 8.2 擴充成每拍有短句與箭頭指的格子；分拍的內容本身沿用。
> - 已完成的 5.1 重播鈕沿用，改成回到第 1 拍（9.2）。

## 8. 每拍的短句與資料

- [x] 8.1 依「每拍的短句」寫出 17 步每一拍的短句，中英文都要：設計稿已有 X-Wing `caseOne`、XY 鏈 `cells`、隱性三數組 `remove`，其餘 14 步照各步現有的 `beats` 與現行整句的意思寫，每句單獨讀也通順，照 CLAUDE.md 的中文規則。驗證：短句表寫進 design.md「每拍的短句」一節，每句在 320 寬對話框（205px）的長度不超過設計稿裡最長的那句。owner 2026-11-14 授權短句由實作決定、在 11.3 驗收時一起看，不必先確認。
- [x] 8.2 [after: 8.1] 依「標示分拍：基本標示加上依序疊上的幾拍，每拍一句、指著一格」把 `ShowStep.beats` 改成 `readonly LessonBeat[]`（`marks`、`textKey`、`points`），17 步的內容搬過去，`fullMarks` 與 `useLessonSession` 跟著改，每拍的短句加進 `src/presentation/i18n/messages/lessons/en.ts`、`zh-Hant.ts`；整句的 `textKey` 先保留（11.1 再拿掉）。
  - 先在 `lessonContent.test.ts` 寫測試：每拍的 `textKey` 兩種語言都有；每拍的 `points` 是這一拍改了樣子的格子之一（新測試先失敗）。
  - 驗證：`marksBeforeBeats.ts` 的完整畫面比對、`verifyLessonStep`、全部測試綠。

## 9. 點一下前進

- [x] 9.1 [after: 8.2] 依「點一下前進一拍」改寫 `src/presentation/pages/lessons/useLessonBeats.ts`：進入是第 1 拍、`forward`、`back`、`replay`、總拍數、這一拍是否往前走來的；拿掉計時器與 `BEAT_MS`，`styleCoverage.test.ts` 的效果上限改用測試裡自己的 700ms 常數。
  - 先改 `useLessonBeats.test.ts`：進入第 1 拍、前進到最後一拍為止、後退到第 1 拍為止、重播回第 1 拍、沒有計時器（假計時器跑 5000ms 也不前進）、練習步驟沒有拍（新測試先失敗）。
  - 驗證：全部測試綠。
- [x] 9.2 [after: 9.1] 完成 Arguments light up a beat at a time, each told beside its cell 的前進與後退：`useLessonSession` 的 `next`／`previous` 先走拍再換步：最後一拍前進換到下一步的第 1 拍；第 1 拍後退回上一步（有拍就停在最後一拍）；`goTo` 進到第 1 拍；重播鈕回第 1 拍；`joining` 只在往前走來的那一拍標出。
  - 先在 `useLessonSession.test.ts` 寫 spec「moving through X-Wing's caseOne」表的每一列，與「Going back shows the beat without its effect」；`LessonScreen.test.ts` 寫按面板「下一步」與導覽左右箭頭的行為（新測試先失敗）。
  - 驗證：全部測試綠。

## 10. 對話框與說明欄

- [x] 10.1 [after: 8.2] 依「對話框的位置：6 種，水平看欄、垂直看哪邊擋得少」在 `src/presentation/pages/lessons/` 新增算位置的純函式：輸入格子、格線與盤面外框的矩形、容器相對視窗的位置、視窗寬、對話框寬高、這一拍的標示與連線；輸出水平對齊、上下、左上角與箭頭在對話框上的位置；對話框寬為格線寬 × 72.7%、最多 255px。
  - 先寫單元測試：spec「where the bubble goes by column」表的每一列（390 寬）、320 寬的第 1、9 欄、上下只挑放得進的一側、擋得少的一側、一樣多放上方、都放不進挑超出少的（新測試先失敗）。
  - 驗證：單元測試綠。
- [x] 10.2 [after: 9.2, 10.1] 依「對話框指著格子」與「對話框畫在盤面裁切層之外」新增課程的對話框元件，對話框層掛在 `LessonScreen` 的根元素上、蓋在盤面上（設計稿建議包在 `BoardFrame` 外的容器，見「對話框畫在盤面裁切層之外」的實作說明）：顯示這一拍的短句與「n/總數」，點對話框或點盤面前進，`aria-live="polite"`，用格子的 `getBoundingClientRect` 與 `ResizeObserver` 定位（換拍、換語言、換風格、字型載入時重算），進場動畫 `lesson-coach-in` 只在動態效果允許時，掛 `data-skin~="coach"`，箭頭的形狀照各風格（`Record<StyleId, …>`：平滑、階梯、雙線）。
  - 先在 `LessonScreen.test.ts` 寫測試：有拍的步驟出現對話框與短句、計數；點對話框與點盤面都前進；沒有拍的步驟與練習步驟沒有對話框；切換語言短句跟著換（新測試先失敗）。
  - 驗證：全部測試綠；在開發版的 X-Wing `caseOne` 看到對話框指著第 1 列第 3 欄。
- [x] 10.3 [after: 9.2] 完成 The panel keeps the sentences told so far：依「對話框指著格子，說明欄一句一句長出來」的說明欄兩條（螢幕夠高、螢幕矮）改 `LessonPanel` 的講解：高度 720px 以上顯示到這一拍為止的句子、現在這句標色、前面變淡；不到 720px 只放講過的句子，第 1 拍顯示提示（新的兩種語言文案）；段落由下往上長；有拍的步驟說明欄不報讀。
  - 先在 `LessonScreen.test.ts` 寫 spec「The panel keeps the sentences told so far」的三個情境（新測試先失敗）。
  - 驗證：全部測試綠。
- [x] 10.4 [after: 10.2] 完成 The lesson bubble stands beside its cell in each style's own hand：依「對話框與箭頭是同一條外框，照各風格的卡片語彙」與「Design Source」的表，在 9 種風格的 `src/style/styles/<id>/skin.css` 寫對話框與箭頭的樣式，寫死的顏色改成色票；`styleCoverage.test.ts` 的 `REQUIRED_SELECTORS` 每種風格加對話框的規則；`reducedMotion.test.ts` 涵蓋 `lesson-coach-in`。
  - 驗證：兩個測試先失敗再轉綠；寫死顏色的檢查通過；在開發版用無頭瀏覽器截 9 種風格（各自的模式）、390 × 844 與 320 × 568、箭頭朝上朝下、靠左置中靠右，放大比對設計稿 D：外框連成一條、圓角完整、賽博龐克的切角與裁切都在。

## 11. 收尾與驗收

- [x] 11.1 [after: 10.3, 10.4] 拿掉有拍的步驟的整句：`ShowStep` 分成沒有拍（有 `textKey`）與有拍（有 `beats`、沒有 `textKey`）兩種，17 句整句的文案從兩種語言移除。驗證：`vue-tsc` 通過；`lessonContent.test.ts` 的文案檢查涵蓋每拍短句、不再要求整句；全部測試綠。
- [x] 11.2 [after: 11.1] 驗收掃描：9 種風格（各自的模式）× 中英文 × 390 × 844 與 320 × 568，走過 17 步每一拍，量：對話框離螢幕左右至少 12px、箭頭尖端對準格子中心、上下在盤面外框內、不蓋那一格；盤面、格線、說明欄的位置跟包容器之前一樣；動態效果關閉時沒有效果與進場動畫；用本機的 Chromium、WebKit、Firefox 各跑一次。驗證：掃描腳本回報零個違反，WebKit 與 Firefox 的截圖看過。
- [x] 11.3 [after: 13.8] 部署到 NAS 測試站給 owner 試用：點著走、對話框、說明欄、9 種風格，以及第一版「實作時的調整（2026-11-13）」留下的重播鈕位置與 pattern 格的收尾。驗證：owner 試過後確認。

> 變更紀錄（2026-11-15，owner 試用 D 後）：要所有課程重新檢視能用對話框的地方，並在這次完成；11.3 改成等 12.4 之後再部署試用。

## 12. 第二輪：所有課程重新檢視

- [x] 12.1 依「第二輪：所有課程重新檢視」的「只有一拍的步驟」：只有一拍時對話框不顯示計數、沒有重播鈕。先在 `LessonScreen.test.ts` 寫測試（新測試先失敗）。驗證：全部測試綠。
- [x] 12.2 [after: 12.1] 依同一節的「接著講的一拍」放寬內容測試：步驟至少一拍；不加標示與連線的那一拍指著上一拍的格子；讀標示的內容測試改讀完整畫面（`fullMarks`），比對兩步相同改成比對盤面與連線。驗證：既有 17 步照樣通過。
- [x] 12.3 [after: 12.2] 依同一節的挑選標準與短句表，把隱藏唯一數、區塊摒除、數對、數組、X-Wing、Swordfish、XY-Wing、W-Wing、XYZ-Wing、X 鏈、XY 鏈的 51 步改成分拍，中英文短句寫進 `content*.ts`，整句移除；51 步改動前的完整畫面由產生器寫進 `marksBeforeBeats.ts`；`npm run generate:fonts` 重切字型。驗證：內容測試逐步比對完整畫面、`verifyLessonStep`、全部測試、`vue-tsc`、lint 都通過。
- [x] 12.4 [after: 12.3] 驗收掃描擴充到 68 步每一拍（11.2 的同一支腳本，加上隱藏唯一數、區塊摒除與數對五課），在 Chromium、WebKit、Firefox 各跑一次。驗證：三種引擎都零個違反（字型載入的過渡照 11.2 的做法等 1.5 秒重量）。

> 變更紀錄（2026-11-15，owner 在設計畫布定案隱藏唯一數第 6 版）：加上第 13 組；11.3 改成等 13.6 之後再部署試用。

## 13. 第三輪：隱藏唯一數逐步設計

- [x] 13.1 依「第三輪：隱藏唯一數逐步設計」的「框」與範圍：`StepMarks.framed`（後給的取代先給的，不累加）、`LessonBeat.range`（有給時從這一拍起取代範圍）、`stepMarks.ts` 的 `addBeat` 讓 `fullMarks` 與 `useLessonSession` 共用；`lessonCellViews` 在標示有 `framed` 時不標 `joining`。先在 `stepMarks` 與 `lessonCellView` 的測試寫：框取代不累加、一拍換掉範圍與清空範圍、有框時沒有格子 `joining`（新測試先失敗）。驗證：全部測試綠。
- [x] 13.2 [after: 13.1] 依同一節的「點擊提示」：`StepMarks.tapHere`；課程盤面的框圖層（每段相連格子一個 `data-skin~="step-frame"` 元素，量格子位置；這一拍往前走來且動態效果允許時帶 `data-step-joining`）與同心圓圖層（`data-skin~="tap-ripple"`，點了那格或答對就消失，減少動態時照樣播）。先在 `LessonScreen.test.ts` 寫：框的個數與位置、往前走來才帶 `data-step-joining`、後退沒有、同心圓出現與消失（新測試先失敗）。驗證：全部測試綠。
- [x] 13.3 [after: 13.1] 依同一節的兩張表改隱藏唯一數（17 步）與填數字與筆記（8 步）的內容與中英文短句，拿掉不用的文案；`marksBeforeBeats.ts` 拿掉隱藏唯一數；內容測試加上「有框的拍指著框裡的格子」；`npm run generate:fonts`。驗證：內容測試、`verifyLessonStep`、全部測試、`vue-tsc`、lint 通過。
- [x] 13.4 [after: 13.2] 九種風格的框與框上的亮起效果（`<style>-step-frame-…`，掛在框自己的 `data-frame-joining` 上，免得格子的 `data-step-joining` 規則也套到框；不超過一拍，減少動態時停）、點擊提示的共用樣式；`styleCoverage.test.ts` 與 `reducedMotion.test.ts` 跟著擴充（同心圓是例外）。驗證：兩個測試先失敗再轉綠；九種風格截圖放在新的驗收成品上給 owner 看。
- [x] 13.5 [after: 13.3, 13.4] 驗收掃描：隱藏唯一數與填數字與筆記的每一拍，9 種風格 × 中英文 × 390 × 844 與 320 × 568，在 Chromium、WebKit、Firefox 各跑一次，對話框照 11.2 的標準零違反。
- [x] 13.6 [after: 13.5] `UNRELEASED_CHANGES` 確認已有的「技巧教學內容優化」涵蓋；更新設計畫布的說明，標明已實作。

> 變更紀錄（2026-11-16，`/spectra-verify` 與 `/spectra-review` 之後）：加上 13.7，11.3 改成等 13.7 之後再試用。自己有框的格子不再畫兩層框已由 `a1143b22` 處理，spec 與 design.md 已一起更新。

- [x] 13.7 [after: 13.6] 修 verify 與 review 找到的問題：有分拍、下一步是練習的講解步驟，最後一拍才顯示「換你試試」；按對話框前進時，鍵盤焦點交給下一拍的對話框，拍講完交給「下一步」；內容測試照 spec 檢查隱藏唯一數 17 步的順序、框的對照表、`firstRow` 第 1 拍與 `supposeFollows` 換範圍，以及填數字與筆記 8 步的順序；`styleCoverage.test.ts` 的 700ms 上限也檢查框的 `<style>-step-frame-…`；九種風格的「Reduced motion」註解搬回它的 `@media` 區塊上方；proposal 的步數改成 69。驗證：新測試先失敗再轉綠（框效果的上限以暫時拉長極簡的框確認會失敗）；全部測試、`vue-tsc`、lint 通過。

> 變更紀錄（2026-11-16，owner 在 NAS 試用）：說明欄的漸層在 WebKit 留在放得下的文字上，已由 `87eb9765` 修正（共用的說明欄，遊戲提示與解題演示也受惠）；矮螢幕說明欄改成跟高螢幕一樣，加上 13.8，11.3 改成等 13.8 之後再試用。

- [x] 13.8 [after: 13.7] 依「說明欄在矮螢幕不再另做（2026-11-16）」：矮螢幕的說明欄跟高螢幕一樣顯示到這一拍為止的句子、現在這句標色，放不下就捲動；拿掉「講過的句子會留在這裡」的提示句（兩種語言）、`toldHint` 與 `useShortWindow`。先改 `LessonScreen.test.ts` 的矮螢幕測試（新測試先失敗）。驗證：全部測試、`vue-tsc`、lint 通過；在 Chromium 與 WebKit 的 320 × 568 走過分拍步驟，現在這句看得到、說明欄可捲、漸層只在真的放不下時出現。

## Summary

Swordfish 與 Jellyfish 照 owner 在設計畫布定案的排法重排：講解八步全部分拍（共二十五拍），每拍框住它在講的地方、先講結論再講名字，加上反例和「從欄找」；自己找的練習換成從欄找的新盤面。整課是 13 步。

## Motivation

X-Wing 重排完了（lesson-frames-x-wing，2026-12-23 封存），owner 說「開始畫」下一課。Swordfish 與 Jellyfish 現在的講解沒有框；三列和三欄分成兩步，連線有實線有虛線，課裡沒有說差別；沒有講怎麼找，也沒有反例；沒有說從欄也能找，也沒有說一條線可以有兩個或三個位置；Jellyfish 一次把八格都標出來。owner 看過 `Fish.dc.html`（畫布「課程逐步分解」，https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1）第 2 版後說「定案，題目也改」。

## Proposed Solution

- 講解八步，前六步用原來的 Swordfish 例題盤面，後兩步用原來的 Jellyfish 例題盤面：
  - 第 1 步 `threeRows` 四拍：第 1、3、6 列的 9 各剩兩個位置 → 三列合起來只落在三欄，畫出六條虛線。
  - 第 2 步 `caseOne`、第 3 步 `caseTwo` 各三拍：兩種假設，一拍只框一格，不畫連線。
  - 第 4 步 `remove` 三拍：兩種情況都占滿這三欄 → 第 2 列第 8 欄刪去 9 → 三列剛好占滿三欄，這就是 Swordfish。
  - 第 5 步 `findIt` 兩拍（新增）：找三列，位置合起來剛好三欄 → 換一列就散在五欄，不能刪（反例）。
  - 第 6 步 `columns` 四拍（新增）：第 2、5、7 欄合起來只有三列，其中一欄只有兩個位置也可以；從欄找就刪那三列的其他格，刪掉的是同一個 9。
  - 第 7 步 `fourRows` 三拍：四列的 6 合起來只落在四欄，畫出八條虛線。
  - 第 8 步 `jellyfishRemove` 三拍：占滿四欄 → 三個 6 一起刪去 → 四條線的叫 Jellyfish，道理都一樣。
- 練習（第 9 到 12 步）：
  - 第 9 步框第 3、6、9 列；第 10 步框第 2、3、6 欄，拿掉連線；盤面、句子、提示照舊。
  - 第 11、12 步換新盤面，改成從欄找：第 1、4、9 欄的 2 合起來只落在第 4、6、9 列。第 11 步的題目不指明哪三欄，不框；第 12 步框第 4、6、9 列。提示先說欄，再說列。
  - 都不放點擊提示。
- 第 11 步的題目是「這次從欄找：有三欄的 2，合起來只落在三列。點出這六格。」，取代畫布上的句子（owner 2026-12-23 一起定案）。
- 第 13 步完成，總結改成用「三條線、另外三條線」說。
- 玩家看得到：這一課的講解、練習和句子會變。歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」那一行下，不加新行。
- 視覺風格：不新增任何風格樣式，和風格無關。「係」「叉」不在霞鶩文楷和 Cubic 11 的字集裡，要重新產生字型檔，讓用到這些字型的風格顯示同一種字。

## Non-Goals (optional)

- 其他困難組的課（之後各自開 change）。
- 框、對話框、連線、底部列、亮起效果的外觀或動畫；對話框的擺放規則。
- 兩個例題盤面、跟著做的練習盤面與它的句子。
- 課程畫面的程式與標示疊加的規則。
- 遊戲裡 Swordfish、Jellyfish 的提示說明。
- 不 push；實作完部署 NAS 測試站給 owner 試用。

## Alternatives Considered (optional)

- 自己找的練習沿用原來的盤面，只把題目改成從欄找：不選。那個盤面上 4 只剩六條線未定，三欄排得成，剩下的三列也一定排得成；玩家從列找到的也對，卻會被說錯。新盤面上 2 還有七條線未定，只有一組 Swordfish。
- Jellyfish 也走一遍假設：不選。道理和 Swordfish 一樣，再走一遍八格太長；用「道理都一樣」收尾。
- 為了英文把對話框移開被蓋到的框：不選。要改擺放規則，中文沒有這個問題，玩家也可以隱藏對話框；owner 看過量測後定案。
- 練習也畫連線：不選。連線會把答案的形狀先畫出來。

## Impact

- Affected specs: `technique-lessons`（修改「Arguments light up a beat at a time, each told beside its cell」、「Counter-examples and search tips」與「Beats are verified against the full marks」；新增「Swordfish and Jellyfish is told as the owner laid it out」）
- Affected code:
  - Modified:
    - src/domain/lessons/content/hard.ts
    - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
    - src/presentation/i18n/messages/lessons/contentHardEn.ts
    - src/assets/fonts/lxgw-wenkai-tc-characters.txt
    - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
    - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
    - src/assets/fonts/cubic-11-characters.txt
    - src/assets/fonts/cubic-11.woff2
    - src/assets/fonts/noto-sans-tc.woff2
    - src/assets/fonts/noto-serif-tc.woff2
    - src/__tests__/domain/lessons/content/lessonContent.test.ts
    - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
    - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
    - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - New: （無）
  - Removed: （無）

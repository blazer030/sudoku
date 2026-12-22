## Summary

隱性數對照 owner 在設計畫布定案的排法重排：講解從五步改成三步九拍（每拍框住它在講的地方、先講結論再講名字、加一步反例），四個練習加框，兩個找數對的題目前各加一句，整課從 10 步變 8 步。

## Motivation

顯性數對照畫布重排並由 owner 試用通過後（2026-12-22 封存），下一課是隱性數對。它現在的講解沒有框，「先找 2」「再找 9」「只有這兩格」分成三步，翻頁時前一句就不見了；沒有講什麼情況不是數對；「欄」和「宮」第一次出現就是在練習題裡，前面沒有交代。owner 2026-12-23 在設計畫布「課程逐步分解」（https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1）看過 `HiddenPair.dc.html`，對第 1 版的四項建議「全部採用」，看過第 2 版後說「開change並實作吧」。

## Proposed Solution

- 講解改成三步、九拍，例題盤面不換：
  - 第 1 步 `lookAtDigit` 三拍：第 9 列的 2 只在第 6、8 欄（只亮 2）→ 9 也只在第 6、8 欄（只亮 9）→ 所以這兩格一格是 2、一格是 9（兩格標成圖樣）。三拍都框這兩格。
  - 第 2 步 `taken` 四拍：這兩格放不下別的數字 → 第 9 列第 8 欄刪去 4（只框那格）→ 這次刪的是數對自己格子裡的候選數 → 「所以叫隱性數對」。先講完結論再講名字。
  - 第 3 步 `notSame` 兩拍（反例，新增）：1 在第 3、7 欄（只亮 1）→ 8 在第 2、3 欄（只亮 8），不是同樣兩格，就不是數對。
- 四個練習（第 4 到 7 步）加框：第 7 欄、數對兩格、第 3 宮、第 3 宮。都要先推理才知道點哪一格，所以不放點擊提示。盤面、答錯、提示、答對的句子照舊。
- 第 4 步題目前加「欄裡也找得到隱性數對。」，第 6 步題目前加「宮裡也一樣。」。
- 第 8 步完成，重點句照舊。
- 玩家看得到：隱性數對的講解和兩個題目會變。歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」那一行下，不加新行。
- 視覺風格：不新增任何風格樣式，和風格無關。框、對話框、亮起效果、底部列都沿用九種風格現有的課程畫法。

## Non-Goals (optional)

- 其他還沒在畫布定案的課（三數組以後各自開 change）。
- 框、對話框、底部列、亮起效果的外觀或動畫；對話框的擺放規則。
- 練習的盤面、提示、點對點錯的句子。
- 課程畫面的程式與標示疊加的規則（只補說明與測試，行為不變）。
- 不 push；實作完部署 NAS 測試站給 owner 試用。

## Alternatives Considered (optional)

- 像顯性數對那樣加一步「欄和宮也算」的示範：不選。講解盤面上欄、宮裡的例子，兩格都只有那兩個數字，其實是顯性數對，沒有東西可刪，會和「藏在別的候選數之間」矛盾。owner 選了在題目前各加一句。
- 自己找的刪候選數那一步只框數對兩格：不選。對話框會蓋住第 3 宮下面兩列，玩家沒辦法再確認 3 和 7 只在這兩格。

## Impact

- Affected specs: `technique-lessons`（修改「Arguments light up a beat at a time, each told beside its cell」的分拍名單與 owner 重排過的課；新增「Hidden Pair is told as the owner laid it out」）
- Affected code:
  - Modified:
    - src/domain/lessons/content/medium.ts
    - src/domain/lessons/Lesson.ts
    - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
    - src/presentation/i18n/messages/lessons/contentMediumEn.ts
    - src/__tests__/domain/lessons/content/lessonContent.test.ts
    - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
    - src/__tests__/domain/lessons/stepMarks.test.ts
  - New: （無）
  - Removed: （無）

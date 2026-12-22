## Summary

顯性三數組與四數組照 owner 在設計畫布定案的排法重排：講解從六步改成四步十三拍（每拍框住它在講的地方、先講結論再講名字、加一步反例），四個練習加框，兩個找三數組的題目前各加一句，整課從 11 步變 9 步。

## Motivation

隱性數對照畫布重排並由 owner 試用通過後（2026-12-23 封存），下一課是顯性三數組與四數組。它現在的講解沒有框；「三格合起來只有 1、7、8」要翻過三拍才看得到，結論和名字擠在同一句；沒有講什麼情況不是三數組；換成四數組的盤面時沒有說；「欄」和「宮」第一次出現就是在練習題裡，前面沒有交代。owner 2026-12-23 在設計畫布「課程逐步分解」（https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1）看過 `NakedSubset.dc.html`，對第 1 版的兩句建議說「兩句都採用」，看過第 2 版後說「定案，開 change」。

## Proposed Solution

- 講解改成四步、十三拍，兩個例題盤面不換：
  - 第 1 步 `threeCells` 四拍：第 1 列有三格合起來只有三個數字（框整列）→ 第 3、4 欄兩格 → 加上第 9 欄，合起來只有 1、7、8 → 三格三個數字，一定全部用掉。
  - 第 2 步 `taken` 三拍：1、7、8 被占走，其他格不能是這三個數字 → 第 1 列第 7 欄刪去 1（只框那格）→ 「這三格叫顯性三數組」。先講完結論再講名字。
  - 第 3 步 `notThree` 兩拍（反例，新增）：第 2 列三格合起來有 1、7、8、9 四個數字，不是三數組，什麼都不能刪。
  - 第 4 步 `quad` 四拍：接著反例說四格放得下四個數字，並說換了盤面 → 四格合起來只有 6、7、8、9 → 第 4 列第 9 欄刪去 9（只框那格）→ 「這四格叫顯性四數組」。
- 四個練習（第 5 到 8 步）加框：第 1 欄、第 1 欄、第 9 宮、第 9 宮。都要先推理才知道點哪一格，所以不放點擊提示。盤面、答錯、提示、答對的句子照舊。
- 第 5 步題目前加「欄裡也找得到顯性三數組。」，第 7 步題目前加「宮裡也一樣。」。
- 第 9 步完成，重點句照舊。
- 玩家看得到：這一課的講解和兩個題目會變。歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」那一行下，不加新行。
- 視覺風格：不新增任何風格樣式，和風格無關。框、對話框、亮起效果、底部列都沿用九種風格現有的課程畫法。

## Non-Goals (optional)

- 其他還沒在畫布定案的課（隱性三數組與四數組以後各自開 change）。
- 框、對話框、底部列、亮起效果的外觀或動畫；對話框的擺放規則。
- 練習的盤面、提示、點對點錯的句子。
- 課程畫面的程式與標示疊加的規則。
- 不 push；實作完部署 NAS 測試站給 owner 試用。

## Alternatives Considered (optional)

- 替四數組加一組練習：不選。做法和三數組相同（數格子、數數字、刪其他格），兩組三數組練習已經練到這些動作；要加就得另找盤面，會超過 9 步。
- 反例改用第 1 列的另外三格（第 2、7、9 欄）：不選。第 2 步刪去 1 以後，第 2 欄和第 7 欄都只剩 6 和 9，變成一組顯性數對，會岔開話題。
- 刪候選數的練習只框三數組的三格：不選。要刪的格子不在三數組裡，答案會落在框外。

## Impact

- Affected specs: `technique-lessons`（修改「Arguments light up a beat at a time, each told beside its cell」的分拍名單與 owner 重排過的課；新增「Naked Subset is told as the owner laid it out」）
- Affected code:
  - Modified:
    - src/domain/lessons/content/medium.ts
    - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
    - src/presentation/i18n/messages/lessons/contentMediumEn.ts
    - src/__tests__/domain/lessons/content/lessonContent.test.ts
    - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - New: （無）
  - Removed: （無）

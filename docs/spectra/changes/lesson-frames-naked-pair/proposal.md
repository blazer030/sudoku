## Summary

顯性數對照 owner 在設計畫布定案的排法重排：講解從四步改成四步十拍（每拍框住它在講的地方、先講結論再講名字、加一步反例和一步「欄和宮也算」），四個練習框住題目講的欄或宮，整課從 9 步維持 9 步。

## Motivation

宮區塊摒除、行列區塊摒除照畫布重排並由 owner 試用通過後（2026-12-04 封存），下一課是顯性數對。它現在的講解沒有框，玩家得自己對照句子找格子；名字沒有在講解裡出現；只示範了「列」，「欄」和「宮」第一次出現就是在練習題裡；也沒有講什麼情況不是數對。owner 2026-12-22 在設計畫布「課程逐步分解」（https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1）的 `NakedPair.dc.html` 第 2 版定案了新排法（「加，共 9 步」「定案，開 change」）。

## Proposed Solution

- 講解改成四步、十拍，例題盤面不換：
  - 第 1 步 `lookAtRow` 三拍：看第 9 列（框整列）→ 第 9 列第 2 欄只有 5 和 6（框那格）→ 第 9 列第 8 欄也是，所以一格是 5、一格是 6（兩格各一個框）。
  - 第 2 步 `taken` 三拍：5 和 6 被占走，第 9 列其他格不能有（框整列）→ 第 9 列第 7 欄刪去 5（框那格）→ 「這兩格叫顯性數對」（兩格各一個框）。先講完結論再講名字。
  - 第 3 步 `notSame` 兩拍（反例，新增）：第 1 列第 7 欄是 5 和 7（框那格）→ 第 1 列第 9 欄是 6 和 7，不一樣就不是數對（框那格）。
  - 第 4 步 `anyHouse` 兩拍（新增）：第 4 欄的兩格都只有 1 和 7，也是數對，這次沒有要刪的（範圍第 4 欄，框那兩格）→ 第 1 宮的兩格不同列也不同欄，都只有 2 和 5（範圍第 1 宮，兩格各一個框）。
- 四個練習（第 5 到 8 步）：題目說哪一欄、宮就框它（第 8 欄、第 8 欄、第 2 宮、第 2 宮）。都要先推理才知道點哪一格，所以不放點擊提示。盤面、題目、答錯、提示、答對的句子都照舊。
- 第 9 步完成，重點句照舊。
- 句子：講解十句是新的（中文照畫布，英文照意思寫），舊的五句講解鍵移除。
- 玩家看得到：顯性數對的講解會變。歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」那一行下，不加新行。
- 視覺風格：不新增任何風格樣式，和風格無關。框、對話框、亮起效果、底部列都沿用九種風格現有的課程畫法。

## Non-Goals (optional)

- 其他還沒在畫布定案的課（隱性數對以後各自開 change）。
- 框、對話框、底部列、亮起效果的外觀或動畫；對話框放上面或下面的規則。
- 練習的盤面、題目、提示、點對點錯的句子。
- 課程資料型別和課程畫面的程式。
- 不 push；實作完部署 NAS 測試站給 owner 試用。

## Alternatives Considered (optional)

- 把例題盤面的列對調（像行列區塊摒除那樣把圖樣移到中間）：不選。設計 session 用改過的 App 實拍量過，第 9 列的六拍對話框都在上方，390×844 與 375×667、中英文都沒有蓋到任何框。
- 不加「欄和宮也算」那一步（維持 8 步）：owner 選了加。不加的話「欄」「宮」第一次出現就在練習題裡。

## Impact

- Affected specs: `technique-lessons`（修改「Arguments light up a beat at a time, each told beside its cell」的分拍名單與 owner 重排過的課；新增「Naked Pair is told as the owner laid it out」）
- Affected code:
  - Modified:
    - src/domain/lessons/content/medium.ts
    - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
    - src/presentation/i18n/messages/lessons/contentMediumEn.ts
    - src/__tests__/domain/lessons/content/lessonContent.test.ts
    - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - New: （無）
  - Removed: （無）

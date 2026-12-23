## Summary

隱性三數組與四數組照 owner 在設計畫布定案的排法重排：講解從八步改成六步（五步分拍，共十九拍，一步整句），每拍框住它在講的地方、先講結論再講名字、加上反例；四個練習加框，兩個找三數組的題目改寫或前面加一句。整課從 13 步變 11 步。

## Motivation

顯性三數組與四數組照畫布重排並由 owner 試用通過後（2026-12-23 封存），下一課是隱性三數組與四數組，也是中等組最後一課。它現在的講解沒有框；一拍標一格，沒有讓玩家看到「每個數字各出現在哪幾格」；名字在刪去之前就講了；沒有講什麼情況不是隱性三數組；「其他空格組成顯性數組」講了三步，句子長，也沒有指出兩組刪的是同樣的候選數；換成四數組的盤面時沒有說。owner 2026-12-23 在設計畫布「課程逐步分解」（https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1）看過 `HiddenSubset.dc.html` 第 2 版，對四句改短的提議說「我覺得原本的語氣比較通順」（維持第 2 版原句），接著說「定案，開Change」。

## Proposed Solution

- 講解改成六步，兩個例題盤面不換：
  - 第 1 步 `lookAtDigit` 四拍：從數字找起。第 8 列的 5 → 8 → 7 各出現在哪幾格 → 三個數字只有這三格能放。
  - 第 2 步 `taken` 四拍：三格放不下別的數字 → 第 8 列第 8 欄刪去 1 → 第 8 列第 9 欄刪去 1 → 「所以叫隱性三數組」。先講完結論再講名字。
  - 第 3 步 `complement` 五拍：剩下的三個空格 → 合起來只有 1、6、9，是顯性三數組 → 這不是巧合 → 兩組刪的是同樣的候選數 → 找到其中一組就夠，找比較小的那組。
  - 第 4 步 `newBoard` 整句：換一個盤面，看第 3 欄的 2、3、6。
  - 第 5 步 `notThree` 兩拍（反例，新增）：它們散在四格，三個數字占不滿四格，還不能刪。
  - 第 6 步 `quad` 四拍：加上 9 還是在這四格 → 四個數字占走四格 → 其他候選數都刪去 → 「這四格叫隱性四數組」。
- 四個練習（第 7 到 10 步）加框：第 6 宮、三數組的三格、第 8 欄、三數組的三格。都要先推理才知道點哪一格，所以不放點擊提示。盤面、提示、答對的句子照舊；答錯的句子只改第 9 步那一句（它說三個數字出現在同樣三格，和新的講解牴觸）。
- 第 7 步題目前加「宮裡也找得到隱性三數組。」，並把「都只出現在三格裡」改成「合起來只出現在三格」（4 和 9 其實各只有兩格）；第 9 步題目前加「欄裡也一樣。」。
- 第 11 步完成，重點句照舊。
- 玩家看得到：這一課的講解和兩個題目會變。歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」那一行下，不加新行。
- 視覺風格：不新增任何風格樣式，和風格無關。框、對話框、亮起效果、底部列都沿用九種風格現有的課程畫法。

## Non-Goals (optional)

- 其他還沒在畫布定案的課（困難組以後各自開 change）。
- 框、對話框、底部列、亮起效果的外觀或動畫；對話框的擺放規則。
- 練習的盤面、提示、點對點錯的句子（第 9 步答錯的句子除外）。
- 課程畫面的程式與標示疊加的規則。
- 不 push；實作完部署 NAS 測試站給 owner 試用。

## Alternatives Considered (optional)

- `newBoard` 併進 `notThree` 當第一拍（畫布第 1 版）：不選。分拍的對話框只能放在盤面範圍內，375×667 英文會蓋住第 4 列第 3 欄的 2 和 6，而這時正要玩家看 2、3、6。整句的講解，對話框會放到盤面下方。
- 四數組一格一拍刪去：不選。第 2 步已經一格一格示範過，再來四拍太長。
- 把四句最後一行很短的中文改短：owner 覺得原句比較通順，不改。
- 替四數組加一組練習：不選。做法和三數組相同，兩組三數組練習已經練到。

## Impact

- Affected specs: `technique-lessons`（修改「Arguments light up a beat at a time, each told beside its cell」的分拍名單與 owner 重排過的課；修改「Complementary subsets」；新增「Hidden Subset is told as the owner laid it out」）
- Affected code:
  - Modified:
    - src/domain/lessons/content/medium.ts
    - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
    - src/presentation/i18n/messages/lessons/contentMediumEn.ts
    - src/__tests__/domain/lessons/content/lessonContent.test.ts
    - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
    - src/assets/fonts/（新句子用到的字，重產字型子集與字表）
  - New: （無）
  - Removed: （無）

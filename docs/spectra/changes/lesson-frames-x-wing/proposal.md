## Summary

X-Wing 照 owner 在設計畫布定案的排法重排：講解從八步改成六步、全部分拍（共十六拍），每拍框住它在講的地方、先講結論再講名字，加上反例和「從欄找」；三個練習加框，刪候選數的練習拿掉連線。整課從 13 步變 11 步。

## Motivation

中等組的課都照畫布重排完了，owner 2026-12-23 說「接著往下」，下一課是困難組第一課 X-Wing。它現在的講解沒有框；兩列各講一步，長方形要到第三步才看得出來；連線有實線有虛線，課裡沒有說差別；名字的由來沒有講；「怎麼找」是兩步整句，沒有說第 1 列和第 2 列為什麼不行；從欄找的 X-Wing 講解裡沒有，練習卻要玩家自己找一個。owner 看過 `XWing.dc.html`（畫布「課程逐步分解」，https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1）第 1 版後說「都採用」，看過第 2 版後說「定案開change」。

## Proposed Solution

- 講解改成六步，都用原來的例題盤面：
  - 第 1 步 `twoRows` 三拍：第 1 列的 4 只剩兩個位置 → 第 7 列也是同樣兩欄 → 四格排成長方形，畫出四邊的虛線。
  - 第 2 步 `caseOne` 兩拍、第 3 步 `caseTwo` 兩拍：兩種假設，一拍只框一格，不畫連線。
  - 第 4 步 `remove` 三拍：兩種情況都占住這兩欄 → 第 9 列第 7 欄刪去 4 → 對角線像 X，所以叫 X-Wing。
  - 第 5 步 `findIt` 三拍：4 只剩兩個位置的列有三列 → 第 1、2 列排不成長方形，不能刪（反例） → 第 1、7 列才是。
  - 第 6 步 `columns` 三拍（新增）：第 1 欄和第 9 欄也排成長方形，從欄找就刪那兩列的其他格，刪掉的是同一個 4。
- 練習（第 7 到 10 步）：第 7 步框第 3、6 列，第 8 步框第 2、7 欄，第 10 步框第 5、7 列；第 9 步的題目沒有指明哪兩欄，不框。都不放點擊提示。第 8 步拿掉連線。盤面和提示的順序照舊。
- 這一課的中文「矩形」都改成「長方形」；英文照舊用 rectangle。課程清單上 X-Wing 的一行說明和 X-Wing 的提示說明也一起改（owner 2026-12-23 說「開始，矩形也改」），玩家學完課再看提示是同一個詞。
- 第 11 步完成。
- 玩家看得到：這一課的講解和句子會變。歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」那一行下，不加新行。
- 視覺風格：不新增任何風格樣式，和風格無關。「站」不在霞鶩文楷和 Cubic 11 的字集裡，要重新產生字型檔，讓用到這兩個字型的風格顯示同一種字。

## Non-Goals (optional)

- 其他困難組的課（之後各自開 change）。
- 框、對話框、連線、底部列、亮起效果的外觀或動畫；對話框的擺放規則。
- 練習和例題的盤面、練習的提示順序。
- 課程畫面的程式與標示疊加的規則。
- 不 push；實作完部署 NAS 測試站給 owner 試用。

## Alternatives Considered (optional)

- 連線維持列用實線、欄用虛線：不選。實線和虛線的差別到 X 鏈才教，這裡四邊只是長方形的邊，全部用虛線。
- 假設的兩步在不能放的格子畫叉：不選。現在的 App 只能在沒有顯示候選數的格子畫叉，要改程式；句子和框已經講得清楚。
- 把 4-2 的對話框移開第 7 列兩個角：不選。那一拍框的是第 9 列第 7 欄，兩個角沒有框；owner 接受，玩家也可以隱藏對話框。
- 練習也畫連線：不選。連線會把答案的形狀先畫出來，也讓格子變亂。

## Impact

- Affected specs: `technique-lessons`（修改「Arguments light up a beat at a time, each told beside its cell」與「Counter-examples and search tips」；新增「X-Wing is told as the owner laid it out」）
- Affected code:
  - Modified:
    - src/domain/lessons/content/hard.ts
    - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
    - src/presentation/i18n/messages/lessons/contentHardEn.ts
    - src/presentation/i18n/messages/lessons/zh-Hant.ts
    - src/presentation/i18n/messages/zh-Hant.ts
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
    - src/__tests__/style/styleCoverage.test.ts
  - New: （無）
  - Removed: （無）

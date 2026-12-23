## Summary

XY-Wing 照 owner 在設計畫布定案的排法重排：講解六步全部分拍（共二十二拍），每拍框住它在講的地方、先講結論再講名字，加上「怎麼找」和一個刪不了的例子；自己找的練習換成只有一個 XY-Wing 的新盤面。整課是 11 步。

## Motivation

Swordfish 與 Jellyfish 重排完了（lesson-frames-fish，2026-12-23 封存），owner 說「開始畫」下一課。XY-Wing 現在的講解沒有框；一開始就只標樞紐，沒有先說這次要看三格；「看得到」沒有解釋就用了；怎麼找和刪不了的例子各拆成一步整句、一步分拍；連線從第二步一直畫到練習。

自己找的練習還有一個錯：盤面上除了題目要的 XY-Wing，還有另一個也能刪候選數的 XY-Wing（樞紐第 9 列第 5 欄，兩端都有 8）。玩家找到它是對的，卻會被說錯。

owner 看過 `XYWing.dc.html`（畫布「課程逐步分解」，https://claude.ai/artifact/AayidBfjE7dXC3wf3ehwu1）第 2 版後說「定案，開 change」（2026-12-24）。

## Proposed Solution

- 講解六步，都用原來的例題盤面：
  - 第 1 步 `threeCells` 六拍：這次看三格 → 樞紐 → 同一列的一格、同一欄的一格 → 兩端 → 兩端各跟樞紐共用一個數字，畫出兩條虛線。
  - 第 2 步 `caseOne`、第 3 步 `caseTwo` 各兩拍：樞紐是 5、樞紐是 7，一拍只框一格，不畫連線。
  - 第 4 步 `remove` 五拍：兩端一定有一格是 3 → 第 4 列第 1 欄跟兩端同欄、同列 → 解釋「看得到」 → 刪去它的 3 → 這就是 XY-Wing。
  - 第 5 步 `findIt` 三拍：只剩兩個候選數的十二格都上色 → 選一格當樞紐，到它的列、欄、宮裡找 → 兩端要符合什麼。
  - 第 6 步 `nothingToRemove` 四拍：同一個樞紐配別的兩端也是 XY-Wing，但沒有 3 可以刪（刪不了的例子）。
- 練習（第 7 到 10 步）：
  - 第 7、8 步的盤面和答案照舊。第 7 步標第 4 列和第 4 宮、只框樞紐；第 8 步框兩端，拿掉連線，看提示前不標範圍。題目改寫，說明第 7 步要在哪裡找。
  - 第 9、10 步換新盤面，整盤只有一個 XY-Wing（兩端都有 3）。第 9 步題目沒有指明位置，不框；第 10 步框兩端，提示先說兩端各在哪一宮、哪一欄，再給答案。
  - 都不放點擊提示，都不畫連線。
- 第 11 步完成，總結改寫。
- 試用時發現的缺陷：整句講完的講解步驟（規則第 1 到 3 步、填數字與筆記第 1、3 步、隱藏唯一數第 12 步、隱性三數組與四數組第 4 步、X 鏈第 3 步），點盤面和點對話框一樣會往下。
- 玩家看得到：這一課的講解、練習和句子會變。歸在 `UNRELEASED_CHANGES` 已有的「技巧教學內容優化」那一行下，不加新行。
- 視覺風格：不新增任何風格樣式，和風格無關。句子沒有用到新的字，字型檔不變。

## Non-Goals (optional)

- 其他困難組的課（之後各自開 change）。
- 框、對話框、連線、底部列、亮起效果的外觀或動畫；對話框的擺放規則。
- 例題盤面、跟著做的練習盤面與它們的答案。
- 課程畫面的程式與標示疊加的規則。例外是 owner 試用時發現的一個缺陷（2026-12-24）：整句講完、不分拍的講解步驟點盤面不會往下，一起修好。
- 遊戲裡 XY-Wing 的提示說明。
- 不 push；實作完部署 NAS 測試站給 owner 試用。

## Alternatives Considered (optional)

- 自己找的練習沿用原來的盤面：不選。盤面上有兩個能刪候選數的 XY-Wing，玩家找對了另一個也會被說錯。
- 第 5 步第一拍把十二格都框起來：不選。相鄰的格子共用一個框，框是長方形；其中 (3,4)、(3,5)、(4,4) 排成 L 形，框會多圈進不相干的 (4,5)。改用上色，句子說「這裡都上了色」。
- 第 7 步把第 4 列和第 4 宮框起來：不選。兩者重疊，會變成一個大框，把整個第 4 到 6 列都圈進去。改成上色，只框樞紐。
- 練習也畫連線：不選。連線會壓在候選數上，也會把三格的關係先畫出來。

## Impact

- Affected specs: `technique-lessons`（修改「Arguments light up a beat at a time, each told beside its cell」、「Counter-examples and search tips」與「Beats are verified against the full marks」；新增「XY-Wing is told as the owner laid it out」）
- Affected code:
  - Modified:
    - src/domain/lessons/content/hard.ts
    - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
    - src/presentation/i18n/messages/lessons/contentHardEn.ts
    - src/__tests__/domain/lessons/content/lessonContent.test.ts
    - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
    - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
    - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - New: （無）
  - Removed: （無）

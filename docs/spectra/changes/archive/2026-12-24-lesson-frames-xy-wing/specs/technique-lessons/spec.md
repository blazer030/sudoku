## ADDED Requirements

### Requirement: XY-Wing is told as the owner laid it out
XY-Wing SHALL have 11 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`XYWing.dc.html` version 2, 2026-12-24): `threeCells`, `caseOne`, `caseTwo`, `remove`, `findIt`, `nothingToRemove`, the guided practice tapping the pivot in row 4, column 2 and its two ends, the guided practice removing a candidate that both ends see, the practice on their own tapping an XY-Wing's three cells, the practice on their own removing a candidate that both ends see, and the closing step. The six explanations SHALL share one board and dim every cell outside what they mark. Cells next to each other SHALL share a frame, and cells apart SHALL each have their own.

`threeCells` SHALL be six beats with the three cells marked throughout: the first frames all three and says that each has just two candidates left; the second frames the pivot and names it; the third colours row 8 and frames the end in it, stressing the 5 it shares with the pivot; the fourth colours column 4 instead and frames the end in it, stressing the shared 7; the fifth colours nothing, frames both ends, stresses their 3 and names them the ends; and the sixth frames the three cells, stresses 5 and 7, and draws a line from the pivot to each end. Both lines SHALL be the same dashed line, and no other explanation and no practice of the lesson SHALL draw a line between cells. `caseOne` and `caseTwo` SHALL be two beats each, one for each candidate of the pivot, marking only the pivot and the end that candidate decides: each beat lights and frames the one cell it places, the pivot staying lit, and none draws a cross.

`remove` SHALL be five beats: the first frames both ends and says that one of them must be 3; the second colours row 4 and column 1, kept to the end of the step, frames row 4, column 1 and says that it shares a line with each end; the third frames that cell and both ends and says that cells sharing a row, column or box see each other; the fourth removes the cell's 3 and frames it alone; and the fifth frames the three cells and names the technique. The words for seeing SHALL be explained before the removal uses them, and the technique's name SHALL come after the removal.

`findIt` SHALL be three beats with every cell of the board that has just two candidates marked: the first frames nothing, as a frame round neighbouring cells would take in a cell with more; the second colours the pivot's row, column and box and frames the pivot; the third frames both ends and says what they need. `nothingToRemove` SHALL be four beats marking the same pivot with two other ends: the first two frame the pivot with one end each, stressing the digit they share; the third colours row 3 and column 2 and frames row 3, column 2, the only cell besides the pivot that sees both ends; the fourth frames the pivot and that cell and says why there is no 3 to remove. No candidate SHALL be shown removed in it.

No bubble SHALL cover a cell its beat or practice frames; on `findIt`'s first beat, which frames nothing, it MAY reach over cells of the pattern. The practices SHALL frame the pivot, both ends, nothing, and both ends, in that order, and SHALL NOT show the tap ripple, as where to tap is found by reasoning first. The guided practice that taps cells SHALL colour row 4 and box 4, which its prompt names, instead of framing them, as they overlap. The practices that remove SHALL colour no row, column or box until a hint does, as the houses of the two ends lead to the answer. The board of the practices on their own SHALL hold one XY-Wing and no other, whether or not another would remove anything, so there is one answer to find and a player who finds a true XY-Wing is never told it is wrong; the hints SHALL name the pivot before the ends, and the houses the ends share with the answer before the answer.

#### Scenario: The pivot and its ends are joined last
- **WHEN** the player moves through `threeCells` to its sixth beat
- **THEN** no row or column is coloured, the three cells are marked and framed, and two dashed lines join the pivot to row 8, column 1 and to row 4, column 4

#### Scenario: The lines are gone once the argument starts
- **WHEN** the player moves from `threeCells` to `caseOne`
- **THEN** no line is drawn between cells, only the pivot and row 8, column 1 are marked, and only the pivot is framed

#### Scenario: Seeing is explained before it is used
- **WHEN** the player moves through `remove`'s third and fourth beats
- **THEN** the third says what it means for cells to see each other with no candidate removed yet, and the fourth shows the 3 in row 4, column 1 removed with that cell alone framed

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `remove`'s fifth beat
- **THEN** the 3 in row 4, column 1 stays removed, the three cells are framed, and the technique is named for the first time in the explanations

#### Scenario: Every two-candidate cell is coloured
- **WHEN** the player reaches `findIt`'s first beat
- **THEN** the twelve cells with just two candidates are marked, no cell is framed, and the bubble points at row 3, column 4, one of them

#### Scenario: Tapping an end first
- **WHEN** the player taps row 4, column 9 first in the guided practice that asks for the pivot and its ends
- **THEN** the lesson says to tap the pivot first, and the cell is not counted

#### Scenario: The practice on their own names no place
- **WHEN** the player reaches the practice on their own that asks for an XY-Wing's three cells
- **THEN** nothing is framed, nothing marks the three cells to find, and no tap ripple is shown

#### Scenario: One XY-Wing to find
- **WHEN** the lesson content tests run
- **THEN** they fail if the board on their own holds any XY-Wing other than the pivot in row 7, column 3 with its ends in row 4, column 3 and row 8, column 2

##### Example: XY-Wing's explanation
| Step | Beat | Coloured | Pattern | Lit | Removed | Lines | Stressed | Framed | Bubble points at |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| `threeCells` | 1 | none | the three cells | none | none | none | none | the three cells | row 8, column 4 |
| `threeCells` | 2 | none | the three cells | none | none | none | none | row 8, column 4 | row 8, column 4 |
| `threeCells` | 3 | row 8 | the three cells | none | none | none | 5 | row 8, column 1 | row 8, column 1 |
| `threeCells` | 4 | column 4 | the three cells | none | none | none | 7 | row 4, column 4 | row 4, column 4 |
| `threeCells` | 5 | none | the three cells | none | none | none | 3 | both ends | row 4, column 4 |
| `threeCells` | 6 | none | the three cells | none | none | two, dashed | 5 and 7 | the three cells | row 4, column 4 |
| `caseOne` | 1 | none | row 8, column 1; row 8, column 4 | row 8, column 4 | none | none | 5 | row 8, column 4 | row 8, column 4 |
| `caseOne` | 2 | none | row 8, column 1; row 8, column 4 | row 8, column 1; row 8, column 4 | none | none | 3 | row 8, column 1 | row 8, column 1 |
| `caseTwo` | 1 | none | row 4, column 4; row 8, column 4 | row 8, column 4 | none | none | 7 | row 8, column 4 | row 8, column 4 |
| `caseTwo` | 2 | none | row 4, column 4; row 8, column 4 | row 4, column 4; row 8, column 4 | none | none | 3 | row 4, column 4 | row 4, column 4 |
| `remove` | 1 | none | the three cells | none | none | none | 3 | both ends | row 8, column 1 |
| `remove` | 2 | row 4 and column 1 | the three cells | none | none | none | 3 | row 4, column 1 | row 4, column 1 |
| `remove` | 3 | row 4 and column 1 | the three cells | none | none | none | 3 | row 4, column 1; row 4, column 4; row 8, column 1 | row 4, column 1 |
| `remove` | 4 | row 4 and column 1 | the three cells | none | 3 in row 4, column 1 | none | 3 | row 4, column 1 | row 4, column 1 |
| `remove` | 5 | row 4 and column 1 | the three cells | none | 3 in row 4, column 1 | none | 3 | the three cells | row 8, column 4 |
| `findIt` | 1 | none | the twelve cells | none | none | none | none | none | row 3, column 4 |
| `findIt` | 2 | row 8, column 4 and box 8 | the twelve cells | none | none | none | none | row 8, column 4 | row 8, column 4 |
| `findIt` | 3 | row 8, column 4 and box 8 | the twelve cells | none | none | none | none | both ends | row 8, column 1 |
| `nothingToRemove` | 1 | none | the other three cells | none | none | none | 5 | row 3, column 4; row 8, column 4 | row 3, column 4 |
| `nothingToRemove` | 2 | none | the other three cells | none | none | none | 7 | row 8, column 2; row 8, column 4 | row 8, column 2 |
| `nothingToRemove` | 3 | row 3 and column 2 | the other three cells | none | none | none | 3 | row 3, column 2 | row 3, column 2 |
| `nothingToRemove` | 4 | row 3 and column 2 | the other three cells | none | none | none | 3 | row 3, column 2; row 8, column 4 | row 3, column 2 |

- The three cells are the pivot, row 8, column 4, and the ends, row 8, column 1 and row 4, column 4.
- The twelve cells are row 3, columns 4 and 5; row 4, columns 1 and 4; row 5, columns 2 and 5; row 7, columns 1, 2 and 5; and row 8, columns 1, 2 and 4.
- The other three cells are the same pivot and the ends row 3, column 4 and row 8, column 2.

##### Example: XY-Wing's practices
| Practice | Coloured | Framed | Marked besides | Tap ripple |
| -------- | -------- | ------ | -------------- | ---------- |
| guided, tap | row 4 and box 4 | row 4, column 2 | nothing | none |
| guided, remove | nothing | row 4, column 9; row 6, column 3 | the three cells | none |
| on their own, tap | nothing | nothing | nothing | none |
| on their own, remove | nothing | row 4, column 3; row 8, column 2 | the three cells | none |

## MODIFIED Requirements

### Requirement: Counter-examples and search tips
Explanations SHALL show where a pattern does not hold and how to look for it, as explanation steps only, leaving the practice steps unchanged:

- Pointing SHALL show a box whose candidates for a digit lie on more than one line, so nothing can be removed.
- Claiming SHALL show a line whose candidates for a digit lie in more than one box, so nothing can be removed.
- X-Wing SHALL show how to look for one: one digit at a time, the lines where it has exactly two places, then two such lines whose places share the same two crossing lines; it SHALL show two such lines whose places do not line up, so nothing can be removed, and SHALL show that the search works from columns as well as from rows.
- Swordfish SHALL show how to look for one: one digit at a time, then three lines whose places together fall on just three crossing lines; it SHALL show three lines whose places spread over more crossing lines than that, so nothing can be removed, and SHALL show that the search works from columns as well as from rows, and with two or three places in a line.
- XY-Wing SHALL show how to look for one: every cell with exactly two candidates marked, as the only ones it uses, then one of them as the pivot, then two ends in its row, column or box that each share one digit with it and have their other digit in common; and SHALL show an XY-Wing whose shared digit is in no cell that sees both ends, so nothing can be removed.

#### Scenario: A box that does not point
- **WHEN** the player reaches Pointing's counter-example
- **THEN** the box and the digit's candidates in it are marked, they lie on more than one row or column, and no candidate is shown removed

#### Scenario: Two rows that make no X-Wing
- **WHEN** the player reaches the second beat of X-Wing's `findIt`
- **THEN** rows 1 and 2 are coloured with the two places of 4 in each framed, the bubble says that they use different columns, and no candidate is shown removed

#### Scenario: Three rows that make no Swordfish
- **WHEN** the player reaches the second beat of Swordfish's `findIt`
- **THEN** rows 1, 2 and 3 are coloured with every place of 9 in them framed, the bubble says that they spread over five columns, and no candidate is shown removed

#### Scenario: An XY-Wing with nothing to remove
- **WHEN** the player moves through XY-Wing's `nothingToRemove`
- **THEN** the pivot and both ends stay marked on all four beats, the second says they make an XY-Wing, the last says that no cell that sees both ends holds the shared digit, and no candidate is shown removed

#### Scenario: The claims are checked
- **WHEN** the lesson content tests run
- **THEN** they fail if a counter-example's candidates do lie on one line or in one box, if a line X-Wing's tip marks has other than two places for its digit, if the two lines of its counter-example do share their crossing lines, if the lines Swordfish's tip marks fall on other than three crossing lines, if those of its counter-example fall on three or fewer, if a cell XY-Wing's tip marks has other than two candidates, or if any cell that sees both ends of the XY-Wing counter-example holds the shared digit

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead, and a beat about one of the game's controls carries that control); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and no count of beats. The step SHALL move forward one beat when the player taps the bubble, taps the board or presses the bar's main action; moving forward from the last beat SHALL go to the next step. An explanation step told at once SHALL go to the next step on the same three: a tap on the bubble, a tap on the board and the main action. The bar's previous button SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Filling in, Hidden Single, Naked Single, Pointing, Claiming, Naked Pair, Hidden Pair, Naked Subset, Hidden Subset, X-Wing, Fish and XY-Wing, which the owner laid out again step by step. The steps with beats SHALL be: Filling in `notes`, `undo`, `hint` and `autoNotes`; Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `lookAtLine`, `boxTaken` and `notOneBox`; Naked Pair `lookAtRow`, `taken`, `notSame` and `anyHouse`; Hidden Pair `lookAtDigit`, `taken` and `notSame`; Naked Subset `threeCells`, `taken`, `notThree` and `quad`; Hidden Subset `lookAtDigit`, `taken`, `complement`, `notThree` and `quad`; X-Wing `twoRows`, `caseOne`, `caseTwo`, `remove`, `findIt` and `columns`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove`, `findIt`, `columns`, `fourRows` and `jellyfishRemove`; XY-Wing `threeCells`, `caseOne`, `caseTwo`, `remove`, `findIt` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules, and Filling in's `fill` and `tapToLight`, SHALL keep whole sentences. Practice steps and explanation steps told at once SHALL have no beats and no replay button; their bubble is told of in "Every sentence is told in the bubble". The game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

#### Scenario: Entering a step shows its first beat
- **WHEN** the player moves to X-Wing's `caseOne`
- **THEN** row 1, column 3 is lit at once, and a bubble beside it reads the first beat's sentence, with no timer adding the next beat

##### Example: moving through X-Wing's caseOne
| Action | Beat shown | Bubble beside |
| ------ | ---------- | ------------- |
| enter the step | 1 of 2 | row 1, column 3 |
| tap the bubble | 2 of 2 | row 7, column 7 |
| tap the board | next step, `caseTwo`, beat 1 | row 1, column 7 |
| previous button | `caseOne`, beat 2 | row 7, column 7 |
| replay | `caseOne`, beat 1 | row 1, column 3 |

#### Scenario: The main action goes through the beats first
- **WHEN** the player presses the bar's main action on the first of a step's two beats, then again
- **THEN** the first press shows the second beat, and the second goes to the next step

#### Scenario: A tap on the board of a step told at once
- **WHEN** the player taps the board, outside the bubble, on the Rules lesson's first step, which has no beats
- **THEN** the lesson goes to its second step

#### Scenario: Going back shows the beat without its effect
- **WHEN** the player presses the previous button on the second beat with motion allowed
- **THEN** the first beat is shown and no cell carries `data-step-joining`

#### Scenario: A step of one beat
- **WHEN** the player moves to Hidden Single's `lookAtBox`
- **THEN** a bubble beside row 3, column 2 reads its sentence, there is no replay button, and tapping the bubble goes to the next step

#### Scenario: No replay without beats
- **WHEN** an explanation step has no beats, or the step is a practice step
- **THEN** no replay button is shown, and the board shows the full marks at once

#### Scenario: Motion off keeps the beats
- **WHEN** motion effects are off in Settings, or the system asks for reduced motion, and the player taps through a step with beats
- **THEN** each tap shows the next beat at once, without a light-up effect, a bubble animation or a colour transition, and replay still works

#### Scenario: The sentences follow the language
- **WHEN** the player switches the language on a step with beats
- **THEN** the bubble's sentence and the replay button's accessible name switch language

### Requirement: Beats are verified against the full marks
The lesson content tests SHALL check every step with beats: its full marks, the base marks with every beat added, SHALL give the same board and links as the marks the step had before this change (except in Filling in, Hidden Single, Naked Single, Pointing, Claiming, Naked Pair, Hidden Pair, Naked Subset, Hidden Subset, X-Wing, Fish and XY-Wing, which the owner laid out again step by step); the solver SHALL still check any removal against the full marks; every beat SHALL have its sentence in both languages; and the cell each beat points at SHALL be one of the cells that beat changes, or, for a beat that adds no marks or links, the cell of the beat before it; on a step whose beats frame where they look, instead, the cell each beat points at SHALL lie in that beat's frame, or, for a beat that frames nothing because it is about the whole pattern, in the step's pattern.

#### Scenario: A beat that changes the full picture
- **WHEN** a step's beats, added together, mark a cell differently from the step's earlier marks
- **THEN** the lesson content tests fail and name the step

#### Scenario: Every listed step has beats
- **WHEN** the lesson content tests run
- **THEN** they fail if any of the listed steps has no beats

#### Scenario: A beat that clears the frame
- **WHEN** the lesson content tests reach the last beat of Fish's `jellyfishRemove`, which frames nothing
- **THEN** they fail unless the cell it points at is one of the Jellyfish's eight cells

#### Scenario: A beat that starts with no frame
- **WHEN** the lesson content tests reach the first beat of XY-Wing's `findIt`, which frames nothing
- **THEN** they fail unless the cell it points at is one of the cells it marks

#### Scenario: A beat points at a cell it does not change
- **WHEN** a beat that adds marks points at a cell it leaves as it was, or a beat that adds nothing points at a cell other than the last beat's
- **THEN** the lesson content tests fail and name the step and the beat

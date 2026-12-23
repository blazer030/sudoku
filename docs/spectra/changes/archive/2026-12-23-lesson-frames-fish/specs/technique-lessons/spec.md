## ADDED Requirements

### Requirement: Swordfish and Jellyfish is told as the owner laid it out
Swordfish and Jellyfish SHALL have 13 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`Fish.dc.html` version 2, 2026-12-23, with the prompt of step 11 reworded when it was approved): `threeRows`, `caseOne`, `caseTwo`, `remove`, `findIt`, `columns`, `fourRows`, `jellyfishRemove`, the guided practice tapping the six cells in rows 3, 6 and 9, the guided practice removing a candidate from columns 2, 3 and 6, the practice on their own tapping a Swordfish's six cells found from columns, the practice on their own removing a candidate from rows 4, 6 and 9, and the closing step. The first six explanations SHALL share one board and leave only the candidate 9s undimmed; `fourRows` and `jellyfishRemove` SHALL share another and leave only the 6s undimmed. Cells next to each other SHALL share a frame, and cells apart SHALL each have their own.

`threeRows` SHALL be four beats: the first three each colour one of rows 1, 3 and 6 in place of the one before and frame its two places for 9, and the fourth colours columns 1, 4 and 8 instead, marks and frames the six cells, and draws the six sides that join them. `fourRows` SHALL be three beats: the first colours rows 2 and 3 and frames their places for 6, the second does the same for rows 6 and 7, and the third colours columns 1, 3, 5 and 9 instead, marks and frames the eight cells, and draws the eight sides that join them. Every side SHALL be the same dashed line, and no other explanation and no practice of the lesson SHALL draw a line between cells. `caseOne` and `caseTwo` SHALL be three beats each, one for each place of row 1's 9: each beat lights and frames the one cell it places, those before it staying lit, and none draws a cross.

`remove` SHALL be three beats with columns 1, 4 and 8 coloured: the first frames the six cells and says that either way they hold the three columns' 9s, the second removes 9 from row 2, column 8 and frames that cell alone, and the third frames the six cells, says that three rows each needing a 9 fill just three columns, and names the technique. `jellyfishRemove` SHALL be three beats with columns 1, 3, 5 and 9 coloured: the first frames the eight cells, the second removes the three 6s together and frames their cells, and the third frames nothing, keeps the pattern and the removals, names the technique and says that the rule is the same for any number of lines. Each technique's name SHALL come after its removal.

`findIt` SHALL be two beats: the first colours rows 1, 3 and 6 and says to look for three rows whose places together fall in three columns, and the second colours rows 1, 2 and 3 instead, frames every place of 9 in them and says that three rows can't fill five columns, so nothing can go. `columns` SHALL be four beats: the first three add columns 2, 5 and 7 one at a time, marking and framing every place of 9 in the columns so far, the third saying that a column with two places does as well as one with three; the fourth colours rows 2, 4 and 5 instead, removes the same 9 from row 2, column 8 and frames that cell alone.

In Chinese no bubble SHALL cover a cell its beat frames. In English a bubble MAY cover one framed cell on `findIt`'s first beat, `fourRows`' second and third, and `jellyfishRemove`'s first; on `jellyfishRemove`'s third beat, which frames nothing, it MAY reach over cells of the pattern. The player can hide the bubble to see the whole board. The practices SHALL frame rows 3, 6 and 9, columns 2, 3 and 6, nothing, and rows 4, 6 and 9, in that order, and SHALL NOT show the tap ripple, as where to tap is found by reasoning first. On the board of the practices on their own, one set of three columns SHALL make a Swordfish with the practice's digit and no set of three rows SHALL, so there is one answer to find and a player who looks from rows is never told a true Swordfish is wrong; the hints SHALL name the columns before the rows, the last hint of the removal giving the answer.

#### Scenario: The six cells are joined in the first step
- **WHEN** the player moves through `threeRows` to its fourth beat
- **THEN** columns 1, 4 and 8 are coloured, the six cells are marked and framed, and six dashed lines join them

#### Scenario: The lines are gone once the argument starts
- **WHEN** the player moves from `threeRows` to `caseOne`
- **THEN** no line is drawn between cells, and only row 1, column 1 is framed

#### Scenario: A supposition followed to its end
- **WHEN** the player reaches `caseTwo`'s third beat
- **THEN** row 1, column 8, row 3, column 4 and row 6, column 1 are lit, only row 6, column 1 is framed, and no cell shows a cross

#### Scenario: The removal comes before the name
- **WHEN** the player moves through `remove`'s second and third beats
- **THEN** the second shows the 9 in row 2, column 8 removed with that cell alone framed, and the third keeps it removed, frames the six cells and names the technique

#### Scenario: A column with only two places
- **WHEN** the player reaches `columns`' third beat
- **THEN** columns 2, 5 and 7 are coloured and all eight places of 9 in them are framed, three in column 2, three in column 5 and two in column 7

#### Scenario: The last beat frames nothing
- **WHEN** the player reaches `jellyfishRemove`'s third beat
- **THEN** no cell is framed, the eight cells stay marked and the three 6s stay removed, the bubble points at row 7, column 3, and the bar's main action offers the practice

#### Scenario: The practice on their own names no columns
- **WHEN** the player reaches the practice on their own that asks for a Swordfish's six cells
- **THEN** nothing is framed, nothing marks the six cells to find, and no tap ripple is shown

#### Scenario: One Swordfish to find
- **WHEN** the lesson content tests run
- **THEN** they fail if any three rows still without the practice's digit on the board on their own have places for it in three columns or fewer, or if any three such columns other than 1, 4 and 9 have places for it in three rows or fewer

##### Example: Swordfish and Jellyfish's explanation
| Step | Beat | Coloured | Pattern | Lit | Removed | Lines | Framed | Bubble points at |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| `threeRows` | 1 | row 1 | none | none | none | none | row 1, columns 1 and 8 | row 1, column 1 |
| `threeRows` | 2 | row 3 | none | none | none | none | row 3, columns 4 and 8 | row 3, column 4 |
| `threeRows` | 3 | row 6 | none | none | none | none | row 6, columns 1 and 4 | row 6, column 1 |
| `threeRows` | 4 | columns 1, 4 and 8 | the six cells | none | none | six, dashed | the six cells | row 6, column 1 |
| `caseOne` | 1 | none | the six cells | row 1, column 1 | none | none | row 1, column 1 | row 1, column 1 |
| `caseOne` | 2 | none | the six cells | the one before; row 6, column 4 | none | none | row 6, column 4 | row 6, column 4 |
| `caseOne` | 3 | none | the six cells | the two before; row 3, column 8 | none | none | row 3, column 8 | row 3, column 8 |
| `caseTwo` | 1 | none | the six cells | row 1, column 8 | none | none | row 1, column 8 | row 1, column 8 |
| `caseTwo` | 2 | none | the six cells | the one before; row 3, column 4 | none | none | row 3, column 4 | row 3, column 4 |
| `caseTwo` | 3 | none | the six cells | the two before; row 6, column 1 | none | none | row 6, column 1 | row 6, column 1 |
| `remove` | 1 | columns 1, 4 and 8 | the six cells | none | none | none | the six cells | row 6, column 4 |
| `remove` | 2 | columns 1, 4 and 8 | the six cells | none | 9 in row 2, column 8 | none | row 2, column 8 | row 2, column 8 |
| `remove` | 3 | columns 1, 4 and 8 | the six cells | none | 9 in row 2, column 8 | none | the six cells | row 6, column 1 |
| `findIt` | 1 | rows 1, 3 and 6 | none | none | none | none | the six cells | row 6, column 1 |
| `findIt` | 2 | rows 1, 2 and 3 | none | none | none | none | row 1, columns 1 and 8; row 2, columns 2, 5 and 8; row 3, columns 4 and 8 | row 3, column 4 |
| `columns` | 1 | column 2 | column 2, rows 2, 4 and 5 | none | none | none | the pattern | row 5, column 2 |
| `columns` | 2 | columns 2 and 5 | the one before; column 5, rows 2, 4 and 5 | none | none | none | the pattern | row 5, column 5 |
| `columns` | 3 | columns 2, 5 and 7 | the two before; column 7, rows 4 and 5 | none | none | none | the pattern | row 5, column 7 |
| `columns` | 4 | rows 2, 4 and 5 | as before | none | 9 in row 2, column 8 | none | row 2, column 8 | row 2, column 8 |
| `fourRows` | 1 | rows 2 and 3 | none | none | none | none | row 2, columns 5 and 9; row 3, columns 1 and 3 | row 3, column 3 |
| `fourRows` | 2 | rows 6 and 7 | none | none | none | none | row 6, columns 1 and 5; row 7, columns 3 and 9 | row 7, column 3 |
| `fourRows` | 3 | columns 1, 3, 5 and 9 | the eight cells | none | none | eight, dashed | the eight cells | row 7, column 3 |
| `jellyfishRemove` | 1 | columns 1, 3, 5 and 9 | the eight cells | none | none | none | the eight cells | row 7, column 3 |
| `jellyfishRemove` | 2 | columns 1, 3, 5 and 9 | the eight cells | none | 6 in row 1, column 9 and row 8, columns 3 and 9 | none | those three cells | row 8, column 3 |
| `jellyfishRemove` | 3 | columns 1, 3, 5 and 9 | the eight cells | none | as before | none | none | row 7, column 3 |

##### Example: Swordfish and Jellyfish's practices
| Practice | Framed | Marked besides | Tap ripple |
| -------- | ------ | -------------- | ---------- |
| guided, tap | row 3, row 6 and row 9, a frame each | nothing | none |
| guided, remove | columns 2 and 3 in one frame, column 6 in its own | the six cells | none |
| on their own, tap | nothing | nothing | none |
| on their own, remove | row 4, row 6 and row 9, a frame each | the six cells | none |

## MODIFIED Requirements

### Requirement: Counter-examples and search tips
Explanations SHALL show where a pattern does not hold and how to look for it, as explanation steps only, leaving the practice steps unchanged:

- Pointing SHALL show a box whose candidates for a digit lie on more than one line, so nothing can be removed.
- Claiming SHALL show a line whose candidates for a digit lie in more than one box, so nothing can be removed.
- X-Wing SHALL show how to look for one: one digit at a time, the lines where it has exactly two places, then two such lines whose places share the same two crossing lines; it SHALL show two such lines whose places do not line up, so nothing can be removed, and SHALL show that the search works from columns as well as from rows.
- Swordfish SHALL show how to look for one: one digit at a time, then three lines whose places together fall on just three crossing lines; it SHALL show three lines whose places spread over more crossing lines than that, so nothing can be removed, and SHALL show that the search works from columns as well as from rows, and with two or three places in a line.
- XY-Wing SHALL show how to look for one, marking the cells with exactly two candidates as the only ones it uses, and SHALL show an XY-Wing whose shared digit is in no cell that sees both ends, so nothing can be removed.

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
- **WHEN** the player reaches XY-Wing's counter-example
- **THEN** two steps mark the pivot and both ends: the first says they make an XY-Wing, the second that no cell that sees both ends holds the shared digit

#### Scenario: The claims are checked
- **WHEN** the lesson content tests run
- **THEN** they fail if a counter-example's candidates do lie on one line or in one box, if a line X-Wing's tip marks has other than two places for its digit, if the two lines of its counter-example do share their crossing lines, if the lines Swordfish's tip marks fall on other than three crossing lines, if those of its counter-example fall on three or fewer, if a cell XY-Wing's tip marks has other than two candidates, or if any cell that sees both ends of the XY-Wing counter-example holds the shared digit

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead, and a beat about one of the game's controls carries that control); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and no count of beats. The step SHALL move forward one beat when the player taps the bubble, taps the board or presses the bar's main action; moving forward from the last beat SHALL go to the next step. The bar's previous button SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Filling in, Hidden Single, Naked Single, Pointing, Claiming, Naked Pair, Hidden Pair, Naked Subset, Hidden Subset, X-Wing and Fish, which the owner laid out again step by step. The steps with beats SHALL be: Filling in `notes`, `undo`, `hint` and `autoNotes`; Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `lookAtLine`, `boxTaken` and `notOneBox`; Naked Pair `lookAtRow`, `taken`, `notSame` and `anyHouse`; Hidden Pair `lookAtDigit`, `taken` and `notSame`; Naked Subset `threeCells`, `taken`, `notThree` and `quad`; Hidden Subset `lookAtDigit`, `taken`, `complement`, `notThree` and `quad`; X-Wing `twoRows`, `caseOne`, `caseTwo`, `remove`, `findIt` and `columns`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove`, `findIt`, `columns`, `fourRows` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules, and Filling in's `fill` and `tapToLight`, SHALL keep whole sentences. Practice steps and explanation steps told at once SHALL have no beats and no replay button; their bubble is told of in "Every sentence is told in the bubble". The game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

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
The lesson content tests SHALL check every step with beats: its full marks, the base marks with every beat added, SHALL give the same board and links as the marks the step had before this change (except in Filling in, Hidden Single, Naked Single, Pointing, Claiming, Naked Pair, Hidden Pair, Naked Subset, Hidden Subset, X-Wing and Fish, which the owner laid out again step by step); the solver SHALL still check any removal against the full marks; every beat SHALL have its sentence in both languages; and the cell each beat points at SHALL be one of the cells that beat changes, or, for a beat that adds no marks or links, the cell of the beat before it; on a step whose beats frame where they look, instead, the cell each beat points at SHALL lie in that beat's frame, or, for a beat that clears the frame because it tells a rule about the whole pattern, in the step's pattern.

#### Scenario: A beat that changes the full picture
- **WHEN** a step's beats, added together, mark a cell differently from the step's earlier marks
- **THEN** the lesson content tests fail and name the step

#### Scenario: Every listed step has beats
- **WHEN** the lesson content tests run
- **THEN** they fail if any of the listed steps has no beats

#### Scenario: A beat that clears the frame
- **WHEN** the lesson content tests reach the last beat of Fish's `jellyfishRemove`, which frames nothing
- **THEN** they fail unless the cell it points at is one of the Jellyfish's eight cells

#### Scenario: A beat points at a cell it does not change
- **WHEN** a beat that adds marks points at a cell it leaves as it was, or a beat that adds nothing points at a cell other than the last beat's
- **THEN** the lesson content tests fail and name the step and the beat

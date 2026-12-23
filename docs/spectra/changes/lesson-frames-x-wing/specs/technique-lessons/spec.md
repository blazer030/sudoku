## MODIFIED Requirements

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead, and a beat about one of the game's controls carries that control); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and no count of beats. The step SHALL move forward one beat when the player taps the bubble, taps the board or presses the bar's main action; moving forward from the last beat SHALL go to the next step. The bar's previous button SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Filling in, Hidden Single, Naked Single, Pointing, Claiming, Naked Pair, Hidden Pair, Naked Subset, Hidden Subset and X-Wing, which the owner laid out again step by step. The steps with beats SHALL be: Filling in `notes`, `undo`, `hint` and `autoNotes`; Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `lookAtLine`, `boxTaken` and `notOneBox`; Naked Pair `lookAtRow`, `taken`, `notSame` and `anyHouse`; Hidden Pair `lookAtDigit`, `taken` and `notSame`; Naked Subset `threeCells`, `taken`, `notThree` and `quad`; Hidden Subset `lookAtDigit`, `taken`, `complement`, `notThree` and `quad`; X-Wing `twoRows`, `caseOne`, `caseTwo`, `remove`, `findIt` and `columns`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules, and Filling in's `fill` and `tapToLight`, SHALL keep whole sentences. Practice steps and explanation steps told at once SHALL have no beats and no replay button; their bubble is told of in "Every sentence is told in the bubble". The game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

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

### Requirement: Counter-examples and search tips
Explanations SHALL show where a pattern does not hold and how to look for it, as explanation steps only, leaving the practice steps unchanged:

- Pointing SHALL show a box whose candidates for a digit lie on more than one line, so nothing can be removed.
- Claiming SHALL show a line whose candidates for a digit lie in more than one box, so nothing can be removed.
- X-Wing SHALL show how to look for one: one digit at a time, the lines where it has exactly two places, then two such lines whose places share the same two crossing lines; it SHALL show two such lines whose places do not line up, so nothing can be removed, and SHALL show that the search works from columns as well as from rows.
- XY-Wing SHALL show how to look for one, marking the cells with exactly two candidates as the only ones it uses, and SHALL show an XY-Wing whose shared digit is in no cell that sees both ends, so nothing can be removed.

#### Scenario: A box that does not point
- **WHEN** the player reaches Pointing's counter-example
- **THEN** the box and the digit's candidates in it are marked, they lie on more than one row or column, and no candidate is shown removed

#### Scenario: Two rows that make no X-Wing
- **WHEN** the player reaches the second beat of X-Wing's `findIt`
- **THEN** rows 1 and 2 are coloured with the two places of 4 in each framed, the bubble says that they use different columns, and no candidate is shown removed

#### Scenario: An XY-Wing with nothing to remove
- **WHEN** the player reaches XY-Wing's counter-example
- **THEN** two steps mark the pivot and both ends: the first says they make an XY-Wing, the second that no cell that sees both ends holds the shared digit

#### Scenario: The claims are checked
- **WHEN** the lesson content tests run
- **THEN** they fail if a counter-example's candidates do lie on one line or in one box, if a line X-Wing's tip marks has other than two places for its digit, if the two lines of its counter-example do share their crossing lines, if a cell XY-Wing's tip marks has other than two candidates, or if any cell that sees both ends of the XY-Wing counter-example holds the shared digit

## ADDED Requirements

### Requirement: X-Wing is told as the owner laid it out
X-Wing SHALL have 11 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`XWing.dc.html` version 2, 2026-12-23): `twoRows`, `caseOne`, `caseTwo`, `remove`, `findIt`, `columns`, the guided practice tapping the four corners in rows 3 and 6, the guided practice removing a candidate from columns 2 and 7, the practice on their own tapping an X-Wing's four corners, the practice on their own removing a candidate from rows 5 and 7, and the closing step. The six explanations SHALL share one board, leave only the candidate 4s undimmed and dim the rest. The corners are the cells where rows 1 and 7 cross columns 3 and 7; cells apart SHALL each have their own frame.

`twoRows` SHALL be three beats: the first colours row 1 and frames its two places for 4, the second colours row 7 instead and frames its two, and the third colours both rows, marks and frames the four corners, and draws the four sides of the rectangle they make, all as the same dashed line. No other explanation and no practice of X-Wing SHALL draw a line between cells, as solid and dashed lines come to mean something only in X-Chain. `caseOne` and `caseTwo` SHALL be two beats each, one for each place of row 1's 4: the first lights and frames the supposed corner, the second lights and frames the corner across from it, and neither draws a cross. `remove` SHALL be three beats with columns 3 and 7 coloured: the first frames the four corners and says that either way the two columns' 4s sit on them, the second removes 4 from row 9, column 7 and frames that cell alone, and the third frames the four corners and names the technique, saying that the two diagonals look like an X. The technique's name SHALL come after its removal.

`findIt` SHALL be three beats: the first colours the three rows where 4 has exactly two places and frames all six places, the second keeps rows 1 and 2 and says that they use different columns, so nothing can go, and the third keeps rows 1 and 7 and says that they make an X-Wing. `columns` SHALL be three beats: the first colours column 1 and frames its two places for 4, the second colours column 9 too and frames the four corners the two columns make with rows 2 and 9, and the third colours rows 2 and 9 instead, removes 4 from row 9, column 7 and frames that cell alone. The Chinese sentences SHALL call the shape 長方形 throughout the lesson, and so SHALL the Chinese line on X-Wing in the lesson list and the game's Chinese explanation of an X-Wing hint.

No bubble SHALL cover a cell its beat frames. On `remove`'s second beat it MAY reach over the two corners in row 7, which that beat does not frame; the player can hide the bubble to see the whole board. The practices SHALL frame rows 3 and 6, columns 2 and 7, nothing, and rows 5 and 7, in that order, each row or column in its own frame, and SHALL NOT show the tap ripple, as where to tap is found by reasoning first. The practices' boards and hint order SHALL stay as they were, the last hint giving the answer.

#### Scenario: The rectangle is seen in the first step
- **WHEN** the player moves through `twoRows` to its third beat
- **THEN** rows 1 and 7 are coloured, the four corners are marked and framed, and four dashed lines join them into a rectangle

#### Scenario: The lines are gone once the argument starts
- **WHEN** the player moves from `twoRows` to `caseOne`
- **THEN** no line is drawn between cells, and only row 1, column 3 is framed

#### Scenario: The corner across from the supposed one
- **WHEN** the player reaches `caseTwo`'s second beat
- **THEN** row 1, column 7 and row 7, column 3 are lit, only row 7, column 3 is framed, and no cell shows a cross

#### Scenario: The removal comes before the name
- **WHEN** the player moves through `remove`'s second and third beats
- **THEN** the second shows the 4 in row 9, column 7 removed with that cell alone framed, and the third keeps it removed, frames the four corners and names the technique

#### Scenario: The same 4 from columns
- **WHEN** the player reaches `columns`' third beat
- **THEN** rows 2 and 9 are coloured, the 4 in row 9, column 7 is shown removed with that cell alone framed, and the bar's main action offers the practice

#### Scenario: A guided practice without lines
- **WHEN** the player reaches the guided practice that removes a candidate from columns 2 and 7
- **THEN** column 2 and column 7 are each framed, the four corners are marked, no line is drawn between them, and no tap ripple is shown

#### Scenario: The practice on their own names no columns
- **WHEN** the player reaches the practice on their own that asks for an X-Wing's four corners on two columns
- **THEN** nothing is framed, nothing marks the four corners to find, and no tap ripple is shown

##### Example: X-Wing's explanation
| Step | Beat | Coloured | Pattern | Lit | Removed | Lines | Framed | Bubble points at |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| `twoRows` | 1 | row 1 | none | none | none | none | row 1, columns 3 and 7 | row 1, column 3 |
| `twoRows` | 2 | row 7 | none | none | none | none | row 7, columns 3 and 7 | row 7, column 3 |
| `twoRows` | 3 | rows 1 and 7 | the four corners | none | none | the four sides, dashed | the four corners | row 7, column 3 |
| `caseOne` | 1 | none | the four corners | row 1, column 3 | none | none | row 1, column 3 | row 1, column 3 |
| `caseOne` | 2 | none | the four corners | row 1, column 3; row 7, column 7 | none | none | row 7, column 7 | row 7, column 7 |
| `caseTwo` | 1 | none | the four corners | row 1, column 7 | none | none | row 1, column 7 | row 1, column 7 |
| `caseTwo` | 2 | none | the four corners | row 1, column 7; row 7, column 3 | none | none | row 7, column 3 | row 7, column 3 |
| `remove` | 1 | columns 3 and 7 | the four corners | none | none | none | the four corners | row 1, column 3 |
| `remove` | 2 | columns 3 and 7 | the four corners | none | 4 in row 9, column 7 | none | row 9, column 7 | row 9, column 7 |
| `remove` | 3 | columns 3 and 7 | the four corners | none | 4 in row 9, column 7 | none | the four corners | row 1, column 7 |
| `findIt` | 1 | rows 1, 2 and 7 | none | none | none | none | row 1, columns 3 and 7; row 2, columns 1 and 9; row 7, columns 3 and 7 | row 2, column 1 |
| `findIt` | 2 | rows 1 and 2 | none | none | none | none | row 1, columns 3 and 7; row 2, columns 1 and 9 | row 2, column 1 |
| `findIt` | 3 | rows 1 and 7 | none | none | none | none | the four corners | row 7, column 3 |
| `columns` | 1 | column 1 | none | none | none | none | row 2, column 1; row 9, column 1 | row 2, column 1 |
| `columns` | 2 | columns 1 and 9 | none | none | none | none | row 2, columns 1 and 9; row 9, columns 1 and 9 | row 2, column 9 |
| `columns` | 3 | rows 2 and 9 | none | none | 4 in row 9, column 7 | none | row 9, column 7 | row 9, column 7 |

##### Example: X-Wing's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap the four corners in rows 3 and 6 | row 3 and row 6 | none |
| guided, remove a candidate from columns 2 and 7 | column 2 and column 7 | none |
| on their own, tap an X-Wing's four corners | none | none |
| on their own, remove a candidate from rows 5 and 7 | row 5 and row 7 | none |

## MODIFIED Requirements

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead, and a beat about one of the game's controls carries that control); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and no count of beats. The step SHALL move forward one beat when the player taps the bubble, taps the board or presses the bar's main action; moving forward from the last beat SHALL go to the next step. The bar's previous button SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Filling in, Hidden Single, Naked Single, Pointing, Claiming and Naked Pair, which the owner laid out again step by step. The steps with beats SHALL be: Filling in `notes`, `undo`, `hint` and `autoNotes`; Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `lookAtLine`, `boxTaken` and `notOneBox`; Naked Pair `lookAtRow`, `taken`, `notSame` and `anyHouse`; Hidden Pair `remove`; Naked Subset `threeCells`, `remove`, `quad` and `quadRemove`; Hidden Subset `threeDigits`, `remove`, `complement`, `quad` and `quadRemove`; X-Wing `rowOne`, `rowTwo`, `caseOne`, `caseTwo` and `remove`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules, and Filling in's `fill` and `tapToLight`, SHALL keep whole sentences. Practice steps and explanation steps told at once SHALL have no beats and no replay button; their bubble is told of in "Every sentence is told in the bubble". The game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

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
- **WHEN** the player moves to X-Wing's `remove`
- **THEN** a bubble beside row 9, column 7 reads its sentence, there is no replay button, and tapping the bubble goes to the next step

#### Scenario: No replay without beats
- **WHEN** an explanation step has no beats, or the step is a practice step
- **THEN** no replay button is shown, and the board shows the full marks at once

#### Scenario: Motion off keeps the beats
- **WHEN** motion effects are off in Settings, or the system asks for reduced motion, and the player taps through a step with beats
- **THEN** each tap shows the next beat at once, without a light-up effect, a bubble animation or a colour transition, and replay still works

#### Scenario: The sentences follow the language
- **WHEN** the player switches the language on a step with beats
- **THEN** the bubble's sentence and the replay button's accessible name switch language

## ADDED Requirements

### Requirement: Naked Pair is told as the owner laid it out
Naked Pair SHALL have 9 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`NakedPair.dc.html` version 2, 2026-12-22): `lookAtRow`, `taken`, `notSame`, `anyHouse`, the guided practice tapping column 8's two cells, the guided practice removing a candidate in column 8, the practice on their own tapping box 2's two cells, the practice on their own removing a candidate in box 2, and the closing step. The four explanation steps SHALL share one board. `lookAtRow` SHALL be three beats with row 9 coloured and the other cells' candidates dimmed: the first frames row 9, the second marks row 9, column 2 as the pattern and frames it, the third adds row 9, column 8 and frames the two cells, each in its own frame as other cells stand between them. `taken` SHALL be three beats with row 9 coloured and the two pattern cells kept: the first frames row 9, the second removes 5 from row 9, column 7 and frames that cell, the third names the technique and frames the two pattern cells; the name SHALL come after the removal. `notSame` SHALL be two beats with row 1 coloured, showing two cells that are no pair: the first marks and frames row 1, column 7, the second adds row 1, column 9 and frames it alone. `anyHouse` SHALL be two beats showing a pair in a column and a pair in a box: the first colours column 4, marks row 8 and row 9 of column 4 as the pattern and frames the two in one frame; the second colours box 1 in place of column 4, adds row 1, column 2 and row 3, column 1 to the pattern and frames those two, each in its own frame, the column's pair keeping its pattern colour. No beat's bubble SHALL cover a cell the beat frames. Each of the four practices SHALL frame the column or box its prompt names and SHALL NOT show the tap ripple, as where to tap is found by reasoning first; their boards, prompts and hints SHALL stay as they were, the last hint giving the answer.

#### Scenario: A row is looked at first
- **WHEN** the player opens Naked Pair
- **THEN** row 9 is coloured and framed whole, no cell is marked as the pattern, and the bubble says two of the row's cells have the same candidates

#### Scenario: Two cells apart get a frame each
- **WHEN** the player reaches `lookAtRow`'s third beat
- **THEN** row 9, column 2 and row 9, column 8 are each framed and marked as the pattern, and no cell between them is framed

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `taken`'s second beat
- **THEN** the 5 in row 9, column 7 is shown removed and that cell alone is framed, and the technique is named only on the third beat

#### Scenario: Two cells that are no pair
- **WHEN** the player reaches `notSame`'s second beat
- **THEN** row 1 is coloured, row 1, column 9 alone is framed, nothing is shown removed, and the two marked cells hold different candidates

#### Scenario: A pair in a column and a pair in a box
- **WHEN** the player moves from `anyHouse`'s first beat to its second
- **THEN** column 4 stops being coloured, box 1 is coloured, row 1, column 2 and row 3, column 1 are each framed, and the bar's main action offers the practice

#### Scenario: The practice frames what its prompt names
- **WHEN** the player reaches the guided practice that asks for column 8's two cells
- **THEN** column 8 is framed, no tap ripple is shown, and nothing marks the two cells to find

##### Example: Naked Pair's beats
| Step | Beat | Range | Pattern | Removed | Framed | Bubble points at |
| ---- | ---- | ----- | ------- | ------- | ------ | ---------------- |
| `lookAtRow` | 1 | row 9 | none | none | row 9 | row 9, column 5 |
| `lookAtRow` | 2 | row 9 | row 9, column 2 | none | row 9, column 2 | row 9, column 2 |
| `lookAtRow` | 3 | row 9 | row 9, columns 2 and 8 | none | row 9, columns 2 and 8 | row 9, column 8 |
| `taken` | 1 | row 9 | row 9, columns 2 and 8 | none | row 9 | row 9, column 5 |
| `taken` | 2 | row 9 | row 9, columns 2 and 8 | 5 in row 9, column 7 | row 9, column 7 | row 9, column 7 |
| `taken` | 3 | row 9 | row 9, columns 2 and 8 | 5 in row 9, column 7 | row 9, columns 2 and 8 | row 9, column 8 |
| `notSame` | 1 | row 1 | row 1, column 7 | none | row 1, column 7 | row 1, column 7 |
| `notSame` | 2 | row 1 | row 1, columns 7 and 9 | none | row 1, column 9 | row 1, column 9 |
| `anyHouse` | 1 | column 4 | rows 8 and 9 of column 4 | none | rows 8 and 9 of column 4 | row 8, column 4 |
| `anyHouse` | 2 | box 1 | rows 8 and 9 of column 4; row 1, column 2; row 3, column 1 | none | row 1, column 2; row 3, column 1 | row 3, column 1 |

##### Example: Naked Pair's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap column 8's two cells | column 8 | none |
| guided, remove a candidate in column 8 | column 8 | none |
| on their own, tap box 2's two cells | box 2 | none |
| on their own, remove a candidate in box 2 | box 2 | none |


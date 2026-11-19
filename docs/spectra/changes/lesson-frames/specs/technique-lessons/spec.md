## MODIFIED Requirements

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about; a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and, when the step has more than one beat, its count (such as "1/2"). The step SHALL move forward one beat when the player taps the bubble, taps the board, presses the panel's Next button or the step navigator's next arrow; moving forward from the last beat SHALL go to the next step. The navigator's previous arrow SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Steps reached by the step dots SHALL start at their first beat. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Hidden Single and Naked Single, which the owner laid out again step by step. The steps with beats SHALL be: Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `sameLine`, `remove` and `notOneLine`; Claiming `sameBox`, `remove` and `notOneBox`; Naked Pair `sameTwo` and `remove`; Hidden Pair `remove`; Naked Subset `threeCells`, `remove`, `quad` and `quadRemove`; Hidden Subset `threeDigits`, `remove`, `complement`, `quad` and `quadRemove`; X-Wing `rowOne`, `rowTwo`, `caseOne`, `caseTwo` and `remove`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules and Filling in SHALL keep whole sentences. Practice steps, hints, the game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

#### Scenario: Entering a step shows its first beat
- **WHEN** the player moves to X-Wing's `caseOne`
- **THEN** row 1, column 3 is lit at once, and a bubble beside it reads the first beat's sentence and "1/2", with no timer adding the next beat

##### Example: moving through X-Wing's caseOne
| Action | Beat shown | Bubble beside |
| ------ | ---------- | ------------- |
| enter the step | 1 of 2 | row 1, column 3 |
| tap the bubble | 2 of 2 | row 7, column 7 |
| tap the board | next step, `caseTwo`, beat 1 | row 1, column 7 |
| previous arrow | `caseOne`, beat 2 | row 7, column 7 |
| replay | `caseOne`, beat 1 | row 1, column 3 |

#### Scenario: Next goes through the beats first
- **WHEN** the player presses Next on the first of a step's two beats, then again
- **THEN** the first press shows the second beat, and the second goes to the next step

#### Scenario: Going back shows the beat without its effect
- **WHEN** the player presses the previous arrow on the second beat with motion allowed
- **THEN** the first beat is shown and no cell carries `data-step-joining`

#### Scenario: A step of one beat
- **WHEN** the player moves to X-Wing's `remove`
- **THEN** a bubble beside row 9, column 7 reads its sentence with no count, there is no replay button, and tapping the bubble goes to the next step

#### Scenario: No bubble without beats
- **WHEN** an explanation step has no beats, or the step is a practice step
- **THEN** no bubble and no replay button are shown, and the board shows the full marks at once

#### Scenario: Motion off keeps the beats
- **WHEN** motion effects are off in Settings, or the system asks for reduced motion, and the player taps through a step with beats
- **THEN** each tap shows the next beat at once, without a light-up effect, a bubble animation or a colour transition, and replay still works

#### Scenario: The sentences follow the language
- **WHEN** the player switches the language on a step with beats
- **THEN** the bubble's sentence, the panel's sentences and the replay button's accessible name switch language

## ADDED Requirements

### Requirement: Naked Single is told as the owner laid it out
Naked Single SHALL have 6 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`NakedSingle.dc.html`, version 3, 2026-11-19): `lookAtCell`, `houses`, `onlyDigit`, the practice filling row 3, column 4, the practice on their own in row 8, and the closing step. Row 4, column 5 SHALL stay lit through the three explanation steps, as the cell being worked out. `lookAtCell` SHALL be one beat about row 4, column 5, its own frame standing in for a step frame. `houses` SHALL be three beats, whose sentences gather in the panel: row 4's digits, column 5's new ones, then box 5's new one. On each beat the range SHALL be that house alone, and only the digits that beat names SHALL be lit; the house and digits of the beat before SHALL NOT stay coloured or lit. A beat about several digits in one row or column SHALL frame the whole row or column; a beat about one cell of a house SHALL frame that cell, the house only coloured. `onlyDigit` SHALL be two beats: the first colours row 4, column 5 and box 5, lights the eight digits the houses hold and places 9 in row 4, column 5; the second names the technique, the eight digits no longer lit. The practice filling row 3, column 4 SHALL frame that cell and SHALL NOT show the tap ripple, as the cell is worked out from the digits round it before it is tapped. Both practices SHALL have three hints, the last giving the answer: for row 3, column 4, its row, column and box, then the eight digits they hold, then the answer 8; for row 8, the advice to look at each empty cell's row, column and box, then that row 8, column 1's lack only one digit, then the answer 2 in row 8, column 1. The practice on their own SHALL frame row 8, the row its prompt names.

#### Scenario: Column 5 takes row 4's place
- **WHEN** the player moves from `houses`'s first beat to its second
- **THEN** row 4 stops being coloured and its 1, 2, 4 and 8 stop being lit, column 5 is coloured and framed whole, its 6, 7 and 5 are lit, its 1 in row 9 is not lit, row 4, column 5 stays lit, and the panel shows both beats' sentences

#### Scenario: Box 5 adds one digit
- **WHEN** the player reaches `houses`'s third beat
- **THEN** box 5 alone is coloured, only its 3 in row 6, column 6 is lit and framed, and its 1, 6 and 2 are not lit

#### Scenario: A hint gives the answer last
- **WHEN** the player asks for every hint on the practice filling row 3, column 4
- **THEN** the hints name its row, column and box, then the eight digits they hold, and the last one gives 8

##### Example: Naked Single's beats
| Step | Beat | Range | Lit digits | Framed |
| ---- | ---- | ----- | ---------- | ------ |
| `lookAtCell` | 1 | none | none | row 4, column 5 |
| `houses` | 1 | row 4 | row 4's 8, 2, 1, 4 | row 4 |
| `houses` | 2 | column 5 | column 5's 6, 7, 5 | column 5 |
| `houses` | 3 | box 5 | row 6, column 6's 3 | row 6, column 6 |
| `onlyDigit` | 1 | row 4, column 5, box 5 | all eight above | row 4, column 5 (holding 9) |
| `onlyDigit` | 2 | row 4, column 5, box 5 | none | row 4, column 5 (holding 9) |

### Requirement: A beat can put its own lit digits in place of those before it
A lesson beat SHALL be able to give its own lit digits (`targets`) in place of those the step and its earlier beats lit, as it can give its own range; an empty list SHALL clear them. A beat that gives none SHALL add its lit digits to those before it, as before. Going back a beat SHALL show that beat's lit digits again.

#### Scenario: A beat that takes over the lit digits
- **WHEN** a step's first beat lights two digits and its second beat gives one other digit as its own
- **THEN** the second beat shows only that one digit lit, and going back to the first beat shows its two again

#### Scenario: A beat that adds
- **WHEN** a beat gives lit digits through its marks only
- **THEN** they are lit along with the digits lit before it

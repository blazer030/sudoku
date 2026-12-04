## MODIFIED Requirements

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and, when the step has more than one beat, its count (such as "1/2"). The step SHALL move forward one beat when the player taps the bubble, taps the board, presses the panel's Next button or the step navigator's next arrow; moving forward from the last beat SHALL go to the next step. The navigator's previous arrow SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Steps reached by the step dots SHALL start at their first beat. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Hidden Single, Naked Single, Pointing and Claiming, which the owner laid out again step by step. The steps with beats SHALL be: Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `toCandidates`, `autoNotes`, `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `lookAtLine`, `boxTaken` and `notOneBox`; Naked Pair `sameTwo` and `remove`; Hidden Pair `remove`; Naked Subset `threeCells`, `remove`, `quad` and `quadRemove`; Hidden Subset `threeDigits`, `remove`, `complement`, `quad` and `quadRemove`; X-Wing `rowOne`, `rowTwo`, `caseOne`, `caseTwo` and `remove`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules and Filling in SHALL keep whole sentences. Practice steps, hints, the game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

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

### Requirement: Claiming is told as the owner laid it out
Claiming SHALL have 8 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`Claiming.dc.html` version 1, 2026-12-04): `lookAtLine`, `boxTaken`, `notOneBox`, the guided practice tapping row 7's two cells for 5, the guided practice removing 5 from box 9, the practice on their own tapping column 9's cells for 3, the practice on their own removing 3 from box 6, and the closing step. Its explanation SHALL use a board whose pattern lies in row 6 and box 4, so that a bubble has room both above and below the cells it is told beside. `lookAtLine` SHALL be three beats, whose sentences gather in the panel, with row 6 coloured and only the candidate 5s undimmed: the first frames row 6, the second marks row 6, column 1 as the pattern and frames it, the third adds row 6, column 3 and frames the two cells, each in its own frame as a clue stands between them. `boxTaken` SHALL be three beats with box 4 coloured in place of row 6, the two pattern cells kept and only the candidate 5s undimmed: the first frames box 4, the second removes 5 from row 5, column 3 and frames that cell, the third names the technique and frames the two pattern cells; the name SHALL come after the removal. `notOneBox` SHALL be two beats about the candidate 2s in row 6: the first marks and frames row 6, column 3, the second adds row 6, column 7 and frames it. No beat's bubble SHALL cover a pattern cell or a cell whose candidate the beat shows removed. Each of the four practices SHALL frame the row, column or box its prompt names and SHALL NOT show the tap ripple, as where to tap is found by reasoning first; their boards, prompts and hints SHALL stay as they were, the last hint giving the answer.

#### Scenario: A line is looked at first
- **WHEN** the player opens Claiming
- **THEN** row 6 is coloured and framed whole, only the candidate 5s are undimmed, and the bubble says the row's 5 has two cells left

#### Scenario: Two cells apart get a frame each
- **WHEN** the player reaches `lookAtLine`'s third beat
- **THEN** row 6, column 1 and row 6, column 3 are each framed, the clue between them is not, and the panel holds the step's three sentences

#### Scenario: Box 4 takes row 6's place
- **WHEN** the player moves from `lookAtLine`'s last beat to `boxTaken`'s first
- **THEN** row 6 stops being coloured, box 4 is coloured and framed whole, row 6, columns 1 and 3 stay marked as the pattern, and the panel starts again with `boxTaken`'s first sentence

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `boxTaken`'s second beat
- **THEN** the 5 in row 5, column 3 is shown removed and that cell alone is framed, the bubble covers neither that cell nor the two pattern cells, and the technique is named only on the third beat

#### Scenario: The practice frames what its prompt names
- **WHEN** the player reaches the guided practice that asks for row 7's two cells
- **THEN** row 7 is framed, no tap ripple is shown, and nothing marks the two cells to find

##### Example: Claiming's beats
| Step | Beat | Range | Pattern | Removed | Framed |
| ---- | ---- | ----- | ------- | ------- | ------ |
| `lookAtLine` | 1 | row 6 | none | none | row 6 |
| `lookAtLine` | 2 | row 6 | row 6, column 1 | none | row 6, column 1 |
| `lookAtLine` | 3 | row 6 | row 6, columns 1 and 3 | none | row 6, columns 1 and 3 |
| `boxTaken` | 1 | box 4 | row 6, columns 1 and 3 | none | box 4 |
| `boxTaken` | 2 | box 4 | row 6, columns 1 and 3 | 5 in row 5, column 3 | row 5, column 3 |
| `boxTaken` | 3 | box 4 | row 6, columns 1 and 3 | 5 in row 5, column 3 | row 6, columns 1 and 3 |
| `notOneBox` | 1 | row 6 | row 6, column 3 | none | row 6, column 3 |
| `notOneBox` | 2 | row 6 | row 6, columns 3 and 7 | none | row 6, column 7 |

##### Example: Claiming's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap row 7's cells for 5 | row 7 | none |
| guided, remove 5 from box 9 | box 9 | none |
| on their own, tap column 9's cells | column 9 | none |
| on their own, remove 3 from box 6 | box 6 | none |

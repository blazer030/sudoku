## MODIFIED Requirements

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead, and a beat about one of the game's controls carries that control); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and no count of beats. The step SHALL move forward one beat when the player taps the bubble, taps the board or presses the bar's main action; moving forward from the last beat SHALL go to the next step. The bar's previous button SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Filling in, Hidden Single, Naked Single, Pointing, Claiming, Naked Pair, Hidden Pair and Naked Subset, which the owner laid out again step by step. The steps with beats SHALL be: Filling in `notes`, `undo`, `hint` and `autoNotes`; Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `lookAtLine`, `boxTaken` and `notOneBox`; Naked Pair `lookAtRow`, `taken`, `notSame` and `anyHouse`; Hidden Pair `lookAtDigit`, `taken` and `notSame`; Naked Subset `threeCells`, `taken`, `notThree` and `quad`; Hidden Subset `threeDigits`, `remove`, `complement`, `quad` and `quadRemove`; X-Wing `rowOne`, `rowTwo`, `caseOne`, `caseTwo` and `remove`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules, and Filling in's `fill` and `tapToLight`, SHALL keep whole sentences. Practice steps and explanation steps told at once SHALL have no beats and no replay button; their bubble is told of in "Every sentence is told in the bubble". The game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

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

### Requirement: Naked Subset is told as the owner laid it out
Naked Subset, the lesson on the naked triple and quad, SHALL have 9 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`NakedSubset.dc.html` version 2, 2026-12-23): `threeCells`, `taken`, `notThree`, `quad`, the guided practice tapping column 1's three cells, the guided practice removing a candidate from column 1, the practice on their own tapping box 9's three cells, the practice on their own removing a candidate from box 9, and the closing step. `threeCells`, `taken` and `notThree` SHALL share one board, the first two with row 1 coloured and `notThree` with row 2 coloured; `quad` SHALL have its own board with row 4 coloured; on all four the rest is dimmed. `threeCells` SHALL be four beats: the first frames the whole of row 1 with no cell marked as the pattern, the second marks and frames row 1, columns 3 and 4 in one frame, the third adds row 1, column 9 to both, in a frame of its own, and the fourth keeps those marks and says that three cells with three digits use them all. `taken` SHALL be three beats with the three pattern cells kept: the first frames the whole of row 1, the second removes 1 from row 1, column 7 and frames that cell alone, the third frames the three cells and names the technique. `notThree` SHALL be two beats showing three cells that are no triple, both framing row 2, columns 6, 7 and 8 in one frame, with no cell marked as the pattern, no digit stressed and nothing removed. `quad` SHALL be four beats: the first says that the board is a new one and marks and frames row 4, columns 1, 2 and 3 in one frame, the second adds row 4, column 6 to both, in a frame of its own, the third removes 9 from row 4, column 9 and frames that cell alone, the fourth frames the four cells and names the technique. Each technique's name SHALL come after its removal. In `threeCells` and `taken` the pattern cells' 1s, 7s and 8s SHALL be stressed, and in `quad` their 6s, 7s, 8s and 9s. No beat's bubble SHALL cover a cell the beat frames. The practices SHALL frame column 1, column 1, box 9 and box 9, in that order, and SHALL NOT show the tap ripple, as where to tap is found by reasoning first. The prompt that asks for column 1's cells SHALL first say that columns have naked triples too, and the prompt that asks for box 9's cells SHALL first say that boxes do; the practices' boards and hints SHALL stay as they were, the last hint giving the answer.

#### Scenario: The row is looked at first
- **WHEN** the player opens Naked Subset
- **THEN** row 1 is coloured and framed whole, and no cell is marked as the pattern

#### Scenario: The three cells together
- **WHEN** the player reaches `threeCells`' third beat
- **THEN** row 1, columns 3, 4 and 9 are marked as the pattern with their 1s, 7s and 8s stressed, columns 3 and 4 share one frame, and column 9 has its own

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `taken`'s second beat
- **THEN** the 1 in row 1, column 7 is shown removed and that cell alone is framed, and the technique is named only on the third beat

#### Scenario: Three cells that are no triple
- **WHEN** the player reaches `notThree`'s second beat
- **THEN** row 2, columns 6, 7 and 8 share one frame, no cell is marked as the pattern, and nothing is shown removed

#### Scenario: Four cells on a new board
- **WHEN** the player moves from `notThree`'s last beat to `quad`
- **THEN** the board changes to the quad's, the bubble says that it is a new board, and row 4, columns 1, 2 and 3 share one frame

#### Scenario: The quad is removed from, then named
- **WHEN** the player moves through `quad`'s third and fourth beats
- **THEN** the third shows the 9 in row 4, column 9 removed with that cell alone framed, and the fourth frames the four cells, names the technique, and the bar's main action offers the practice

#### Scenario: The practice in a column
- **WHEN** the player reaches the guided practice that asks for column 1's three cells
- **THEN** column 1 is framed, the prompt says that columns have naked triples too, no tap ripple is shown, and nothing marks the three cells to find

#### Scenario: Removing from the box on their own
- **WHEN** the player reaches the practice on their own that removes a candidate from box 9
- **THEN** the whole of box 9 is framed, and the bubble covers no cell of box 9

##### Example: Naked Subset's beats
| Step | Beat | Coloured | Pattern | Removed | Framed | Bubble points at |
| ---- | ---- | -------- | ------- | ------- | ------ | ---------------- |
| `threeCells` | 1 | row 1 | none | none | row 1 | row 1, column 5 |
| `threeCells` | 2 | row 1 | row 1, columns 3 and 4 | none | row 1, columns 3 and 4 | row 1, column 3 |
| `threeCells` | 3 | row 1 | row 1, columns 3, 4 and 9 | none | row 1, columns 3, 4 and 9 | row 1, column 9 |
| `threeCells` | 4 | row 1 | row 1, columns 3, 4 and 9 | none | row 1, columns 3, 4 and 9 | row 1, column 4 |
| `taken` | 1 | row 1 | row 1, columns 3, 4 and 9 | none | row 1 | row 1, column 5 |
| `taken` | 2 | row 1 | row 1, columns 3, 4 and 9 | 1 in row 1, column 7 | row 1, column 7 | row 1, column 7 |
| `taken` | 3 | row 1 | row 1, columns 3, 4 and 9 | 1 in row 1, column 7 | row 1, columns 3, 4 and 9 | row 1, column 4 |
| `notThree` | 1 | row 2 | none | none | row 2, columns 6, 7 and 8 | row 2, column 7 |
| `notThree` | 2 | row 2 | none | none | row 2, columns 6, 7 and 8 | row 2, column 7 |
| `quad` | 1 | row 4 | row 4, columns 1, 2 and 3 | none | row 4, columns 1, 2 and 3 | row 4, column 2 |
| `quad` | 2 | row 4 | row 4, columns 1, 2, 3 and 6 | none | row 4, columns 1, 2, 3 and 6 | row 4, column 6 |
| `quad` | 3 | row 4 | row 4, columns 1, 2, 3 and 6 | 9 in row 4, column 9 | row 4, column 9 | row 4, column 9 |
| `quad` | 4 | row 4 | row 4, columns 1, 2, 3 and 6 | 9 in row 4, column 9 | row 4, columns 1, 2, 3 and 6 | row 4, column 2 |

##### Example: Naked Subset's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap column 1's three cells | column 1 | none |
| guided, remove a candidate from column 1 | column 1 | none |
| on their own, tap box 9's three cells | box 9 | none |
| on their own, remove a candidate from box 9 | box 9 | none |

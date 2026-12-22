## MODIFIED Requirements

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead, and a beat about one of the game's controls carries that control); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and no count of beats. The step SHALL move forward one beat when the player taps the bubble, taps the board or presses the bar's main action; moving forward from the last beat SHALL go to the next step. The bar's previous button SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Filling in, Hidden Single, Naked Single, Pointing, Claiming, Naked Pair and Hidden Pair, which the owner laid out again step by step. The steps with beats SHALL be: Filling in `notes`, `undo`, `hint` and `autoNotes`; Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `lookAtLine`, `boxTaken` and `notOneBox`; Naked Pair `lookAtRow`, `taken`, `notSame` and `anyHouse`; Hidden Pair `lookAtDigit`, `taken` and `notSame`; Naked Subset `threeCells`, `remove`, `quad` and `quadRemove`; Hidden Subset `threeDigits`, `remove`, `complement`, `quad` and `quadRemove`; X-Wing `rowOne`, `rowTwo`, `caseOne`, `caseTwo` and `remove`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules, and Filling in's `fill` and `tapToLight`, SHALL keep whole sentences. Practice steps and explanation steps told at once SHALL have no beats and no replay button; their bubble is told of in "Every sentence is told in the bubble". The game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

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

---

## ADDED Requirements

### Requirement: Hidden Pair is told as the owner laid it out
Hidden Pair SHALL have 8 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`HiddenPair.dc.html` version 2, 2026-12-23): `lookAtDigit`, `taken`, `notSame`, the guided practice tapping column 7's two cells, the guided practice removing a candidate from the pair, the practice on their own tapping box 3's two cells, the practice on their own removing candidates from the pair, and the closing step. The three explanation steps SHALL share one board, with row 9 coloured and the rest dimmed. `lookAtDigit` SHALL be three beats, each framing row 9, column 6 and row 9, column 8, each in its own frame: the first leaves only the candidate 2s undimmed, the second only the candidate 9s, the third dims neither digit alone but marks the two cells as the pattern with 2 and 9 stressed. `taken` SHALL be four beats with the two pattern cells kept: the first frames the two cells, the second removes 4 from row 9, column 8 and frames that cell alone, the third frames the two cells and says that the candidate removed is in the pair's own cell, the fourth frames the two cells and names the technique; the name SHALL come after the removal. `notSame` SHALL be two beats showing two digits that are no pair, with no cell marked as the pattern and nothing removed: the first leaves only the candidate 1s undimmed and frames row 9, column 3 and row 9, column 7; the second leaves only the candidate 8s undimmed and frames row 9, columns 2 and 3 in one frame. No beat's bubble SHALL cover a cell the beat frames. The practices SHALL frame column 7, the pair's two cells, box 3 and box 3, in that order, and SHALL NOT show the tap ripple, as where to tap is found by reasoning first. The prompt of the practice in column 7 SHALL first say that columns have hidden pairs too, and the prompt that asks for box 3's cells SHALL first say that boxes do; the practices' boards and hints SHALL stay as they were, the last hint giving the answer.

#### Scenario: A digit is looked at first
- **WHEN** the player opens Hidden Pair
- **THEN** row 9 is coloured, only the candidate 2s are undimmed, row 9, column 6 and row 9, column 8 are each framed, and no cell is marked as the pattern

#### Scenario: Both digits together
- **WHEN** the player moves from `lookAtDigit`'s second beat to its third
- **THEN** row 9's other candidates are no longer dimmed for the sake of the 9s, and the two framed cells are marked as the pattern with their 2s and 9s stressed

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `taken`'s second beat
- **THEN** the 4 in row 9, column 8 is shown removed and that cell alone is framed, and the technique is named only on the fourth beat

#### Scenario: Two digits that are no pair
- **WHEN** the player reaches `notSame`'s second beat
- **THEN** only the candidate 8s are undimmed, row 9, columns 2 and 3 share one frame, nothing is shown removed, and the bar's main action offers the practice

#### Scenario: The practice in a column
- **WHEN** the player reaches the guided practice that asks for column 7's two cells
- **THEN** column 7 is framed, the prompt says that columns have hidden pairs too, no tap ripple is shown, and nothing marks the two cells to find

#### Scenario: Removing from the pair on their own
- **WHEN** the player reaches the practice on their own that removes candidates from the pair in box 3
- **THEN** the whole of box 3 is framed, and the bubble covers no cell of box 3

##### Example: Hidden Pair's beats
| Step | Beat | Undimmed digit | Pattern | Removed | Framed | Bubble points at |
| ---- | ---- | -------------- | ------- | ------- | ------ | ---------------- |
| `lookAtDigit` | 1 | 2 | none | none | row 9, columns 6 and 8 | row 9, column 6 |
| `lookAtDigit` | 2 | 9 | none | none | row 9, columns 6 and 8 | row 9, column 8 |
| `lookAtDigit` | 3 | none alone | row 9, columns 6 and 8 | none | row 9, columns 6 and 8 | row 9, column 8 |
| `taken` | 1 | none alone | row 9, columns 6 and 8 | none | row 9, columns 6 and 8 | row 9, column 8 |
| `taken` | 2 | none alone | row 9, columns 6 and 8 | 4 in row 9, column 8 | row 9, column 8 | row 9, column 8 |
| `taken` | 3 | none alone | row 9, columns 6 and 8 | 4 in row 9, column 8 | row 9, columns 6 and 8 | row 9, column 8 |
| `taken` | 4 | none alone | row 9, columns 6 and 8 | 4 in row 9, column 8 | row 9, columns 6 and 8 | row 9, column 8 |
| `notSame` | 1 | 1 | none | none | row 9, columns 3 and 7 | row 9, column 3 |
| `notSame` | 2 | 8 | none | none | row 9, columns 2 and 3 | row 9, column 2 |

##### Example: Hidden Pair's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap column 7's two cells | column 7 | none |
| guided, remove a candidate from the pair | row 2, column 7 and row 7, column 7 | none |
| on their own, tap box 3's two cells | box 3 | none |
| on their own, remove candidates from the pair | box 3 | none |


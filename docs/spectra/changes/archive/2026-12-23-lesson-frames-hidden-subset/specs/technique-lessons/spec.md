## MODIFIED Requirements

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead, and a beat about one of the game's controls carries that control); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and no count of beats. The step SHALL move forward one beat when the player taps the bubble, taps the board or presses the bar's main action; moving forward from the last beat SHALL go to the next step. The bar's previous button SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Filling in, Hidden Single, Naked Single, Pointing, Claiming, Naked Pair, Hidden Pair, Naked Subset and Hidden Subset, which the owner laid out again step by step. The steps with beats SHALL be: Filling in `notes`, `undo`, `hint` and `autoNotes`; Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `lookAtLine`, `boxTaken` and `notOneBox`; Naked Pair `lookAtRow`, `taken`, `notSame` and `anyHouse`; Hidden Pair `lookAtDigit`, `taken` and `notSame`; Naked Subset `threeCells`, `taken`, `notThree` and `quad`; Hidden Subset `lookAtDigit`, `taken`, `complement`, `notThree` and `quad`; X-Wing `rowOne`, `rowTwo`, `caseOne`, `caseTwo` and `remove`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules, and Filling in's `fill` and `tapToLight`, SHALL keep whole sentences. Practice steps and explanation steps told at once SHALL have no beats and no replay button; their bubble is told of in "Every sentence is told in the bubble". The game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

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

### Requirement: Complementary subsets
The Hidden Triple and Quad lesson SHALL show, after its hidden triple, that the other empty cells of the same house form a naked group of their own, SHALL say that this always holds in a row, a column or a box and that both groups remove the same candidates, and SHALL say that finding either group is enough, that one of the two always has four cells or fewer, and that the smaller one is the one to look for. The complementary group shown SHALL have between two and four cells, and the candidates it removes from the house SHALL be the ones the hidden triple's step showed removed, still shown removed while the lesson tells of them.

#### Scenario: The other cells form a group
- **WHEN** the player reaches the second beat of the step after the hidden triple
- **THEN** the house's other empty cells are marked, together holding exactly as many candidates as there are cells

#### Scenario: Both groups remove the same candidates
- **WHEN** the player reaches the beat that says both groups remove the same candidates
- **THEN** the candidates the hidden triple removed are shown removed, and the cells they are in are framed

#### Scenario: The claim is checked
- **WHEN** the lesson content tests run
- **THEN** they fail if the marked cells' candidates, taken together, do not number exactly as many as the cells, if there are fewer than two or more than four cells, or if the group's digits would remove other candidates from the house than the ones shown removed

## ADDED Requirements

### Requirement: Hidden Subset is told as the owner laid it out
Hidden Subset, the lesson on the hidden triple and quad, SHALL have 11 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`HiddenSubset.dc.html` version 2, 2026-12-23): `lookAtDigit`, `taken`, `complement`, `newBoard`, `notThree`, `quad`, the guided practice tapping box 6's three cells, the guided practice removing candidates from the triple, the practice on their own tapping column 8's three cells, the practice on their own removing candidates from the triple, and the closing step. `lookAtDigit`, `taken` and `complement` SHALL share one board, with row 8 coloured; `newBoard`, `notThree` and `quad` SHALL share another, with column 3 coloured; on all six the rest is dimmed. Cells side by side SHALL share one frame, and cells apart SHALL each have their own.

`lookAtDigit` SHALL be four beats: the first three each leave one digit's candidates undimmed, 5, then 8, then 7, frame the cells of row 8 that hold it and mark no pattern, the third saying that no digit needs all three cells; the fourth dims no digit alone, marks and frames the three cells as the pattern with 5, 7 and 8 stressed, and says that the three digits must take them. `taken` SHALL be four beats with the three pattern cells kept: the first frames them, the second removes 1 from row 8, column 8 and frames that cell alone, the third removes 1 from row 8, column 9 and frames that cell alone, and the fourth frames the three cells and names the technique. `complement` SHALL be five beats, with the two removed 1s still shown removed throughout: the first frames row 8, columns 4, 5 and 6, the second marks them as the pattern with 1, 6 and 9 stressed and calls them a naked triple, the third marks both groups, frames the whole of row 8 and says that this always holds, the fourth frames row 8, columns 8 and 9 and says that both groups remove the same candidates, and the fifth frames the whole of row 8 and says to look for the smaller group.

`newBoard` SHALL be told at once, not in beats: it says that the board is a new one, frames the whole of column 3 and marks the quad's four cells with 2, 3 and 6 stressed, its bubble standing clear of column 3. `notThree` SHALL be two beats, both framing those four cells with 2, 3 and 6 stressed and nothing removed, showing that three digits spread over four cells are no triple. `quad` SHALL be four beats: the first leaves only the candidate 9s undimmed and frames column 3, rows 4 and 5, the second frames the four cells with 2, 3, 6 and 9 stressed, the third removes every other candidate from the four cells, and the fourth names the technique. Each technique's name SHALL come after its removal.

On `lookAtDigit`, `taken`, `complement` and `newBoard` no bubble SHALL cover a cell its step or beat frames. On `notThree` and `quad` the bubble stands between frames only two rows apart, so in styles whose type is wider or set with more room between lines it MAY reach over part of a framed cell; the player can hide the bubble to see the whole board. The practices SHALL frame box 6, the triple's three cells, column 8 and the triple's three cells, in that order, and SHALL NOT show the tap ripple, as where to tap is found by reasoning first. The prompt that asks for box 6's cells SHALL first say that boxes have hidden triples too, and the prompt that asks for column 8's cells SHALL first say that columns do; the practices' boards and hints SHALL stay as they were, the last hint giving the answer.

#### Scenario: A digit is looked at first
- **WHEN** the player opens Hidden Subset
- **THEN** row 8 is coloured, only the candidate 5s are undimmed, row 8, column 2 and row 8, column 8 are each framed, and no cell is marked as the pattern

#### Scenario: The three digits together
- **WHEN** the player moves from `lookAtDigit`'s third beat to its fourth
- **THEN** no digit is left undimmed alone, and row 8, columns 2, 8 and 9 are marked as the pattern with their 5s, 7s and 8s stressed

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `taken`'s third beat
- **THEN** the 1s in row 8, columns 8 and 9 are shown removed and column 9's cell alone is framed, and the technique is named only on the fourth beat

#### Scenario: The new board's bubble leaves the column clear
- **WHEN** the player moves from `complement`'s last beat to `newBoard` on a phone screen 390 by 844 or 375 by 667
- **THEN** the board changes to the quad's, the whole of column 3 is framed, the bubble says that it is a new board and stands below the board, covering no cell of column 3, and there is no replay button

#### Scenario: Three digits that are no triple
- **WHEN** the player reaches `notThree`'s second beat
- **THEN** column 3, rows 1, 4, 5 and 7 are framed with their 2s, 3s and 6s stressed, and nothing is shown removed

#### Scenario: The quad is removed from, then named
- **WHEN** the player moves through `quad`'s third and fourth beats
- **THEN** the third shows every candidate of the four cells other than 2, 3, 6 and 9 removed, and the fourth keeps them removed, names the technique, and the bar's main action offers the practice

#### Scenario: The practice in a box
- **WHEN** the player reaches the guided practice that asks for box 6's three cells
- **THEN** box 6 is framed, the prompt says that boxes have hidden triples too, no tap ripple is shown, and nothing marks the three cells to find

#### Scenario: Removing from the triple on their own
- **WHEN** the player reaches the practice on their own that removes candidates from the triple in column 8
- **THEN** column 8, rows 1, 2 and 9 are framed, rows 1 and 2 in one frame, and the bubble covers none of the three cells

##### Example: Hidden Subset's explanation
| Step | Beat | Coloured | Undimmed digit | Stressed | Pattern | Removed | Framed | Bubble points at |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| `lookAtDigit` | 1 | row 8 | 5 | none | none | none | row 8, columns 2 and 8 | row 8, column 2 |
| `lookAtDigit` | 2 | row 8 | 8 | none | none | none | row 8, columns 2 and 9 | row 8, column 9 |
| `lookAtDigit` | 3 | row 8 | 7 | none | none | none | row 8, columns 2, 8 and 9 | row 8, column 8 |
| `lookAtDigit` | 4 | row 8 | none alone | 5, 7, 8 | row 8, columns 2, 8 and 9 | none | row 8, columns 2, 8 and 9 | row 8, column 8 |
| `taken` | 1 | row 8 | none alone | 5, 7, 8 | row 8, columns 2, 8 and 9 | none | row 8, columns 2, 8 and 9 | row 8, column 8 |
| `taken` | 2 | row 8 | none alone | 5, 7, 8 | row 8, columns 2, 8 and 9 | 1 in row 8, column 8 | row 8, column 8 | row 8, column 8 |
| `taken` | 3 | row 8 | none alone | 5, 7, 8 | row 8, columns 2, 8 and 9 | 1 in row 8, columns 8 and 9 | row 8, column 9 | row 8, column 9 |
| `taken` | 4 | row 8 | none alone | 5, 7, 8 | row 8, columns 2, 8 and 9 | 1 in row 8, columns 8 and 9 | row 8, columns 2, 8 and 9 | row 8, column 8 |
| `complement` | 1 | row 8 | none alone | none | none | 1 in row 8, columns 8 and 9 | row 8, columns 4, 5 and 6 | row 8, column 5 |
| `complement` | 2 | row 8 | none alone | 1, 6, 9 | row 8, columns 4, 5 and 6 | 1 in row 8, columns 8 and 9 | row 8, columns 4, 5 and 6 | row 8, column 5 |
| `complement` | 3 | row 8 | none alone | 1, 5, 6, 7, 8, 9 | row 8, columns 2, 4, 5, 6, 8 and 9 | 1 in row 8, columns 8 and 9 | row 8 | row 8, column 5 |
| `complement` | 4 | row 8 | none alone | 1, 5, 6, 7, 8, 9 | row 8, columns 2, 4, 5, 6, 8 and 9 | 1 in row 8, columns 8 and 9 | row 8, columns 8 and 9 | row 8, column 8 |
| `complement` | 5 | row 8 | none alone | 1, 5, 6, 7, 8, 9 | row 8, columns 2, 4, 5, 6, 8 and 9 | 1 in row 8, columns 8 and 9 | row 8 | row 8, column 5 |
| `newBoard` | told at once | column 3 | none alone | 2, 3, 6 | column 3, rows 1, 4, 5 and 7 | none | column 3 | column 3, from below the board |
| `notThree` | 1 | column 3 | none alone | 2, 3, 6 | column 3, rows 1, 4, 5 and 7 | none | column 3, rows 1, 4, 5 and 7 | row 1, column 3 |
| `notThree` | 2 | column 3 | none alone | 2, 3, 6 | column 3, rows 1, 4, 5 and 7 | none | column 3, rows 1, 4, 5 and 7 | row 1, column 3 |
| `quad` | 1 | column 3 | 9 | none | column 3, rows 1, 4, 5 and 7 | none | column 3, rows 4 and 5 | row 4, column 3 |
| `quad` | 2 | column 3 | none alone | 2, 3, 6, 9 | column 3, rows 1, 4, 5 and 7 | none | column 3, rows 1, 4, 5 and 7 | row 4, column 3 |
| `quad` | 3 | column 3 | none alone | 2, 3, 6, 9 | column 3, rows 1, 4, 5 and 7 | 5 and 8 in row 1, 8 in row 4, 5 and 7 in row 5, 4 and 5 in row 7 | column 3, rows 1, 4, 5 and 7 | row 4, column 3 |
| `quad` | 4 | column 3 | none alone | 2, 3, 6, 9 | column 3, rows 1, 4, 5 and 7 | 5 and 8 in row 1, 8 in row 4, 5 and 7 in row 5, 4 and 5 in row 7 | column 3, rows 1, 4, 5 and 7 | row 4, column 3 |

##### Example: Hidden Subset's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap box 6's three cells | box 6 | none |
| guided, remove candidates from the triple | row 4, columns 8 and 9, and row 6, column 8 | none |
| on their own, tap column 8's three cells | column 8 | none |
| on their own, remove candidates from the triple | column 8, rows 1, 2 and 9 | none |

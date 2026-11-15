## ADDED Requirements

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about; a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and, when the step has more than one beat, its count (such as "1/2"). The step SHALL move forward one beat when the player taps the bubble, taps the board, presses the panel's Next button or the step navigator's next arrow; moving forward from the last beat SHALL go to the next step. The navigator's previous arrow SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Steps reached by the step dots SHALL start at their first beat. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Hidden Single, which the owner laid out again step by step. The steps with beats SHALL be: Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Pointing `sameLine`, `remove` and `notOneLine`; Claiming `sameBox`, `remove` and `notOneBox`; Naked Pair `sameTwo` and `remove`; Hidden Pair `remove`; Naked Subset `threeCells`, `remove`, `quad` and `quadRemove`; Hidden Subset `threeDigits`, `remove`, `complement`, `quad` and `quadRemove`; X-Wing `rowOne`, `rowTwo`, `caseOne`, `caseTwo` and `remove`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules, Filling in and Naked Single SHALL keep whole sentences. Practice steps, hints, the game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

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

### Requirement: The panel keeps the sentences told so far
On a step with beats, the explanation panel SHALL tell the beats' sentences as they come. In a window at least 720px tall it SHALL show every sentence up to the current beat as one paragraph, the current one marked in the lit cell's colour and the earlier ones dimmed, so after the last beat it holds the whole explanation. In a window shorter than 720px it SHALL show only the sentences of the beats already passed, the newest at the bottom and kept in view, and on the first beat a line saying that told sentences stay there; the current sentence SHALL then appear only in the bubble. The bubble SHALL announce its sentence to screen readers, and the panel of a step with beats SHALL NOT announce it again.

#### Scenario: A tall window grows the paragraph
- **WHEN** the player reaches the second beat of XY-Chain's `cells` in a 390 × 844 window
- **THEN** the panel shows the first two sentences, the second marked and the first dimmed

#### Scenario: A short window keeps what was said
- **WHEN** the player reaches the second beat of XY-Chain's `cells` in a 320 × 568 window
- **THEN** the panel shows only the first sentence, and the second appears only in the bubble

#### Scenario: The first beat in a short window
- **WHEN** the player enters a step with beats in a 320 × 568 window
- **THEN** the panel shows the line saying told sentences stay there

### Requirement: Beats are verified against the full marks
The lesson content tests SHALL check every step with beats: its full marks, the base marks with every beat added, SHALL give the same board and links as the marks the step had before this change (Hidden Single excepted, as laid out again by the owner); the solver SHALL still check any removal against the full marks; every beat SHALL have its sentence in both languages; and the cell each beat points at SHALL be one of the cells that beat changes, or, for a beat that adds no marks or links, the cell of the beat before it; on a step whose beats frame where they look, the cell each beat points at SHALL lie in that beat's frame.

#### Scenario: A beat that changes the full picture
- **WHEN** a step's beats, added together, mark a cell differently from the step's earlier marks
- **THEN** the lesson content tests fail and name the step

#### Scenario: Every listed step has beats
- **WHEN** the lesson content tests run
- **THEN** they fail if any of the listed steps has no beats

#### Scenario: A beat points at a cell it does not change
- **WHEN** a beat that adds marks points at a cell it leaves as it was, or a beat that adds nothing points at a cell other than the last beat's
- **THEN** the lesson content tests fail and name the step and the beat

### Requirement: Hidden Single is told as the owner laid it out
Hidden Single SHALL have 17 steps, in this order: `lookAtBox` (one beat, box 1 framed), `firstRow`, `secondRow`, `onlyCell`, `lookAtRow` (one beat, row 9 framed), `rowColumn`, `rowBox`, `rowOnly` (one beat), `supposeFits`, `supposeFollows`, `supposeFails`, `onlyCertain`, a practice lighting any 3, the practice placing box 2's 3, the practice placing row 7's 8, the practice on their own, and the closing step. Each beat SHALL frame the place its sentence is about: the house itself when the sentence asks to look at one, or otherwise the cell the sentence names, the house it lies in only coloured as the range. A beat SHALL light only what it talks about: digits lit by an earlier step are not lit again, and a beat MAY put its own range in place of the one before it, or clear it. The step on looking at boxes first (`boxesFirst`) and `rowOnly`'s second beat SHALL be gone, as they repeated what came before. The lighting practice SHALL show where to tap with the tap ripple and SHALL have no hints.

#### Scenario: The first row's 7
- **WHEN** the player reaches `firstRow`'s first beat
- **THEN** row 1 is coloured as the range, row 1, column 7 is lit and framed, box 1 is not coloured, and no other cell is framed

#### Scenario: A beat that moves the range
- **WHEN** the player moves from `supposeFollows`'s first beat to its second
- **THEN** column 4 stops being coloured, row 6 is coloured, and row 6, column 3 is framed

##### Example: Hidden Single's frames
| Step | Beat | Range | Framed |
| ---- | ---- | ----- | ------ |
| `lookAtBox` | 1 | box 1 | box 1 |
| `firstRow` | 2 | row 1 | row 1, columns 1–3 |
| `onlyCell` | 1–3 | box 1 | row 3, column 3 |
| `rowBox` | 2 | box 9 | row 9, columns 7–9 |
| `supposeFits` | 2 | none | row 8, column 4 |
| `supposeFails` | 1 | column 3 | row 3, column 3 |

### Requirement: Filling in teaches lighting a digit
Filling in SHALL have 8 steps: filling a digit, its practice, the tip that tapping a digit on the board lights every matching digit (each 7 on the board lit and framed), a practice lighting any 3, notes, their practice, Auto Notes, and the closing step, whose takeaway names lighting a digit too. The tip SHALL NOT name Hidden Single, as the basics can be taken in any order. Every practice in Filling in SHALL show where to tap with the tap ripple; the lighting practice SHALL have no hints.

#### Scenario: Lighting before notes
- **WHEN** the player finishes Filling in's first practice
- **THEN** the next step is the tip on lighting digits, with each 7 on the board framed, followed by a practice lighting any 3

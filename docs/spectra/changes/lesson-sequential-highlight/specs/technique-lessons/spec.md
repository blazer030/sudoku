## ADDED Requirements

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text follows one argument from cell to cell SHALL show its marks in beats. Each beat SHALL carry its own short sentence and the cell it is about. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and its count (such as "1/2"). The step SHALL move forward one beat when the player taps the bubble, taps the board, presses the panel's Next button or the step navigator's next arrow; moving forward from the last beat SHALL go to the next step. The navigator's previous arrow SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat. Steps reached by the step dots SHALL start at their first beat. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change. The steps with beats SHALL be: Naked Triple `threeCells`, Hidden Triple `remove`, X-Wing and Swordfish `caseOne` and `caseTwo`, XY-Wing `ends`, `caseOne` and `caseTwo`, W-Wing `caseOne` and `caseTwo`, XYZ-Wing `ends`, X-Chain `ends`, and XY-Chain `cells`, `start`, `middle` and `ends`. Practice steps, hints, the game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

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
The lesson content tests SHALL check every step with beats: its full marks, the base marks with every beat added, SHALL give the same board and links as the marks the step had before this change; the solver SHALL still check any removal against the full marks; every beat SHALL have its sentence in both languages; and the cell each beat points at SHALL be one of the cells that beat changes.

#### Scenario: A beat that changes the full picture
- **WHEN** a step's beats, added together, mark a cell differently from the step's earlier marks
- **THEN** the lesson content tests fail and name the step

#### Scenario: Every listed step has beats
- **WHEN** the lesson content tests run
- **THEN** they fail if any of the listed steps has no beats

#### Scenario: A beat points at a cell it does not change
- **WHEN** a beat's cell is one the beat leaves as it was
- **THEN** the lesson content tests fail and name the step and the beat

## ADDED Requirements

### Requirement: Arguments light up in the order the text tells them
An explanation step whose text follows one argument from cell to cell SHALL show its marks in beats: first the step's base marks, then each beat added in the order the text names its cells, ending on the full marks, which SHALL be the same as the step showed before this change. The steps listed in lesson-refinement's design as waiting for this animation SHALL each have beats: Naked Triple `threeCells`, Hidden Triple `remove`, X-Wing and Swordfish `caseOne` and `caseTwo`, XY-Wing `ends`, `caseOne` and `caseTwo`, W-Wing `caseOne` and `caseTwo`, XYZ-Wing `ends`, X-Chain `ends`, and XY-Chain `cells`, `start`, `middle` and `ends`. Practice steps, hints, the game's hint mode, the Walkthrough and Game Review SHALL NOT light up in beats.

#### Scenario: Entering a step plays it once
- **WHEN** the player moves to X-Wing's `caseOne`
- **THEN** the board first shows the four corners with their links, then lights row 1, column 3, then row 7, column 7, and stays on that full picture

##### Example: beat timing
| Time after entering | Shown |
| ------------------- | ----- |
| 0 ms | base marks |
| 700 ms | base marks and the first beat |
| 1400 ms | full marks |
| 5000 ms | full marks |

#### Scenario: Leaving and coming back
- **WHEN** the player moves on before the last beat and then comes back to the step
- **THEN** the step plays again from its base marks, and no beat of it is added while another step is shown

#### Scenario: Replay
- **WHEN** the player presses the replay button beside the step's stage tag, during or after the beats
- **THEN** the board returns to the base marks and plays every beat again in order

#### Scenario: No replay without beats
- **WHEN** an explanation step has no beats, or the step is a practice step
- **THEN** no replay button is shown and the board shows the full marks at once

#### Scenario: Motion off keeps the order
- **WHEN** motion effects are off in Settings, or the system asks for reduced motion, and the player enters a step with beats
- **THEN** the beats are added in the same order at the same times, each cell changing to its new look at once, without a light-up effect or a colour transition, its frame shown with it, and replay still works

#### Scenario: The replay button follows the language
- **WHEN** the player switches the language on a step with beats
- **THEN** the replay button's accessible name switches language

### Requirement: Beats are verified against the full marks
The lesson content tests SHALL check every step with beats: its full marks, the base marks with every beat added, SHALL give the same board and links as the marks the step had before this change, and the solver SHALL still check any removal against the full marks.

#### Scenario: A beat that changes the full picture
- **WHEN** a step's beats, added together, mark a cell differently from the step's earlier marks
- **THEN** the lesson content tests fail and name the step

#### Scenario: Every listed step has beats
- **WHEN** the lesson content tests run
- **THEN** they fail if any of the listed steps has no beats

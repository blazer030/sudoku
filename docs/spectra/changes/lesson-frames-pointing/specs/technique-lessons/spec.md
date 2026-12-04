## MODIFIED Requirements

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and, when the step has more than one beat, its count (such as "1/2"). The step SHALL move forward one beat when the player taps the bubble, taps the board, presses the panel's Next button or the step navigator's next arrow; moving forward from the last beat SHALL go to the next step. The navigator's previous arrow SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Steps reached by the step dots SHALL start at their first beat. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Hidden Single, Naked Single and Pointing, which the owner laid out again step by step. The steps with beats SHALL be: Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `toCandidates`, `autoNotes`, `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `sameBox`, `remove` and `notOneBox`; Naked Pair `sameTwo` and `remove`; Hidden Pair `remove`; Naked Subset `threeCells`, `remove`, `quad` and `quadRemove`; Hidden Subset `threeDigits`, `remove`, `complement`, `quad` and `quadRemove`; X-Wing `rowOne`, `rowTwo`, `caseOne`, `caseTwo` and `remove`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules and Filling in SHALL keep whole sentences. Practice steps, hints, the game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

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

### Requirement: Pointing is told as the owner laid it out
Pointing SHALL have 10 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`Pointing.dc.html`: version 1, and version 2 for its first two steps, both 2026-12-04): `toCandidates`, `autoNotes`, `lookAtBox`, `lineTaken`, `notOneLine`, the guided practice tapping box 9's two cells for 1, the guided practice removing 1 from column 9, the practice on their own tapping box 8's cells for 3, the practice on their own removing 3 from column 4, and the closing step. `toCandidates` SHALL be three beats: the first colours and frames row 1, column 2 and says its small digits are its candidates; the second colours and frames row 1 in its place and says row 1 already has 4 to 9, so the cell can only be 1, 2 or 3; the third colours nothing, frames the whole board and says most techniques from here on remove candidates. `autoNotes` SHALL be told on the Settings screen's input group, in place of the board, in three beats: the first frames Auto Notes at Start and says candidates are written as notes in a game; the second frames Auto-Clear Notes; the third frames both and says both are on by default, while the candidates a technique removes are still the player's to find. The settings SHALL be named as the Settings screen names them. `lookAtBox` SHALL be three beats, whose sentences gather in the panel, with box 3 coloured and only the candidate 2s undimmed: the first frames box 3, the second marks row 1, column 8 as the pattern and frames it, the third adds row 1, column 9 and frames both. `lineTaken` SHALL be three beats with row 1 coloured in place of box 3, the two pattern cells kept and only the candidate 2s undimmed: the first frames row 1, the second removes 2 from row 1, column 2 and frames that cell, the third names the technique and frames the two pattern cells; the name SHALL come after the removal. `notOneLine` SHALL be two beats about the candidate 3s in box 3: the first frames row 1, columns 8 and 9 together, the second frames row 3, column 9. Each of the four practices SHALL frame the box or column its prompt names and SHALL NOT show the tap ripple, as where to tap is found by reasoning first; their hints SHALL stay as they were, the last giving the answer.

#### Scenario: A candidate is shown before it is used
- **WHEN** the player opens Pointing
- **THEN** row 1, column 2 is coloured and framed alone, and the bubble beside it says its small digits are its candidates; the next beat colours and frames row 1 in its place

#### Scenario: The settings are shown where the board was
- **WHEN** the player moves on from `toCandidates`'s last beat
- **THEN** the board is hidden in its place, the Settings screen's input group is shown there with its four toggles on, Auto Notes at Start is framed, and the panel stays where it was

#### Scenario: Row 1 takes box 3's place
- **WHEN** the player moves from `lookAtBox`'s last beat to `lineTaken`'s first
- **THEN** box 3 stops being coloured, row 1 is coloured and framed whole, row 1, columns 8 and 9 stay marked as the pattern, and the panel starts again with `lineTaken`'s first sentence

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `lineTaken`'s second beat
- **THEN** the 2 in row 1, column 2 is shown removed and that cell alone is framed, and the technique is named only on the third beat

#### Scenario: The practice frames what its prompt names
- **WHEN** the player reaches the guided practice that asks for box 9's two cells
- **THEN** box 9 is framed, no tap ripple is shown, and nothing marks the two cells to find

##### Example: Pointing's beats
| Step | Beat | Range | Pattern | Removed | Framed |
| ---- | ---- | ----- | ------- | ------- | ------ |
| `toCandidates` | 1 | row 1, column 2 | none | none | row 1, column 2 |
| `toCandidates` | 2 | row 1 | none | none | row 1 |
| `toCandidates` | 3 | none | none | none | the whole board |
| `autoNotes` | 1 | — | — | — | Auto Notes at Start |
| `autoNotes` | 2 | — | — | — | Auto-Clear Notes |
| `autoNotes` | 3 | — | — | — | Auto Notes at Start and Auto-Clear Notes |
| `lookAtBox` | 1 | box 3 | none | none | box 3 |
| `lookAtBox` | 2 | box 3 | row 1, column 8 | none | row 1, column 8 |
| `lookAtBox` | 3 | box 3 | row 1, columns 8 and 9 | none | row 1, columns 8 and 9 |
| `lineTaken` | 1 | row 1 | row 1, columns 8 and 9 | none | row 1 |
| `lineTaken` | 2 | row 1 | row 1, columns 8 and 9 | 2 in row 1, column 2 | row 1, column 2 |
| `lineTaken` | 3 | row 1 | row 1, columns 8 and 9 | 2 in row 1, column 2 | row 1, columns 8 and 9 |
| `notOneLine` | 1 | box 3 | row 1, columns 8 and 9 | none | row 1, columns 8 and 9 |
| `notOneLine` | 2 | box 3 | row 1, columns 8 and 9; row 3, column 9 | none | row 3, column 9 |

##### Example: Pointing's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap box 9's cells for 1 | box 9 | none |
| guided, remove 1 from column 9 | column 9 | none |
| on their own, tap box 8's cells | box 8 | none |
| on their own, remove 3 from column 4 | column 4 | none |

### Requirement: An explanation can be told on the Settings screen
An explanation step told on a group of the Settings screen, in place of the board, SHALL show that group as the Settings screen shows it, its heading, icon, card and toggles drawn by the same components and read from the same list of toggles, every toggle shown on. The board SHALL be hidden in its place, so nothing else on the lesson screen moves when the step comes or goes; the group SHALL take the board's place and size, and SHALL be scaled down, never cut off, when it is taller than that place. Each beat SHALL frame the toggles it names with the style's lesson frame and play the frame's light-up as a board's frame does (only going forward, with motion allowed), and its bubble SHALL stand above or below the frame, its tail pointing at the frame's middle, on the side it fits on between the group's top and the panel, covering less of the framed toggles. The toggles SHALL NOT respond to taps or take keyboard focus, and SHALL NOT change the player's settings; tapping the group SHALL go on a beat, as tapping the board does. The group SHALL be hidden from assistive technology, the bubble and the panel telling what it shows.

#### Scenario: The toggles cannot be changed from the lesson
- **WHEN** the player taps Auto Notes at Start on Pointing's `autoNotes` step
- **THEN** the step moves on a beat, and the setting is unchanged

#### Scenario: The group follows the language
- **WHEN** the player switches the language on Pointing's `autoNotes` step
- **THEN** the group's heading, the toggles' names and descriptions, the bubble and the panel switch language

#### Scenario: A short window
- **WHEN** Pointing's `autoNotes` step is shown on a 320 by 568 window
- **THEN** the whole group is shown within the board's place, scaled down, and the panel is not covered

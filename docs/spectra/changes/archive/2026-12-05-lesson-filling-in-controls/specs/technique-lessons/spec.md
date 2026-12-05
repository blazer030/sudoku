## ADDED Requirements

### Requirement: A lesson can show the game's controls
A step marked to show the game's controls SHALL show, between the board and the panel, the row of controls the game shows under its board (Undo, Notes and Hint), drawn by the same component as the game's, so that each style's look for them applies unchanged. A lesson with any such step SHALL keep the row's place, with the game's section gap above and below it, on every one of its steps, empty on a step that is not marked, so that the board stays in one place through the lesson on a window with room for the row and the panel's full height. On a window without that room, a step that does not show the row SHALL give the row's place to the panel. A lesson with no such step SHALL keep no place for the row and SHALL be laid out exactly as before. On an explanation step and on the closing step the row SHALL NOT respond to taps or take keyboard focus and SHALL be hidden from assistive technology, the bubble and the panel telling what it shows; a tap on it SHALL go on a beat, as a tap on the board does. On a practice step only the control the practice is done with SHALL respond; each other control SHALL change nothing, bring no message, not count as a wrong answer, and carry `aria-disabled="true"`. The Hint control SHALL NOT open the game's hint menu from a lesson.

#### Scenario: The row appears when it is first told
- **WHEN** the player moves from Filling in's fourth step to its fifth on a 390 by 844 window
- **THEN** Undo, Notes and Hint appear under the board, looking as they do in the game, and the board is where it was on the fourth step

#### Scenario: A lesson without controls is unchanged
- **WHEN** Hidden Single is opened
- **THEN** there is no controls row and no place kept for one, and the board and the panel are where they were before this change

#### Scenario: A control the practice is not done with
- **WHEN** the player taps Hint, then Undo, on Filling in's notes practice
- **THEN** nothing on the board or the panel changes, no message is shown, and the count of wrong answers in a row stays as it was

#### Scenario: A tap on the row goes on a beat
- **WHEN** the player taps the Notes control on the first beat of Filling in's `notes`
- **THEN** the second beat is shown, and notes are not turned on

#### Scenario: A short window gives the place back
- **WHEN** Filling in's first step is shown on a 375 by 667 window
- **THEN** no empty place is kept between the board and the panel, and the panel shows as much of its message as it did before this change

#### Scenario: The row follows the language
- **WHEN** the player switches the language on a step that shows the row
- **THEN** the three controls' words switch language

### Requirement: A beat can frame one of the game's controls
A beat of an explanation step about one of the game's controls SHALL carry its sentence and that control, and no marks on the board: while it is shown, the board SHALL carry no frame and no digit lit by an earlier beat. The control SHALL be framed by the style's lesson frame, a little out from it, and the frame SHALL play its light-up as a board's frame does: only on the beat that brings it, reached going forward, with motion allowed. The beat's bubble SHALL stand above the control, never below it, its tail pointing down at the control's middle, and SHALL stay within the screen's width; on a step that shows the hint menu the bubble SHALL stand above the menu instead, its tail pointing down at the menu's middle. The panel SHALL gather the step's sentences as on any step told in beats. One step SHALL be able to hold beats on the board and beats on a control.

#### Scenario: The frame moves from the cell to the control
- **WHEN** the player goes on from the first beat of Filling in's `notes`
- **THEN** row 3, column 3 is no longer framed or lit, the Notes control is framed, the bubble stands above it with the count "2/2", and the panel holds both sentences with the second marked

#### Scenario: Going back plays no light-up
- **WHEN** the player presses the previous arrow on the undo practice, with motion allowed
- **THEN** `undo`'s beat is shown with the Undo control framed, and the frame does not play its light-up

#### Scenario: Motion off
- **WHEN** motion effects are off and the player reaches `hint`
- **THEN** the Hint control's frame is shown at once, without a light-up

### Requirement: A lesson can show the hint menu
An explanation step marked to show the hint menu SHALL show the game's hint menu card (its title, Check Conflicts with its description, and Reveal Cell), drawn by the same component as the game's, above the controls row and centred on the screen, without the game's scrim. The card SHALL NOT respond to taps or take keyboard focus and SHALL be hidden from assistive technology; a tap on it SHALL go on a beat. The game's own hint menu SHALL look and behave as it did before this change.

#### Scenario: The menu cannot be used from the lesson
- **WHEN** the player taps Reveal Cell on the card shown on Filling in's `hint`
- **THEN** the lesson moves on to the next step, and no cell is revealed

#### Scenario: The card follows the language
- **WHEN** the player switches the language on Filling in's `hint`
- **THEN** the card's title and its two options switch language

#### Scenario: The game's menu is unchanged
- **WHEN** the player taps Hint in a game
- **THEN** the hint menu rises over its scrim as before, and Check Conflicts and Reveal Cell work as before

### Requirement: A practice can ask for undo
An undo practice SHALL open with notes already written in its cell and SHALL be solved when the player presses the Undo control once, which removes the note written last. Tapping a cell SHALL change nothing and bring no message. Its hint SHALL have one level, as its prompt names the control. A lesson board SHALL be able to come with written notes in named cells, drawn as the game draws notes, apart from the candidates a board lists by itself. The check of the lesson content SHALL fail when such a note is not a candidate of its cell, and when an undo practice's cell comes with no note.

Where a note practice earlier in the lesson wrote the cell, the notes a later board comes with there SHALL follow the order the player wrote them in: a board that comes with n notes in that cell SHALL show the first n digits the player wrote, so the undo practice removes the digit the player wrote last, and every step after it shows what is left. The undo practice's prompt SHALL name the digit that will go. The check of the lesson content SHALL fail when the notes a later board comes with in that cell are not the note practice's digits, in its order, from the first.

#### Scenario: One press takes the last note away
- **WHEN** the player wrote 2 and then 7 on the notes practice and presses Undo on Filling in's undo practice
- **THEN** row 3, column 3 shows only the note 2, the practice is solved, and its success message is shown

##### Example: the undo practice
| Written on the notes practice | State | Prompt names | Notes in row 3, column 3 | Solved |
| ----------------------------- | ----- | ------------ | ------------------------ | ------ |
| 2, then 7 | on entering the step | 7 | 2 and 7 | no |
| 2, then 7 | after tapping any cell | 7 | 2 and 7 | no |
| 2, then 7 | after one press of Undo | — | 2 | yes |
| 2, then 7 | after another press of Undo | — | 2 | yes |
| 7, then 2 | on entering the step | 2 | 2 and 7 | no |
| 7, then 2 | after one press of Undo | — | 7 | yes |
| 7, then 2 | after another press of Undo | — | 7 | yes |

#### Scenario: A later board's notes out of the practice's order fail the check
- **WHEN** a note practice writes 2 and 7 in a cell and a later step's board comes with only the note 7 there
- **THEN** the check of that lesson step fails

#### Scenario: A note that is not a candidate fails the check
- **WHEN** a lesson board comes with the note 8 written in a cell whose row already holds an 8
- **THEN** the check of that lesson step fails

### Requirement: Filling in teaches the game's controls
After its first four steps Filling in SHALL go on, as the owner laid it out on the design canvas 「課程逐步分解」 (`FillingInControls.dc.html`, version 1, settled 2026-12-05), with `notes`, the notes practice, `undo`, the undo practice, `hint`, `autoNotes` and the closing step, 11 steps in all. The controls row SHALL be shown on `notes`, the notes practice, `undo`, the undo practice, `hint` and the closing step, and SHALL NOT be shown on the first four steps or on `autoNotes`. `notes` SHALL be two beats: the first lights and frames row 3, column 3 and says it could be 2 or 7; the second frames the Notes control and says digits pressed with it on are written small. The notes practice SHALL be done with the row's Notes control: turning it on, choosing row 3, column 3, and writing 2 and 7; pressing a digit with Notes off SHALL say to turn Notes on first. `undo` SHALL be one beat framing the Undo control, on a board with 2 and 7 written in row 3, column 3, whatever the player did on the notes practice. The undo practice SHALL open on the same board, frame the Undo control, and leave the note 2. `hint` SHALL be one beat framing the Hint control with the hint menu shown, on a board with 2 written in row 3, column 3. `autoNotes` SHALL be told on the Settings screen's input group, in place of the board, in three beats: the first frames Auto Notes at Start, the second Auto-Clear Notes, the third both, saying both are on by default and can be turned off in Settings; the settings SHALL be named as the Settings screen names them. The takeaway SHALL name filling in, lighting a digit, notes, undo and the hint. Erasing SHALL NOT be taught.

#### Scenario: Notes are written with the game's control
- **WHEN** the player taps Notes, taps row 3, column 3, and presses 2 and 7 on the notes practice
- **THEN** Notes shows as on, 2 and 7 are written as notes in the cell, the practice is solved, and the panel never shows a notes button of its own

#### Scenario: A digit pressed with Notes off
- **WHEN** the player taps row 3, column 3 and presses 2 on the notes practice without turning Notes on
- **THEN** nothing is written, and the panel says to turn Notes on first

#### Scenario: Undo takes away what the player wrote last
- **WHEN** the player wrote 7 before 2 on the notes practice and moves on
- **THEN** `undo` shows 2 and 7 in row 3, column 3, the undo practice's prompt names the 2 and its press of Undo leaves the 7, and `hint` and the closing step show the 7

#### Scenario: The settings are shown where the board was
- **WHEN** the player moves on from `hint`
- **THEN** the board is hidden in its place, the Settings screen's input group is shown there with its four toggles on, Auto Notes at Start is framed, the controls row is not shown, and the panel stays where it was

##### Example: Filling in's steps
| Step | Kind | Controls row | Framed | Notes in row 3, column 3 |
| ---- | ---- | ------------ | ------ | ------------------------ |
| 1 `fill` | explanation | place kept, not shown | row 3, column 4 | none |
| 2 | guided, fill 8 | place kept, not shown | row 3, column 4 | none |
| 3 `tapToLight` | explanation | place kept, not shown | each 7 on the board | none |
| 4 | guided, light a 3 | place kept, not shown | none | none |
| 5 `notes`, beat 1 | explanation | shown | row 3, column 3 | none |
| 5 `notes`, beat 2 | explanation | shown | the Notes control | none |
| 6 | guided, write 2 and 7 | shown, Notes responds | row 3, column 3 | what the player writes |
| 7 `undo` | explanation | shown | the Undo control | 2 and 7 |
| 8 | guided, press Undo | shown, Undo responds | the Undo control | 2 and 7, then the one written first |
| 9 `hint` | explanation | shown, hint menu above it | the Hint control | the one written first |
| 10 `autoNotes`, beats 1 to 3 | explanation on the Settings screen | place kept, not shown | Auto Notes at Start; Auto-Clear Notes; both | — |
| 11 | closing | shown | none | the one written first |

## MODIFIED Requirements

### Requirement: Explanation steps
An explanation SHALL show one idea per step on a board, with the digits and candidates unrelated to that step dimmed. The Filling in lesson is the exception: it teaches the controls, not a pattern on the board, and its explanations SHALL dim nothing, because working out what a cell can hold takes the digits around it.

#### Scenario: Unrelated digits are dimmed
- **WHEN** an explanation step about digit 7 in box 1 is shown
- **THEN** digits outside the step's range other than 7 carry the dimmed state, and the 7s stay undimmed

#### Scenario: The Filling in lesson dims nothing
- **WHEN** an explanation step of the Filling in lesson is shown
- **THEN** no digit or candidate carries the dimmed state

### Requirement: Notes in lessons

Practice boards in the Basics and Easy groups SHALL show no notes, except where the Filling in lesson teaches them. Practice boards in the Medium and Hard groups SHALL show every candidate. Players SHALL NOT write notes during practice outside the Filling in lesson, where they are written with the Notes control of the game's controls row; the lesson panel SHALL have no notes button of its own.

#### Scenario: Medium boards come with candidates

- **WHEN** a Naked Pair practice step opens
- **THEN** every empty cell shows its candidates without the player doing anything

#### Scenario: The Notes control shows it is on

- **WHEN** the player turns on Notes in the controls row of the Filling in lesson, in any style, theme or mode
- **THEN** the control looks as the game's Notes control does when it is on: different from when it is off in more than its words, in that style's own look for a chosen control

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead, and a beat about one of the game's controls carries that control); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and, when the step has more than one beat, its count (such as "1/2"). The step SHALL move forward one beat when the player taps the bubble, taps the board, presses the panel's Next button or the step navigator's next arrow; moving forward from the last beat SHALL go to the next step. The navigator's previous arrow SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Steps reached by the step dots SHALL start at their first beat. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Filling in, Hidden Single, Naked Single, Pointing and Claiming, which the owner laid out again step by step. The steps with beats SHALL be: Filling in `notes`, `undo`, `hint` and `autoNotes`; Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `lookAtLine`, `boxTaken` and `notOneBox`; Naked Pair `sameTwo` and `remove`; Hidden Pair `remove`; Naked Subset `threeCells`, `remove`, `quad` and `quadRemove`; Hidden Subset `threeDigits`, `remove`, `complement`, `quad` and `quadRemove`; X-Wing `rowOne`, `rowTwo`, `caseOne`, `caseTwo` and `remove`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules, and Filling in's `fill` and `tapToLight`, SHALL keep whole sentences. Practice steps, hints, the game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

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

### Requirement: Filling in teaches lighting a digit
Filling in SHALL open with four steps: filling a digit, its practice, the tip that tapping a digit on the board lights every matching digit (each 7 on the board lit and framed), and a practice lighting any 3; the steps after them are laid out in "Filling in teaches the game's controls". The closing step's takeaway SHALL name lighting a digit too. The tip SHALL NOT name Hidden Single, as the basics can be taken in any order. Every practice in Filling in SHALL show where to tap with the tap ripple; the lighting practice SHALL have no hints.

#### Scenario: Lighting before notes
- **WHEN** the player finishes Filling in's first practice
- **THEN** the next step is the tip on lighting digits, with each 7 on the board framed, followed by a practice lighting any 3

### Requirement: Pointing is told as the owner laid it out
Pointing SHALL have 8 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`Pointing.dc.html`, version 3, 2026-12-05, which drops the two opening steps of versions 1 and 2): `lookAtBox`, `lineTaken`, `notOneLine`, the guided practice tapping box 9's two cells for 1, the guided practice removing 1 from column 9, the practice on their own tapping box 8's cells for 3, the practice on their own removing 3 from column 4, and the closing step. Pointing SHALL NOT open by explaining candidates or the Auto Notes settings: lessons can be taken in any order, and those settings are told in Filling in. `lookAtBox` SHALL be three beats, whose sentences gather in the panel, with box 3 coloured and only the candidate 2s undimmed: the first frames box 3, the second marks row 1, column 8 as the pattern and frames it, the third adds row 1, column 9 and frames both. `lineTaken` SHALL be three beats with row 1 coloured in place of box 3, the two pattern cells kept and only the candidate 2s undimmed: the first frames row 1, the second removes 2 from row 1, column 2 and frames that cell, the third names the technique and frames the two pattern cells; the name SHALL come after the removal. `notOneLine` SHALL be two beats about the candidate 3s in box 3: the first frames row 1, columns 8 and 9 together, the second frames row 3, column 9. Each of the four practices SHALL frame the box or column its prompt names and SHALL NOT show the tap ripple, as where to tap is found by reasoning first; their hints SHALL stay as they were, the last giving the answer.

#### Scenario: Pointing opens on its example
- **WHEN** the player opens Pointing
- **THEN** the first step is `lookAtBox`: box 3 is coloured and framed, only the candidate 2s are undimmed, and the step count reads 1 of 8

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
- **WHEN** the player taps Auto Notes at Start on Filling in's `autoNotes` step
- **THEN** the step moves on a beat, and the setting is unchanged

#### Scenario: The group follows the language
- **WHEN** the player switches the language on Filling in's `autoNotes` step
- **THEN** the group's heading, the toggles' names and descriptions, the bubble and the panel switch language

#### Scenario: A short window
- **WHEN** Filling in's `autoNotes` step is shown on a 375 by 667 window
- **THEN** the whole group is shown within the board's place, scaled down, and the panel is not covered

## REMOVED Requirements

### Requirement: From placing digits to removing candidates
**Reason**: The owner ruled on 2026-12-05 that Pointing opens straight on its example. Lessons can be taken in any order, so an introduction to candidates kept only at the head of Pointing is out of place, and the Auto Notes settings are now told in Filling in.
**Migration**: Pointing's `toCandidates` and `autoNotes` steps and their sentences are deleted; the two Auto Notes settings are told on the Settings screen in Filling in's `autoNotes` step ("Filling in teaches the game's controls"). Nothing stored by the player depends on those steps.

#### Scenario: Pointing no longer opens with an introduction
- **WHEN** the player opens Pointing
- **THEN** no step explains what candidates are or where Auto Notes is found before `lookAtBox`

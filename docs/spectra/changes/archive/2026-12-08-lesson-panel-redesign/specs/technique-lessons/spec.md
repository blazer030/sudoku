## ADDED Requirements

### Requirement: Every sentence is told in the bubble
On every step of a lesson but its closing step, the lesson screen SHALL show exactly one bubble, and the bubble SHALL hold everything the step says. There SHALL be no explanation panel. On an explanation step told in beats the bubble SHALL hold the current beat's sentence; on an explanation step told at once it SHALL hold the step's sentence. On a practice step the bubble SHALL hold the prompt for as long as the practice is unsolved, and under the prompt at most one more line: the reason a wrong answer was wrong, or else the hint asked for, or else the words that nudge a stuck player toward the hint. Once the practice is solved the bubble SHALL hold the practice's closing sentence alone. The bubble SHALL NOT show a count of beats. The bubble's sentences SHALL be announced to screen readers as they change, and the reason for a wrong answer SHALL be announced as an alert. On an explanation step the bubble SHALL be a button that goes on a beat; on a practice step it SHALL NOT respond to taps or take keyboard focus. A tap on a practice's bubble SHALL reach what lies under it, so a cell the bubble covers can still be tapped. The closing step SHALL show no bubble, as the completion dialog tells its takeaway.

#### Scenario: An explanation told at once
- **WHEN** the player opens the Rules lesson
- **THEN** one bubble holds the first step's sentence, and there is no panel holding it a second time

#### Scenario: A practice keeps its prompt
- **WHEN** the player taps a wrong cell on Pointing's first practice
- **THEN** the bubble still holds the prompt, and under it the reason the tap was wrong

#### Scenario: A hint takes the reason's place
- **WHEN** the player asks for a hint while a reason is shown under the prompt
- **THEN** the hint is shown under the prompt in place of the reason

#### Scenario: A solved practice
- **WHEN** the player solves a practice
- **THEN** the bubble holds the practice's closing sentence, without the prompt

#### Scenario: A cell under a practice's bubble
- **WHEN** a practice's bubble covers a cell and the player taps that cell through the bubble
- **THEN** the practice takes the tap as a tap on that cell

#### Scenario: No count of beats
- **WHEN** the player moves to X-Wing's `caseOne`, a step of two beats
- **THEN** the bubble holds the first beat's sentence and no count

#### Scenario: The bubble follows the language
- **WHEN** the player switches the language on a practice step with a hint shown
- **THEN** the prompt and the hint in the bubble switch language

### Requirement: The bubble points at the board or stands above the bar
Where what the bubble says has something to look at, the bubble SHALL point at it with its tail; where it has nothing to look at, the bubble SHALL stand in a fixed place right above the lesson bar, as wide as the bar, without a tail, growing upward with its words; where its words need more room than there is between the board and the bar, as the longest reasons do on a 375 by 667 window, it SHALL reach up over the board's lower edge rather than shrink, scroll or cut its words. What it points at SHALL be: a beat's own cell, control or Settings frame, as before this change; the hint menu on a step that shows it; on an explanation told at once, the lowest cell of the step's pattern, the rightmost of that row, or else the cell that stands for its framed cells, answers, lit cells, target digits or range, in that order: for answers, lit cells and target digits the lowest cell, the rightmost of that row, and for a frame or a range the middle cell of its lowest row (of an even number of cells, the one right of the middle), so that a bubble pointing at a whole box or row has its tail under the middle of it; on a practice done with one of the game's controls, that control throughout; on any other practice, the first cell the practice asks to be tapped, or else the middle cell of the lowest row of its frame or range; while a reason for a wrong answer is shown, the cell the player just tapped; while a hint with marks is shown, the lowest, rightmost cell the hint lights, or else the middle cell of the lowest row of the hint's range; once the practice is solved, the cell answered last. An explanation told at once that marks nothing, and a practice prompt with no cell to tap, no frame and no range, SHALL have nothing to look at.

A bubble that points at a cell on an explanation told at once or on a practice SHALL stand below everything the step asks the player to look at (its range, pattern, frame, answers and links on an explanation; the practice's frame, range and cells to tap, the cell or range it points at, the chosen cell and the floating digit pad while it is open on a practice), its tail pointing up at its cell, where it fits above the bar; otherwise above all of that, its tail pointing down, where it fits below the header; otherwise it SHALL stand in the fixed place, without a tail. It SHALL be centred on its cell where it can be, and keep 12px inside the left and right ends of what shows of the page (the screen's edges on a phone, and on a window wider than the page, the page's column, which cuts off what runs past it), its tail's tip still over its cell's middle. It SHALL NOT cover the floating digit pad or a cell the step asks the player to look at. The check of the lesson content SHALL fail when a step that shows the game's controls row has nothing to point at.

#### Scenario: A practice with nowhere to look
- **WHEN** the player reaches Hidden Single's independent practice, whose prompt asks for a 5 anywhere on the board
- **THEN** the bubble stands right above the bar, as wide as the bar, without a tail

#### Scenario: A wrong tap is pointed at
- **WHEN** the player taps a wrong cell on that practice
- **THEN** the bubble points at the cell just tapped, with the prompt and the reason in it

#### Scenario: The digit pad is never covered
- **WHEN** the player chooses the cell on Naked Single's guided fill practice on a 375 by 667 window, the floating digit pad opens, and the bubble fits neither below nor above the pad and the cell
- **THEN** the bubble stands in the fixed place above the bar, and covers neither the pad nor the cell

#### Scenario: An explanation with links
- **WHEN** the player reaches X-Chain's third step, told at once, on a 390 by 844 window
- **THEN** the bubble points at the lowest cell of the chain, stands below the box, the chain's cells and its links, and covers none of them

#### Scenario: A practice done with a control
- **WHEN** the player turns Notes on, chooses the cell and opens the floating digit pad on Filling in's notes practice
- **THEN** the bubble still stands above the Notes control, pointing at it

#### Scenario: A window wider than the page
- **WHEN** a practice's bubble points at a cell in column 1 on a 768 × 1024 window
- **THEN** it stands 12px inside the page's column, none of it cut off, its tail's tip over the cell's middle

##### Example: what the bubble points at
| Step | What is shown | The bubble |
| ---- | ------------- | ---------- |
| Rules, step 1 (told at once, row 5 lit) | the sentence | points at row 5, standing below it |
| Naked Single, guided fill | the prompt | points at the cell to tap |
| Naked Single, guided fill | a hint that lights the cell | points at that cell |
| Hidden Single, independent | the prompt | fixed above the bar |
| Hidden Single, independent | a reason, after a wrong tap | points at the tapped cell |
| Pointing, guided pick of two cells | the prompt | points at the framed box, its tail under the box's middle column |
| Hidden Single, a practice with box 2 framed | the prompt | points at row 3, column 5, the middle of the box's lowest row |
| Hidden Single, a practice with row 7 framed | the prompt | points at row 7, column 5 |
| Filling in, notes practice | the prompt, or "turn Notes on first" | points at the Notes control |
| any practice, solved | the closing sentence | points at the cell answered last |

### Requirement: The lesson bar
Every step of a lesson but its closing step SHALL show a bar at the bottom of the screen, in the style's card look, in place of the panel. The bar SHALL be one card of three parts, from the top: a title row, a progress strip and an action row. The title row SHALL hold, from the left, the stage tag with the step's progress where the step fills several cells and, on a step of more than one beat, the replay button; at its right end it SHALL hold the button that hides the bubble. The action row SHALL hold the previous button at its left, the main action at its right and, on a practice that offers hints, the hint action to the left of the main action; it SHALL hold nothing else. Between the two rows the progress strip SHALL show one segment per step of the lesson, those passed, the current one and those to come each told apart without relying on colour alone being announced: the strip SHALL be a progress bar to assistive technology, naming the step's number and the lesson's count of steps. The bar SHALL hold no step arrows beside the tag, no step dots and no action to skip to practice, and the progress strip SHALL NOT respond to taps. The previous button SHALL go back one beat, and from a step's first beat to the step before, at its last beat when it has beats; on the first beat of the first step it SHALL be disabled. The main action SHALL go on one beat and, from a step's last beat, to the next step; it SHALL be disabled on an unsolved practice, and SHALL offer the practice by name of a turn where the next step is a practice and the step's beats are all told. The bar SHALL be 118px tall, and 95px on a window less than 720px tall, and its place SHALL be the same on every step. The stage tag SHALL show its words whole at 375px wide in both languages and in each of the nine styles.

#### Scenario: The first step
- **WHEN** the player opens a lesson
- **THEN** the bar shows the stage tag in its title row, the previous button disabled and the main action in its action row, and between them a progress strip whose first segment is the current one

#### Scenario: Going back through beats
- **WHEN** the player presses the previous button on the first beat of a step that follows a step of three beats
- **THEN** the step before is shown at its third beat

#### Scenario: A practice
- **WHEN** the player reaches Hidden Single's first practice
- **THEN** the action row shows the hint action to the left of the main action, and the main action is disabled until the practice is solved

#### Scenario: The tag and replay stand above the strip
- **WHEN** the last beat of a step of several beats is shown
- **THEN** the stage tag and the replay button are in the title row above the progress strip, and the action row below the strip holds only the previous button and the main action

#### Scenario: A short window
- **WHEN** a lesson is shown on a 375 by 667 window
- **THEN** the bar is 95px tall, and on a 390 by 844 window it is 118px tall

#### Scenario: No way to jump by dots
- **WHEN** any step of any lesson is shown
- **THEN** the bar has no step dots and no step arrows beside the tag, and tapping the progress strip changes nothing

#### Scenario: The bar follows the language
- **WHEN** the player switches the language on a practice step
- **THEN** the stage tag, the hint action, the main action and the accessible names of the previous button, the progress strip and the button that hides the bubble switch language

### Requirement: The bubble can be hidden for a sentence
The title row of the lesson bar SHALL hold, at its right end, a button that hides the bubble, so the player can look at the whole board. Pressing it SHALL take the bubble and its tail off the screen and leave everything else as it is: the board's frames and marks, the floating digit pad, the controls row and the bar; pressing it again SHALL show the bubble where it stood. The button SHALL stay in the same place whatever else the title row holds. While the bubble is hidden the button SHALL show as switched on, with an icon different from the one it shows otherwise, and it SHALL be a toggle to assistive technology: its pressed state SHALL tell whether the bubble is hidden, and its name SHALL be the same in both states and follow the language. Hiding SHALL last only for the sentence on screen: the bubble SHALL come back as soon as what it says changes, which is on going on or back a beat, on replay, on a change of step, on a reason for a wrong answer (a tap that brings the same reason for the same cell again changes nothing, so the bubble stays hidden), on a hint, on the sentence a nudge adds, and on the practice being solved. A change of language, of style or of the window's size SHALL NOT bring it back. A bubble that stands in the fixed place above the bar SHALL be hidden the same way as one that points at the board. While the bubble is hidden a practice SHALL be answered as usual, and an explanation SHALL go on by the main action or by a tap on the board, as it does while the bubble shows. The button SHALL NOT be shown on a step that shows the hint menu, nor with the lesson's completion card; hiding SHALL NOT be kept from one step to the next, nor saved.

#### Scenario: Hiding and showing
- **WHEN** the player presses the hide button on the first step of Rules and then presses it again
- **THEN** after the first press no bubble is on screen while row 5 stays lit, and after the second the bubble shows the same sentence in the same place

#### Scenario: The next sentence brings it back
- **WHEN** the bubble is hidden on a beat and the player presses the main action
- **THEN** the next beat's sentence is shown in the bubble and the hide button is no longer switched on

#### Scenario: A wrong answer brings it back
- **WHEN** the bubble is hidden on a practice and the player taps a wrong cell
- **THEN** the bubble shows the prompt and the reason

#### Scenario: A bubble above the bar
- **WHEN** the player presses the hide button on Hidden Single's independent practice, whose prompt stands above the bar
- **THEN** no bubble is on screen and the board's last row shows whole

#### Scenario: The button keeps its place
- **WHEN** the player goes from a step of one beat, which has no replay button, to a step of several beats, which has one
- **THEN** the hide button is where it was

#### Scenario: No button on the hint menu
- **WHEN** Filling in's step that shows the hint menu is shown
- **THEN** there is no hide button

#### Scenario: The button follows the language
- **WHEN** the player switches the language while the bubble is hidden
- **THEN** the button's accessible name switches language, it still tells that the bubble is hidden, and the bubble stays hidden

### Requirement: Skipping to the end
The lesson's header SHALL show, to the right of the lesson's name, an action to skip to the end, on every step but the closing step. In a lesson not yet finished, the action SHALL first open a dialog, in the look of the app's other dialogs, that says the remaining steps will be skipped and the lesson will count as finished, with a main action to skip and a second action to keep going. Skipping SHALL go straight to the closing step, whether or not the practices between are solved, record the lesson as finished and open the completion dialog as finishing the lesson does. Keeping going, tapping outside the dialog or pressing the system Back key SHALL close the dialog and leave the player on the beat they were on. In a lesson already finished the action SHALL go straight to the closing step without asking. The action to skip to practice SHALL NOT exist.

#### Scenario: Skipping a lesson for the first time
- **WHEN** the player taps the action on the second step of Naked Pair, which is not finished, and confirms
- **THEN** the completion dialog opens, the lesson list shows Naked Pair as finished, and the count of finished lessons has gone up by one

#### Scenario: Keeping going
- **WHEN** the player taps the action on the second beat of a step and chooses to keep going
- **THEN** the dialog closes, the same beat is shown, and the lesson is not recorded as finished

#### Scenario: A lesson already finished
- **WHEN** the player opens a finished lesson again and taps the action
- **THEN** the closing step is shown at once, with no dialog asking first

#### Scenario: From an unsolved practice
- **WHEN** the player taps the action on an unsolved practice and confirms
- **THEN** the closing step is shown, and the lesson is recorded as finished

#### Scenario: The dialog follows the language
- **WHEN** the player switches the language and opens the dialog
- **THEN** its title, its words and its two actions are in the new language

### Requirement: The lesson header's short name
The header of a lesson's screen SHALL show the lesson's short name where it has one, and its full name otherwise, centred between the Back action and the action to skip to the end. XYZ-Wing and WXYZ-Wing SHALL have a short name in English; the lesson list and the completion dialog SHALL keep the full name. A name that does not fit SHALL keep 8px from both actions, shrinking its font down to the floor of 13px, then truncating with an ellipsis; only the lesson screen's header does this.

#### Scenario: The longest English name
- **WHEN** XYZ-Wing and WXYZ-Wing is opened in English on a 375 wide window
- **THEN** the header's name is the short one, it touches neither the Back action nor the action to skip to the end, and the lesson list still shows the full name

## MODIFIED Requirements

### Requirement: Lesson stages
Each lesson SHALL run through explanation, guided practice, independent practice and completion, in that order. The Rules and Filling in lessons SHALL have no independent stage. The Filling in lesson MAY alternate explanation and guided practice, as it teaches one skill after another.

#### Scenario: The practice is the next step
- **WHEN** the next step after an explanation is a practice step, and the explanation's beats are all told
- **THEN** the main action offers the practice

#### Scenario: Practice must be solved to move on
- **WHEN** the current practice step is unsolved
- **THEN** the main action is disabled

#### Scenario: Going back
- **WHEN** the player presses the previous button on a later step
- **THEN** the previous step shows again with what the player did there kept

### Requirement: Wrong answers explain themselves
A wrong tap SHALL leave the player on the same step, SHALL NOT change the board, and SHALL say why it was wrong, under the prompt in the bubble. A wrong digit stays in its cell, marked as wrong, until the player's next action; it is not part of the board. Tapping a cell that already holds a digit is not a wrong tap, unless the step asks for that very cell: it SHALL give no reason and only clears a reason shown before it. On a fill or place step it also lights that digit across the board, as in a game, and a place step keeps it lit through a wrong tap, as the player is still looking for it. A lit digit is not dimmed. A place step that holds its digit lights no other: tapping a filled cell changes nothing.

#### Scenario: The reasons given
- **WHEN** the player taps a wrong cell
- **THEN** the reason under the prompt matches the situation, as in the example

##### Example: reasons by situation
| Situation | Message says |
| --------- | ------------ |
| Digit 3 asked; the column already has a 3 | That column already has a 3 |
| Digit 5 asked; no conflict, but not certain yet | The step's own words on why it is not certain yet |
| Cell outside the step's range | Look in the step's range first |
| A cell of the pattern tapped during removal | This cell is part of the pattern and stays |
| A cell without the candidates in question | This cell does not have those candidates |
| A cell of an ordered pattern tapped before its turn | Start at an end and go one cell at a time, or tap the pivot first |

#### Scenario: A cell that already holds a digit
- **WHEN** a step asks the player to pick a pattern or write notes, and the player taps a cell holding a 7 it does not ask for
- **THEN** the step and the board stay as they were, and no reason is shown

#### Scenario: A filled cell during a fill or place step
- **WHEN** a step asks the player to work out a digit or place digit 5, and the player taps a cell holding a 7
- **THEN** no reason is shown, and the 7s light up across the board

#### Scenario: Hidden Single teaches lighting a digit
- **WHEN** the player reaches the end of Hidden Single's explanation, before its first practice
- **THEN** a step says a digit on the board can be tapped to light every matching digit, and shows every 7 lit

#### Scenario: Hidden Single has the player light the digit first
- **WHEN** the player starts Hidden Single's guided practice
- **THEN** the first step asks them to tap any 3 on the board; another digit lights without being called wrong and does not finish the step, an empty cell says why, and a 3 lights every 3 and finishes it

#### Scenario: The digit is held while looking for its place
- **WHEN** the player is on the next step, looking for the only cell in box 2 for the 3, and taps a cell holding an 8
- **THEN** the 3s stay lit, the 8s do not light, and no reason is shown

### Requirement: Layered hints
Each practice step SHALL offer a hint that gives more with each use, and SHALL give the answer only at its last level, except the Filling in lesson's practices, which SHALL offer no hint: they teach the controls, and their prompts already name what to press. A practice that offers no hint SHALL show no hint action and SHALL never nudge the player toward one. The check of the lesson content SHALL fail when a practice marked as offering no hint carries hints. Hints SHALL be shown under the prompt in the bubble. Hints SHALL NOT count towards game statistics.

#### Scenario: Hints narrow step by step
- **WHEN** the player uses the hint repeatedly on a Hidden Single step
- **THEN** it shows the box first, then the digit's only place in that box, and lastly the cell itself

#### Scenario: The Rules lesson teaches step by step
- **WHEN** the player uses the hint repeatedly on the Rules lesson's fill step
- **THEN** it names a cell first, then says its row, column and box hold eight digits between them, and lastly gives the digit, and begins again on the next cell once that one is filled

#### Scenario: The last hint leaves the hint action disabled
- **WHEN** the last hint level has been shown
- **THEN** the hint action is disabled

#### Scenario: Filling in has no hint action
- **WHEN** the player is on any of Filling in's four practices, for thirty seconds without an action
- **THEN** the bar shows no hint action, and nothing nudges the player toward one

### Requirement: One message at a time
A practice's bubble SHALL show, under its prompt, one message at a time, and a change of message SHALL NOT move the board or the bar.

#### Scenario: A wrong tap is added under the prompt
- **WHEN** the player taps a wrong cell
- **THEN** the reason shows under the prompt until the next tap, and the positions of the board and the bar are unchanged

#### Scenario: One line under the prompt
- **WHEN** the player taps a wrong cell and then asks for a hint
- **THEN** only the hint shows under the prompt

#### Scenario: Small phones
- **WHEN** a lesson is shown on a 375 by 667 window
- **THEN** the board, the bar and its actions all fit without scrolling the page, and the bubble shows its whole message without scrolling

### Requirement: Board placement on tall screens
The board's place SHALL depend only on the window, not on the step or the message shown, and SHALL be where it was before the panel gave way to the bar: on a window with room to spare, the bar SHALL stay at the bottom of the screen and the spare room SHALL go above and below the board in the same shares as before; a window without that spare room SHALL keep the board directly under the header.

#### Scenario: The board has not moved
- **WHEN** any step of Hidden Single, and of Filling in, is shown on a 390 by 844 window and on a 375 by 667 window
- **THEN** the board's rectangle is the one it had before this change

#### Scenario: Every step keeps the board in place
- **WHEN** the player moves through a lesson on any window
- **THEN** the board's position and the bar's are the same on every step

#### Scenario: A small phone has no room to spare
- **WHEN** a lesson is shown on a 375 by 667 window
- **THEN** the board sits directly under the header

### Requirement: Completion
Finishing a lesson SHALL open a dialog in the style's completion look, with the lesson's name, its one-sentence takeaway and how many lessons are finished, record the lesson as finished, and offer the next lesson. The last lesson of a group with a difficulty SHALL offer a new game at that difficulty instead; Basics has none, so its last lesson goes on to the next lesson. The dialog SHALL offer only that and going back to the list, which the system Back key also does, and neither the lesson bar, the bubble nor the action to skip to the end SHALL show behind it. Going on to the next lesson SHALL fade one lesson out and the next in.

#### Scenario: Finishing mid-group
- **WHEN** the player finishes Hidden Single
- **THEN** the lesson is recorded as finished, and a dialog names it, gives its takeaway and how many lessons are finished, and its main action offers Naked Single

#### Scenario: Going back from the dialog
- **WHEN** the player chooses to go back to the list in the dialog, or presses the system Back key
- **THEN** the lesson list shows, with the lesson recorded as finished

#### Scenario: Finishing a group
- **WHEN** the player finishes Naked Single
- **THEN** the dialog's main action starts a new easy game

#### Scenario: Going home after a game from the lessons
- **WHEN** the player finishes a game started from a lesson or the lesson list, and chooses Back to Home on its completion card
- **THEN** Home shows, not the lessons

#### Scenario: Starting a game with one unfinished
- **WHEN** the player starts a game from the lessons with an unfinished game saved
- **THEN** the dialog's action to stay names the lessons, and staying leaves the player where they were; from Home it names Home

#### Scenario: Lessons are not games
- **WHEN** a lesson is finished
- **THEN** game statistics and the saved game are unchanged

### Requirement: Nudge toward the hint when stuck
During a practice step that is not solved and still has a hint left, the lesson SHALL nudge the player toward the hint action after three wrong answers in a row or ten seconds with no action. A wrong answer is an action that brings a correcting message; an action that moves the step forward resets the count, and neutral actions such as selecting a cell leave it as it is. While nudging, the bubble SHALL add that the hint can help: after the reason when a reason is shown, and as the line under the prompt otherwise, unless it is showing a hint, whose words SHALL stay as they are; and the bar's hint action SHALL draw attention: flashing a few times in the style's primary colour when motion is allowed, and staying highlighted without flashing when it is not. Asking for a hint, solving the step or leaving it SHALL end the nudge and start the count again.

#### Scenario: Three wrong answers in a row
- **WHEN** the player taps three cells in a row that each bring a correcting message
- **THEN** the bubble says the hint can help and the bar's hint action draws attention

#### Scenario: Ten seconds without an action
- **WHEN** ten seconds pass on an unsolved practice step with no action
- **THEN** the nudge appears

#### Scenario: Motion off
- **WHEN** the nudge appears with motion effects off
- **THEN** the hint action stays highlighted without flashing

#### Scenario: A hint ends the nudge
- **WHEN** the player asks for a hint while nudged
- **THEN** the hint shows, the nudge ends, and the count starts again

#### Scenario: A hint on screen keeps its words
- **WHEN** ten seconds pass while a hint is shown
- **THEN** the hint action draws attention, and the hint's words stay without the added line

### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead, and a beat about one of the game's controls carries that control); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and no count of beats. The step SHALL move forward one beat when the player taps the bubble, taps the board or presses the bar's main action; moving forward from the last beat SHALL go to the next step. The bar's previous button SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Filling in, Hidden Single, Naked Single, Pointing and Claiming, which the owner laid out again step by step. The steps with beats SHALL be: Filling in `notes`, `undo`, `hint` and `autoNotes`; Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `lookAtLine`, `boxTaken` and `notOneBox`; Naked Pair `sameTwo` and `remove`; Hidden Pair `remove`; Naked Subset `threeCells`, `remove`, `quad` and `quadRemove`; Hidden Subset `threeDigits`, `remove`, `complement`, `quad` and `quadRemove`; X-Wing `rowOne`, `rowTwo`, `caseOne`, `caseTwo` and `remove`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules, and Filling in's `fill` and `tapToLight`, SHALL keep whole sentences. Practice steps and explanation steps told at once SHALL have no beats and no replay button; their bubble is told of in "Every sentence is told in the bubble". The game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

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

### Requirement: An explanation can be told on the Settings screen
An explanation step told on a group of the Settings screen, in place of the board, SHALL show that group as the Settings screen shows it, its heading, icon, card and toggles drawn by the same components and read from the same list of toggles, every toggle shown on. The board SHALL be hidden in its place, so nothing else on the lesson screen moves when the step comes or goes; the group SHALL take the board's place and size, and SHALL be scaled down, never cut off, when it is taller than that place. Each beat SHALL frame the toggles it names with the style's lesson frame and play the frame's light-up as a board's frame does (only going forward, with motion allowed), and its bubble SHALL stand above or below the frame, its tail pointing at the frame's middle, on the side it fits on between the group's top and the bar, covering less of the framed toggles. The toggles SHALL NOT respond to taps or take keyboard focus, and SHALL NOT change the player's settings; tapping the group SHALL go on a beat, as tapping the board does. The group SHALL be hidden from assistive technology, the bubble telling what it shows.

#### Scenario: The toggles cannot be changed from the lesson
- **WHEN** the player taps Auto Notes at Start on Filling in's `autoNotes` step
- **THEN** the step moves on a beat, and the setting is unchanged

#### Scenario: The group follows the language
- **WHEN** the player switches the language on Filling in's `autoNotes` step
- **THEN** the group's heading, the toggles' names and descriptions and the bubble switch language

#### Scenario: A short window
- **WHEN** Filling in's `autoNotes` step is shown on a 375 by 667 window
- **THEN** the whole group is shown within the board's place, scaled down, and the bar is not covered

### Requirement: A lesson can show the game's controls
A step marked to show the game's controls SHALL show, between the board and the bar, the row of controls the game shows under its board (Undo, Notes and Hint), drawn by the same component as the game's, so that each style's look for them applies unchanged. A lesson with any such step SHALL keep the row's place, with the game's section gap above it, on every one of its steps, empty on a step that is not marked, so that the board stays in one place through the lesson. A lesson with no such step SHALL keep no place for the row. On an explanation step and on the closing step the row SHALL NOT respond to taps or take keyboard focus and SHALL be hidden from assistive technology, the bubble telling what it shows; a tap on it SHALL go on a beat, as a tap on the board does. On a practice step only the control the practice is done with SHALL respond; each other control SHALL change nothing, bring no message, not count as a wrong answer, and carry `aria-disabled="true"`. The Hint control SHALL NOT open the game's hint menu from a lesson.

#### Scenario: The row appears when it is first told
- **WHEN** the player moves from Filling in's fourth step to its fifth on a 390 by 844 window
- **THEN** Undo, Notes and Hint appear under the board, looking as they do in the game, and the board is where it was on the fourth step

#### Scenario: A lesson without controls keeps no place
- **WHEN** Hidden Single is opened
- **THEN** there is no controls row and no place kept for one, and the board is where it was before this change

#### Scenario: A control the practice is not done with
- **WHEN** the player taps Hint, then Undo, on Filling in's notes practice
- **THEN** nothing on the board or in the bubble changes, no message is shown, and the count of wrong answers in a row stays as it was

#### Scenario: A tap on the row goes on a beat
- **WHEN** the player taps the Notes control on the first beat of Filling in's `notes`
- **THEN** the second beat is shown, and notes are not turned on

#### Scenario: A short window fits the row and the bar
- **WHEN** Filling in's notes practice is shown on a 375 by 667 window
- **THEN** the board, the controls row and the bar are all shown whole, none covering another, and the bubble shows its whole message

#### Scenario: The row follows the language
- **WHEN** the player switches the language on a step that shows the row
- **THEN** the three controls' words switch language

### Requirement: A beat can frame one of the game's controls
A beat of an explanation step about one of the game's controls SHALL carry its sentence and that control, and no marks on the board: while it is shown, the board SHALL carry no frame and no digit lit by an earlier beat. The control SHALL be framed by the style's lesson frame, a little out from it, and the frame SHALL play its light-up as a board's frame does: only on the beat that brings it, reached going forward, with motion allowed. The beat's bubble SHALL stand above the control, never below it, its tail pointing down at the control's middle, and SHALL stay within the screen's width. On a step that shows the hint menu the frame SHALL go round the menu's card, not round the Hint control, and the bubble SHALL stand right above the card, its tail pointing down at the card's middle. One step SHALL be able to hold beats on the board and beats on a control.

#### Scenario: The frame moves from the cell to the control
- **WHEN** the player goes on from the first beat of Filling in's `notes`
- **THEN** row 3, column 3 is no longer framed or lit, the Notes control is framed, and the bubble stands above it holding the second beat's sentence

#### Scenario: Going back plays no light-up
- **WHEN** the player presses the previous button on the undo practice, with motion allowed
- **THEN** `undo`'s beat is shown with the Undo control framed, and the frame does not play its light-up

#### Scenario: Motion off
- **WHEN** motion effects are off and the player reaches `hint`
- **THEN** the frame round the hint menu's card is shown at once, without a light-up

### Requirement: A lesson can show the hint menu
An explanation step marked to show the hint menu SHALL show the game's hint menu as the game shows it: its card (its title, Check Conflicts with its description, and Reveal Cell), drawn by the same component as the game's, over the game's scrim, 24px above the bottom of the screen (above the safe area), centred, covering the lesson bar. Under the card a line SHALL say that a tap anywhere goes on. The menu SHALL be for show: the card SHALL NOT respond to taps or take keyboard focus and SHALL be hidden from assistive technology, and a tap anywhere on the screen (the scrim, the card or the bubble) SHALL go on a beat. While the menu is shown the header and the bar SHALL NOT take keyboard focus, and the bubble SHALL, so that a keyboard can go on. The game's own hint menu SHALL look and behave as it did before this change.

#### Scenario: The menu cannot be used from the lesson
- **WHEN** the player taps Reveal Cell on the card shown on Filling in's `hint`
- **THEN** the lesson moves on to the next step, and no cell is revealed

#### Scenario: A tap on the scrim goes on
- **WHEN** the player taps the scrim over the board on Filling in's `hint`
- **THEN** the lesson moves on to the next step

#### Scenario: The menu rises as in the game
- **WHEN** Filling in's `hint` is shown on a 390 by 844 window
- **THEN** the card stands over a scrim 24px above the bottom of the screen, the bar is covered, the bubble stands right above the card, and a line under the card says a tap anywhere goes on

#### Scenario: The card follows the language
- **WHEN** the player switches the language on Filling in's `hint`
- **THEN** the card's title, its two options and the line under it switch language

#### Scenario: The game's menu is unchanged
- **WHEN** the player taps Hint in a game
- **THEN** the hint menu rises over its scrim as before, and Check Conflicts and Reveal Cell work as before

### Requirement: Filling in teaches the game's controls
After its first four steps Filling in SHALL go on, as the owner laid it out on the design canvas 「課程逐步分解」 (`FillingInControls.dc.html`, version 1, settled 2026-12-05), with `notes`, the notes practice, `undo`, the undo practice, `hint`, `autoNotes` and the closing step, 11 steps in all. The controls row SHALL be shown on `notes`, the notes practice, `undo`, the undo practice, `hint` and the closing step, and SHALL NOT be shown on the first four steps or on `autoNotes`. `notes` SHALL be two beats: the first lights and frames row 3, column 3 and says it could be 2 or 7; the second frames the Notes control and says digits pressed with it on are written small. The notes practice SHALL be done with the row's Notes control: turning it on, choosing row 3, column 3, and writing 2 and 7; pressing a digit with Notes off SHALL say to turn Notes on first. `undo` SHALL be one beat framing the Undo control, on a board with 2 and 7 written in row 3, column 3, whatever the player did on the notes practice. The undo practice SHALL open on the same board, frame the Undo control, and leave the note 2. `hint` SHALL be one beat with the hint menu shown and framed, on a board with 2 written in row 3, column 3. `autoNotes` SHALL be told on the Settings screen's input group, in place of the board, in three beats: the first frames Auto Notes at Start, the second Auto-Clear Notes, the third both, saying both are on by default and can be turned off in Settings; the settings SHALL be named as the Settings screen names them. The takeaway SHALL name filling in, lighting a digit, notes, undo and the hint. Erasing SHALL NOT be taught. None of the lesson's four practices SHALL offer the lesson's own hint action.

#### Scenario: Notes are written with the game's control
- **WHEN** the player taps Notes, taps row 3, column 3, and presses 2 and 7 on the notes practice
- **THEN** Notes shows as on, 2 and 7 are written as notes in the cell, the practice is solved, and the bar never shows a notes button of its own

#### Scenario: A digit pressed with Notes off
- **WHEN** the player taps row 3, column 3 and presses 2 on the notes practice without turning Notes on
- **THEN** nothing is written, and the bubble says, under the prompt, to turn Notes on first

#### Scenario: Undo takes away what the player wrote last
- **WHEN** the player wrote 7 before 2 on the notes practice and moves on
- **THEN** `undo` shows 2 and 7 in row 3, column 3, the undo practice's prompt names the 2 and its press of Undo leaves the 7, and `hint` and the closing step show the 7

#### Scenario: The settings are shown where the board was
- **WHEN** the player moves on from `hint`
- **THEN** the board is hidden in its place, the Settings screen's input group is shown there with its four toggles on, Auto Notes at Start is framed, the controls row is not shown, and the bar stays where it was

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
| 9 `hint` | explanation | shown, under the scrim | the hint menu's card | the one written first |
| 10 `autoNotes`, beats 1 to 3 | explanation on the Settings screen | place kept, not shown | Auto Notes at Start; Auto-Clear Notes; both | — |
| 11 | closing | shown | none | the one written first |

## REMOVED Requirements

### Requirement: The panel keeps the sentences told so far
**Reason**: The explanation panel is gone: every sentence is told in the bubble, one beat at a time, and the owner settled (2026-12-05) that going back a beat at a time is enough to read an earlier sentence again.
**Migration**: The panel's paragraph of gathered sentences is not replaced. The bubble's announcement to screen readers, which this requirement also held, is kept by "Every sentence is told in the bubble".

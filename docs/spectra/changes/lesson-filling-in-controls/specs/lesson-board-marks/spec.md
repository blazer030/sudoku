## MODIFIED Requirements

### Requirement: A practice shows where to tap
For each cell a practice step names to tap (`tapHere`), the board SHALL show light blue rings spreading from the cell over a still disc, again and again, the same in every style (the `tap-ripple` colour), until the cell is chosen or the practice is solved. The rings SHALL keep moving with motion effects off or reduced motion, as the player needs them to know what to do. A practice done with one of the game's controls SHALL show the same rings on that control: the notes practice on the Notes control while notes are off, and on its named cell, not the control, once notes are on; the undo practice on the Undo control until it is solved.

#### Scenario: Gone once tapped
- **WHEN** the player taps the 3 the ripple shows on Hidden Single's lighting practice
- **THEN** the practice is solved and the ripple is gone

#### Scenario: Motion off
- **WHEN** motion effects are off and a practice names a cell to tap
- **THEN** the rings still spread from it

#### Scenario: From the control to the cell
- **WHEN** the player turns Notes on in Filling in's notes practice
- **THEN** the rings leave the Notes control and spread from row 3, column 3; turning Notes off again brings them back to the control

#### Scenario: On the Undo control
- **WHEN** Filling in's undo practice opens
- **THEN** the rings spread from the Undo control, and are gone once it is pressed

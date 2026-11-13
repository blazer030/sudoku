## ADDED Requirements

### Requirement: Each style lights the joining cells its own way
On a lesson board, the cells whose marks change with a beat SHALL carry `data-step-joining` until the next beat or a replay, and only while motion is allowed. Each of the nine styles SHALL draw the light-up effect the owner picked from the design drafts on those cells: minimal a closing ring, tactile a key press, paper a highlighter stroke, pixel the cursor jumping in, cyber a scan line, ink the 圓相 drawn by its stroke, chalkboard the chalk circle drawn by its stroke, blueprint closing crosshairs and aurora a blooming glow. Each effect SHALL animate only the cell and its pseudo-elements, SHALL last no longer than one beat, and SHALL be named `<style>-step-join-…`. A light-up animation ending SHALL NOT settle a digit's arrival. With motion not allowed, no cell carries `data-step-joining` and the reduced-motion rules cover it. The full picture after the last beat SHALL look the same as before this change, apart from the paper and chalkboard frames this change adds to answer cells.

#### Scenario: Joining cells carry the hook
- **WHEN** a beat lights row 7, column 7 on X-Wing's `caseOne` with motion allowed
- **THEN** that cell carries `data-step-joining`, and no other cell does

#### Scenario: Motion not allowed
- **WHEN** the same beat is added with motion effects off
- **THEN** no cell carries `data-step-joining`

#### Scenario: Every style draws it
- **WHEN** the style coverage test runs
- **THEN** it fails if any of the nine styles has no rule for `[data-step-joining]`

#### Scenario: The effect does not settle a digit
- **WHEN** a `<style>-step-join-…` animation ends on a cell's pseudo-element
- **THEN** the cell's digit arrival is not settled by it

### Requirement: A joining cell's frame lands with its effect
On a cell carrying `data-step-joining`, the answer cell's frame SHALL follow its style's effect. Where the effect draws the frame itself (minimal's ring, pixel's cursor, ink's 圓相, chalkboard's chalk circle), the effect SHALL end as the frame, with no gap, blink or fade between the effect and the frame. In the other styles (tactile, paper, cyber, blueprint, aurora) the frame SHALL stay hidden while the effect plays and SHALL appear whole when it ends. The cell's background SHALL start changing as the cell joins, not when the effect ends. A cell without `data-step-joining`, on any board, SHALL show its frame at once.

#### Scenario: A frame waits for an effect that is not a frame
- **WHEN** a beat lights a cell in the aurora style with motion allowed
- **THEN** the cell's light frame is not shown while the glow plays, and is shown once the glow has ended

##### Example: when each style's frame appears
| Style | Frame shown |
| ----- | ----------- |
| minimal | as the ring reaches the cell's edge, 450 ms |
| tactile | 450 ms |
| paper | 650 ms |
| pixel | as the cursor lands, 300 ms |
| cyber | 420 ms |
| ink | as the 圓相 is drawn |
| chalkboard | as the chalk circle is drawn |
| blueprint | 450 ms |
| aurora | 600 ms |

#### Scenario: An effect that is the frame stays as the frame
- **WHEN** a beat lights a cell in the minimal style with motion allowed
- **THEN** the closing ring ends at the cell's edge as the cell's frame, and no moment passes with neither the ring nor the frame shown

#### Scenario: Other boards show the frame at once
- **WHEN** the game's hint mode, the Walkthrough or Game Review marks an answer cell
- **THEN** its frame is shown at once, with no light-up effect

### Requirement: Paper and chalkboard frame the answer cell
In the paper style, an answer cell that shows a marked candidate SHALL carry a hand-drawn pencil square frame along its edge, in the theme's ink, appearing whole; an answer cell with no candidates SHALL keep its pencil circle. In the chalkboard style, an answer cell SHALL carry a lopsided oval chalk circle in the theme's chalk colour, in both the chalkboard and the whiteboard modes, above the cell's answer wash. Both SHALL lie under the cell's candidates and their circles, never covering them, and SHALL show on every board that marks an answer cell: lesson steps and practice, the game's hint mode, the Walkthrough and Game Review.

#### Scenario: The lit corners tell apart
- **WHEN** X-Wing's `caseOne` has played to its full picture in the paper style
- **THEN** row 1, column 3 and row 7, column 7 carry the pencil square frame, and the other two corners do not

#### Scenario: Both chalkboard modes
- **WHEN** a hint marks an answer cell in the chalkboard style, once on the chalkboard and once on the whiteboard
- **THEN** the cell carries the chalk circle in both, and its candidates are drawn over it

#### Scenario: Shared mark
- **WHEN** the Walkthrough shows a step's answer cell in the paper style and the cell shows candidates
- **THEN** the cell carries the pencil square frame

### Requirement: Step cells change colour at once with motion off
With motion effects off in Settings, or the system asking for reduced motion, a cell that shows a step on any board (lessons, the game's hint mode, the Walkthrough, Game Review) SHALL change to its new colours at once, without the 300 ms colour transition. With motion allowed the transition SHALL stay.

#### Scenario: Motion off
- **WHEN** motion effects are off and a step marks a cell
- **THEN** the cell carries no colour transition

#### Scenario: Motion allowed
- **WHEN** motion effects are on and a step marks a cell
- **THEN** the cell's colours change over 300 ms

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

### Requirement: The lesson bubble stands beside its cell in each style's own hand
The bubble of a lesson beat SHALL be drawn in each of the nine styles with that style's card language: a solid fill, a real border and the style's own card corners, never shrunk. Its tail SHALL join the border as one continuous outline, with no gap and not laid over it; pixel's tail SHALL be a staircase of its 4px squares and blueprint's SHALL join both lines of its double frame; chalkboard's bubble SHALL have its chalk border in both of its modes. The bubble SHALL take one of six places: left, centre or right as its cell lies in columns 1–3, 4–6 or 7–9, and above or below the cell, on a side where the whole bubble fits within the board's outer box, choosing the side that covers less of what the step marks. A left or right tail SHALL stand a fifth of the bubble's width in from that end, or as far in as a 12px margin from the screen's edge allows; its tip SHALL stand over the cell's middle. The bubble SHALL never cover its own cell and SHALL keep 12px from the screen's left and right edges. It SHALL lie on a layer over the board, outside the board's clipping, so cyber's board keeps its cut corners and its clip while the bubble and its glow show whole.

#### Scenario: A cell in the first columns
- **WHEN** a beat points at a cell in column 2 of a 390 × 844 window
- **THEN** the bubble lies to the right of the cell, its tail a fifth of its width in from its left end, the tip over the cell's middle

##### Example: where the bubble goes by column
| Cell's column | Bubble | Tail |
| ------------- | ------ | ---- |
| 1 | left, 12px from the screen's edge | as far in as that margin allows |
| 2–3 | left | a fifth of the width from the left end |
| 4–6 | centre | the middle |
| 7–8 | right | a fifth of the width from the right end |
| 9 | right, 12px from the screen's edge | as far in as that margin allows |

#### Scenario: The side that covers less
- **WHEN** the bubble fits both above and below its cell, and below it would cover a marked cell that above it would not
- **THEN** the bubble goes above the cell

#### Scenario: Cyber keeps its corners
- **WHEN** a beat points at a cell in column 9 in the cyber style
- **THEN** the board keeps its cut corners and its clip, and the bubble's border and glow show whole

#### Scenario: One outline in every style
- **WHEN** the bubble is shown in each of the nine styles, with its tail up and down
- **THEN** the tail and the border make one continuous outline and the style's corners are whole

### Requirement: A lesson beat's frame in each style's own hand
On a lesson board, the cells a beat (or a step without beats) frames SHALL be drawn as one frame round each run of adjacent cells, laid over the grid as an element carrying `data-skin~="step-frame"` and `data-shape` (`cell` for one cell, `run` for more), never as one frame per cell. A frame SHALL carry `data-frame-joining` only on the beat that brings it, reached going forward, and only while motion is allowed; a beat that keeps the frame before it, a beat gone back to, a practice step and motion off SHALL show the frame at once. Each of the nine styles SHALL draw the frame in its answer cell's language and play the light-up the owner picked on the whole frame: minimal a ring closing in to the frame, tactile a key press, paper a highlighter stroke before its pencil circle or frame, pixel the cursor jumping in and blinking, cyber a scan line before its yellow frame, ink the vermilion 圓相 drawn round it, chalkboard the chalk circle drawn round it, blueprint closing crosshairs before its solid frame, and aurora a blooming glow before its light frame. The light-ups SHALL be named `<style>-step-frame-…`, last no longer than a beat, and stop under reduced motion. A cell inside a frame SHALL NOT carry `data-step-joining`, except one that frames itself: an answer or a wrong cell framed alone, with no framed cell beside it, already draws its own frame, so the beat SHALL draw no `step-frame` round it and the cell SHALL carry `data-step-joining` on the beat it changes in, as a cell outside the frames does (the owner's catch, 2026-11-15: two frames on one cell). This holds in a practice too: once the player chooses a cell framed alone, its frame SHALL give way to the chosen cell's own.

#### Scenario: One frame round a run
- **WHEN** Hidden Single's `firstRow` reaches its second beat
- **THEN** one frame with `data-shape="run"` goes round row 1, columns 1–3, and no cell carries `data-step-joining`

#### Scenario: A cell that frames itself is framed once
- **WHEN** Hidden Single's onlyCell step shows its first beat, which frames row 3, column 3 alone as the 7's answer
- **THEN** no `step-frame` is drawn, and the cell shows its own answer frame and carries `data-step-joining` while motion is allowed

#### Scenario: A beat that keeps its frame
- **WHEN** the player moves, with motion allowed, to a beat that frames the same cells as the beat before, cells that draw no frame of their own
- **THEN** the frame stays and does not carry `data-frame-joining`

#### Scenario: Every style draws it
- **WHEN** the style coverage test runs
- **THEN** it fails if any of the nine styles has no rule for `[data-skin~="step-frame"][data-frame-joining]`

### Requirement: A practice shows where to tap
A practice step MAY name cells to tap (`tapHere`); each SHALL show light blue rings spreading from the cell over a still disc, again and again, the same in every style (the `tap-ripple` colour), until the cell is chosen or the practice is solved. The rings SHALL keep moving with motion effects off or reduced motion, as the player needs them to know what to do.

#### Scenario: Gone once tapped
- **WHEN** the player taps the 3 the ripple shows on Hidden Single's lighting practice
- **THEN** the practice is solved and the ripple is gone

#### Scenario: Motion off
- **WHEN** motion effects are off and a practice names a cell to tap
- **THEN** the rings still spread from it

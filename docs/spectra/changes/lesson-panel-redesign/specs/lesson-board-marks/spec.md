## ADDED Requirements

### Requirement: The lesson bar and the skip dialog in each style's own hand
The lesson bar SHALL be drawn in each of the nine styles with that style's card, button and tag language, and its progress strip SHALL tell the steps passed, the current step and the steps to come apart in each style and in each of the style's modes, by more than a change of hue alone. The bar's title row SHALL be part of the bar's card, not a row standing on the page, and the button that hides the bubble SHALL be drawn as the style draws a quiet round button, and as the style draws a control that is switched on while the bubble is hidden. The bar's hint action SHALL draw attention in the style's primary colour when the player is nudged toward it. The action to skip to the end, the dialog that asks before skipping, and the line under the lesson's hint menu SHALL be legible in each style: their words SHALL meet the contrast the style's other secondary words, dialog words and words over a scrim are held to. Each new skin hook SHALL be covered by the style coverage test.

#### Scenario: The strip in every style
- **WHEN** the fourth step of a lesson is shown in each of the nine styles, in each of its modes
- **THEN** three segments read as passed, one as current and the rest as to come

#### Scenario: A style without a rule fails
- **WHEN** a style has no rule for the lesson bar, its progress strip, its previous button, its hide button or its hint action
- **THEN** the style coverage test fails

#### Scenario: The nudge with motion off
- **WHEN** the player is nudged toward the hint with motion effects off, in each of the nine styles
- **THEN** the bar's hint action stays highlighted, without flashing

## MODIFIED Requirements

#### Scenario: The hide button switched on
- **WHEN** the bubble is hidden in each of the nine styles and each of the style's modes
- **THEN** the hide button is told apart from its look while the bubble shows by more than its icon alone

### Requirement: The lesson bubble stands beside its cell in each style's own hand
The bubble of a lesson SHALL be drawn in each of the nine styles with that style's card language: a solid fill, a real border and the style's own card corners, never shrunk. Its tail SHALL join the border as one continuous outline, with no gap and not laid over it; pixel's tail SHALL be a staircase of its 4px squares and blueprint's SHALL join both lines of its double frame; chalkboard's bubble SHALL have its chalk border in both of its modes. A bubble that stands in the fixed place above the lesson bar SHALL be drawn the same way without a tail, its border whole on every side. A line under a practice's prompt SHALL be told apart from the prompt in each style: a reason for a wrong answer in the style's error colour with its icon, a hint in the style's primary colour with its icon. The bubble of a beat SHALL take one of six places: left, centre or right as its cell lies in columns 1–3, 4–6 or 7–9, and above or below the cell, on a side where the whole bubble fits within the board's outer box, choosing the side that covers less of what the step marks. A left or right tail SHALL stand a fifth of the bubble's width in from that end, or as far in as a 12px margin inside what shows of the page allows; its tip SHALL stand over the cell's middle. The bubble SHALL never cover its own cell and SHALL keep 12px inside the left and right ends of what shows of the page: the screen's edges on a phone, and on a window wider than the page, the page's column, which cuts off what runs past it. It SHALL lie on a layer over the board, outside the board's clipping, so cyber's board keeps its cut corners and its clip while the bubble and its glow show whole.

#### Scenario: A cell in the first columns
- **WHEN** a beat points at a cell in column 2 of a 390 × 844 window
- **THEN** the bubble lies to the right of the cell, its tail a fifth of its width in from its left end, the tip over the cell's middle

##### Example: where the bubble goes by column
| Cell's column | Bubble | Tail |
| ------------- | ------ | ---- |
| 1 | left, 12px in from the left end of what shows of the page | as far in as that margin allows |
| 2–3 | left | a fifth of the width from the left end |
| 4–6 | centre | the middle |
| 7–8 | right | a fifth of the width from the right end |
| 9 | right, 12px in from the right end of what shows of the page | as far in as that margin allows |

#### Scenario: The side that covers less
- **WHEN** the bubble fits both above and below its cell, and below it would cover a marked cell that above it would not
- **THEN** the bubble goes above the cell

#### Scenario: Cyber keeps its corners
- **WHEN** a beat points at a cell in column 9 in the cyber style
- **THEN** the board keeps its cut corners and its clip, and the bubble's border and glow show whole

#### Scenario: One outline in every style
- **WHEN** the bubble is shown in each of the nine styles, with its tail up and down
- **THEN** the tail and the border make one continuous outline and the style's corners are whole

#### Scenario: The fixed place in every style
- **WHEN** the bubble stands above the lesson bar in each of the nine styles
- **THEN** it has no tail, its border is whole on all four sides, and it is as wide as the bar

#### Scenario: A reason and a hint are told apart
- **WHEN** a practice's bubble shows a reason under its prompt, and then a hint, in each of the nine styles
- **THEN** the reason is in the style's error colour with its icon and the hint in the style's primary colour with its icon, each legible on the bubble's fill

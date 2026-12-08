import type { StepCellView } from "@/presentation/components/step-presentation/stepCellView";

/** A box in the coach layer's container, in px from its top left. */
export interface Box {
    left: number;
    top: number;
    width: number;
    height: number;
}

interface CellAt {
    row: number;
    column: number;
}

/** The room across a bubble may take, in the container's px, from its left end to its right; it keeps 12px inside both. */
export interface Across {
    left: number;
    right: number;
}

/** A cell the step marks, and how much a bubble covering it would hide. */
export interface MarkedCell extends CellAt {
    weight: number;
}

export interface CoachPlacementInput {
    across: Across;
    /** The board's grid of cells. */
    grid: Box;
    /** The board's outer box (blueprint's: with its frame); the bubble stays within it above and below. */
    board: Box;
    /** The cell the beat points at, counted from 0. */
    cell: CellAt;
    size: { width: number; height: number };
    marked: readonly MarkedCell[];
    links: readonly { from: CellAt; to: CellAt }[];
}

export interface CoachPlacement {
    align: "left" | "center" | "right";
    side: "above" | "below";
    /** The bubble's top left in the container. */
    left: number;
    top: number;
    /** The tail's tip, from the bubble's left. */
    tail: number;
}

const BOARD_SIZE = 9;
const GAP = 13;
// Between a bubble and the ends of the room across: the screen's edges on a phone, the page's column on a wider window
const EDGE_MARGIN = 12;
// Between a bubble in the fixed place and the bar under it
const DOCK_MARGIN = 12;
const TAIL_FRACTION = 1 / 5;
// Design D's bubble: 255px on a 390 phone's 352px grid, 205px on a 320 phone's 282px one
const WIDTH_SHARE = 0.727;
const MAX_WIDTH = 255;
const LINK_SAMPLES = 13;
const LINK_WEIGHT = 0.15;

export const coachWidth = (gridWidth: number): number => Math.min(MAX_WIDTH, gridWidth * WIDTH_SHARE);

/** A cell's box on the board's grid of cells. */
export const cellBoxIn = (grid: Box, { row, column }: CellAt): Box => {
    const width = grid.width / BOARD_SIZE;
    const height = grid.height / BOARD_SIZE;
    return { left: grid.left + column * width, top: grid.top + row * height, width, height };
};

const overlapFraction = (first: Box, second: Box): number => {
    const width = Math.max(0, Math.min(first.left + first.width, second.left + second.width) - Math.max(first.left, second.left));
    const height = Math.max(0, Math.min(first.top + first.height, second.top + second.height) - Math.max(first.top, second.top));
    return (width * height) / (second.width * second.height);
};

type Align = CoachPlacement["align"];

interface BesideInput {
    across: Across;
    /** What the bubble points at: its tail's tip is over the middle, and it stands above or below it. */
    target: Box;
    align: Align;
    /** Where the bubble may stand, above and below. */
    bounds: Box;
    size: { width: number; height: number };
    /** How much a bubble standing here would hide of what the step shows. */
    covers: (bubble: Box) => number;
}

/**
 * A bubble beside a box: across, at the given end, a side tail a fifth of the width in from that end, or as far in as
 * a 12px margin inside the room across allows, the tip over the box's middle. Up and down: above or below the box, on a
 * side it fits on within the bounds, the one covering less; a tie goes above, and with no side fitting, the one it
 * overflows less.
 */
const placeBeside = ({ across, target, align, bounds, size, covers }: BesideInput): CoachPlacement => {
    const centre = target.left + target.width / 2;
    const tail = align === "center"
        ? size.width / 2
        : align === "left"
            ? Math.min(TAIL_FRACTION * size.width, centre - across.left - EDGE_MARGIN)
            : size.width - Math.min(TAIL_FRACTION * size.width, across.right - EDGE_MARGIN - centre);
    const left = centre - tail;

    const option = (side: "above" | "below") => {
        const top = side === "below" ? target.top + target.height + GAP : target.top - GAP - size.height;
        const score = covers({ left, top, width: size.width, height: size.height });
        const overflow = Math.max(0, bounds.top - top) + Math.max(0, top + size.height - (bounds.top + bounds.height));
        return { side, top, score, overflow };
    };

    // Above first, so it wins a tie
    const [chosen] = [option("above"), option("below")].sort((first, second) =>
        Number(first.overflow > 0) - Number(second.overflow > 0) || first.overflow - second.overflow || first.score - second.score);
    return { align, side: chosen.side, left, top: chosen.top, tail };
};

/**
 * Where a beat's bubble goes, design D's six places. Across: left, centre or right as the cell lies in columns 1–3,
 * 4–6 or 7–9, the tip over the cell's middle. Up and down: above or below the cell, within the board's outer box,
 * covering less of what the step marks and of the links it draws.
 */
export const placeCoach = ({ across, grid, board, cell, size, marked, links }: CoachPlacementInput): CoachPlacement => {
    const cellBox = (at: CellAt): Box => cellBoxIn(grid, at);
    const middleOf = (at: CellAt) => {
        const box = cellBox(at);
        return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    };

    const covers = (bubble: Box): number => {
        const covered = marked.reduce((sum, mark) => sum + mark.weight * overlapFraction(bubble, cellBox(mark)), 0);
        const crossed = links.reduce((sum, link) => {
            const from = middleOf(link.from);
            const to = middleOf(link.to);
            let inside = 0;
            for (let sample = 0; sample < LINK_SAMPLES; sample++) {
                const x = from.x + ((to.x - from.x) * sample) / (LINK_SAMPLES - 1);
                const y = from.y + ((to.y - from.y) * sample) / (LINK_SAMPLES - 1);
                if (x >= bubble.left && x <= bubble.left + bubble.width && y >= bubble.top && y <= bubble.top + bubble.height) inside++;
            }
            return sum + inside * LINK_WEIGHT;
        }, 0);
        return covered + crossed;
    };

    const align = cell.column <= 2 ? "left" : cell.column <= 5 ? "center" : "right";
    return placeBeside({ across, target: cellBox(cell), align, bounds: board, size, covers });
};

export interface FramePlacementInput {
    across: Across;
    /** The Settings group shown in the board's place. */
    scene: Box;
    /** The frame round the beat's toggles. */
    frame: Box;
    /** Where the bubble may stand above and below: from the group's top down to 12px above the bar, or to the group's bottom where the bar comes higher. */
    bounds: Box;
    size: { width: number; height: number };
    /** The group's toggles, weighed by how much hiding them would cost. */
    toggles: readonly { box: Box; weight: number }[];
}

/**
 * Where a beat told on the Settings screen puts its bubble: as a cell's, beside the frame round its toggles, at the
 * left, the centre or the right as the frame's middle lies in the group's left, middle or right third.
 */
export const placeCoachByFrame = ({ across, scene, frame, bounds, size, toggles }: FramePlacementInput): CoachPlacement => {
    const share = (frame.left + frame.width / 2 - scene.left) / scene.width;
    const align: Align = share < 1 / 3 ? "left" : share > 2 / 3 ? "right" : "center";
    const covers = (bubble: Box) => toggles.reduce((sum, toggle) => sum + toggle.weight * overlapFraction(bubble, toggle.box), 0);
    return placeBeside({ across, target: frame, align, bounds, size, covers });
};

export interface ControlPlacementInput {
    across: Across;
    /** The control the beat frames. */
    control: Box;
    /** What the bubble stands on, when not the control itself: the hint menu shown over it. */
    standOn?: Box;
    size: { width: number; height: number };
}

/**
 * Where a beat on a control puts its bubble: always above it, or above the hint menu shown over it, as below lies the
 * bar; across, at the left, the centre or the right as the control's (or the menu's) middle lies in the left, middle
 * or right third of the room across, the tail's tip over that middle, and never nearer than 12px to its ends.
 */
export const placeCoachByControl = ({ across, control, standOn, size }: ControlPlacementInput): CoachPlacement => {
    const target = standOn ?? control;
    const centre = target.left + target.width / 2;
    const share = (centre - across.left) / (across.right - across.left);
    const align: Align = share < 1 / 3 ? "left" : share > 2 / 3 ? "right" : "center";
    const beside = placeBeside({ across, target, align, bounds: target, size, covers: () => 0 });
    const left = Math.max(across.left + EDGE_MARGIN, Math.min(beside.left, across.right - EDGE_MARGIN - size.width));
    return { align, side: "above", left, top: target.top - GAP - size.height, tail: centre - left };
};

export interface BoardCoachInput {
    across: Across;
    /** The cell the bubble points at. */
    target: Box;
    /** All the step asks the player to look at, and the floating digit pad while it is open: the bubble stays clear of them. */
    avoid: readonly Box[];
    size: { width: number; height: number };
    /** The header's bottom: the bubble stands no higher. */
    ceiling: number;
    /** The top of the bar, or of the controls row where the step shows it. */
    floor: number;
    /** The room the bubble keeps above `floor`: 12px above the bar, 8px above the controls row. */
    floorMargin: number;
}

/**
 * Where the bubble of an explanation told at once or of a practice goes, as it points at a cell: below all it must keep
 * clear of, its tail pointing up, where it fits above the floor; otherwise above all of that, its tail pointing down,
 * where it fits below the header; otherwise in the fixed place above the bar ("docked"). Across, centred on its cell,
 * 12px inside the room across at least, the tail's tip over the cell's middle.
 */
export const placeCoachOnBoard = ({ across, target, avoid, size, ceiling, floor, floorMargin }: BoardCoachInput): CoachPlacement | "docked" => {
    const boxes = [target, ...avoid];
    const top = Math.min(...boxes.map(box => box.top));
    const bottom = Math.max(...boxes.map(box => box.top + box.height));
    const centre = target.left + target.width / 2;
    const left = Math.max(across.left + EDGE_MARGIN, Math.min(centre - size.width / 2, across.right - EDGE_MARGIN - size.width));
    const placed = (side: CoachPlacement["side"], at: number): CoachPlacement => ({ align: "center", side, left, top: at, tail: centre - left });

    const below = bottom + GAP;
    if (below + size.height <= floor - floorMargin) return placed("below", below);
    const above = top - GAP - size.height;
    if (above >= ceiling) return placed("above", above);
    return "docked";
};

/** The fixed place above the bar: as wide as the bar, its bottom 12px above the bar's top, growing upward. */
export const dockCoach = (bar: Box, height: number): { left: number; top: number; width: number } =>
    ({ left: bar.left, top: bar.top - DOCK_MARGIN - height, width: bar.width });

const HIGHLIGHT_WEIGHTS: Record<StepCellView["highlight"], number> = { pattern: 1, answer: 1, target: 1, wrong: 1, scope: 0.25, none: 0 };
const ELIMINATED_WEIGHT = 2;

/** The cells a step marks on its board, weighed by how much hiding them under the bubble would cost. */
export const markedWeights = (views: readonly (readonly StepCellView[])[]): MarkedCell[] =>
    views.flatMap((row, rowIndex) => row.flatMap((view, column) => {
        const weight = Math.max(HIGHLIGHT_WEIGHTS[view.highlight], view.eliminated.length > 0 ? ELIMINATED_WEIGHT : 0);
        return weight > 0 ? [{ row: rowIndex, column, weight }] : [];
    }));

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

/** A cell the step marks, and how much a bubble covering it would hide. */
export interface MarkedCell extends CellAt {
    weight: number;
}

export interface CoachPlacementInput {
    viewportWidth: number;
    /** Where the container's left edge lies on the screen. */
    containerLeft: number;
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
const SCREEN_MARGIN = 12;
const TAIL_FRACTION = 1 / 5;
// Design D's bubble: 255px on a 390 phone's 352px grid, 205px on a 320 phone's 282px one
const WIDTH_SHARE = 0.727;
const MAX_WIDTH = 255;
const LINK_SAMPLES = 13;
const LINK_WEIGHT = 0.15;

export const coachWidth = (gridWidth: number): number => Math.min(MAX_WIDTH, gridWidth * WIDTH_SHARE);

const overlapFraction = (first: Box, second: Box): number => {
    const width = Math.max(0, Math.min(first.left + first.width, second.left + second.width) - Math.max(first.left, second.left));
    const height = Math.max(0, Math.min(first.top + first.height, second.top + second.height) - Math.max(first.top, second.top));
    return (width * height) / (second.width * second.height);
};

/**
 * Where a beat's bubble goes, design D's six places. Across: left, centre or right as the cell lies in columns 1–3,
 * 4–6 or 7–9, a side tail a fifth of the width in from that end, or as far in as a 12px margin from the screen's edge
 * allows; the tip always over the cell's middle. Up and down: above or below the cell, on a side it fits on within
 * the board's outer box, the one covering less of what the step marks; a tie goes above, and with no side fitting,
 * the one it overflows less.
 */
export const placeCoach = ({ viewportWidth, containerLeft, grid, board, cell, size, marked, links }: CoachPlacementInput): CoachPlacement => {
    const cellWidth = grid.width / BOARD_SIZE;
    const cellHeight = grid.height / BOARD_SIZE;
    const centre = grid.left + (cell.column + 0.5) * cellWidth;
    const onScreen = containerLeft + centre;

    const align = cell.column <= 2 ? "left" : cell.column <= 5 ? "center" : "right";
    const tail = align === "center"
        ? size.width / 2
        : align === "left"
            ? Math.min(TAIL_FRACTION * size.width, onScreen - SCREEN_MARGIN)
            : size.width - Math.min(TAIL_FRACTION * size.width, viewportWidth - SCREEN_MARGIN - onScreen);
    const left = centre - tail;

    const cellBox = (at: CellAt): Box => ({ left: grid.left + at.column * cellWidth, top: grid.top + at.row * cellHeight, width: cellWidth, height: cellHeight });
    const middleOf = (at: CellAt) => ({ x: grid.left + (at.column + 0.5) * cellWidth, y: grid.top + (at.row + 0.5) * cellHeight });

    const option = (side: "above" | "below") => {
        const top = side === "below" ? grid.top + (cell.row + 1) * cellHeight + GAP : grid.top + cell.row * cellHeight - GAP - size.height;
        const bubble: Box = { left, top, width: size.width, height: size.height };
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
        const overflow = Math.max(0, board.top - top) + Math.max(0, top + size.height - (board.top + board.height));
        return { side, top, score: covered + crossed, overflow };
    };

    // Above first, so it wins a tie
    const [chosen] = [option("above"), option("below")].sort((first, second) =>
        Number(first.overflow > 0) - Number(second.overflow > 0) || first.overflow - second.overflow || first.score - second.score);
    return { align, side: chosen.side, left, top: chosen.top, tail };
};

const HIGHLIGHT_WEIGHTS: Record<StepCellView["highlight"], number> = { pattern: 1, answer: 1, target: 1, wrong: 1, scope: 0.25, none: 0 };
const ELIMINATED_WEIGHT = 2;

/** The cells a step marks on its board, weighed by how much hiding them under the bubble would cost. */
export const markedWeights = (views: readonly (readonly StepCellView[])[]): MarkedCell[] =>
    views.flatMap((row, rowIndex) => row.flatMap((view, column) => {
        const weight = Math.max(HIGHLIGHT_WEIGHTS[view.highlight], view.eliminated.length > 0 ? ELIMINATED_WEIGHT : 0);
        return weight > 0 ? [{ row: rowIndex, column, weight }] : [];
    }));

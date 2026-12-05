import { coachWidth, dockCoach, markedWeights, placeCoach, placeCoachByControl, placeCoachByFrame, placeCoachOnBoard, type BoardCoachInput, type CoachPlacementInput, type FramePlacementInput } from "@/presentation/pages/lessons/coachPlacement";
import type { StepCellView } from "@/presentation/components/step-presentation/stepCellView";

// The 390 × 844 phone of design D: the grid 352px wide, 19px from the screen's left, laid out from the container's
// own left edge at the screen's (so container and screen agree); its board's outer box 11px round the grid
const PHONE_390 = { viewportWidth: 390, grid: { left: 19, top: 167, width: 352, height: 352 }, board: { left: 8, top: 156, width: 374, height: 374 } };
// The 320 × 568 phone: a 282px grid
const PHONE_320 = { viewportWidth: 320, grid: { left: 19, top: 55, width: 282, height: 282 }, board: { left: 8, top: 44, width: 304, height: 304 } };

const input = (phone: typeof PHONE_390, row: number, column: number, overrides: Partial<CoachPlacementInput> = {}): CoachPlacementInput => ({
    ...phone,
    containerLeft: 0,
    cell: { row, column },
    size: { width: coachWidth(phone.grid.width), height: 60 },
    marked: [],
    links: [],
    ...overrides,
});

describe("coachWidth", () => {
    it("should be the design's 255px on a 390 phone and 205px on a 320 one", () => {
        expect(coachWidth(352)).toBe(255);
        expect(coachWidth(282)).toBeCloseTo(205, 0);
    });
});

describe("placeCoach across the columns", () => {
    // Column centres on the 390 grid: 19 + (column + 0.5) × 352 / 9
    it.each([
        // column (from 0), alignment, bubble's left, tail from the bubble's left
        [0, "left", 12, 26.56],
        [1, "left", 26.67, 51],
        [2, "left", 65.78, 51],
        [3, "center", 28.39, 127.5],
        [4, "center", 67.5, 127.5],
        [5, "center", 106.61, 127.5],
        [6, "right", 69.22, 204],
        [7, "right", 108.33, 204],
        [8, "right", 123, 228.44],
    ] as const)("should put a column %i cell's bubble %s, its left at %fpx, its tail %fpx in", (column, align, left, tail) => {
        const placed = placeCoach(input(PHONE_390, 4, column));

        expect(placed.align).toBe(align);
        expect(placed.left).toBeCloseTo(left, 1);
        expect(placed.tail).toBeCloseTo(tail, 1);
    });

    it("should keep 12px from the screen's edges on a 320 phone", () => {
        const first = placeCoach(input(PHONE_320, 4, 0));
        const last = placeCoach(input(PHONE_320, 4, 8));

        expect(first.left).toBeCloseTo(12, 1);
        expect(last.left + coachWidth(282)).toBeCloseTo(308, 1);
    });

    it("should stand the tail over the cell's middle", () => {
        for (const column of [0, 2, 4, 6, 8]) {
            const placed = placeCoach(input(PHONE_390, 4, column));
            expect(placed.left + placed.tail).toBeCloseTo(19 + (column + 0.5) * 352 / 9, 5);
        }
    });

    it("should measure the screen's edges from the container's place on the screen", () => {
        // The same phone with the container 20px in from the screen's left: everything inside moves 20px left
        const shifted = input(PHONE_390, 4, 0, {
            containerLeft: 20,
            grid: { ...PHONE_390.grid, left: -1 },
            board: { ...PHONE_390.board, left: -12 },
        });

        expect(placeCoach(shifted).left).toBeCloseTo(-8, 1);
    });
});

describe("placeCoach above or below", () => {
    // A 352px grid has cells 39.11px square; row 4 (from 0) spans 323.4–362.6
    it("should put the bubble above when nothing is marked on either side, and both fit", () => {
        const placed = placeCoach(input(PHONE_390, 4, 4));

        expect(placed.side).toBe("above");
        expect(placed.top).toBeCloseTo(167 + 4 * 352 / 9 - 13 - 60, 1);
    });

    it("should take the side that covers less of what is marked", () => {
        // The bubble above row 4 would cover row 3's cells; below, row 5's
        const above = [{ row: 3, column: 4, weight: 1 }];
        const placed = placeCoach(input(PHONE_390, 4, 4, { marked: above }));

        expect(placed.side).toBe("below");
        expect(placed.top).toBeCloseTo(167 + 5 * 352 / 9 + 13, 1);
    });

    it("should count links crossing the bubble", () => {
        // A link down column 5 (from 0: 4) through rows 0–3 lies under a bubble above row 4, not below it
        const link = { from: { row: 0, column: 4 }, to: { row: 3, column: 4 } };

        expect(placeCoach(input(PHONE_390, 4, 4, { links: [link] })).side).toBe("below");
    });

    it("should only take a side the bubble fits on within the board's outer box", () => {
        // Row 0: there is no room above it
        expect(placeCoach(input(PHONE_390, 0, 4, { marked: [{ row: 1, column: 4, weight: 1 }] })).side).toBe("below");
        // Row 8: no room below it
        expect(placeCoach(input(PHONE_390, 8, 4, { marked: [{ row: 7, column: 4, weight: 1 }] })).side).toBe("above");
    });

    it("should take the side it overflows less when it fits on neither", () => {
        // A bubble taller than the board: row 1 has less room above than below
        const placed = placeCoach(input(PHONE_390, 1, 4, { size: { width: 255, height: 330 } }));

        expect(placed.side).toBe("below");
    });
});

describe("markedWeights", () => {
    const view = (highlight: StepCellView["highlight"], eliminated: number[] = []): StepCellView => ({ highlight, candidates: null, eliminated, emphasized: [] });

    it("should weigh the marked cells by how much the bubble covering them would hide", () => {
        const views = Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => view("none")));
        views[0][0] = view("pattern");
        views[0][1] = view("answer");
        views[0][2] = view("scope");
        views[0][3] = view("none", [4]);
        views[0][4] = view("pattern", [4]);

        expect(markedWeights(views)).toEqual([
            { row: 0, column: 0, weight: 1 },
            { row: 0, column: 1, weight: 1 },
            { row: 0, column: 2, weight: 0.25 },
            { row: 0, column: 3, weight: 2 },
            { row: 0, column: 4, weight: 2 },
        ]);
    });
});

describe("placeCoachByFrame", () => {
    // A Settings group in a 390 phone's board place: two columns of 160px toggles, two rows of 120px, 8px apart,
    // from 16px in and 44px down; the bubble may stand down to the panel's top, 60px below the group
    const SCENE = { left: 19, top: 167, width: 352, height: 352 };
    const tile = (column: number, row: number) => ({ left: SCENE.left + 16 + column * 168, top: SCENE.top + 44 + row * 128, width: 160, height: 120 });
    const around = (first: ReturnType<typeof tile>, last = first) => ({
        left: first.left - 4,
        top: first.top - 4,
        width: last.left + last.width - first.left + 8,
        height: last.top + last.height - first.top + 8,
    });
    const frameInput = (frame: ReturnType<typeof around>, framed: ReturnType<typeof tile>[], overrides: Partial<FramePlacementInput> = {}): FramePlacementInput => ({
        viewportWidth: 390,
        containerLeft: 0,
        scene: SCENE,
        frame,
        bounds: { ...SCENE, height: SCENE.height + 60 },
        size: { width: 255, height: 58 },
        toggles: [tile(0, 0), tile(1, 0), tile(0, 1), tile(1, 1)].map(box => ({ box, weight: framed.includes(box) ? 1 : 0.25 })),
        ...overrides,
    });

    it.each([
        ["left", around(tile(0, 1))],
        ["right", around(tile(1, 1))],
        ["center", around(tile(0, 1), tile(1, 1))],
    ] as const)("should align %s with the frame's place in the group", (align, frame) => {
        const placed = placeCoachByFrame(frameInput(frame, []));

        expect(placed.align).toBe(align);
        expect(placed.left + placed.tail).toBeCloseTo(frame.left + frame.width / 2, 1);
    });

    it("should stand below the second row's frame when there is room down to the panel", () => {
        const framed = tile(0, 1);
        const frame = around(framed);
        const placed = placeCoachByFrame(frameInput(frame, [framed]));

        expect(placed.side).toBe("below");
        expect(placed.top).toBeCloseTo(frame.top + frame.height + 13, 1);
    });

    it("should stand above the frame when there is no room below it", () => {
        const framed = tile(0, 1);
        const placed = placeCoachByFrame(frameInput(around(framed), [framed], { bounds: SCENE }));

        expect(placed.side).toBe("above");
    });
});

describe("placeCoachByControl", () => {
    // The game's three controls on a 390 phone, 44px tiles 24px apart round the screen's middle, under the board
    const control = (centre: number) => ({ left: centre - 22, top: 600, width: 44, height: 59 });
    const UNDO = control(127);
    const NOTES = control(195);
    const HINT = control(263);
    const size = { width: 255, height: 58 };

    it.each([["Undo", UNDO], ["Notes", NOTES], ["Hint", HINT]] as const)("should stand above %s, its tail over the control's middle", (_, box) => {
        const placed = placeCoachByControl({ viewportWidth: 390, containerLeft: 0, control: box, size });

        expect(placed.side).toBe("above");
        expect(placed.top).toBeCloseTo(box.top - 13 - size.height, 1);
        expect(placed.left + placed.tail).toBeCloseTo(box.left + box.width / 2, 1);
    });

    it("should keep 12px from the screen's edges, the tail still over the control", () => {
        const nearLeft = control(30);
        const nearRight = control(290);
        const left = placeCoachByControl({ viewportWidth: 320, containerLeft: 0, control: nearLeft, size: { width: 205, height: 58 } });
        const right = placeCoachByControl({ viewportWidth: 320, containerLeft: 0, control: nearRight, size: { width: 205, height: 58 } });

        expect(left.left).toBeGreaterThanOrEqual(12);
        expect(left.left + left.tail).toBeCloseTo(30, 1);
        expect(right.left + 205).toBeLessThanOrEqual(320 - 12);
        expect(right.left + right.tail).toBeCloseTo(290, 1);
    });

    // FillingInControls.dc.html, step 9: the bubble stands on the hint menu, its tail over the menu's middle
    it("should stand above the hint menu when one is shown, its tail over the menu's middle", () => {
        const menu = { left: 51, top: 330, width: 288, height: 172 };
        const placed = placeCoachByControl({ viewportWidth: 390, containerLeft: 0, control: HINT, standOn: menu, size });

        expect(placed.side).toBe("above");
        expect(placed.top).toBeCloseTo(menu.top - 13 - size.height, 1);
        expect(placed.left + placed.tail).toBeCloseTo(195, 1);
        expect(placed.left).toBeCloseTo(67.5, 1);
    });

    it("should measure the screen's edges from the container's place on the screen", () => {
        const placed = placeCoachByControl({ viewportWidth: 768, containerLeft: 200, control: control(10), size });

        expect(200 + placed.left).toBeGreaterThanOrEqual(12);
        expect(placed.left + placed.tail).toBeCloseTo(10, 1);
    });
});


describe("placeCoachOnBoard", () => {
    // The 390 × 844 phone of the design canvas: the grid as above, the header's bottom at 44, the bar's top at 740
    const CELL = 352 / 9;
    const cellBox = (row: number, column: number) => ({ left: 19 + column * CELL, top: 167 + row * CELL, width: CELL, height: CELL });
    const span = (fromRow: number, fromColumn: number, toRow: number, toColumn: number) => {
        const first = cellBox(fromRow, fromColumn);
        const last = cellBox(toRow, toColumn);
        return { left: first.left, top: first.top, width: last.left + last.width - first.left, height: last.top + last.height - first.top };
    };
    const onBoard = (row: number, column: number, overrides: Partial<BoardCoachInput> = {}): BoardCoachInput => ({
        viewportWidth: 390,
        containerLeft: 0,
        target: cellBox(row, column),
        avoid: [cellBox(row, column)],
        size: { width: 255, height: 61 },
        ceiling: 44,
        floor: 740,
        floorMargin: 12,
        ...overrides,
    });
    const bottomOf = (box: { top: number; height: number }) => box.top + box.height;

    it("should stand below what the step asks to look at where it fits, its tail pointing up", () => {
        const placed = placeCoachOnBoard(onBoard(4, 4));

        expect(placed).not.toBe("docked");
        if (placed === "docked") return;
        expect(placed.side).toBe("below");
        expect(placed.top).toBeCloseTo(bottomOf(cellBox(4, 4)) + 13, 5);
    });

    it("should stand above it when below would come within 12px of the bar", () => {
        const placed = placeCoachOnBoard(onBoard(8, 4, { floor: bottomOf(cellBox(8, 4)) + 60 }));

        expect(placed).not.toBe("docked");
        if (placed === "docked") return;
        expect(placed.side).toBe("above");
        expect(placed.top + 61).toBeCloseTo(cellBox(8, 4).top - 13, 5);
    });

    it("should stand in the fixed place when it fits neither below nor above", () => {
        const placed = placeCoachOnBoard(onBoard(4, 4, { avoid: [span(0, 0, 8, 8)], ceiling: 120, floor: 600 }));

        expect(placed).toBe("docked");
    });

    it.each([0, 8])("should keep 12px from the screen's edges for a cell in column %i, its tail over the cell", (column) => {
        const placed = placeCoachOnBoard(onBoard(4, column));
        if (placed === "docked") throw new Error("It fits below");

        expect(placed.left).toBeGreaterThanOrEqual(12);
        expect(placed.left + 255).toBeLessThanOrEqual(390 - 12);
        expect(placed.left + placed.tail).toBeCloseTo(19 + (column + 0.5) * CELL, 5);
    });

    // Pointing's guided pick, second hint: it points at row 8, column 9, and box 9 holds the other cell to tap
    it("should stand clear of a whole box it is told to avoid, its tail still over the cell it points at", () => {
        const box = span(6, 6, 8, 8);
        const placed = placeCoachOnBoard(onBoard(7, 8, { avoid: [cellBox(7, 8), box] }));
        if (placed === "docked") throw new Error("It fits below the box");

        expect(placed.top).toBeCloseTo(bottomOf(box) + 13, 5);
        expect(placed.left + placed.tail).toBeCloseTo(19 + 8.5 * CELL, 5);
    });

    it("should never cover the floating digit pad open under its cell", () => {
        const pad = { left: 120, top: bottomOf(cellBox(2, 3)) + 4, width: 150, height: 142 };
        const placed = placeCoachOnBoard(onBoard(2, 3, { avoid: [cellBox(2, 3), pad] }));
        if (placed === "docked") throw new Error("It fits below the pad");

        const overlaps = placed.top < pad.top + pad.height && placed.top + 61 > pad.top;
        expect(overlaps).toBe(false);
    });

    it("should stand under X-Chain's third step, below row 5, column 8, clear of its marks", () => {
        const marks = span(0, 5, 4, 8);
        const placed = placeCoachOnBoard(onBoard(4, 7, { avoid: [marks], size: { width: 255, height: 81 } }));
        if (placed === "docked") throw new Error("It fits below the marks");

        expect(placed.side).toBe("below");
        expect(placed.top).toBeCloseTo(bottomOf(marks) + 13, 5);
        expect(placed.left + placed.tail).toBeCloseTo(19 + 7.5 * CELL, 5);
        expect(placed.left + 255).toBeCloseTo(378, 5);
    });

    it("should keep 8px from the controls row's top, as the caller asks", () => {
        // 13 below the cell, 61 tall and 8 above the row: 82 in all
        const row = bottomOf(cellBox(8, 4)) + 82;
        const placed = placeCoachOnBoard(onBoard(8, 4, { floor: row, floorMargin: 8 }));
        if (placed === "docked") throw new Error("It fits below");

        expect(placed.side).toBe("below");
        expect(placed.top + 61).toBeLessThanOrEqual(row - 8);
    });
});

describe("dockCoach", () => {
    it("should stand as wide as the bar, 12px above it, growing upward", () => {
        expect(dockCoach({ left: 20, top: 740, width: 350, height: 80 }, 61)).toEqual({ left: 20, top: 667, width: 350 });
    });
});

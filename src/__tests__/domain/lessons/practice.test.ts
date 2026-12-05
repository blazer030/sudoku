import { FILLING_IN, HIDDEN_SINGLE, RULES } from "@/domain/lessons/content/basicsAndEasy";
import type { FillStep, Lesson, LessonBoard, LessonStep, LightStep, NoteStep, PickStep, PlaceStep, RemoveStep, UndoStep } from "@/domain/lessons/Lesson";
import { freshPracticeState, hintsFor, noteToUndo, playerNoteOrders, practiceReducer, writtenNotes, type PracticeState } from "@/domain/lessons/practice";
import type { CellReference } from "@/domain/solver/SolveStep";

/*
 . . .  2 6 .  7 . 1
 6 8 .  . 7 .  . 9 .
 1 9 .  . . 4  5 . .
 8 2 .  1 . .  . 4 .
 . . 4  6 . 2  9 . .
 . 5 .  . . 3  . 2 8
 . . 9  3 . .  . 7 4
 . 4 .  . 5 .  . 3 6
 7 . 3  . 1 8  . . .
*/
const EASY_BOARD: LessonBoard = {
    values: "000260701680070090190004500820100040004602900050003028009300074040050036703018000",
    showsCandidates: false,
};

const cell = (row: number, column: number): CellReference => ({ row, column });
const boxTwo = [cell(0, 3), cell(0, 4), cell(0, 5), cell(1, 3), cell(1, 4), cell(1, 5), cell(2, 3), cell(2, 4), cell(2, 5)];

const placeStep: PlaceStep = {
    kind: "place",
    stage: "follow",
    board: EASY_BOARD,
    marks: {},
    digit: 3,
    answer: cell(2, 4),
    range: boxTwo,
    promptKey: "prompt",
    successKey: "success",
    hints: [
        { textKey: "first", marks: { crossed: [cell(1, 3)] } },
        { textKey: "second" },
        { textKey: "last", marks: { lit: [cell(2, 4)] } },
    ],
};

const tap = (row: number, column: number) => ({ kind: "tapCell", row, column }) as const;

const stepOfKind = <Kind extends LessonStep["kind"]>(lesson: Lesson, kind: Kind) =>
    lesson.steps.find((step): step is Extract<LessonStep, { kind: Kind }> => step.kind === kind) as Extract<LessonStep, { kind: Kind }>;

describe("the Rules lesson's hints", () => {
    const COMMON = "lessons.common.hints";
    const LEVELS = [`${COMMON}.lookAtCell`, `${COMMON}.countHouses`, `${COMMON}.answer`];

    it("should teach step by step, the answer last", () => {
        const step = stepOfKind(RULES, "fill");

        expect(hintsFor(step, freshPracticeState()).map(hint => hint.textKey)).toEqual(LEVELS);
    });

    it("should begin again on the next cell once one is filled", () => {
        const step = stepOfKind(RULES, "fill");
        const answer = hintsFor(step, freshPracticeState())[2];
        if (answer.selects === undefined || typeof answer.params?.digit !== "number") throw new Error("The last hint names the answer");
        const selected = practiceReducer(step, freshPracticeState(), { kind: "tapCell", ...answer.selects });
        const placed = practiceReducer(step, selected, { kind: "pressDigit", digit: answer.params.digit });

        const next = hintsFor(step, placed);

        expect(placed.hintLevel).toBe(0);
        expect(next.map(hint => hint.textKey)).toEqual(LEVELS);
        expect(next[2].selects).not.toEqual(answer.selects);
    });
});

describe("practiceReducer", () => {
    describe("placing a known digit", () => {
        it("should place the digit and solve the step on the right cell", () => {
            const state = practiceReducer(placeStep, freshPracticeState(), tap(2, 4));

            expect(state.solved).toBe(true);
            expect(state.placed).toEqual([{ cell: cell(2, 4), digit: 3 }]);
            expect(state.feedback).toBeNull();
        });

        it.each([
            ["the column already has it", tap(1, 3), { kind: "conflict", house: "column", number: 4, digit: 3 }],
            ["the other column already has it", tap(0, 5), { kind: "conflict", house: "column", number: 6, digit: 3 }],
            ["the cell is outside the range", tap(4, 0), { kind: "outsideRange" }],
        ] as const)("should say why when %s", (_, action, feedback) => {
            const state = practiceReducer(placeStep, freshPracticeState(), action);

            expect(state.solved).toBe(false);
            expect(state.placed).toEqual([]);
            expect(state.feedback).toEqual(feedback);
        });

        it.each([
            ["its row", 5, { kind: "conflict", house: "row", number: 3, digit: 5 }],
            ["its box", 7, { kind: "conflict", house: "box", number: 2, digit: 7 }],
        ] as const)("should name %s when that already has the digit", (_, digit, feedback) => {
            const state = practiceReducer({ ...placeStep, digit, range: undefined }, freshPracticeState(), tap(2, 3));

            expect(state.feedback).toEqual(feedback);
        });

        it("should light a filled cell's digit, without calling it wrong", () => {
            const state = practiceReducer(placeStep, freshPracticeState(), tap(0, 3));

            expect(state.sameDigit).toBe(2);
            expect(state.feedback).toBeNull();
            expect(state.placed).toEqual([]);
            expect(state.solved).toBe(false);
        });

        it("should change nothing when the digit is already lit", () => {
            const lit = practiceReducer(placeStep, freshPracticeState(), tap(0, 3));

            expect(practiceReducer(placeStep, lit, tap(0, 3))).toBe(lit);
        });

        it("should keep the digit lit through a wrong tap, as the player is still looking for it", () => {
            const lit = practiceReducer(placeStep, freshPracticeState(), tap(0, 3));

            const state = practiceReducer(placeStep, lit, tap(1, 3));

            expect(state.sameDigit).toBe(2);
            expect(state.feedback).not.toBeNull();
        });

        it("should ignore taps once solved", () => {
            const solved = practiceReducer(placeStep, freshPracticeState(), tap(2, 4));

            expect(practiceReducer(placeStep, solved, tap(1, 3))).toBe(solved);
        });

        it("should clear the reason on the next tap", () => {
            const wrong = practiceReducer(placeStep, freshPracticeState(), tap(1, 3));

            expect(practiceReducer(placeStep, wrong, tap(2, 4)).feedback).toBeNull();
        });
    });

    describe("a place step that holds its digit", () => {
        const step: PlaceStep = { ...placeStep, holdsDigit: true };

        it("should not let another digit be lit", () => {
            const before = freshPracticeState();

            expect(practiceReducer(step, before, tap(0, 3))).toBe(before);
        });

        it("should still solve on the right cell", () => {
            expect(practiceReducer(step, freshPracticeState(), tap(2, 4)).solved).toBe(true);
        });
    });

    describe("lighting a digit", () => {
        const step: LightStep = {
            kind: "light",
            stage: "follow",
            board: EASY_BOARD,
            marks: {},
            digit: 3,
            answer: cell(6, 3),
            promptKey: "prompt",
            successKey: "success",
            wrongKey: "wrong",
            hints: [],
        };

        it.each([[6, 3], [8, 2], [5, 5]])("should light the digit and solve the step on any of its cells (%i, %i)", (row, column) => {
            const state = practiceReducer(step, freshPracticeState(), tap(row, column));

            expect(state.solved).toBe(true);
            expect(state.sameDigit).toBe(3);
            expect(state.feedback).toBeNull();
        });

        it("should light another digit without solving or calling it wrong", () => {
            const state = practiceReducer(step, freshPracticeState(), tap(0, 3));

            expect(state.solved).toBe(false);
            expect(state.sameDigit).toBe(2);
            expect(state.feedback).toBeNull();
        });

        it("should say why for an empty cell", () => {
            const state = practiceReducer(step, freshPracticeState(), tap(0, 0));

            expect(state.solved).toBe(false);
            expect(state.feedback).toEqual({ kind: "message", key: "wrong" });
        });
    });

    describe("independent practice for a hidden single", () => {
        const step: PlaceStep = {
            ...placeStep,
            stage: "alone",
            digit: 5,
            answer: cell(6, 0),
            range: undefined,
            acceptsAnyHiddenSingle: true,
            notYetKey: "notYet",
        };

        it.each([[6, 0], [3, 5]])("should count either cell where 5 is a hidden single (%i, %i)", (row, column) => {
            const state = practiceReducer(step, freshPracticeState(), tap(row, column));

            expect(state.solved).toBe(true);
            expect(state.placed).toEqual([{ cell: cell(row, column), digit: 5 }]);
        });

        it("should say a free cell is not certain when its box has another place", () => {
            // Row 1, column 1 can hold 5 (no conflict), but so can other cells of box 1
            const state = practiceReducer(step, freshPracticeState(), tap(0, 0));

            expect(state.solved).toBe(false);
            expect(state.feedback).toEqual({ kind: "message", key: "notYet" });
        });
    });

    describe("picking a pattern", () => {
        const step: PickStep = {
            kind: "pick",
            stage: "follow",
            board: EASY_BOARD,
            marks: {},
            targets: [cell(2, 2), cell(1, 2)],
            promptKey: "prompt",
            successKey: "success",
            wrongKey: "wrong",
            hints: [],
        };

        it("should not call a filled cell wrong", () => {
            const before = freshPracticeState();

            expect(practiceReducer(step, before, tap(0, 3))).toBe(before);
        });

        it("should solve the step once every target is tapped", () => {
            const first = practiceReducer(step, freshPracticeState(), tap(2, 2));
            expect(first.solved).toBe(false);
            expect(first.picked).toEqual([cell(2, 2)]);

            expect(practiceReducer(step, first, tap(1, 2)).solved).toBe(true);
        });

        it("should say why for a cell that is not in the pattern", () => {
            const state = practiceReducer(step, freshPracticeState(), tap(0, 0));

            expect(state.picked).toEqual([]);
            expect(state.feedback).toEqual({ kind: "message", key: "wrong" });
        });

        it("should not count a target twice", () => {
            const first = practiceReducer(step, freshPracticeState(), tap(2, 2));

            expect(practiceReducer(step, first, tap(2, 2))).toBe(first);
        });
    });

    describe("picking a chain in order", () => {
        const chain = [cell(0, 0), cell(0, 1), cell(0, 2), cell(1, 2)];
        const step: PickStep = {
            kind: "pick",
            stage: "follow",
            board: EASY_BOARD,
            marks: {},
            targets: chain,
            order: { rule: "chain", key: "order" },
            promptKey: "prompt",
            successKey: "success",
            wrongKey: "wrong",
            hints: [],
        };
        const tapAll = (cells: readonly CellReference[]): PracticeState =>
            cells.reduce((state, { row, column }) => practiceReducer(step, state, tap(row, column)), freshPracticeState());

        it.each([["the first", chain], ["the last", [...chain].reverse()]])("should take the cells one after another from %s end", (_, cells) => {
            expect(tapAll(cells).solved).toBe(true);
        });

        it("should say why for a cell in the middle tapped first", () => {
            const state = tapAll([cell(0, 1)]);

            expect(state.picked).toEqual([]);
            expect(state.feedback).toEqual({ kind: "message", key: "order" });
        });

        it("should keep the cells picked so far when one is skipped", () => {
            const state = tapAll([cell(0, 0), cell(1, 2)]);

            expect(state.picked).toEqual([cell(0, 0)]);
            expect(state.feedback).toEqual({ kind: "message", key: "order" });
        });

        it("should still call a cell off the chain wrong", () => {
            expect(tapAll([cell(0, 0), cell(2, 2)]).feedback).toEqual({ kind: "message", key: "wrong" });
        });
    });

    describe("picking a pivot first", () => {
        const step: PickStep = {
            kind: "pick",
            stage: "follow",
            board: EASY_BOARD,
            marks: {},
            targets: [cell(0, 1), cell(0, 0), cell(1, 2)],
            order: { rule: "pivotFirst", key: "order" },
            promptKey: "prompt",
            successKey: "success",
            wrongKey: "wrong",
            hints: [],
        };
        const tapAll = (cells: readonly CellReference[]): PracticeState =>
            cells.reduce((state, { row, column }) => practiceReducer(step, state, tap(row, column)), freshPracticeState());

        it("should say why for an end tapped before the pivot", () => {
            const state = tapAll([cell(1, 2)]);

            expect(state.picked).toEqual([]);
            expect(state.feedback).toEqual({ kind: "message", key: "order" });
        });

        it.each([[[cell(0, 0), cell(1, 2)]], [[cell(1, 2), cell(0, 0)]]])("should take the ends in either order after the pivot", ends => {
            expect(tapAll([cell(0, 1), ...ends]).solved).toBe(true);
        });
    });

    describe("removing candidates", () => {
        // Row 8 (counted from 1) has the pair 5, 8 in columns 2 and 3; column 8 can lose 5
        const pairBoard: LessonBoard = {
            values: "809207301763519824120803079502098037900730205370125098637980002200070903491352786",
            showsCandidates: true,
        };
        const step: RemoveStep = {
            kind: "remove",
            stage: "follow",
            board: pairBoard,
            marks: {},
            removals: [{ cell: cell(7, 7), digit: 5 }],
            pattern: [cell(7, 1), cell(7, 2)],
            digits: [5, 8],
            promptKey: "prompt",
            successKey: "success",
            keepKey: "keep",
            wrongKey: "wrong",
            hints: [],
        };

        it("should strike the candidate and solve the step", () => {
            const state = practiceReducer(step, freshPracticeState(), tap(7, 7));

            expect(state.removed).toEqual([{ cell: cell(7, 7), digit: 5 }]);
            expect(state.solved).toBe(true);
        });

        it("should say a cell of the pattern stays", () => {
            const state = practiceReducer(step, freshPracticeState(), tap(7, 1));

            expect(state.removed).toEqual([]);
            expect(state.feedback).toEqual({ kind: "message", key: "keep" });
        });

        it("should say a cell lacks the candidates in question", () => {
            // Row 8, column 4 (counted from 1) holds only 4 and 6
            const state = practiceReducer(step, freshPracticeState(), tap(7, 3));

            expect(state.feedback).toEqual({ kind: "noCandidates" });
        });

        it("should say why for any other cell that has them", () => {
            // Row 1, column 2 (counted from 1) holds 4 and 5, but is not in the pair's row
            const state = practiceReducer(step, freshPracticeState(), tap(0, 1));

            expect(state.feedback).toEqual({ kind: "message", key: "wrong" });
        });

        it("should need every removal", () => {
            const twoRemovals: RemoveStep = { ...step, removals: [...step.removals, { cell: cell(0, 1), digit: 5 }] };
            const first = practiceReducer(twoRemovals, freshPracticeState(), tap(7, 7));

            expect(first.solved).toBe(false);
            expect(practiceReducer(twoRemovals, first, tap(0, 1)).solved).toBe(true);
        });

        it("should remove from a cell of the pattern when that cell has removals, as a hidden pair's do", () => {
            const fromPattern: RemoveStep = { ...step, pattern: [cell(7, 7)] };

            expect(practiceReducer(fromPattern, freshPracticeState(), tap(7, 7)).solved).toBe(true);
        });

        it("should remove every candidate a tapped cell loses", () => {
            const twoDigits: RemoveStep = {
                ...step,
                removals: [{ cell: cell(7, 7), digit: 5 }, { cell: cell(7, 7), digit: 1 }],
            };
            const state = practiceReducer(twoDigits, freshPracticeState(), tap(7, 7));

            expect(state.removed).toEqual(twoDigits.removals);
            expect(state.solved).toBe(true);
        });
    });

    describe("working out a digit", () => {
        const step: FillStep = {
            kind: "fill",
            stage: "alone",
            board: EASY_BOARD,
            marks: {},
            rule: "nakedSingle",
            required: 1,
            area: Array.from({ length: 9 }, (_, column) => cell(7, column)),
            areaKey: "lookAtRow",
            notYetKey: "notYet",
            promptKey: "prompt",
            successKey: "success",
            hints: [],
        };
        const press = (digit: number) => ({ kind: "pressDigit", digit }) as const;

        it("should select an empty cell in the area", () => {
            const state = practiceReducer(step, freshPracticeState(), tap(7, 0));

            expect(state.selected).toEqual(cell(7, 0));
            expect(state.feedback).toBeNull();
        });

        it("should send a tap outside the area back to it", () => {
            const state = practiceReducer(step, freshPracticeState(), tap(3, 2));

            expect(state.selected).toBeNull();
            expect(state.feedback).toEqual({ kind: "message", key: "lookAtRow" });
        });

        it("should ignore a digit while no cell is selected, as the pad is not shown then", () => {
            const before = freshPracticeState();

            expect(practiceReducer(step, before, press(2))).toBe(before);
        });

        it("should fill the digit that is the only one left and solve the step", () => {
            const selected = practiceReducer(step, freshPracticeState(), tap(7, 0));
            const state = practiceReducer(step, selected, press(2));

            expect(state.placed).toEqual([{ cell: cell(7, 0), digit: 2 }]);
            expect(state.solved).toBe(true);
            expect(state.selected).toBeNull();
        });

        it("should mark a clashing digit wrong and keep the cell selected", () => {
            const selected = practiceReducer(step, freshPracticeState(), tap(7, 0));
            const state = practiceReducer(step, selected, press(4));

            expect(state.placed).toEqual([]);
            expect(state.wrong).toEqual({ cell: cell(7, 0), digit: 4 });
            expect(state.selected).toEqual(cell(7, 0));
            expect(state.feedback).toEqual({ kind: "conflict", house: "row", number: 8, digit: 4 });
        });

        it("should say a free digit is not certain when the cell has other possibilities", () => {
            // Row 8, column 3 (counted from 1) can hold 1, 2 or 8
            const selected = practiceReducer(step, freshPracticeState(), tap(7, 2));
            const state = practiceReducer(step, selected, press(1));

            expect(state.feedback).toEqual({ kind: "message", key: "notYet" });
        });

        it("should count up to the number required, by the answer", () => {
            const rule: FillStep = {
                ...step,
                rule: "answer",
                area: undefined,
                required: 2,
                board: {
                    values: "035269781682571493197834562826195347374682915951743628519326874248957136763418250",
                    showsCandidates: false,
                },
            };
            let state: PracticeState = practiceReducer(rule, freshPracticeState(), tap(0, 0));
            state = practiceReducer(rule, state, press(4));

            expect(state.solved).toBe(false);
            expect(state.placed).toEqual([{ cell: cell(0, 0), digit: 4 }]);

            state = practiceReducer(rule, state, tap(8, 8));
            state = practiceReducer(rule, state, press(9));

            expect(state.solved).toBe(true);
        });

        it("should highlight a filled cell's digit instead of selecting it", () => {
            const state = practiceReducer(step, freshPracticeState(), tap(7, 1));

            expect(state.selected).toBeNull();
            expect(state.sameDigit).toBe(4);
        });
    });

    describe("writing notes", () => {
        const step: NoteStep = {
            kind: "note",
            stage: "follow",
            board: EASY_BOARD,
            marks: {},
            cell: cell(2, 2),
            digits: [2, 7],
            promptKey: "prompt",
            successKey: "success",
            hints: [],
        };
        const press = (digit: number) => ({ kind: "pressDigit", digit }) as const;
        const ready = () => {
            const noteMode = practiceReducer(step, freshPracticeState(), { kind: "pressControl", control: "notes" });
            return practiceReducer(step, noteMode, tap(2, 2));
        };

        it("should need the note mode first", () => {
            const selected = practiceReducer(step, freshPracticeState(), tap(2, 2));
            const state = practiceReducer(step, selected, press(2));

            expect(state.notes).toEqual([]);
            expect(state.feedback).toEqual({ kind: "turnOnNotes" });
        });

        it("should solve the step once every candidate is written", () => {
            let state = practiceReducer(step, ready(), press(2));
            expect(state.notes).toEqual([2]);
            expect(state.solved).toBe(false);

            state = practiceReducer(step, state, press(7));
            expect(state.notes).toEqual([2, 7]);
            expect(state.solved).toBe(true);
        });

        it("should say why a digit does not belong", () => {
            const state = practiceReducer(step, ready(), press(9));

            expect(state.notes).toEqual([]);
            expect(state.feedback).toEqual({ kind: "conflict", house: "row", number: 3, digit: 9 });
        });

        it("should only let the named cell be selected", () => {
            const state = practiceReducer(step, freshPracticeState(), tap(0, 0));

            expect(state.selected).toBeNull();
            expect(state.feedback).toEqual({ kind: "outsideRange" });
        });

        it("should not call a filled cell wrong", () => {
            const before = freshPracticeState();

            expect(practiceReducer(step, before, tap(0, 3))).toBe(before);
        });

        it("should turn notes off again with a second press of Notes", () => {
            const on = practiceReducer(step, freshPracticeState(), { kind: "pressControl", control: "notes" });

            expect(on.noteMode).toBe(true);
            expect(practiceReducer(step, on, { kind: "pressControl", control: "notes" }).noteMode).toBe(false);
        });

        // Only the control the practice is done with answers: the others change nothing, the misses in a row included
        it.each(["undo", "hint"] as const)("should leave the state as it was when %s is pressed", (control) => {
            const before = { ...ready(), missesInARow: 2 };

            expect(practiceReducer(step, before, { kind: "pressControl", control })).toBe(before);
        });
    });

    describe("undoing a note", () => {
        const step: UndoStep = {
            kind: "undo",
            stage: "follow",
            board: { ...EASY_BOARD, notes: [{ cell: cell(2, 2), digits: [2, 7] }] },
            marks: {},
            cell: cell(2, 2),
            promptKey: "prompt",
            successKey: "success",
            hints: [{ textKey: "hint" }],
        };
        const undo = { kind: "pressControl", control: "undo" } as const;
        const notesIn = (state: PracticeState) => writtenNotes(step, state).find(({ cell: noted }) => noted.row === 2 && noted.column === 2)?.digits;

        // The spec's example: the undo practice
        it("should open with the notes the board comes with, unsolved", () => {
            expect(notesIn(freshPracticeState())).toEqual([2, 7]);
            expect(freshPracticeState().solved).toBe(false);
        });

        it.each([[2, 2], [0, 0], [0, 3]])("should change nothing, and say nothing, on a tap of row %i, column %i", (row, column) => {
            const before = freshPracticeState();
            const after = practiceReducer(step, before, tap(row, column));

            expect(after).toBe(before);
            expect(notesIn(after)).toEqual([2, 7]);
        });

        it("should take the last note away and be solved on one press of Undo", () => {
            const after = practiceReducer(step, freshPracticeState(), undo);

            expect(notesIn(after)).toEqual([2]);
            expect(after.solved).toBe(true);
        });

        it("should change nothing on another press of Undo", () => {
            const once = practiceReducer(step, freshPracticeState(), undo);
            const twice = practiceReducer(step, once, undo);

            expect(twice).toBe(once);
            expect(notesIn(twice)).toEqual([2]);
        });

        it.each(["notes", "hint"] as const)("should leave the state as it was when %s is pressed", (control) => {
            const before = freshPracticeState();

            expect(practiceReducer(step, before, { kind: "pressControl", control })).toBe(before);
        });

        it("should have one hint", () => {
            expect(hintsFor(step, freshPracticeState())).toHaveLength(1);
        });
    });

    // The spec's example: the undo practice, for either order the notes practice was written in
    describe("undoing the note the player wrote last", () => {
        const step: UndoStep = {
            kind: "undo",
            stage: "follow",
            board: { ...EASY_BOARD, notes: [{ cell: cell(2, 2), digits: [2, 7] }] },
            marks: {},
            cell: cell(2, 2),
            promptKey: "prompt",
            successKey: "success",
            hints: [{ textKey: "hint" }],
        };
        const undo = { kind: "pressControl", control: "undo" } as const;
        const stateAfter = (moves: "entering" | "tapping any cell" | "one press of Undo" | "another press of Undo"): PracticeState => {
            const fresh = freshPracticeState();
            if (moves === "entering") return fresh;
            if (moves === "tapping any cell") return practiceReducer(step, fresh, tap(0, 0));
            const once = practiceReducer(step, fresh, undo);
            return moves === "one press of Undo" ? once : practiceReducer(step, once, undo);
        };

        it.each([
            { written: [2, 7], moves: "entering", names: 7, notes: [2, 7], solved: false },
            { written: [2, 7], moves: "tapping any cell", names: 7, notes: [2, 7], solved: false },
            { written: [2, 7], moves: "one press of Undo", names: undefined, notes: [2], solved: true },
            { written: [2, 7], moves: "another press of Undo", names: undefined, notes: [2], solved: true },
            { written: [7, 2], moves: "entering", names: 2, notes: [7, 2], solved: false },
            { written: [7, 2], moves: "one press of Undo", names: undefined, notes: [7], solved: true },
            { written: [7, 2], moves: "another press of Undo", names: undefined, notes: [7], solved: true },
        ] as const)("written $written, after $moves: the prompt names $names, the notes are $notes", ({ written, moves, names, notes, solved }) => {
            const orders = [{ cell: cell(2, 2), digits: written }];
            const state = stateAfter(moves);

            expect(noteToUndo(step, state, orders)).toBe(names);
            expect(writtenNotes(step, state, orders)).toEqual([{ cell: cell(2, 2), digits: notes }]);
            expect(state.solved).toBe(solved);
        });

        it("should show the board's own notes where no order is given", () => {
            expect(writtenNotes(step, freshPracticeState())).toEqual([{ cell: cell(2, 2), digits: [2, 7] }]);
            expect(noteToUndo(step, freshPracticeState())).toBe(7);
        });

        it("should take as many of the player's notes as the board comes with, first written first", () => {
            const hintStep: LessonStep = { kind: "show", stage: "explain", board: { ...EASY_BOARD, notes: [{ cell: cell(2, 2), digits: [2] }] }, marks: {}, textKey: "text" };

            expect(writtenNotes(hintStep, freshPracticeState(), [{ cell: cell(2, 2), digits: [7, 2] }])).toEqual([{ cell: cell(2, 2), digits: [7] }]);
        });
    });

    describe("the order a player wrote notes in", () => {
        const noteStep: NoteStep = {
            kind: "note",
            stage: "follow",
            board: EASY_BOARD,
            marks: {},
            cell: cell(2, 2),
            digits: [2, 7],
            promptKey: "prompt",
            successKey: "success",
            hints: [],
        };
        const show: LessonStep = { kind: "show", stage: "explain", board: EASY_BOARD, marks: {}, textKey: "text" };
        const steps = [show, noteStep, show, show];

        it("should be the notes of the nearest solved note practice before the step", () => {
            const practices: Record<number, PracticeState> = { 1: { ...freshPracticeState(), notes: [7, 2], solved: true } };

            expect(playerNoteOrders(steps, 3, index => practices[index] ?? freshPracticeState())).toEqual([{ cell: cell(2, 2), digits: [7, 2] }]);
        });

        it("should be none before the note practice is solved, or before it comes", () => {
            const unsolved: Record<number, PracticeState> = { 1: { ...freshPracticeState(), notes: [7] } };

            expect(playerNoteOrders(steps, 3, index => unsolved[index] ?? freshPracticeState())).toEqual([]);
            expect(playerNoteOrders(steps, 1, () => ({ ...freshPracticeState(), solved: true }))).toEqual([]);
        });
    });

    describe("the notes on a board", () => {
        const noteStep: NoteStep = {
            kind: "note",
            stage: "follow",
            board: EASY_BOARD,
            marks: {},
            cell: cell(2, 2),
            digits: [2, 7],
            promptKey: "prompt",
            successKey: "success",
            hints: [],
        };

        it("should show the notes a note practice writes in its cell, in the order written", () => {
            const state = { ...freshPracticeState(), notes: [7, 2] };

            expect(writtenNotes(noteStep, state)).toEqual([{ cell: cell(2, 2), digits: [7, 2] }]);
        });

        it("should show none on a board that comes with none", () => {
            expect(writtenNotes(noteStep, freshPracticeState())).toEqual([]);
        });
    });

    describe("hints", () => {
        const requestHint = { kind: "requestHint" } as const;

        it("should give more with each use, up to the last level", () => {
            const first = practiceReducer(placeStep, freshPracticeState(), requestHint);
            const second = practiceReducer(placeStep, first, requestHint);
            const last = practiceReducer(placeStep, second, requestHint);

            expect([first.hintLevel, second.hintLevel, last.hintLevel]).toEqual([1, 2, 3]);
            expect(practiceReducer(placeStep, last, requestHint)).toBe(last);
        });

        it("should replace a wrong answer's reason", () => {
            const wrong = practiceReducer(placeStep, freshPracticeState(), tap(1, 3));

            expect(practiceReducer(placeStep, wrong, requestHint).feedback).toBeNull();
        });

        it("should narrow the Hidden Single lesson's own hints from the box, to the digit's place, to the cell", () => {
            const alone = HIDDEN_SINGLE.steps.find(step => step.stage === "alone");
            if (alone?.kind !== "place") throw new Error("Hidden Single ends with placing a digit on its own");

            const [box, digit, answer, ...rest] = hintsFor(alone, freshPracticeState());

            expect(rest).toEqual([]);
            expect(box.marks?.range).toHaveLength(9);
            expect(box.marks?.lit).toBeUndefined();
            expect(box.marks?.keepDigit).toBeUndefined();
            expect(digit.marks?.range).toEqual(box.marks?.range);
            expect(digit.marks?.keepDigit).toBe(alone.digit);
            expect(digit.marks?.lit).toBeUndefined();
            expect(answer.marks?.lit).toEqual([alone.answer]);
        });

        it("should select the answer's cell at a fill step's last hint", () => {
            const step: FillStep = {
                kind: "fill",
                stage: "follow",
                board: EASY_BOARD,
                marks: {},
                rule: "answer",
                required: 1,
                area: [cell(2, 3)],
                promptKey: "prompt",
                successKey: "success",
                hints: [],
            };
            const hintCount = hintsFor(step, freshPracticeState()).length;
            let state = freshPracticeState();
            for (let use = 0; use < hintCount; use++) state = practiceReducer(step, state, requestHint);

            expect(state.selected).toEqual(cell(2, 3));
        });
    });
});

describe("misses in a row", () => {
    const act = (state: PracticeState, row: number, column: number) => practiceReducer(placeStep, state, tap(row, column));

    it("should count each tap that brings a correcting message", () => {
        // Row 1, column 6 (counted from 1) is in box 2, but column 6 has a 3
        const once = act(freshPracticeState(), 0, 5);
        const twice = act(once, 0, 5);

        expect(once.feedback).not.toBeNull();
        expect(once.missesInARow).toBe(1);
        expect(twice.missesInARow).toBe(2);
    });

    it("should start again when the step moves forward", () => {
        const missed = act(act(freshPracticeState(), 0, 5), 0, 5);

        expect(act(missed, 2, 4).missesInARow).toBe(0);
    });

    it("should leave the count alone for a tap that corrects nothing", () => {
        const missed = act(freshPracticeState(), 0, 5);
        // Row 1, column 4 holds a 2: tapping it lights the 2s
        const lit = act(missed, 0, 3);

        expect(lit.feedback).toBeNull();
        expect(lit.missesInARow).toBe(1);
    });

    it("should start again when the player asks for a hint", () => {
        const missed = act(freshPracticeState(), 0, 5);

        expect(practiceReducer(placeStep, missed, { kind: "requestHint" }).missesInARow).toBe(0);
    });
});

describe("the cell a wrong tap was on", () => {
    it("should keep the cell a tap was wrong on", () => {
        const state = practiceReducer(placeStep, freshPracticeState(), tap(0, 5));

        expect(state.feedback).not.toBeNull();
        expect(state.missed).toEqual(cell(0, 5));
    });

    it("should forget it on a right tap", () => {
        const missed = practiceReducer(placeStep, freshPracticeState(), tap(0, 5));

        expect(practiceReducer(placeStep, missed, tap(2, 4)).missed).toBeNull();
    });

    it("should forget it on another wrong tap's cell", () => {
        const missed = practiceReducer(placeStep, freshPracticeState(), tap(0, 5));

        expect(practiceReducer(placeStep, missed, tap(4, 0)).missed).toEqual(cell(4, 0));
    });

    it("should forget it when a hint is asked for", () => {
        const missed = practiceReducer(placeStep, freshPracticeState(), tap(0, 5));

        expect(practiceReducer(placeStep, missed, { kind: "requestHint" }).missed).toBeNull();
    });

    it("should keep none for a wrong digit, which its cell shows", () => {
        const fill = stepOfKind(RULES, "fill");
        const chosen = practiceReducer(fill, freshPracticeState(), tap(0, 0));
        const wrong = practiceReducer(fill, chosen, { kind: "pressDigit", digit: 1 });

        expect(wrong.wrong).not.toBeNull();
        expect(wrong.missed).toBeNull();
    });
});

describe("a practice that offers no hint", () => {
    it("should have none for Filling in's fill practice, though a fill step's hints come from its board", () => {
        const fill = stepOfKind(FILLING_IN, "fill");

        expect(fill.noHint).toBe(true);
        expect(hintsFor(fill, freshPracticeState())).toEqual([]);
    });
});

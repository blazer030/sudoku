import type { LessonBoard, LessonStep, RemoveStep } from "@/domain/lessons/Lesson";
import { verifyLessonStep } from "@/domain/lessons/verifyLesson";

// A real position from the solver: rows 6 and 7 hold their 2s in columns 5 and 7 only (counted from 1)
const X_WING_BOARD: LessonBoard = {
    values: "738415962925683174164279800293158647806940001401006098680004010510800406342561789",
    removedCandidates: [{ cell: { row: 5, column: 6 }, digit: 3 }],
    showsCandidates: true,
};

const corners = [
    { row: 5, column: 4 },
    { row: 5, column: 6 },
    { row: 6, column: 4 },
    { row: 6, column: 6 },
];

const removeStep = (removals: { cell: { row: number; column: number }; digit: number }[]): RemoveStep => ({
    kind: "remove",
    stage: "follow",
    board: X_WING_BOARD,
    marks: { pattern: corners },
    technique: "xWing",
    removals,
    pattern: corners,
    promptKey: "prompt",
    successKey: "success",
    keepKey: "keep",
    wrongKey: "wrong",
    hints: [],
});

describe("verifyLessonStep", () => {
    it("should accept a step that matches what the solver's technique finds", () => {
        const step = removeStep([
            { cell: { row: 7, column: 4 }, digit: 2 },
            { cell: { row: 4, column: 6 }, digit: 2 },
        ]);

        expect(verifyLessonStep(step)).toEqual([]);
    });

    it("should report a removal the technique does not make", () => {
        const step = removeStep([
            { cell: { row: 7, column: 4 }, digit: 2 },
            { cell: { row: 4, column: 7 }, digit: 2 },
        ]);

        expect(verifyLessonStep(step)).not.toEqual([]);
    });

    it("should report a pattern the technique does not use", () => {
        const step: LessonStep = {
            ...removeStep([
                { cell: { row: 7, column: 4 }, digit: 2 },
                { cell: { row: 4, column: 6 }, digit: 2 },
            ]),
            pattern: [corners[0], corners[1]],
        };

        expect(verifyLessonStep(step)).not.toEqual([]);
    });

    it("should report a board without exactly one solution", () => {
        const step: LessonStep = {
            kind: "show",
            stage: "explain",
            board: { values: "0".repeat(81), showsCandidates: false },
            marks: {},
            textKey: "text",
        };

        expect(verifyLessonStep(step)).not.toEqual([]);
    });

    it("should report a board of the wrong size", () => {
        const step: LessonStep = {
            kind: "show",
            stage: "explain",
            board: { values: "123", showsCandidates: false },
            marks: {},
            textKey: "text",
        };

        expect(verifyLessonStep(step)).not.toEqual([]);
    });

    describe("notes the board comes with", () => {
        const board: LessonBoard = {
            values: "000260701680070090190004500820100040004602900050003028009300074040050036703018000",
            showsCandidates: false,
        };
        const show = (notes: LessonBoard["notes"]): LessonStep => ({ kind: "show", stage: "explain", board: { ...board, notes }, marks: {}, textKey: "text" });
        const undo = (notes: LessonBoard["notes"]): LessonStep => ({
            kind: "undo",
            stage: "follow",
            board: { ...board, notes },
            marks: {},
            cell: { row: 2, column: 2 },
            promptKey: "prompt",
            successKey: "success",
            hints: [],
        });

        it("should accept notes that are candidates of their cell", () => {
            expect(verifyLessonStep(show([{ cell: { row: 2, column: 2 }, digits: [2, 7] }]))).toEqual([]);
        });

        // Row 2 (counted from 1) already holds an 8
        it("should report a note that is not a candidate of its cell", () => {
            expect(verifyLessonStep(show([{ cell: { row: 1, column: 2 }, digits: [8] }]))).not.toEqual([]);
        });

        it("should report a note in a filled cell", () => {
            expect(verifyLessonStep(show([{ cell: { row: 0, column: 3 }, digits: [2] }]))).not.toEqual([]);
        });

        // The board's notes there stand for the first ones the player wrote, so they follow the practice's order
        it("should report a later board whose notes in a note practice's cell are not its digits from the first", () => {
            const practice: LessonStep = {
                kind: "note",
                stage: "follow",
                board,
                marks: {},
                cell: { row: 2, column: 2 },
                digits: [2, 7],
                promptKey: "prompt",
                successKey: "success",
                hints: [],
            };
            const later = (digits: number[]) => show([{ cell: { row: 2, column: 2 }, digits }]);

            expect(verifyLessonStep(later([2, 7]), [practice])).toEqual([]);
            expect(verifyLessonStep(later([2]), [practice])).toEqual([]);
            expect(verifyLessonStep(later([7]), [practice])).not.toEqual([]);
            expect(verifyLessonStep(later([7, 2]), [practice])).not.toEqual([]);
            expect(verifyLessonStep(later([7]))).toEqual([]);
        });

        it("should report an undo practice whose cell comes with no note", () => {
            expect(verifyLessonStep(undo([{ cell: { row: 2, column: 2 }, digits: [2, 7] }]))).toEqual([]);
            expect(verifyLessonStep(undo(undefined))).not.toEqual([]);
            expect(verifyLessonStep(undo([{ cell: { row: 2, column: 3 }, digits: [2] }]))).not.toEqual([]);
        });
    });

    it("should report a placement that is not the board's answer", () => {
        const board: LessonBoard = {
            values: "000260701680070090190004500820100040004602900050003028009300074040050036703018000",
            showsCandidates: false,
        };
        const placement = (column: number): LessonStep => ({
            kind: "place",
            stage: "follow",
            board,
            marks: {},
            digit: 7,
            answer: { row: 2, column },
            promptKey: "prompt",
            successKey: "success",
            hints: [],
        });

        expect(verifyLessonStep(placement(2))).toEqual([]);
        expect(verifyLessonStep(placement(3))).not.toEqual([]);
    });

    it("should report a removed candidate that is the cell's answer", () => {
        const step: LessonStep = {
            kind: "show",
            stage: "explain",
            board: {
                values: "000260701680070090190004500820100040004602900050003028009300074040050036703018000",
                // The answer at row 3, column 3 (counted from 1) is 7
                removedCandidates: [{ cell: { row: 2, column: 2 }, digit: 7 }],
                showsCandidates: false,
            },
            marks: {},
            textKey: "text",
        };

        expect(verifyLessonStep(step)).not.toEqual([]);
    });

    it("should check the digits a step's beats show, as well as its base marks", () => {
        // The answer at row 3, column 3 (counted from 1) is 7
        const showing = (digit: number): LessonStep => ({
            kind: "show",
            stage: "explain",
            board: {
                values: "000260701680070090190004500820100040004602900050003028009300074040050036703018000",
                showsCandidates: false,
            },
            marks: {},
            beats: [
                { textKey: "first", points: { row: 0, column: 0 }, marks: { lit: [{ row: 0, column: 0 }] } },
                { textKey: "second", points: { row: 2, column: 2 }, marks: { answers: [{ cell: { row: 2, column: 2 }, digit }] } },
            ],
        });

        expect(verifyLessonStep(showing(7))).toEqual([]);
        expect(verifyLessonStep(showing(5))).toEqual(["Row 2, column 2 is shown as 5, not its answer"]);
    });

    describe("supposed digits", () => {
        // The easy board: row 3, column 3 (counted from 1) is box 1's only place for a 7
        const easyBoard: LessonBoard = {
            values: "000260701680070090190004500820100040004602900050003028009300074040050036703018000",
            showsCandidates: false,
        };
        const boxOne = [0, 1, 2].flatMap(row => [0, 1, 2].map(column => ({ row, column })));
        // A 7 at row 8, column 4 fits, though the answer there is 9
        const supposedSeven = { cell: { row: 7, column: 3 }, digit: 7 };
        // It leaves row 6 one place for its 7: row 6, column 3, whose 7 takes box 1's last place
        const followingSeven = { cell: { row: 5, column: 2 }, digit: 7 };
        const supposing = (
            supposed: readonly { cell: { row: number; column: number }; digit: number }[],
            contradiction?: { digit: number; range: readonly { row: number; column: number }[] },
        ): LessonStep => ({
            kind: "show",
            stage: "explain",
            board: easyBoard,
            marks: { supposed },
            textKey: "text",
            ...(contradiction ? { contradiction } : {}),
        });

        it("should accept a supposed digit that fits but is not the answer, followed by a single", () => {
            expect(verifyLessonStep(supposing([supposedSeven]))).toEqual([]);
            expect(verifyLessonStep(supposing([supposedSeven, followingSeven]))).toEqual([]);
        });

        it("should report a supposed digit in a cell that already has one", () => {
            // Row 1, column 4 holds a 2
            expect(verifyLessonStep(supposing([{ cell: { row: 0, column: 3 }, digit: 7 }]))).not.toEqual([]);
        });

        it("should report a supposed digit that clashes with the board", () => {
            // Column 1 already has a 7, at row 9
            expect(verifyLessonStep(supposing([{ cell: { row: 7, column: 0 }, digit: 7 }]))).not.toEqual([]);
        });

        it("should report a supposed digit that clashes with an earlier one", () => {
            // Row 8 already has the supposed 7
            const sameRow = { cell: { row: 7, column: 2 }, digit: 7 };
            expect(verifyLessonStep(supposing([supposedSeven, sameRow]))).not.toEqual([]);
        });

        it("should report a first supposed digit that is the cell's answer", () => {
            expect(verifyLessonStep(supposing([{ cell: { row: 2, column: 2 }, digit: 7 }]))).not.toEqual([]);
        });

        it("should report a later supposed digit that is not a single", () => {
            // Row 1, column 6 could still be 5 or 9 with the supposed 7 on the board
            const notASingle = { cell: { row: 0, column: 5 }, digit: 5 };
            expect(verifyLessonStep(supposing([supposedSeven, notASingle]))).not.toEqual([]);
        });

        it("should accept a contradiction that holds once every supposed digit is on the board", () => {
            const step = supposing([supposedSeven, followingSeven], { digit: 7, range: boxOne });

            expect(verifyLessonStep(step)).toEqual([]);
        });

        it("should report a contradiction with a cell of its range still open to the digit", () => {
            // With only the first 7, row 3, column 3 can still be 7
            const step = supposing([supposedSeven], { digit: 7, range: boxOne });

            expect(verifyLessonStep(step)).not.toEqual([]);
        });

        it("should report a contradiction in a range that already holds the digit", () => {
            // Row 1 has a 7 at column 7
            const rowOne = Array.from({ length: 9 }, (_, column) => ({ row: 0, column }));
            const step = supposing([supposedSeven, followingSeven], { digit: 7, range: rowOne });

            expect(verifyLessonStep(step)).not.toEqual([]);
        });

        it("should accept a refuted cell that holds a supposed digit", () => {
            const step = supposing([supposedSeven, followingSeven]);
            const refuting: LessonStep = { ...step, marks: { ...step.marks, refuted: [supposedSeven.cell] } };

            expect(verifyLessonStep(refuting)).toEqual([]);
        });

        it("should report a refuted cell that holds no supposed digit", () => {
            // Row 3, column 3 is open and supposes nothing, so it would show as a wrong digit
            const step = supposing([supposedSeven]);
            const refuting: LessonStep = { ...step, marks: { ...step.marks, refuted: [{ row: 2, column: 2 }] } };

            expect(verifyLessonStep(refuting)).not.toEqual([]);
        });
    });
});

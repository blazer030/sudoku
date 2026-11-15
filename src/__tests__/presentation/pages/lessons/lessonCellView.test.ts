import type { LessonBoard } from "@/domain/lessons/Lesson";
import { freshPracticeState } from "@/domain/lessons/practice";
import { framedByThemselves, lessonCellViews } from "@/presentation/pages/lessons/lessonCellView";

/*
 . . .  2 6 .  7 . 1
 6 8 .  . 7 .  . 9 .
 1 9 .  . . 4  5 . .
*/
const BOARD: LessonBoard = {
    values: "000260701680070090190004500820100040004602900050003028009300074040050036703018000",
    showsCandidates: false,
};
const CANDIDATE_BOARD: LessonBoard = { ...BOARD, showsCandidates: true };
const cell = (row: number, column: number) => ({ row, column });

describe("lessonCellViews", () => {
    it("should show a range, a pattern and a target by their highlights, the strongest winning", () => {
        const views = lessonCellViews(BOARD, {
            range: [cell(0, 0), cell(0, 1), cell(0, 2), cell(0, 6)],
            pattern: [cell(0, 1)],
            targets: [cell(0, 6)],
        }, freshPracticeState());

        expect(views[0][0].highlight).toBe("scope");
        expect(views[0][1].highlight).toBe("pattern");
        expect(views[0][6].highlight).toBe("target");
        expect(views[4][4].highlight).toBe("none");
    });

    it("should dim unrelated digits but keep the range and the kept digit", () => {
        const views = lessonCellViews(BOARD, { range: [cell(1, 0)], dimOthers: true, keepDigit: 7 }, freshPracticeState());

        expect(views[1][0].dimmed).toBe(false); // 6 in the range
        expect(views[0][6].dimmed).toBe(false); // the kept 7
        expect(views[0][3].dimmed).toBe(true); // an unrelated 2
    });

    it("should dim nothing unless the step asks", () => {
        const views = lessonCellViews(BOARD, { range: [cell(1, 0)] }, freshPracticeState());

        expect(views[0][3].dimmed).toBe(false);
    });

    it("should mark a crossed cell", () => {
        const views = lessonCellViews(BOARD, { crossed: [cell(0, 0)] }, freshPracticeState());

        expect(views[0][0].crossed).toBe(true);
        expect(views[0][1].crossed).toBe(false);
    });

    it("should list candidates only on a board that shows them", () => {
        expect(lessonCellViews(BOARD, {}, freshPracticeState())[2][2].candidates).toBeNull();
        expect(lessonCellViews(CANDIDATE_BOARD, {}, freshPracticeState())[2][2].candidates).toEqual([2, 7]);
    });

    it("should stress the emphasized candidates in the pattern only", () => {
        const views = lessonCellViews(CANDIDATE_BOARD, { pattern: [cell(2, 2)], emphasized: [7] }, freshPracticeState());

        expect(views[2][2].emphasized).toEqual([7]);
        expect(views[0][0].emphasized).toEqual([]);
    });

    it("should dim every other candidate when a step is about one digit", () => {
        const views = lessonCellViews(CANDIDATE_BOARD, { noteDigit: 7 }, freshPracticeState());

        expect(views[2][2].dimmedNotes).toEqual([2]);
    });

    it("should dim the notes of unrelated cells", () => {
        const views = lessonCellViews(CANDIDATE_BOARD, { range: [cell(2, 2)], dimOthers: true }, freshPracticeState());

        expect(views[2][2].dimmedNotes).toEqual([]);
        expect(views[0][0].dimmedNotes).toEqual(views[0][0].candidates);
    });

    it("should strike what the step and the player removed", () => {
        const views = lessonCellViews(CANDIDATE_BOARD, { eliminated: [{ cell: cell(2, 2), digit: 2 }] }, {
            ...freshPracticeState(),
            removed: [{ cell: cell(2, 2), digit: 7 }],
        });

        expect(views[2][2].eliminated).toEqual([2, 7]);
    });

    it("should show a picked cell as part of the pattern", () => {
        const views = lessonCellViews(BOARD, {}, { ...freshPracticeState(), picked: [cell(2, 2)] });

        expect(views[2][2].highlight).toBe("pattern");
    });

    it("should show a wrong digit as wrong", () => {
        const views = lessonCellViews(BOARD, {}, { ...freshPracticeState(), wrong: { cell: cell(2, 2), digit: 3 } });

        expect(views[2][2].highlight).toBe("wrong");
    });

    it("should light the selected cell, and a placed digit, as answers", () => {
        const views = lessonCellViews(BOARD, {}, {
            ...freshPracticeState(),
            selected: cell(2, 2),
            placed: [{ cell: cell(2, 4), digit: 3 }],
        });

        expect(views[2][2].highlight).toBe("answer");
        expect(views[2][4].highlight).toBe("answer");
    });

    it("should light the digit of a tapped filled cell across the board", () => {
        const views = lessonCellViews(BOARD, {}, { ...freshPracticeState(), sameDigit: 7 });

        expect(views[0][6].highlight).toBe("target");
        expect(views[0][3].highlight).toBe("none");
    });

    it("should not leave the digit the player lit dimmed", () => {
        const views = lessonCellViews(BOARD, { dimOthers: true, keepDigit: 3 }, { ...freshPracticeState(), sameDigit: 7 });

        expect(views[0][6].dimmed).toBe(false); // the lit 7
        expect(views[0][3].dimmed).toBe(true); // an unrelated 2
    });
});

describe("lessonCellViews with supposed digits", () => {
    // Row 8, column 4 (counted from 1) is empty; a 7 fits there
    const supposed = { cell: cell(7, 3), digit: 7 };

    it("should show a supposed digit with the filled-in look", () => {
        const views = lessonCellViews(BOARD, { supposed: [supposed] }, freshPracticeState());

        expect(views[7][3].highlight).toBe("answer");
    });

    it("should show a refuted digit with the wrong-digit look", () => {
        const views = lessonCellViews(BOARD, { supposed: [supposed], refuted: [cell(7, 3)] }, freshPracticeState());

        expect(views[7][3].highlight).toBe("wrong");
    });

    it("should dim neither, even when the step dims other digits", () => {
        const following = { cell: cell(5, 2), digit: 7 };
        const marks = { supposed: [supposed, following], refuted: [cell(7, 3)], dimOthers: true, keepDigit: 2 };
        const views = lessonCellViews(BOARD, marks, freshPracticeState());

        expect(views[7][3].dimmed).toBe(false);
        expect(views[5][2].dimmed).toBe(false);
        expect(views[0][6].dimmed).toBe(true); // a board 7, not the kept digit
    });

    it("should list no candidates in a supposed cell", () => {
        const views = lessonCellViews(CANDIDATE_BOARD, { supposed: [supposed] }, freshPracticeState());

        expect(views[7][3].candidates).toBeNull();
    });
});

describe("lessonCellViews joining a beat", () => {
    const rowOf0 = Array.from({ length: 9 }, (_, column) => cell(0, column));

    it("should mark only the cells whose look the latest beat changed as joining", () => {
        const before = { pattern: [cell(0, 1), cell(0, 6)] };
        const after = { pattern: [cell(0, 1), cell(0, 6)], lit: [cell(0, 6)] };

        const views = lessonCellViews(BOARD, after, freshPracticeState(), before);

        expect(views[0][6].joining).toBe(true);
        expect(views[0][1].joining).toBe(false);
        expect(views[4][4].joining).toBe(false);
    });

    // A house framed with the cell a beat names is where to look, not what it points at
    it("should not mark the cells a beat only frames, or stops dimming, as joining", () => {
        const before = { range: [cell(0, 0)], dimOthers: true };
        const after = { range: [cell(0, 0), cell(0, 1), cell(0, 2), cell(0, 6)], targets: [cell(0, 6)], dimOthers: true };

        const views = lessonCellViews(BOARD, after, freshPracticeState(), before);

        expect(views[0][6].joining).toBe(true);
        expect(views[0][1].joining).toBe(false);
        expect(views[0][2].joining).toBe(false);
    });

    // The frame carries the light-up, so no cell plays its own
    it("should mark no cell as joining on a beat that frames where it looks", () => {
        const before = { range: rowOf0 };
        const after = { range: rowOf0, targets: [cell(0, 6)], framed: [cell(0, 6)] };

        const views = lessonCellViews(BOARD, after, freshPracticeState(), before);

        expect(views.flat().some(view => view.joining === true)).toBe(false);
    });

    // An answer or a wrong cell already draws a frame, which is the beat's frame when it is framed alone
    it("should let a cell framed alone that draws its own frame join, as its frame is the beat's", () => {
        const before = { range: rowOf0 };
        const after = { range: rowOf0, lit: [cell(0, 6)], framed: [cell(0, 6)] };

        const views = lessonCellViews(BOARD, after, freshPracticeState(), before);

        expect(views[0][6].joining).toBe(true);
        expect(views[0][0].joining).toBe(false);
    });

    it("should mark no cell as joining without a beat before", () => {
        const views = lessonCellViews(BOARD, { lit: [cell(0, 6)] }, freshPracticeState());

        expect(views.flat().some(view => view.joining === true)).toBe(false);
    });
});

describe("framedByThemselves", () => {
    const viewsWith = (marks: Parameters<typeof lessonCellViews>[1]) => lessonCellViews(BOARD, marks, freshPracticeState());

    it("should give the answer and wrong cells framed alone, whose own frames go round them", () => {
        const framed = [cell(0, 6), cell(2, 2)];
        const views = viewsWith({ lit: [cell(0, 6)], refuted: [cell(2, 2)], framed });

        expect(framedByThemselves(framed, views)).toEqual([cell(0, 6), cell(2, 2)]);
    });

    it("should leave a framed cell that draws no frame of its own to the frames", () => {
        const framed = [cell(0, 6)];

        expect(framedByThemselves(framed, viewsWith({ targets: [cell(0, 6)], framed }))).toEqual([]);
    });

    it("should leave an answer cell framed with the cells beside it to the frames", () => {
        const framed = [cell(0, 5), cell(0, 6)];

        expect(framedByThemselves(framed, viewsWith({ lit: [cell(0, 6)], framed }))).toEqual([]);
    });
});

import type { LessonBoard } from "@/domain/lessons/Lesson";
import { freshPracticeState } from "@/domain/lessons/practice";
import { lessonCellViews, mergeMarks } from "@/presentation/pages/lessons/lessonCellView";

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

describe("mergeMarks", () => {
    it("should add a hint's cells to the step's and let its digits win", () => {
        const merged = mergeMarks(
            { range: [cell(0, 0)], keepDigit: 3 },
            { range: [cell(1, 1)], keepDigit: 5, lit: [cell(2, 2)] },
        );

        expect(merged.range).toEqual([cell(0, 0), cell(1, 1)]);
        expect(merged.lit).toEqual([cell(2, 2)]);
        expect(merged.keepDigit).toBe(5);
    });

    it("should keep both sets' links, supposed digits and refuted cells", () => {
        const firstLink = { from: cell(0, 0), to: cell(0, 4), digit: 3, type: "strong" as const };
        const secondLink = { from: cell(0, 4), to: cell(4, 4), digit: 3, type: "weak" as const };
        const merged = mergeMarks(
            { links: [firstLink], supposed: [{ cell: cell(0, 0), digit: 3 }], refuted: [cell(2, 2)] },
            { links: [secondLink], supposed: [{ cell: cell(4, 4), digit: 5 }], refuted: [cell(3, 3)] },
        );

        expect(merged.links).toEqual([firstLink, secondLink]);
        expect(merged.supposed).toEqual([{ cell: cell(0, 0), digit: 3 }, { cell: cell(4, 4), digit: 5 }]);
        expect(merged.refuted).toEqual([cell(2, 2), cell(3, 3)]);
    });

    it("should leave the step's marks alone without a hint", () => {
        const marks = { range: [cell(0, 0)] };

        expect(mergeMarks(marks, undefined)).toBe(marks);
    });
});

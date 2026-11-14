import { fullMarks, mergeMarks } from "@/domain/lessons/stepMarks";

const cell = (row: number, column: number) => ({ row, column });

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

describe("fullMarks", () => {
    const board = { values: "0".repeat(81), showsCandidates: false };

    it("should add an explanation step's beats to its base marks, in order", () => {
        const step = {
            kind: "show" as const,
            stage: "explain" as const,
            board,
            marks: { pattern: [cell(0, 0)] },
            beats: [
                { textKey: "first", points: cell(0, 0), marks: { lit: [cell(0, 0)] } },
                { textKey: "second", points: cell(4, 4), marks: { lit: [cell(4, 4)], keepDigit: 4 } },
            ],
            textKey: "text",
        };

        const marks = fullMarks(step);

        expect(marks.pattern).toEqual([cell(0, 0)]);
        expect(marks.lit).toEqual([cell(0, 0), cell(4, 4)]);
        expect(marks.keepDigit).toBe(4);
    });

    it("should be a step's own marks when it has no beats", () => {
        const marks = { pattern: [cell(0, 0)] };

        expect(fullMarks({ kind: "show", stage: "explain", board, marks, textKey: "text" })).toBe(marks);
    });

    it("should be a practice step's own marks", () => {
        const marks = { pattern: [cell(0, 0)] };
        const step = { kind: "place" as const, stage: "follow" as const, board, marks, digit: 1, answer: cell(0, 0), promptKey: "prompt", successKey: "success", hints: [] };

        expect(fullMarks(step)).toBe(marks);
    });
});

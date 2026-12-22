import { addBeat, fullMarks, marksWithBeats, mergeMarks } from "@/domain/lessons/stepMarks";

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

    // A frame is where this beat looks, not a mark that gathers
    it("should let a later frame take the place of an earlier one, and keep it when none is given", () => {
        const framed = mergeMarks({ framed: [cell(0, 0)] }, { framed: [cell(4, 4)] });
        const kept = mergeMarks({ framed: [cell(0, 0)] }, { lit: [cell(4, 4)] });

        expect(framed.framed).toEqual([cell(4, 4)]);
        expect(kept.framed).toEqual([cell(0, 0)]);
    });

    it("should leave the step's marks alone without a hint", () => {
        const marks = { range: [cell(0, 0)] };

        expect(mergeMarks(marks, undefined)).toBe(marks);
    });
});

const board = { values: "0".repeat(81), showsCandidates: false };

describe("addBeat", () => {
    it("should add a beat's marks to the range before it", () => {
        const marks = addBeat({ range: [cell(0, 0)] }, { textKey: "beat", points: cell(0, 1), marks: { range: [cell(0, 1)], lit: [cell(0, 1)] } });

        expect(marks.range).toEqual([cell(0, 0), cell(0, 1)]);
    });

    it("should put a beat's own range in place of the one before, an empty one clearing it", () => {
        const before = { range: [cell(0, 0)], crossed: [cell(1, 1)] };
        const moved = addBeat(before, { textKey: "beat", points: cell(2, 2), range: [cell(2, 2)], marks: { lit: [cell(2, 2)] } });
        const cleared = addBeat(before, { textKey: "beat", points: cell(2, 2), range: [], marks: {} });

        expect(moved.range).toEqual([cell(2, 2)]);
        expect(moved.crossed).toEqual([cell(1, 1)]);
        expect(cleared.range).toEqual([]);
    });

    it("should put a beat's own lit digits in place of those before, an empty list clearing them", () => {
        const before = { targets: [cell(3, 0), cell(3, 1)], range: [cell(3, 0)] };
        const moved = addBeat(before, { textKey: "beat", points: cell(0, 4), targets: [cell(0, 4)], marks: {} });
        const cleared = addBeat(before, { textKey: "beat", points: cell(0, 4), targets: [], marks: {} });

        expect(moved.targets).toEqual([cell(0, 4)]);
        expect(moved.range).toEqual([cell(3, 0)]);
        expect(cleared.targets).toEqual([]);
    });

    it("should add a beat's lit digits to those before when it gives none of its own", () => {
        const marks = addBeat({ targets: [cell(3, 0)] }, { textKey: "beat", points: cell(0, 4), marks: { targets: [cell(0, 4)] } });

        expect(marks.targets).toEqual([cell(3, 0), cell(0, 4)]);
    });

    // Hidden Pair's third beat looks at 2 and 9 together after a beat on 9 alone
    it("should put a beat's undimmed digit in place of the one before, clear it when given as undefined and keep it when left out", () => {
        const before = { noteDigit: 2 };
        const moved = addBeat(before, { textKey: "beat", points: cell(8, 7), marks: { noteDigit: 9 } });
        const cleared = addBeat(before, { textKey: "beat", points: cell(8, 7), marks: { noteDigit: undefined } });
        const kept = addBeat(before, { textKey: "beat", points: cell(8, 7), marks: { framed: [cell(8, 7)] } });

        expect(moved.noteDigit).toBe(9);
        expect(cleared.noteDigit).toBeUndefined();
        expect(kept.noteDigit).toBe(2);
    });

    it("should show a beat's own lit digits again when gone back to", () => {
        const step = {
            kind: "show" as const,
            stage: "explain" as const,
            board: { values: "0".repeat(81), showsCandidates: false },
            marks: {},
            beats: [
                { textKey: "first", points: cell(3, 0), marks: { targets: [cell(3, 0), cell(3, 1)] } },
                { textKey: "second", points: cell(0, 4), targets: [cell(0, 4)], marks: {} },
            ],
        };

        expect(marksWithBeats(step, 2).targets).toEqual([cell(0, 4)]);
        expect(marksWithBeats(step, 1).targets).toEqual([cell(3, 0), cell(3, 1)]);
    });
});

describe("marksWithBeats", () => {
    it("should add the first beats of a step to its base marks", () => {
        const step = {
            kind: "show" as const,
            stage: "explain" as const,
            board,
            marks: { pattern: [cell(0, 0)] },
            beats: [
                { textKey: "first", points: cell(0, 0), range: [cell(0, 0)], marks: { framed: [cell(0, 0)] } },
                { textKey: "second", points: cell(4, 4), range: [cell(4, 4)], marks: { framed: [cell(4, 4)] } },
            ],
        };

        expect(marksWithBeats(step, 1)).toEqual({ ...addBeat(step.marks, step.beats[0]) });
        expect(marksWithBeats(step, 2).range).toEqual([cell(4, 4)]);
        expect(marksWithBeats(step, 2).framed).toEqual([cell(4, 4)]);
        expect(marksWithBeats(step, 0)).toBe(step.marks);
    });
});

describe("fullMarks", () => {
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

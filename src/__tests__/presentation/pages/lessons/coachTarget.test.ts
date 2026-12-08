import { ALL_LESSON_IDS } from "@/domain/lessons/curriculum";
import { LESSONS } from "@/domain/lessons/content";
import { FILLING_IN, HIDDEN_SINGLE, NAKED_SINGLE, RULES } from "@/domain/lessons/content/basicsAndEasy";
import { isPracticeStep, type LessonStep, type PracticeStep, type ShowStep, type StepMarks } from "@/domain/lessons/Lesson";
import { freshPracticeState, hintsFor, practiceReducer, type PracticeAction, type PracticeState } from "@/domain/lessons/practice";
import { resolveCoachTarget, type CoachTarget } from "@/presentation/pages/lessons/coachTarget";

const beatsOf = (step: LessonStep) => (step as ShowStep).beats ?? [];
const cell = (row: number, column: number) => ({ row, column });

const practiceOf = (lesson: { steps: readonly LessonStep[] }, kind: PracticeStep["kind"], stage: LessonStep["stage"]): PracticeStep => {
    const found = lesson.steps.find(step => step.kind === kind && step.stage === stage);
    if (found === undefined || found.kind === "show" || found.kind === "done") throw new Error(`No ${kind} ${stage} practice`);
    return found;
};

const play = (step: PracticeStep, ...actions: PracticeAction[]): PracticeState =>
    actions.reduce((state, action) => practiceReducer(step, state, action), freshPracticeState());

const tap = (row: number, column: number): PracticeAction => ({ kind: "tapCell", row, column });

const target = (step: LessonStep, practice: PracticeState = freshPracticeState()): CoachTarget | null => {
    const shownHint = step.kind !== "show" && step.kind !== "done" && practice.hintLevel > 0 && !practice.solved
        ? hintsFor(step, practice)[practice.hintLevel - 1] ?? null
        : null;
    return resolveCoachTarget({ step, beat: null, practice, hint: shownHint });
};

const pointsAt = (result: CoachTarget | null) => (result?.kind === "cells" ? result.point : result?.kind ?? null);

const avoided = (result: CoachTarget | null) => (result?.kind === "cells" ? result.avoid : []);

// What a practice itself asks the player to look at: its frame, its range and the cells it asks to be tapped
const areaOf = (marks: StepMarks) => [...(marks.framed ?? []), ...(marks.range ?? []), ...(marks.tapHere ?? [])];

const sameCell = (first: { row: number; column: number }) => (second: { row: number; column: number }) =>
    first.row === second.row && first.column === second.column;

describe("resolveCoachTarget", () => {
    describe("a beat", () => {
        it("should point a beat on the board at its cell", () => {
            const [onCell] = beatsOf(FILLING_IN.steps[4]);

            expect(resolveCoachTarget({ step: FILLING_IN.steps[4], beat: onCell, practice: freshPracticeState(), hint: null })).toEqual({ kind: "cell", cell: cell(2, 2) });
        });

        it("should point a beat on a control at the control", () => {
            const [, onControl] = beatsOf(FILLING_IN.steps[4]);

            expect(resolveCoachTarget({ step: FILLING_IN.steps[4], beat: onControl, practice: freshPracticeState(), hint: null })).toEqual({ kind: "control", control: "notes" });
        });

        it("should point a beat told on the Settings screen at its frame", () => {
            const [onSettings] = beatsOf(FILLING_IN.steps[9]);

            expect(resolveCoachTarget({ step: FILLING_IN.steps[9], beat: onSettings, practice: freshPracticeState(), hint: null })).toEqual({ kind: "settingsFrame" });
        });
    });

    describe("an explanation told at once", () => {
        it("should point Rules' first step at row 5's middle cell, keeping clear of the row", () => {
            const result = target(RULES.steps[0]);

            expect(pointsAt(result)).toEqual(cell(4, 4));
            expect(result?.kind === "cells" ? result.avoid : []).toHaveLength(9);
        });

        it("should point X-Chain's third step at its pattern's lowest cell, keeping clear of its links too", () => {
            const step = LESSONS.xChain.steps[2];
            const result = target(step);

            expect(pointsAt(result)).toEqual(cell(4, 7));
        });

        it("should stand docked where the step marks nothing", () => {
            const step: LessonStep = { ...RULES.steps[0], kind: "show", stage: "explain", marks: { dimOthers: true }, textKey: "text" } as LessonStep;

            expect(target(step)).toEqual({ kind: "docked" });
        });
    });

    describe("a practice", () => {
        it("should point a prompt whose frame is empty at the middle of its range's lowest row", () => {
            const row = Array.from({ length: 9 }, (_, column) => cell(4, column));
            const step = { ...practiceOf(NAKED_SINGLE, "fill", "follow"), marks: { framed: [], range: row } } as PracticeStep;

            expect(pointsAt(target(step))).toEqual(cell(4, 4));
        });

        it("should point Naked Single's guided fill at the cell to fill", () => {
            expect(pointsAt(target(practiceOf(NAKED_SINGLE, "fill", "follow")))).toEqual(cell(2, 3));
        });

        it("should point a hint at the lowest cell of its range, or at the cell it lights", () => {
            const fill = practiceOf(NAKED_SINGLE, "fill", "follow");
            // The first hint frames row 3, column 4 and box 2; the last lights the cell
            const houses = play(fill, { kind: "requestHint" });
            const answer = play(fill, { kind: "requestHint" }, { kind: "requestHint" }, { kind: "requestHint" });

            expect(pointsAt(target(fill, houses))).toEqual(cell(8, 3));
            expect(pointsAt(target(fill, answer))).toEqual(cell(2, 3));
        });

        // Pointing's guided pick of two cells in box 9: its second hint points at one of them, and a bubble standing
        // clear of that cell alone would cover the other one, in the box's bottom row
        it("should keep a hint's bubble clear of the practice's whole frame, not only the cell it points at", () => {
            const pick = practiceOf(LESSONS.pointing, "pick", "follow");
            const secondHint = play(pick, { kind: "requestHint" }, { kind: "requestHint" });
            const result = target(pick, secondHint);

            expect(result?.kind).toBe("cells");
            for (const framed of pick.marks.framed ?? []) expect(avoided(result).some(sameCell(framed)), `(${framed.row}, ${framed.column})`).toBe(true);
        });

        it("should keep every hint of every practice in every lesson clear of the practice's frame, range and cells to tap", () => {
            const misses = ALL_LESSON_IDS.flatMap(id => LESSONS[id].steps.flatMap((step, stepIndex) => {
                if (!isPracticeStep(step)) return [];
                const area = areaOf(step.marks);
                const levels = hintsFor(step, freshPracticeState()).length;
                return Array.from({ length: levels }, (_, level) => {
                    const hinted = play(step, ...Array.from({ length: level + 1 }, (): PracticeAction => ({ kind: "requestHint" })));
                    const result = target(step, hinted);
                    if (result?.kind !== "cells") return null;
                    const uncovered = area.filter(cell => !result.avoid.some(sameCell(cell)));
                    return uncovered.length === 0 ? null : `${id} step ${stepIndex + 1} hint ${level + 1}`;
                }).filter((miss): miss is string => miss !== null);
            }));

            expect(misses).toEqual([]);
        });

        it("should stand Hidden Single's independent prompt docked, and point a wrong tap at the cell tapped", () => {
            const alone = practiceOf(HIDDEN_SINGLE, "place", "alone");
            // Row 1, column 1 is empty; it is not the answer
            const missed = play(alone, tap(0, 0));

            expect(target(alone)).toEqual({ kind: "docked" });
            expect(missed.feedback).not.toBeNull();
            expect(pointsAt(target(alone, missed))).toEqual(cell(0, 0));
        });

        // Pointing a bubble at a whole box or row puts its tail under the middle of it, not its right end
        it("should point Pointing's guided pick of two cells at the middle cell of the framed box's lowest row", () => {
            expect(pointsAt(target(practiceOf(LESSONS.pointing, "pick", "follow")))).toEqual(cell(8, 7));
        });

        it("should point a practice framing box 2 at the middle cell of the box's lowest row", () => {
            const boxPractice = HIDDEN_SINGLE.steps[13];

            expect(boxPractice.kind === "place" ? boxPractice.marks.framed : null).toHaveLength(9);
            expect(pointsAt(target(boxPractice))).toEqual(cell(2, 4));
        });

        it("should point a practice framing row 7 at the row's middle cell", () => {
            const rowPractice = HIDDEN_SINGLE.steps[14];

            expect(rowPractice.kind === "place" ? rowPractice.marks.framed?.every(({ row }) => row === 6) : null).toBe(true);
            expect(pointsAt(target(rowPractice))).toEqual(cell(6, 4));
        });

        it("should point Filling in's notes practice at the Notes control throughout", () => {
            const note = practiceOf(FILLING_IN, "note", "follow");
            const told = play(note, tap(2, 2), { kind: "pressDigit", digit: 2 });

            expect(target(note)).toEqual({ kind: "control", control: "notes" });
            expect(told.feedback).not.toBeNull();
            expect(target(note, told)).toEqual({ kind: "control", control: "notes" });
        });

        it("should point a solved practice at the cell answered last", () => {
            const pick = practiceOf(LESSONS.pointing, "pick", "follow");
            const solved = pick.kind === "pick" ? play(pick, ...pick.targets.map(({ row, column }) => tap(row, column))) : freshPracticeState();
            const last = pick.kind === "pick" ? pick.targets[pick.targets.length - 1] : undefined;

            expect(solved.solved).toBe(true);
            expect(pointsAt(target(pick, solved))).toEqual(last);
        });
    });

    it("should have no bubble on the closing step", () => {
        expect(target(RULES.steps[RULES.steps.length - 1])).toBeNull();
    });
});

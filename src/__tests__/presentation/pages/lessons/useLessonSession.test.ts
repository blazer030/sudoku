import { effectScope, nextTick } from "vue";
import { HIDDEN_SINGLE } from "@/domain/lessons/content/basicsAndEasy";
import { X_WING } from "@/domain/lessons/content/hard";
import { MEDIUM_LESSONS } from "@/domain/lessons/content/medium";
import type { Lesson } from "@/domain/lessons/Lesson";
import { useLessonSession } from "@/presentation/pages/lessons/useLessonSession";
import { showStepName } from "@/__tests__/fixtures/lessonSteps";

const BOARD = {
    values: "000260701680070090190004500820100040004602900050003028009300074040050036703018000",
    showsCandidates: false,
};

describe("useLessonSession", () => {
    it("should put a step's supposed digits on the board it shows", () => {
        // Row 8, column 4 (counted from 1) is empty on the board
        const lesson: Lesson = {
            id: "hiddenSingle",
            steps: [{ kind: "show", stage: "explain", board: BOARD, marks: { supposed: [{ cell: { row: 7, column: 3 }, digit: 7 }] }, textKey: "text" }],
        };

        const scope = effectScope();
        const session = scope.run(() => useLessonSession(lesson));
        if (session === undefined) throw new Error("The scope did not run");

        expect(session.puzzleCells.value[7][3].entry).toBe(7);
        expect(session.puzzleCells.value[7][4].entry).toBe(0);
        scope.stop();
    });
});

describe("useLessonSession showing a step's beats", () => {
    it("should show X-Wing's caseOne first beat at once, lighting row 1, column 3 as it joins", async () => {
        const scope = effectScope();
        const session = scope.run(() => useLessonSession(X_WING));
        if (session === undefined) throw new Error("The scope did not run");
        session.goTo(X_WING.steps.findIndex(step => showStepName(step)?.endsWith(".caseOne")));
        await nextTick();

        // Rows and columns from 0: row 1, column 3 is [0][2]; row 7, column 7 is [6][6]
        expect(session.cellViews.value[0][2].highlight).toBe("answer");
        expect(session.cellViews.value[0][2].joining).toBe(true);
        expect(session.cellViews.value[6][6].highlight).toBe("pattern");
        expect(session.cellViews.value[6][6].joining).toBe(false);
        scope.stop();
    });
});

describe("useLessonSession framing what a beat names", () => {
    it("should frame only row 1's 7 on Hidden Single's firstRow, the row coloured, and light no cell of its own", async () => {
        const scope = effectScope();
        const session = scope.run(() => useLessonSession(HIDDEN_SINGLE));
        if (session === undefined) throw new Error("The scope did not run");
        session.goTo(HIDDEN_SINGLE.steps.findIndex(step => showStepName(step)?.endsWith(".firstRow")));
        await nextTick();

        // Rows and columns from 0: the 7 is at [0][6]
        expect(session.marks.value.framed).toEqual([{ row: 0, column: 6 }]);
        expect(session.cellViews.value[0].every(view => view.highlight !== "none")).toBe(true);
        expect(session.cellViews.value.flat().some(view => view.joining === true)).toBe(false);
        scope.stop();
    });
});

describe("useLessonSession moving through beats", () => {
    const indexOf = (name: string) => X_WING.steps.findIndex(step => showStepName(step)?.endsWith(`.${name}`));
    const start = () => {
        const scope = effectScope();
        const session = scope.run(() => useLessonSession(X_WING));
        if (session === undefined) throw new Error("The scope did not run");
        session.goTo(indexOf("caseOne"));
        return { session, stop: () => { scope.stop(); } };
    };
    const where = (session: ReturnType<typeof useLessonSession>) => ({
        step: session.stepIndex.value,
        beat: session.beats.current.value,
        points: (() => {
            const beat = session.currentBeat.value;
            return beat !== null && "points" in beat ? beat.points : undefined;
        })(),
    });

    // The spec's "moving through X-Wing's caseOne", rows and columns from 0
    it("should go through each beat before the next step, back to the last beat, and replay from the first", () => {
        const { session, stop } = start();
        expect(where(session)).toEqual({ step: indexOf("caseOne"), beat: 1, points: { row: 0, column: 2 } });

        session.next();
        expect(where(session)).toEqual({ step: indexOf("caseOne"), beat: 2, points: { row: 6, column: 6 } });

        session.next();
        expect(where(session)).toEqual({ step: indexOf("caseTwo"), beat: 1, points: { row: 0, column: 6 } });

        session.previous();
        expect(where(session)).toEqual({ step: indexOf("caseOne"), beat: 2, points: { row: 6, column: 6 } });

        session.beats.replay();
        expect(where(session)).toEqual({ step: indexOf("caseOne"), beat: 1, points: { row: 0, column: 2 } });
        stop();
    });

    it("should show a beat gone back to without lighting any cell up", () => {
        const { session, stop } = start();
        session.next();

        session.previous();

        expect(session.beats.current.value).toBe(1);
        expect(session.cellViews.value.flat().some(view => view.joining === true)).toBe(false);
        stop();
    });

    it("should light up the cells of a beat reached going forward", () => {
        const { session, stop } = start();

        session.next();

        expect(session.cellViews.value[6][6].joining).toBe(true);
        expect(session.cellViews.value[0][2].joining).toBe(false);
        stop();
    });

    // Hidden Subset's newBoard is told at once, and its notThree begins at row 1, column 3
    it("should leave a step without beats as it was, going straight to the next step", () => {
        const scope = effectScope();
        const session = scope.run(() => useLessonSession(MEDIUM_LESSONS.hiddenSubset));
        if (session === undefined) throw new Error("The scope did not run");
        const hiddenSubsetIndexOf = (name: string) => MEDIUM_LESSONS.hiddenSubset.steps.findIndex(step => showStepName(step)?.endsWith(`.${name}`));
        session.goTo(hiddenSubsetIndexOf("newBoard"));

        session.next();

        expect(where(session)).toEqual({ step: hiddenSubsetIndexOf("notThree"), beat: 1, points: { row: 0, column: 2 } });
        scope.stop();
    });

    it("should go on from a step without beats when a cell is tapped", () => {
        const scope = effectScope();
        const session = scope.run(() => useLessonSession(MEDIUM_LESSONS.hiddenSubset));
        if (session === undefined) throw new Error("The scope did not run");
        const newBoard = MEDIUM_LESSONS.hiddenSubset.steps.findIndex(step => showStepName(step)?.endsWith(".newBoard"));
        session.goTo(newBoard);

        session.tapCell(8, 8);

        expect(session.stepIndex.value).toBe(newBoard + 1);
        scope.stop();
    });
});


describe("useLessonSession skipping to the end", () => {
    it("should go straight to the closing step, past practices left unsolved", () => {
        const scope = effectScope();
        const session = scope.run(() => useLessonSession(HIDDEN_SINGLE));
        if (session === undefined) throw new Error("The scope did not run");
        session.goTo(1);

        session.skipToEnd();

        expect(session.step.value.kind).toBe("done");
        expect(session.stepIndex.value).toBe(HIDDEN_SINGLE.steps.length - 1);
        scope.stop();
    });
});

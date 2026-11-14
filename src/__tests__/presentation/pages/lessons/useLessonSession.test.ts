import { effectScope, nextTick } from "vue";
import { X_WING } from "@/domain/lessons/content/hard";
import type { Lesson } from "@/domain/lessons/Lesson";
import { useLessonSession } from "@/presentation/pages/lessons/useLessonSession";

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
        session.goTo(X_WING.steps.findIndex(step => step.kind === "show" && step.textKey.endsWith(".caseOne")));
        await nextTick();

        // Rows and columns from 0: row 1, column 3 is [0][2]; row 7, column 7 is [6][6]
        expect(session.cellViews.value[0][2].highlight).toBe("answer");
        expect(session.cellViews.value[0][2].joining).toBe(true);
        expect(session.cellViews.value[6][6].highlight).toBe("pattern");
        expect(session.cellViews.value[6][6].joining).toBe(false);
        scope.stop();
    });
});

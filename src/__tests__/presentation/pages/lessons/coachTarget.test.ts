import { FILLING_IN } from "@/domain/lessons/content/basicsAndEasy";
import type { LessonStep, ShowStep } from "@/domain/lessons/Lesson";
import { resolveCoachTarget } from "@/presentation/pages/lessons/coachTarget";

const beatsOf = (step: LessonStep) => (step as ShowStep).beats ?? [];

describe("resolveCoachTarget", () => {
    it("should point a beat on the board at its cell", () => {
        const [onCell] = beatsOf(FILLING_IN.steps[4]);

        expect(resolveCoachTarget({ beat: onCell })).toEqual({ kind: "cell", cell: { row: 2, column: 2 } });
    });

    it("should point a beat on a control at the control's frame", () => {
        const [, onControl] = beatsOf(FILLING_IN.steps[4]);

        expect(resolveCoachTarget({ beat: onControl })).toEqual({ kind: "control" });
    });

    it("should point a beat told on the Settings screen at its frame", () => {
        const [onSettings] = beatsOf(FILLING_IN.steps[9]);

        expect(resolveCoachTarget({ beat: onSettings })).toEqual({ kind: "settingsFrame" });
    });

    it("should have no bubble without a beat", () => {
        expect(resolveCoachTarget({ beat: null })).toBeNull();
    });
});

import { effectScope, ref } from "vue";
import { X_WING } from "@/domain/lessons/content/hard";
import { MEDIUM_LESSONS } from "@/domain/lessons/content/medium";
import type { LessonStep } from "@/domain/lessons/Lesson";
import { useLessonBeats } from "@/presentation/pages/lessons/useLessonBeats";
import { showStepName } from "@/__tests__/fixtures/lessonSteps";

// X-Wing's caseOne lights two corners, one beat each; Hidden Subset's newBoard is told at once, with no beats
const caseOne = X_WING.steps.find(step => showStepName(step)?.endsWith(".caseOne"));
const toldAtOnce = MEDIUM_LESSONS.hiddenSubset.steps.find(step => showStepName(step)?.endsWith(".newBoard"));
const practice = X_WING.steps.find(step => step.kind !== "show" && step.kind !== "done");
if (caseOne === undefined || toldAtOnce === undefined || practice === undefined) throw new Error("A lesson lacks a step these tests use");

const start = (first: LessonStep) => {
    const step = ref<LessonStep>(first);
    const scope = effectScope();
    const beats = scope.run(() => useLessonBeats(step));
    if (beats === undefined) throw new Error("The scope did not run");
    return { step, beats, stop: () => { scope.stop(); } };
};

describe("useLessonBeats", () => {
    afterEach(() => { vi.useRealTimers(); });

    it("should enter a step on its first beat, reached going forward", () => {
        const { beats, stop } = start(caseOne);

        expect(beats.current.value).toBe(1);
        expect(beats.count.value).toBe(2);
        expect(beats.forwards.value).toBe(true);
        stop();
    });

    it("should go forward a beat at a time, and say when there is none left", () => {
        const { beats, stop } = start(caseOne);

        expect(beats.forward()).toBe(true);
        expect(beats.current.value).toBe(2);
        expect(beats.forwards.value).toBe(true);
        expect(beats.forward()).toBe(false);
        expect(beats.current.value).toBe(2);
        stop();
    });

    it("should go back a beat at a time, not going forward, and say when it is at the first", () => {
        const { beats, stop } = start(caseOne);
        beats.forward();

        expect(beats.back()).toBe(true);
        expect(beats.current.value).toBe(1);
        expect(beats.forwards.value).toBe(false);
        expect(beats.back()).toBe(false);
        expect(beats.current.value).toBe(1);
        stop();
    });

    it("should replay from the first beat, going forward", () => {
        const { beats, stop } = start(caseOne);
        beats.forward();
        beats.back();

        beats.replay();

        expect(beats.current.value).toBe(1);
        expect(beats.forwards.value).toBe(true);
        stop();
    });

    it("should show a step's last beat when it is come back to", () => {
        const { beats, stop } = start(caseOne);

        beats.showLast();

        expect(beats.current.value).toBe(2);
        expect(beats.forwards.value).toBe(false);
        stop();
    });

    it("should start a step on its first beat each time it is shown", () => {
        const { step, beats, stop } = start(caseOne);
        beats.forward();

        step.value = toldAtOnce;
        expect(beats.current.value).toBe(0);
        step.value = caseOne;

        expect(beats.current.value).toBe(1);
        expect(beats.forwards.value).toBe(true);
        stop();
    });

    it("should never move on by itself", () => {
        vi.useFakeTimers();
        const { beats, stop } = start(caseOne);

        vi.advanceTimersByTime(5000);

        expect(beats.current.value).toBe(1);
        stop();
    });

    it.each([["an explanation without beats", toldAtOnce], ["a practice step", practice]])("should have no beats on %s", (_, without) => {
        const { beats, stop } = start(without);

        expect(beats.count.value).toBe(0);
        expect(beats.current.value).toBe(0);
        expect(beats.forward()).toBe(false);
        expect(beats.back()).toBe(false);
        stop();
    });
});

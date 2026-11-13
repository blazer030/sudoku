import { effectScope, nextTick, ref } from "vue";
import { X_WING } from "@/domain/lessons/content/hard";
import type { LessonStep } from "@/domain/lessons/Lesson";
import { BEAT_MS, useLessonBeats } from "@/presentation/pages/lessons/useLessonBeats";
import { useSettingsStore } from "@/stores/settingsStore";

// X-Wing's caseOne lights two corners, one beat each; the step before it has no beats
const caseOne = X_WING.steps.find(step => step.kind === "show" && step.textKey.endsWith(".caseOne"));
const rowTwo = X_WING.steps.find(step => step.kind === "show" && step.textKey.endsWith(".rowTwo"));
if (caseOne === undefined || rowTwo === undefined) throw new Error("X-Wing has no caseOne or rowTwo step");

const start = (first: LessonStep) => {
    const step = ref<LessonStep>(first);
    const scope = effectScope();
    const beats = scope.run(() => useLessonBeats(step));
    if (beats === undefined) throw new Error("The scope did not run");
    return { step, beats, stop: () => { scope.stop(); } };
};

describe("useLessonBeats", () => {
    beforeEach(() => { vi.useFakeTimers(); });
    afterEach(() => {
        vi.useRealTimers();
        localStorage.clear();
    });

    it("should wait a beat between each and stay on the last", () => {
        const { beats, stop } = start(caseOne);

        expect(BEAT_MS).toBe(700);
        expect(beats.shown.value).toBe(0);
        vi.advanceTimersByTime(699);
        expect(beats.shown.value).toBe(0);
        vi.advanceTimersByTime(1);
        expect(beats.shown.value).toBe(1);
        vi.advanceTimersByTime(700);
        expect(beats.shown.value).toBe(2);
        vi.advanceTimersByTime(3600);
        expect(beats.shown.value).toBe(2);
        stop();
    });

    it("should show every beat of a step without beats at once", () => {
        const { beats, stop } = start(rowTwo);

        expect(beats.shown.value).toBe(0);
        expect(beats.count.value).toBe(0);
        expect(beats.playing.value).toBe(false);
        stop();
    });

    it("should have no beats on a practice step", () => {
        const practice = X_WING.steps.find(step => step.kind !== "show" && step.kind !== "done");
        if (practice === undefined) throw new Error("X-Wing has no practice step");
        const { beats, stop } = start(practice);

        expect(beats.count.value).toBe(0);
        expect(beats.playing.value).toBe(false);
        stop();
    });

    it("should add no beat while another step is shown, and play again from the start on coming back", async () => {
        const { step, beats, stop } = start(caseOne);
        vi.advanceTimersByTime(700);

        step.value = rowTwo;
        await nextTick();
        vi.advanceTimersByTime(5000);
        expect(beats.shown.value).toBe(0);

        step.value = caseOne;
        await nextTick();
        expect(beats.shown.value).toBe(0);
        vi.advanceTimersByTime(700);
        expect(beats.shown.value).toBe(1);
        stop();
    });

    it("should go back to the base marks on replay and play every beat again", () => {
        const { beats, stop } = start(caseOne);
        vi.advanceTimersByTime(1400);
        expect(beats.playing.value).toBe(false);

        beats.replay();
        expect(beats.shown.value).toBe(0);
        expect(beats.playing.value).toBe(true);
        vi.advanceTimersByTime(700);
        expect(beats.shown.value).toBe(1);
        vi.advanceTimersByTime(700);
        expect(beats.shown.value).toBe(2);
        stop();
    });

    it("should start over when replayed halfway", () => {
        const { beats, stop } = start(caseOne);
        vi.advanceTimersByTime(700);

        beats.replay();
        vi.advanceTimersByTime(699);
        expect(beats.shown.value).toBe(0);
        vi.advanceTimersByTime(1);
        expect(beats.shown.value).toBe(1);
        stop();
    });

    it("should keep the same order and times with motion effects off", () => {
        useSettingsStore().setMotionEffects(false);
        const { beats, stop } = start(caseOne);

        expect(beats.shown.value).toBe(0);
        vi.advanceTimersByTime(700);
        expect(beats.shown.value).toBe(1);
        vi.advanceTimersByTime(700);
        expect(beats.shown.value).toBe(2);
        stop();
    });

    it("should stop its timer when its scope ends", () => {
        const { beats, stop } = start(caseOne);

        stop();
        vi.advanceTimersByTime(1400);
        expect(beats.shown.value).toBe(0);
    });
});

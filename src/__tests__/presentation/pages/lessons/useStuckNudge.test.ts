import { effectScope, nextTick } from "vue";
import { FILLING_IN, HIDDEN_SINGLE } from "@/domain/lessons/content/basicsAndEasy";
import type { Lesson } from "@/domain/lessons/Lesson";
import { useLessonSession } from "@/presentation/pages/lessons/useLessonSession";
import { STUCK_IDLE_MS, useStuckNudge } from "@/presentation/pages/lessons/useStuckNudge";

// The lesson's first practice with hints: find box 2's 3 (lighting a 3 before it shows where to tap, with no hint)
const firstPractice = HIDDEN_SINGLE.steps.findIndex(step => step.kind === "place");

const start = (lesson: Lesson = HIDDEN_SINGLE) => {
    const scope = effectScope();
    const result = scope.run(() => {
        const session = useLessonSession(lesson);
        // Lighting a 3 comes first, and has to be done to go on
        const light = lesson.steps.findIndex(step => step.kind === "light");
        const lightStep = lesson.steps[light];
        session.goTo(light);
        if (lightStep.kind === "light") session.tapCell(lightStep.answer.row, lightStep.answer.column);
        session.goTo(firstPractice);
        return { session, nudged: useStuckNudge(session) };
    });
    if (result === undefined) throw new Error("The scope did not run");
    return { ...result, stop: () => { scope.stop(); } };
};

// An empty cell outside box 2, so this brings a correcting message
const tapEmpty = (session: ReturnType<typeof useLessonSession>) => { session.tapCell(0, 0); };

describe("useStuckNudge", () => {
    beforeEach(() => { vi.useFakeTimers(); });
    afterEach(() => { vi.useRealTimers(); });

    it("should nudge after three wrong answers in a row", async () => {
        const { session, nudged, stop } = start();
        tapEmpty(session);
        tapEmpty(session);
        await nextTick();
        expect(nudged.value).toBe(false);

        tapEmpty(session);
        await nextTick();
        expect(nudged.value).toBe(true);
        stop();
    });

    it("should nudge after ten seconds without an action, and not before", async () => {
        const { nudged, stop } = start();
        await nextTick();

        vi.advanceTimersByTime(STUCK_IDLE_MS - 1);
        expect(nudged.value).toBe(false);
        vi.advanceTimersByTime(1);
        expect(nudged.value).toBe(true);
        stop();
    });

    it("should count the ten seconds again after any action", async () => {
        const { session, nudged, stop } = start();
        await nextTick();
        vi.advanceTimersByTime(STUCK_IDLE_MS - 1000);

        tapEmpty(session);
        await nextTick();
        vi.advanceTimersByTime(1000);
        expect(nudged.value).toBe(false);
        stop();
    });

    it("should count the ten seconds again after a key that changes nothing", async () => {
        const { session, nudged, stop } = start();
        // A digit means nothing on a step that places a digit by tapping; the first keeps the step's state from then on
        session.pressDigit(5);
        await nextTick();
        vi.advanceTimersByTime(STUCK_IDLE_MS - 1000);

        session.pressDigit(5);
        await nextTick();
        vi.advanceTimersByTime(1000);
        expect(nudged.value).toBe(false);
        stop();
    });

    it("should end the nudge when the player asks for a hint", async () => {
        const { session, nudged, stop } = start();
        await nextTick();
        vi.advanceTimersByTime(STUCK_IDLE_MS);
        expect(nudged.value).toBe(true);

        session.requestHint();
        await nextTick();
        expect(nudged.value).toBe(false);
        stop();
    });

    it("should count wrong answers again after the player leaves the step and comes back", async () => {
        const { session, nudged, stop } = start();
        tapEmpty(session);
        tapEmpty(session);
        tapEmpty(session);

        session.previous();
        session.next();
        await nextTick();
        expect(nudged.value).toBe(false);

        tapEmpty(session);
        await nextTick();
        expect(nudged.value).toBe(false);
        stop();
    });

    it("should end the nudge once the step is solved", async () => {
        const { session, nudged, stop } = start();
        const step = HIDDEN_SINGLE.steps[firstPractice];
        tapEmpty(session);
        tapEmpty(session);
        tapEmpty(session);
        await nextTick();
        expect(nudged.value).toBe(true);

        if (step.kind === "place") session.tapCell(step.answer.row, step.answer.column);
        await nextTick();
        vi.advanceTimersByTime(STUCK_IDLE_MS);

        expect(session.practice.value.solved).toBe(true);
        expect(nudged.value).toBe(false);
        stop();
    });

    it("should never nudge on an explanation step", async () => {
        const { session, nudged, stop } = start();
        session.goTo(0);
        await nextTick();
        vi.advanceTimersByTime(STUCK_IDLE_MS * 2);

        expect(nudged.value).toBe(false);
        stop();
    });

    it("should not nudge once every hint is used", async () => {
        const { session, nudged, stop } = start();
        const step = HIDDEN_SINGLE.steps[firstPractice];
        const hints = step.kind === "place" ? step.hints.length : 0;
        for (let level = 0; level < hints; level++) session.requestHint();
        tapEmpty(session);
        tapEmpty(session);
        tapEmpty(session);
        await nextTick();
        vi.advanceTimersByTime(STUCK_IDLE_MS);

        expect(session.practice.value.missesInARow).toBe(3);
        expect(nudged.value).toBe(false);
        stop();
    });

    it("should never nudge on a practice that offers no hint", async () => {
        const scope = effectScope();
        const nudged = scope.run(() => {
            const session = useLessonSession(FILLING_IN);
            session.goTo(FILLING_IN.steps.findIndex(step => step.kind === "fill"));
            return useStuckNudge(session);
        });
        await nextTick();
        vi.advanceTimersByTime(STUCK_IDLE_MS * 3);

        expect(nudged?.value).toBe(false);
        scope.stop();
    });
});

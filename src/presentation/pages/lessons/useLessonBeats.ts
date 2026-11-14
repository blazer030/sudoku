import { computed, ref, watch, type ComputedRef, type Ref } from "vue";
import type { LessonStep } from "@/domain/lessons/Lesson";

export interface LessonBeats {
    /** The beat on the board, counted from 1; 0 on a step without beats. */
    current: Readonly<Ref<number>>;
    /** How many beats the step has; 0 for a step without them, which shows its full marks at once. */
    count: ComputedRef<number>;
    /** Whether the current beat was reached going forward, so its cells light up as they join. */
    forwards: Readonly<Ref<boolean>>;
    /** On to the next beat; false when there is none, so the step itself moves on. */
    forward: () => boolean;
    /** Back to the beat before; false at the first, so the step itself goes back. */
    back: () => boolean;
    /** Back to the first beat, played again. */
    replay: () => void;
    /** The step's last beat, as when it is come back to from the step after it. */
    showLast: () => void;
}

/**
 * Where a step stands among its beats. A step with beats is entered on its first; the player taps on from beat to
 * beat, at their own pace, and nothing moves on by itself. Going back shows a beat as it is, without lighting it up.
 */
export const useLessonBeats = (step: Readonly<Ref<LessonStep>>): LessonBeats => {
    const count = computed(() => (step.value.kind === "show" ? step.value.beats?.length ?? 0 : 0));
    const current = ref(0);
    const forwards = ref(true);

    const show = (beat: number, goingForward: boolean) => {
        current.value = beat;
        forwards.value = goingForward;
    };

    // Synchronous, so a step changed and then shown at its last beat ends on its last beat
    watch(step, () => { show(count.value > 0 ? 1 : 0, true); }, { immediate: true, flush: "sync" });

    return {
        current,
        count,
        forwards,
        forward: () => {
            if (current.value >= count.value) return false;
            show(current.value + 1, true);
            return true;
        },
        back: () => {
            if (current.value <= 1) return false;
            show(current.value - 1, false);
            return true;
        },
        replay: () => { if (count.value > 0) show(1, true); },
        showLast: () => { if (count.value > 0) show(count.value, false); },
    };
};

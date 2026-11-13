import { computed, onScopeDispose, ref, watch, type ComputedRef, type Ref } from "vue";
import type { LessonStep } from "@/domain/lessons/Lesson";

/** The time between two beats, the first one included: the owner's starting value, to be tuned on the test site. */
export const BEAT_MS = 700;

export interface LessonBeats {
    /** How many of the step's beats are on the board. */
    shown: Readonly<Ref<number>>;
    /** How many beats the step has; 0 for a step without them, which shows its full marks at once. */
    count: ComputedRef<number>;
    /** Whether a beat is still to come. */
    playing: ComputedRef<boolean>;
    /** Back to the base marks, then every beat again. */
    replay: () => void;
}

/**
 * Plays a step's beats once on entering it: its base marks first, then a beat every BEAT_MS until the full marks.
 * Leaving the step stops it; coming back plays it again. Motion effects off keeps the same order and times,
 * as the order is what ties the board to the text.
 */
export const useLessonBeats = (step: Readonly<Ref<LessonStep>>): LessonBeats => {
    const shown = ref(0);
    const count = computed(() => (step.value.kind === "show" ? step.value.beats?.length ?? 0 : 0));
    let timer: ReturnType<typeof setInterval> | null = null;

    const stop = () => {
        if (timer !== null) clearInterval(timer);
        timer = null;
    };

    const play = () => {
        stop();
        shown.value = 0;
        if (count.value === 0) return;
        timer = setInterval(() => {
            shown.value++;
            if (shown.value >= count.value) stop();
        }, BEAT_MS);
    };

    watch(step, play, { immediate: true });
    onScopeDispose(stop);

    return {
        shown,
        count,
        playing: computed(() => shown.value < count.value),
        replay: play,
    };
};

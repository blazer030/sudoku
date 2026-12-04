import { nextTick, onScopeDispose, ref, watch, type Ref, type WatchSource } from "vue";
import type { Box } from "@/presentation/pages/lessons/coachPlacement";

/**
 * Where the board stands on the lesson screen, its style's frame included, in px from the screen's top left: measured
 * while `active` holds, again whenever the screen changes size. Null until measured.
 */
export const useBoardPlace = (screen: Readonly<Ref<HTMLElement | null>>, active: WatchSource<boolean>) => {
    const place = ref<Box | null>(null);
    let measuring = false;

    const measure = () => {
        const root = screen.value;
        if (!measuring || root === null) return;
        const board = root.querySelector("[data-testid='board-frame']") ?? root.querySelector("[data-testid='lesson-board']");
        if (board === null) return;
        const rootRect = root.getBoundingClientRect();
        const rect = board.getBoundingClientRect();
        place.value = { left: rect.left - rootRect.left, top: rect.top - rootRect.top, width: rect.width, height: rect.height };
    };

    const resizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    watch(active, (isActive) => {
        measuring = isActive;
        if (isActive) void nextTick(measure);
    }, { immediate: true });
    watch(screen, (root, before) => {
        if (before !== null && before !== undefined) resizes?.unobserve(before);
        if (root !== null) resizes?.observe(root);
        void nextTick(measure);
    }, { immediate: true, flush: "post" });
    onScopeDispose(() => { resizes?.disconnect(); });

    return place;
};

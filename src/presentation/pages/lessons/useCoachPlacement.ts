import { nextTick, onScopeDispose, ref, watch, type Ref, type WatchSource } from "vue";
import type { CellReference, ChainLink } from "@/domain/solver/SolveStep";
import type { StepCellView } from "@/presentation/components/step-presentation/stepCellView";
import { coachWidth, markedWeights, placeCoach, type Box, type CoachPlacement } from "@/presentation/pages/lessons/coachPlacement";

interface CoachPlacementSources {
    /** The lesson screen: the bubble's layer covers it, outside the board and its clip. */
    screen: Readonly<Ref<HTMLElement | null>>;
    /** The bubble, to read its height once it has its width. */
    bubble: () => HTMLElement | null;
    target: Readonly<Ref<CellReference | null>>;
    cellViews: Readonly<Ref<readonly (readonly StepCellView[])[]>>;
    links: Readonly<Ref<readonly ChainLink[]>>;
    /** Anything else that moves or resizes the bubble: the language, the style. */
    alsoWatch: WatchSource[];
}

const relativeBox = (element: Element, to: DOMRect): Box => {
    const rect = element.getBoundingClientRect();
    return { left: rect.left - to.left, top: rect.top - to.top, width: rect.width, height: rect.height };
};

/**
 * Measures the board and places a lesson beat's bubble beside its cell: again on each beat, on a new language or
 * style, and whenever the screen or the bubble changes size (fonts loading, the window turning).
 */
export const useCoachPlacement = ({ screen, bubble, target, cellViews, links, alsoWatch }: CoachPlacementSources) => {
    const width = ref(0);
    const placement = ref<CoachPlacement | null>(null);

    // Each beat mounts a new bubble, so the one watched for its size follows the one on the board
    const resizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => { void measure(); });
    let watchedBubble: HTMLElement | null = null;
    const watchBubble = (element: HTMLElement) => {
        if (element === watchedBubble) return;
        if (watchedBubble !== null) resizes?.unobserve(watchedBubble);
        resizes?.observe(element);
        watchedBubble = element;
    };

    const measure = async () => {
        const root = screen.value;
        const cell = target.value;
        if (root === null || cell === null) {
            placement.value = null;
            return;
        }
        const rootRect = root.getBoundingClientRect();
        const first = root.querySelector("[data-testid='lesson-cell-0-0']");
        const last = root.querySelector("[data-testid='lesson-cell-8-8']");
        const board = root.querySelector("[data-testid='board-frame']") ?? root.querySelector("[data-testid='lesson-board']");
        if (first === null || last === null || board === null) return;
        const firstBox = relativeBox(first, rootRect);
        const lastBox = relativeBox(last, rootRect);
        const grid: Box = {
            left: firstBox.left,
            top: firstBox.top,
            width: lastBox.left + lastBox.width - firstBox.left,
            height: lastBox.top + lastBox.height - firstBox.top,
        };
        // Its width first, then its height at that width
        width.value = coachWidth(grid.width);
        await nextTick();
        const element = bubble();
        if (element === null) return;
        watchBubble(element);
        placement.value = placeCoach({
            viewportWidth: document.documentElement.clientWidth,
            containerLeft: rootRect.left,
            grid,
            board: relativeBox(board, rootRect),
            cell,
            size: { width: width.value, height: element.offsetHeight },
            marked: markedWeights(cellViews.value),
            links: links.value,
        });
    };

    watch([target, cellViews, ...alsoWatch], () => { void nextTick(measure); }, { immediate: true });

    watch(screen, (root, before) => {
        if (before !== null && before !== undefined) resizes?.unobserve(before);
        if (root !== null) resizes?.observe(root);
    }, { immediate: true, flush: "post" });
    onScopeDispose(() => { resizes?.disconnect(); });

    return { width, placement };
};

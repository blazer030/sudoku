import { nextTick, onScopeDispose, ref, watch, type Ref, type WatchSource } from "vue";
import type { CellReference, ChainLink } from "@/domain/solver/SolveStep";
import type { StepCellView } from "@/presentation/components/step-presentation/stepCellView";
import { coachWidth, markedWeights, placeCoach, placeCoachByControl, placeCoachByFrame, type Box, type CoachPlacement } from "@/presentation/pages/lessons/coachPlacement";

/**
 * What a beat's bubble points at: a cell of the board, the frame round the toggles of a beat told on the Settings
 * screen, or the frame round a control under the board.
 */
export type CoachTarget = { kind: "cell"; cell: CellReference } | { kind: "settingsFrame" } | { kind: "control" };

interface CoachPlacementSources {
    /** The lesson screen: the bubble's layer covers it, outside the board and its clip. */
    screen: Readonly<Ref<HTMLElement | null>>;
    /** The bubble, to read its height once it has its width. */
    bubble: () => HTMLElement | null;
    target: Readonly<Ref<CoachTarget | null>>;
    cellViews: Readonly<Ref<readonly (readonly StepCellView[])[]>>;
    links: Readonly<Ref<readonly ChainLink[]>>;
    /** Anything else that moves or resizes the bubble: the language, the style. */
    alsoWatch: WatchSource[];
}

const relativeBox = (element: Element, to: DOMRect): Box => {
    const rect = element.getBoundingClientRect();
    return { left: rect.left - to.left, top: rect.top - to.top, width: rect.width, height: rect.height };
};

const FRAMED_WEIGHT = 1;
const OTHER_TOGGLE_WEIGHT = 0.25;
// The room kept between a bubble below the Settings group and the panel
const PANEL_MARGIN = 8;

/**
 * Measures the board, or the Settings group shown in its place, and places a lesson beat's bubble beside its cell or
 * its frame: again on each beat, on a new language or style, and whenever the screen or the bubble changes size (fonts
 * loading, the window turning).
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

    // Its width first, then its height at that width
    const sizeBubble = async (gridWidth: number): Promise<{ width: number; height: number } | null> => {
        width.value = coachWidth(gridWidth);
        await nextTick();
        const element = bubble();
        if (element === null) return null;
        watchBubble(element);
        return { width: width.value, height: element.offsetHeight };
    };

    // Beside the frame, between the group's top and the panel's, or the group's bottom when the panel comes higher
    const measureFrame = async (root: HTMLElement, rootRect: DOMRect) => {
        const scene = root.querySelector("[data-testid='lesson-settings-scene']");
        const frame = root.querySelector("[data-testid='lesson-settings-frame']");
        if (scene === null || frame === null) return;
        const sceneBox = relativeBox(scene, rootRect);
        const panel = root.querySelector("[data-testid='lesson-panel']");
        const bottom = Math.max(sceneBox.top + sceneBox.height, panel === null ? 0 : relativeBox(panel, rootRect).top - PANEL_MARGIN);
        const size = await sizeBubble(sceneBox.width);
        if (size === null) return;
        placement.value = placeCoachByFrame({
            viewportWidth: document.documentElement.clientWidth,
            containerLeft: rootRect.left,
            scene: sceneBox,
            frame: relativeBox(frame, rootRect),
            bounds: { ...sceneBox, height: bottom - sceneBox.top },
            size,
            toggles: [...scene.querySelectorAll("[data-toggle]")].map(toggle => ({
                box: relativeBox(toggle, rootRect),
                weight: toggle.hasAttribute("data-framed") ? FRAMED_WEIGHT : OTHER_TOGGLE_WEIGHT,
            })),
        });
    };

    // Above the frame round the control, or the hint menu shown over it, as wide as a bubble on the board
    const measureControl = async (root: HTMLElement, rootRect: DOMRect) => {
        const frame = root.querySelector("[data-testid='lesson-control-frame']");
        const menu = root.querySelector("[data-testid='lesson-hint-menu']");
        const first = root.querySelector("[data-testid='lesson-cell-0-0']");
        const last = root.querySelector("[data-testid='lesson-cell-8-8']");
        if (frame === null || first === null || last === null) return;
        const size = await sizeBubble(last.getBoundingClientRect().right - first.getBoundingClientRect().left);
        if (size === null) return;
        placement.value = placeCoachByControl({
            viewportWidth: document.documentElement.clientWidth,
            containerLeft: rootRect.left,
            control: relativeBox(frame, rootRect),
            ...(menu === null ? {} : { standOn: relativeBox(menu, rootRect) }),
            size,
        });
    };

    const measure = async () => {
        const root = screen.value;
        const aim = target.value;
        if (root === null || aim === null) {
            placement.value = null;
            return;
        }
        const rootRect = root.getBoundingClientRect();
        if (aim.kind === "settingsFrame") {
            await measureFrame(root, rootRect);
            return;
        }
        if (aim.kind === "control") {
            await measureControl(root, rootRect);
            return;
        }
        const cell = aim.cell;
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
        const size = await sizeBubble(grid.width);
        if (size === null) return;
        placement.value = placeCoach({
            viewportWidth: document.documentElement.clientWidth,
            containerLeft: rootRect.left,
            grid,
            board: relativeBox(board, rootRect),
            cell,
            size,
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

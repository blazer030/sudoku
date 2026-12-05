import { nextTick, onScopeDispose, ref, watch, type Ref, type WatchSource } from "vue";
import type { ChainLink } from "@/domain/solver/SolveStep";
import type { StepCellView } from "@/presentation/components/step-presentation/stepCellView";
import type { LessonControlId } from "@/domain/lessons/Lesson";
import type { CellReference } from "@/domain/solver/SolveStep";
import { coachWidth, dockCoach, markedWeights, placeCoach, placeCoachByControl, placeCoachByFrame, placeCoachOnBoard, type Box, type CoachPlacement } from "@/presentation/pages/lessons/coachPlacement";
import type { CoachTarget } from "@/presentation/pages/lessons/coachTarget";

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

// The bar under the board, or while it is still the panel, the panel
const barOf = (root: HTMLElement): Element | null =>
    root.querySelector("[data-testid='lesson-bar']") ?? root.querySelector("[data-testid='lesson-panel']");

// The board's grid of cells, from its first cell to its last
const gridBox = (root: HTMLElement, rootRect: DOMRect): Box | null => {
    const first = root.querySelector("[data-testid='lesson-cell-0-0']");
    const last = root.querySelector("[data-testid='lesson-cell-8-8']");
    if (first === null || last === null) return null;
    const firstBox = relativeBox(first, rootRect);
    const lastBox = relativeBox(last, rootRect);
    return { left: firstBox.left, top: firstBox.top, width: lastBox.left + lastBox.width - firstBox.left, height: lastBox.top + lastBox.height - firstBox.top };
};

const CONTROL_BUTTONS: Record<LessonControlId, string> = { undo: "undo-button", notes: "note-button", hint: "hint-button" };
// The room a bubble pointing at the board keeps above the bar, and above the controls row where it is shown
const BAR_MARGIN = 12;
const CONTROLS_MARGIN = 8;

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
    const dock = ref<{ left: number; top: number; width: number } | null>(null);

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
        dock.value = null;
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

    // Docked above the bar, as wide as the bar, its height read at that width
    const measureDock = async (root: HTMLElement, rootRect: DOMRect) => {
        const bar = barOf(root);
        if (bar === null) return;
        const barBox = relativeBox(bar, rootRect);
        placement.value = null;
        dock.value = { left: barBox.left, top: barBox.top, width: barBox.width };
        await nextTick();
        const element = bubble();
        if (element === null) return;
        watchBubble(element);
        dock.value = dockCoach(barBox, element.offsetHeight);
    };

    // Pointing at a cell, clear of what the step asks to look at and of the digit pad, between the header and the bar
    // (or the controls row where it is shown); docked where it fits neither below nor above
    const measureCells = async (root: HTMLElement, rootRect: DOMRect, point: CellReference, avoid: readonly CellReference[]) => {
        const grid = gridBox(root, rootRect);
        const headerElement = root.querySelector("[data-testid='lesson-header']");
        const controls = root.querySelector("[data-testid='lesson-controls']");
        const bar = barOf(root);
        if (grid === null || headerElement === null || bar === null) return;
        const size = await sizeBubble(grid.width);
        if (size === null) return;
        const cellWidth = grid.width / 9;
        const cellHeight = grid.height / 9;
        const cellBox = ({ row, column }: CellReference): Box => ({ left: grid.left + column * cellWidth, top: grid.top + row * cellHeight, width: cellWidth, height: cellHeight });
        const pad = root.querySelector("[data-testid='floating-digit-pad']");
        const floor = controls === null
            ? { floor: relativeBox(bar, rootRect).top, floorMargin: BAR_MARGIN }
            : { floor: relativeBox(controls, rootRect).top, floorMargin: CONTROLS_MARGIN };
        const header = relativeBox(headerElement, rootRect);
        const placed = placeCoachOnBoard({
            viewportWidth: document.documentElement.clientWidth,
            containerLeft: rootRect.left,
            target: cellBox(point),
            avoid: [...avoid.map(cellBox), ...(pad === null ? [] : [relativeBox(pad, rootRect)])],
            size,
            ceiling: header.top + header.height,
            ...floor,
        });
        if (placed === "docked") await measureDock(root, rootRect);
        else placement.value = placed;
    };

    // Above the frame round the control, or the control itself where the step frames nothing, or the hint menu shown
    // over it, as wide as a bubble on the board
    const measureControl = async (root: HTMLElement, rootRect: DOMRect, control: LessonControlId) => {
        const frame = root.querySelector("[data-testid='lesson-control-frame']")
            ?? root.querySelector(`[data-testid='${CONTROL_BUTTONS[control]}'] [data-testid='control-tile']`);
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
            dock.value = null;
            return;
        }
        const rootRect = root.getBoundingClientRect();
        if (aim.kind === "settingsFrame") {
            await measureFrame(root, rootRect);
            return;
        }
        if (aim.kind === "control") {
            await measureControl(root, rootRect, aim.control);
            return;
        }
        if (aim.kind === "docked") {
            await measureDock(root, rootRect);
            return;
        }
        if (aim.kind === "cells") {
            await measureCells(root, rootRect, aim.point, aim.avoid);
            return;
        }
        const cell = aim.cell;
        const grid = gridBox(root, rootRect);
        const board = root.querySelector("[data-testid='board-frame']") ?? root.querySelector("[data-testid='lesson-board']");
        if (grid === null || board === null) return;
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

    return { width, placement, dock };
};

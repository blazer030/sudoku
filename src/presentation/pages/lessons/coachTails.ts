import { computed, type ComputedRef } from "vue";
import type { StyleId } from "@/theme/themeIds";
import { useSettingsStore } from "@/stores/settingsStore";

/**
 * A lesson bubble's tail, drawn so it and the bubble's border make one outline: its fill hides the border where it
 * joins, its lines carry the border on to the tip and back. `smooth` is a plain point; `steps` pixel's staircase of
 * `border`-sized squares; `double` blueprint's point with its inner line joined too. `border` is the bubble's border
 * width, `width` and `height` the point's (design D's values, docs/style-research/generator/stepcoach.py).
 */
export interface CoachTail {
    shape: "smooth" | "steps" | "double";
    border: number;
    width: number;
    height: number;
}

export const COACH_TAILS: Record<StyleId, CoachTail> = {
    minimal: { shape: "smooth", border: 1.5, width: 16, height: 9 },
    tactile: { shape: "smooth", border: 2, width: 16, height: 9 },
    paper: { shape: "smooth", border: 1.5, width: 16, height: 10 },
    pixel: { shape: "steps", border: 4, width: 12, height: 8 },
    cyber: { shape: "smooth", border: 1.5, width: 16, height: 9 },
    ink: { shape: "smooth", border: 1, width: 16, height: 9 },
    chalkboard: { shape: "smooth", border: 2, width: 16, height: 10 },
    blueprint: { shape: "double", border: 1, width: 18, height: 10 },
    aurora: { shape: "smooth", border: 1.5, width: 16, height: 9 },
};

export const useCoachTail = (): ComputedRef<CoachTail> => {
    const settings = useSettingsStore();
    return computed(() => COACH_TAILS[settings.style]);
};

/** A drawn tail: its box, the paths in the bubble's fill and the lines in its border (and blueprint's inner) colour. */
export interface TailDrawing {
    width: number;
    height: number;
    /** How far it reaches out past the bubble's padding edge. */
    rise: number;
    /** Half its width: its tip's place in it. */
    half: number;
    fill: string;
    line: string;
    innerLine: string | null;
    /** pixel's squares, in place of the paths: [x, y] in border units, filled or inked. */
    squares: { x: number; y: number; ink: boolean }[];
}

/** Draws a tail pointing up, its bottom edge on the bubble's padding edge; pointing down, it is flipped. */
export const drawTail = ({ shape, border, width, height }: CoachTail): TailDrawing => {
    if (shape === "steps") {
        // Three squares wide, two above the border: the border opens one square wide under the tip
        const ink = [[1, 0], [0, 1], [2, 1], [0, 2], [2, 2]];
        const paper = [[1, 1], [1, 2]];
        return {
            width: 3 * border,
            height: 3 * border,
            rise: 2 * border + border,
            half: (3 * border) / 2,
            fill: "",
            line: "",
            innerLine: null,
            squares: [...paper.map(([x, y]) => ({ x, y, ink: false })), ...ink.map(([x, y]) => ({ x, y, ink: true }))],
        };
    }
    const centre = height + border / 2;
    const half = width / 2;
    const line = `M${border / 2},${centre} L${half},${border / 2} L${width - border / 2},${centre}`;
    if (shape === "double") {
        const innerCentre = height + border + 4;
        const run = half - border / 2;
        const cosine = run / Math.hypot(run, height);
        const innerApex = border / 2 + (innerCentre - centre) / cosine;
        const reach = ((innerCentre - innerApex) * run) / height;
        return {
            width,
            height: height + border + 6,
            rise: height + border,
            half,
            fill: `M${border / 2},${height + border + 0.7} L${border / 2},${centre} L${half},${border / 2} L${width - border / 2},${centre} `
                + `L${width - border / 2},${height + border + 0.7} L${half + reach},${innerCentre + 0.9} L${half - reach},${innerCentre + 0.9} Z`,
            line,
            innerLine: `M${half - reach},${innerCentre} L${half},${innerApex} L${half + reach},${innerCentre}`,
            squares: [],
        };
    }
    return {
        width,
        height: height + border + 1,
        rise: height + border,
        half,
        fill: `M${border / 2},${height + border + 1} L${border / 2},${centre} L${half},${border / 2} L${width - border / 2},${centre} L${width - border / 2},${height + border + 1} Z`,
        line,
        innerLine: null,
        squares: [],
    };
};

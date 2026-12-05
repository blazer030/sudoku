import { readFileSync } from "fs";
import postcss from "postcss";
import { STYLE_IDS, type StyleId } from "@/theme/themeIds";

// Press feedback every style must give the v-press states and the segmented indicator
const PRESS = ["[data-pressed]", "[data-press-motion][data-pressed]", "[data-press-bounce]", ".segmented-indicator-motion"] as const;

// Each fragment must occur in some selector of that style's sheet
const REQUIRED_SELECTORS: Record<StyleId, readonly string[]> = {
    minimal: [
        "[data-step-joining]",
        '[data-skin~="step-frame"][data-frame-joining]',
        '[data-skin~="coach"]',
        '[data-skin~="lesson-bar"]',
        '[data-skin~="lesson-progress"]',
        '[data-skin~="lesson-back"]',
        '[data-skin~="lesson-hint"][data-nudge]',
        '[data-skin~="lesson-hide"][aria-pressed="true"]',
        '[data-skin~="floating-pad"]',
        ...PRESS,
        "[data-group]",
        '[data-celebration="playing"]',
        '[data-celebration="still"]',
        '[data-skin~="trophy"]',
        '[data-skin~="celebration"]:not([data-still])',
        ".minimal-loader-square",
    ],
    tactile: [
        "[data-step-joining]",
        '[data-skin~="step-frame"][data-frame-joining]',
        '[data-skin~="coach"]',
        '[data-skin~="lesson-bar"]',
        '[data-skin~="lesson-progress"]',
        '[data-skin~="lesson-back"]',
        '[data-skin~="lesson-hint"][data-nudge]',
        '[data-skin~="lesson-hide"][aria-pressed="true"]',
        '[data-skin~="lesson-mark"]',
        '[data-skin~="cell-cross"]',
        '[data-skin~="floating-pad"]',
        ...PRESS,
        '[data-skin~="key"]',
        '[data-skin~="button"]',
        '[data-skin~="tile"][aria-pressed="true"]',
        '[data-skin~="board"]',
        "[data-value-kind]",
        ".value-arrive",
        '[data-skin~="title-glyph"]',
        '[data-skin~="segmented-indicator"]',
        "[data-group]",
        '[data-celebration="playing"]',
        '[data-celebration="still"]',
        '[data-skin~="trophy"]',
        '[data-skin~="celebration"]:not([data-still])',
        ".tactile-loader-tile",
    ],
    paper: [
        "[data-step-joining]",
        '[data-skin~="step-frame"][data-frame-joining]',
        '[data-skin~="coach"]',
        '[data-skin~="lesson-bar"]',
        '[data-skin~="lesson-progress"]',
        '[data-skin~="lesson-back"]',
        '[data-skin~="lesson-hint"][data-nudge]',
        '[data-skin~="lesson-hide"][aria-pressed="true"]',
        '[data-skin~="lesson-mark"]',
        '[data-skin~="cell-cross"]',
        '[data-skin~="floating-pad"]',
        ...PRESS,
        '[data-skin~="page-ruled"]',
        '[data-skin~="page"]',
        '[data-skin~="page-header"]',
        '[data-variant="selected"]::after',
        '[data-note-highlight]::after',
        '[data-variant="answer"]:has([data-note-highlight])::after',
        '[data-skin~="board"]',
        '[data-skin~="board"] [data-variant="clue"]',
        ".value-arrive",
        ".paper-digit-stroke",
        ".value-leave::before",
        '[data-skin~="check"]',
        '[data-skin~="continue"]',
        '[data-skin~="new-game"]',
        "[data-group]",
        '[data-celebration="playing"]',
        '[data-celebration="still"]',
        '[data-skin~="complete-title"]',
        '[data-skin~="celebration"]:not([data-still])',
        ".paper-loader-line",
        ".paper-group-stroke",
        ".paper-stamp",
    ],
    pixel: [
        "[data-step-joining]",
        '[data-skin~="step-frame"][data-frame-joining]',
        '[data-skin~="coach"]',
        '[data-skin~="lesson-bar"]',
        '[data-skin~="lesson-progress"]',
        '[data-skin~="lesson-back"]',
        '[data-skin~="lesson-hint"][data-nudge]',
        '[data-skin~="lesson-hide"][aria-pressed="true"]',
        '[data-skin~="lesson-mark"]',
        '[data-skin~="cell-cross"]',
        '[data-skin~="floating-pad"]',
        ...PRESS,
        "[data-group]",
        '[data-celebration="playing"]',
        '[data-skin~="trophy"]',
        '[data-skin~="celebration"]:not([data-still])',
        ".pixel-loader-square",
        ".pixel-group-spark",
        ".pixel-stage-letter",
    ],
    cyber: [
        "[data-step-joining]",
        '[data-skin~="step-frame"][data-frame-joining]',
        '[data-skin~="coach"]',
        '[data-skin~="lesson-bar"]',
        '[data-skin~="lesson-progress"]',
        '[data-skin~="lesson-back"]',
        '[data-skin~="lesson-hint"][data-nudge]',
        '[data-skin~="lesson-hide"][aria-pressed="true"]',
        '[data-skin~="lesson-mark"]',
        '[data-skin~="cell-cross"]',
        '[data-skin~="floating-pad"]',
        '[data-floating-pad-past]',
        ...PRESS,
        "[data-group]",
        '[data-celebration="playing"]',
        '[data-skin~="trophy"]',
        '[data-skin~="complete-title"]',
        '[data-skin~="celebration"]:not([data-still])',
        ".cyber-loader-square",
        ".cyber-group-frame",
        ".cyber-mission",
    ],
    ink: [
        "[data-step-joining]",
        '[data-skin~="step-frame"][data-frame-joining]',
        '[data-skin~="coach"]',
        '[data-skin~="lesson-bar"]',
        '[data-skin~="lesson-progress"]',
        '[data-skin~="lesson-back"]',
        '[data-skin~="lesson-hint"][data-nudge]',
        '[data-skin~="lesson-hide"][aria-pressed="true"]',
        '[data-skin~="lesson-mark"]',
        '[data-skin~="cell-cross"]',
        '[data-skin~="floating-pad"]',
        ...PRESS,
        ".ink-loader-stroke",
        ".ink-loader-seal",
        "[data-group]",
        ".ink-group-brush",
        '[data-celebration="playing"]',
        '[data-board-canvas~="celebration"]',
        ".ink-canvas",
        '[data-skin~="trophy"]',
        '[data-skin~="complete-title"]',
        '[data-skin~="celebration"]:not([data-still])',
        ".ink-seal-stamp",
        '[data-skin~="hero-title"]',
        '[data-skin~="hero-seal"]',
        '[data-skin~="hero-vertical"]',
    ],
    chalkboard: [
        "[data-step-joining]",
        '[data-skin~="step-frame"][data-frame-joining]',
        '[data-skin~="coach"]',
        '[data-skin~="lesson-bar"]',
        '[data-skin~="lesson-progress"]',
        '[data-skin~="lesson-back"]',
        '[data-skin~="lesson-hint"][data-nudge]',
        '[data-skin~="lesson-hide"][aria-pressed="true"]',
        '[data-skin~="lesson-mark"]',
        '[data-skin~="cell-cross"]',
        '[data-skin~="floating-pad"]',
        ...PRESS,
        '[data-skin~="board"]',
        '[data-skin~="board-grid"]::after',
        "[data-selected]::after",
        '[data-variant="answer"]::after',
        "[data-value-kind]",
        "[data-note-highlight]",
        "body::before",
        '[data-skin~="page-ruled"]',
        '[data-skin~="page"]',
        '[data-skin~="page-header"]',
        '[data-skin~="hero-headline"]::after',
        '[data-skin~="title"]::after',
        '[data-skin~="continue"]',
        '[data-skin~="new-game"]',
        '[data-skin~="key"][aria-pressed="true"]',
        '[data-skin~="tile"][aria-pressed="true"]',
        '[data-skin~="segmented-indicator"]',
        ".value-arrive",
        ".chalkboard-digit-stroke",
        ".chalkboard-digit-dust",
        ".chalkboard-loader-stroke",
        ".chalkboard-loader-duster",
        "[data-group]",
        ".chalkboard-group-line",
        '[data-celebration="playing"]',
        '[data-skin~="complete-title"]',
        '[data-skin~="celebration"]:not([data-still])',
        ".chalkboard-cheer-text",
        ".chalkboard-doodle",
    ],
    // The press hooks, the shared pieces and the board for now; the moments add theirs
    blueprint: [
        "[data-step-joining]",
        '[data-skin~="step-frame"][data-frame-joining]',
        '[data-skin~="coach"]',
        '[data-skin~="lesson-bar"]',
        '[data-skin~="lesson-progress"]',
        '[data-skin~="lesson-back"]',
        '[data-skin~="lesson-hint"][data-nudge]',
        '[data-skin~="lesson-hide"][aria-pressed="true"]',
        '[data-skin~="lesson-mark"]',
        '[data-skin~="cell-cross"]',
        '[data-skin~="floating-pad"]',
        ...PRESS,
        '[data-skin~="board"]',
        '[data-skin~="board-grid"]::after',
        "[data-selected]::after",
        "[data-value-kind]",
        "[data-note-highlight]",
        ".value-leave::before",
        "[data-arriving]::before",
        "> .value-arrive",
        ".blueprint-loader-plot",
        ".blueprint-loader-pen",
        "[data-group]",
        ".blueprint-group-dimension",
        '[data-celebration="playing"]',
        '[data-skin~="celebration"]:not([data-still])',
        '[data-skin~="trophy"]',
        ".blueprint-frame-lock",
        "body::before",
        '[data-skin~="card"]',
        '[data-skin~="pill"]',
        '[data-skin~="toast"]',
    ],
    // The press hooks and the drifting lights for now; the board, the moments and the pages add theirs
    aurora: [
        "[data-step-joining]",
        '[data-skin~="step-frame"][data-frame-joining]',
        '[data-skin~="coach"]',
        '[data-skin~="lesson-bar"]',
        '[data-skin~="lesson-progress"]',
        '[data-skin~="lesson-back"]',
        '[data-skin~="lesson-hint"][data-nudge]',
        '[data-skin~="lesson-hide"][aria-pressed="true"]',
        '[data-skin~="lesson-mark"]',
        '[data-skin~="cell-cross"]',
        '[data-skin~="floating-pad"]',
        ...PRESS,
        "body::before",
        "body::after",
        ".app-safe-area::before",
        '[data-skin~="card"]',
        '[data-skin~="pill"]',
        '[data-skin~="toast"]',
        '[data-skin~="dialog-scrim"]',
        '[data-skin~="board"]',
        "[data-box-corner",
        "[data-selected]",
        "[data-value-kind]",
        "[data-note-highlight]",
        "[data-arriving]::before",
        "> .value-arrive",
        ".value-leave::before",
        ".aurora-loader-halo",
        ".aurora-loader-dot",
        "[data-group]",
        ".aurora-group-ribbon",
        ".aurora-group-ring",
        '[data-celebration="playing"]',
        '[data-skin~="celebration"]:not([data-still])',
        '[data-skin~="trophy"]',
        ".aurora-celebration-ring",
    ],
};

const selectorsOf = (style: StyleId): string[] => {
    const selectors: string[] = [];
    postcss.parse(readFileSync(`src/style/styles/${style}/skin.css`, "utf8")).walkRules((rule) => {
        selectors.push(...rule.selectors);
    });
    return selectors;
};

// A step's lines lie over the cells (only the digits rise above them), so a cell joining a beat may not lift itself
const joiningCellLayers = (style: StyleId): string[] => {
    const hits: string[] = [];
    postcss.parse(readFileSync(`src/style/styles/${style}/skin.css`, "utf8")).walkRules((rule) => {
        const onTheCell = rule.selectors.filter(selector => /\[data-step-joining\](:not\([^)]*\))?$/.test(selector.trim()));
        if (onTheCell.length === 0) return;
        rule.walkDecls("z-index", (declaration) => { hits.push(`${onTheCell.join(", ")} → z-index: ${declaration.value}`); });
    });
    return hits;
};

const milliseconds = (time: string): number => (time.endsWith("ms") ? Number(time.slice(0, -2)) : Number(time.slice(0, -1)) * 1000);

// A beat's effect, and the frame it holds back, must end within 700ms, so even a quick tap on to the next beat sees it
// through
const STEP_JOIN_MAX_MS = 700;

// Every light-up animation of a beat (a joining cell's, named <style>-step-join-…, and a frame's, <style>-step-frame-…)
// and every frame held back for one, with how long each takes to end
const BEAT_LIGHT_UPS = [
    { hook: "[data-step-joining]", name: "-step-join-" },
    { hook: "[data-frame-joining]", name: "-step-frame-" },
];
const stepJoinTimings = (style: StyleId): { where: string; ms: number }[] => {
    const timings: { where: string; ms: number }[] = [];
    postcss.parse(readFileSync(`src/style/styles/${style}/skin.css`, "utf8")).walkDecls((declaration) => {
        const rule = declaration.parent;
        if (rule?.type !== "rule" || !("selector" in rule)) return;
        const lightUp = BEAT_LIGHT_UPS.find(({ hook }) => rule.selector.includes(hook));
        if (lightUp === undefined) return;
        if (declaration.prop === "animation") {
            for (const item of declaration.value.split(/,(?![^(]*\))/).filter(part => part.includes(lightUp.name))) {
                const times = item.match(/[\d.]+m?s\b/g) ?? [];
                timings.push({ where: `${rule.selector} → ${item.trim()}`, ms: times.slice(0, 2).reduce((sum, time) => sum + milliseconds(time), 0) });
            }
        }
        if (declaration.prop === "transition-delay") {
            for (const time of declaration.value.split(",")) timings.push({ where: `${rule.selector} → transition-delay`, ms: milliseconds(time.trim()) });
        }
    });
    return timings;
};

describe("style coverage", () => {
    it.each(STYLE_IDS)("%s.css styles every surface its style changes", (style) => {
        const selectors = selectorsOf(style);
        const missing = REQUIRED_SELECTORS[style].filter(fragment => !selectors.some(selector => selector.includes(fragment)));

        expect(missing).toEqual([]);
    });

    it.each(STYLE_IDS)("%s.css keeps a cell joining a lesson beat under the step's lines", (style) => {
        expect(joiningCellLayers(style)).toEqual([]);
    });

    it("should not lift tactile's pressed cell over the lines it joins", () => {
        // X-Wing's caseOne in tactile: row 7, column 7's links stopped at its edge after the last beat
        const pressed = new Map<string, string>();
        postcss.parse(readFileSync("src/style/styles/tactile/skin.css", "utf8")).walkRules('[data-style="tactile"] [data-skin~="board"] [data-step-joining]', (rule) => {
            rule.walkDecls((declaration) => { pressed.set(declaration.prop, declaration.value); });
        });

        expect(pressed.get("animation")).toContain("tactile-step-join-press");
        expect(pressed.get("z-index")).toBeUndefined();
    });

    it.each(STYLE_IDS)("%s.css ends a lesson beat's light-up within 700ms", (style) => {
        const timings = stepJoinTimings(style);

        expect(timings.length).toBeGreaterThan(0);
        expect(timings.some(({ where }) => where.includes("-step-frame-")), "a frame's light-up").toBe(true);
        expect(timings.filter(({ ms }) => ms > STEP_JOIN_MAX_MS)).toEqual([]);
    });
});

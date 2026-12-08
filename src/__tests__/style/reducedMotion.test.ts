import { readdirSync, readFileSync } from "fs";
import { declarationsOf } from "./styleSheetRules";

const REDUCED_MOTION_QUERY = "@media (prefers-reduced-motion: reduce)";

// Returns the bodies of every reduced-motion block in the stylesheet, matching braces
const reducedMotionBlocks = (css: string): string[] => {
    const blocks: string[] = [];
    let searchFrom = 0;
    for (;;) {
        const start = css.indexOf(REDUCED_MOTION_QUERY, searchFrom);
        if (start === -1) return blocks;
        const open = css.indexOf("{", start);
        let depth = 1;
        let position = open + 1;
        while (depth > 0) {
            if (css[position] === "{") depth += 1;
            if (css[position] === "}") depth -= 1;
            position += 1;
        }
        blocks.push(css.slice(open + 1, position - 1));
        searchFrom = position;
    }
};

describe("reduced motion", () => {
    const css = readFileSync("src/style/index.css", "utf8");
    const minimalCss = readFileSync("src/style/styles/minimal/skin.css", "utf8");

    it("should keep every reduced-motion rule in one block", () => {
        expect(reducedMotionBlocks(css)).toHaveLength(1);
        expect(reducedMotionBlocks(minimalCss)).toHaveLength(1);
    });

    it("should drop the movement from enter and leave transitions, keeping the fades", () => {
        const [block] = reducedMotionBlocks(css);

        expect(block).toContain('[class*="-enter-from"]');
        expect(block).toContain('[class*="-leave-to"]');
        expect(block).toContain('[class*="-enter-from"] > *');
        expect(block).toContain('[class*="-leave-to"] > *');
        expect(block).toContain("transform: none !important");
    });

    it("should stop the hint reveal pop, press motion and sliding indicator", () => {
        const [block] = reducedMotionBlocks(css);
        const [minimalBlock] = reducedMotionBlocks(minimalCss);

        expect(block).toContain(".animate-hint-reveal-pop");
        expect(minimalBlock).toContain("[data-press-bounce]");
        expect(minimalBlock).toContain(".segmented-indicator-motion");
    });

    // The nudge says it in words too; the flash only draws the eye, so reduced motion keeps the button lit and still
    it("should stop the hint button's nudge from flashing", () => {
        const [block] = reducedMotionBlocks(css);

        expect(block).toContain('[data-nudge="flash"]');
        expect(declarationsOf(css, "[data-nudge]").get("outline")).toBeDefined();
    });

    // A lesson says everything through its marks and its one message, so none of them may wait on an animation
    it("should show lessons' states without any animation of their own", () => {
        for (const page of readdirSync("src/presentation/pages/lessons").filter(file => file.endsWith(".vue"))) {
            const source = readFileSync(`src/presentation/pages/lessons/${page}`, "utf8");
            expect(source, page).not.toMatch(/animate-|animation|@keyframes/);
        }
        for (const style of readdirSync("src/style/styles")) {
            const skin = readFileSync(`src/style/styles/${style}/skin.css`, "utf8");
            const lessonRules = skin.match(/[^{}]*(lesson-mark|cell-cross|data-dimmed|data-note-dimmed)[^{}]*\{[^{}]*\}/g) ?? [];
            for (const rule of lessonRules) expect(rule, style).not.toContain("animation");
        }
    });

    // A cell joining a lesson beat is marked only while motion is allowed; should reduced motion come on mid-beat, its
    // light-up stops at once
    it("should stop a lesson beat's light-up", () => {
        const [block] = reducedMotionBlocks(css);

        for (const selector of ["[data-step-joining]", "[data-step-joining]::before", "[data-step-joining]::after"]) {
            expect(block).toContain(selector);
        }
    });

    // A frame lights up only while motion is allowed too, by its own hook
    it("should stop a lesson frame's light-up", () => {
        const [block] = reducedMotionBlocks(css);

        for (const selector of ["[data-frame-joining]", "[data-frame-joining]::before", "[data-frame-joining]::after"]) {
            expect(block).toContain(selector);
        }
    });

    // The tap rings show where to tap, which the player needs even with motion off (the owner's call, 2026-11-15)
    it("should keep the tap rings moving", () => {
        const [block] = reducedMotionBlocks(css);

        expect(block).not.toContain("tap-ripple");
    });

    it("should bring a lesson beat's bubble in without its rise", () => {
        const [block] = reducedMotionBlocks(css);

        expect(block).toContain(".lesson-coach-enter");
    });

    // With motion not allowed the completion dialog is marked still: it fades in and out without scaling
    it("should keep a still dialog from scaling in or out, in every style", () => {
        for (const selector of [".modal-enter-from > [data-still]", ".modal-leave-to > [data-still]"]) {
            expect(declarationsOf(css, selector).get("transform")).toBe("none");
        }
    });

    // A skin that flashes the nudge in its own way stops it in its own block, which must come after its rule, as the two
    // selectors weigh the same and the later one wins
    it("should stop a style's own nudge flash in a block that comes after it", () => {
        for (const style of readdirSync("src/style/styles")) {
            const skin = readFileSync(`src/style/styles/${style}/skin.css`, "utf8");
            const blockStart = skin.indexOf(REDUCED_MOTION_QUERY);
            const block = reducedMotionBlocks(skin).join("\n");
            const blockEnd = blockStart + skin.slice(blockStart).indexOf(block) + block.length;
            const flashes = [...skin.matchAll(/([^{}]*\[data-nudge="flash"\][^{}]*)\{([^{}]*)\}/g)]
                .filter(match => (match.index < blockStart || match.index > blockEnd) && /animation:\s*(?!none)/.test(match[2]));
            for (const flash of flashes) {
                const selector = flash[1].replace(/\/\*[\s\S]*?\*\//g, "").trim();
                expect(block, `${style}: ${selector}`).toContain(selector);
                expect(flash.index, `${style}: ${selector}`).toBeLessThan(blockStart);
            }
        }
    });
});

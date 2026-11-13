import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { i18n } from "@/presentation/i18n";
import Cell from "@/presentation/components/board-cell/Cell.vue";
import { PuzzleCell } from "@/domain/board/PuzzleCell";
import { useSettingsStore } from "@/stores/settingsStore";

describe("Cell", () => {
    const mountCell = (props: { puzzleCell: PuzzleCell } & Record<string, unknown>) =>
        mount(Cell, { props: { row: 0, column: 0, ...props } });

    describe("a lesson's marks", () => {
        const view = { highlight: "none", candidates: null, eliminated: [], emphasized: [] } as const;

        it("should show a target by its own variant", () => {
            const wrapper = mountCell({ puzzleCell: new PuzzleCell(7), hint: { ...view, highlight: "target" } });

            expect(wrapper.attributes("data-variant")).toBe("target");
        });

        it("should pass a dimmed digit down", () => {
            const wrapper = mountCell({ puzzleCell: new PuzzleCell(7), hint: { ...view, dimmed: true } });

            expect(wrapper.get("[data-testid='cell-value']").attributes("data-dimmed")).toBe("");
        });

        it("should pass dimmed notes down", () => {
            const wrapper = mountCell({
                puzzleCell: new PuzzleCell(0),
                hint: { ...view, candidates: [2, 3], dimmedNotes: [3] },
            });

            expect(wrapper.findAll("[data-note-dimmed]").map(note => note.text())).toEqual(["3"]);
        });

        describe("joining a beat", () => {
            afterEach(() => {
                vi.unstubAllGlobals();
                localStorage.clear();
            });

            const stubReducedMotion = (reduce: boolean) => {
                vi.stubGlobal("matchMedia", (query: string) => ({
                    matches: reduce && query === "(prefers-reduced-motion: reduce)",
                    media: query,
                }));
            };

            it("should mark a joining cell for its style's light-up while motion is allowed", () => {
                stubReducedMotion(false);

                expect(mountCell({ puzzleCell: new PuzzleCell(0), hint: { ...view, joining: true } }).attributes("data-step-joining")).toBe("");
                expect(mountCell({ puzzleCell: new PuzzleCell(0), hint: { ...view, joining: false } }).attributes("data-step-joining")).toBeUndefined();
            });

            it("should not mark a step cell of hint mode, the Walkthrough or Game Review, whose view has no beat to join", () => {
                stubReducedMotion(false);

                expect(mountCell({ puzzleCell: new PuzzleCell(0), hint: { ...view, highlight: "answer" } }).attributes("data-step-joining")).toBeUndefined();
            });

            it("should not mark it with motion effects off", () => {
                stubReducedMotion(false);
                useSettingsStore().setMotionEffects(false);

                expect(mountCell({ puzzleCell: new PuzzleCell(0), hint: { ...view, joining: true } }).attributes("data-step-joining")).toBeUndefined();
            });

            it("should not mark it when the system asks for reduced motion", () => {
                stubReducedMotion(true);

                expect(mountCell({ puzzleCell: new PuzzleCell(0), hint: { ...view, joining: true } }).attributes("data-step-joining")).toBeUndefined();
            });
        });

        describe("colour transition", () => {
            afterEach(() => {
                vi.unstubAllGlobals();
                localStorage.clear();
            });

            it("should change a step cell's colours over time while motion is allowed", () => {
                vi.stubGlobal("matchMedia", (query: string) => ({ matches: false, media: query }));

                expect(mountCell({ puzzleCell: new PuzzleCell(0), hint: view }).classes()).toContain("transition-colors");
            });

            it("should change them at once with motion effects off", () => {
                vi.stubGlobal("matchMedia", (query: string) => ({ matches: false, media: query }));
                useSettingsStore().setMotionEffects(false);

                expect(mountCell({ puzzleCell: new PuzzleCell(0), hint: view }).classes()).not.toContain("transition-colors");
            });

            it("should change them at once when the system asks for reduced motion", () => {
                vi.stubGlobal("matchMedia", (query: string) => ({ matches: query === "(prefers-reduced-motion: reduce)", media: query }));

                expect(mountCell({ puzzleCell: new PuzzleCell(0), hint: view }).classes()).not.toContain("transition-colors");
            });
        });

        it("should pass a cross down", () => {
            const wrapper = mountCell({ puzzleCell: new PuzzleCell(0), hint: { ...view, crossed: true } });

            expect(wrapper.find("[data-testid='cell-cross']").exists()).toBe(true);
        });
    });

    it("should show red background and text when error=true", () => {
        const puzzleCell = new PuzzleCell(0);
        puzzleCell.entry = 5;

        const wrapper = mountCell({ puzzleCell, error: true });

        expect(wrapper.classes()).toContain("bg-error-surface");
        expect(wrapper.find("[data-testid='cell-value']").classes()).toContain("text-error");
    });

    it("should display normally when error=false", () => {
        const puzzleCell = new PuzzleCell(0);
        puzzleCell.entry = 5;

        const wrapper = mountCell({ puzzleCell, error: false });

        expect(wrapper.classes()).not.toContain("bg-error-surface");
        expect(wrapper.find("[data-testid='cell-value']").classes()).not.toContain("text-error");
    });

    it("should layer selected over same digit over peer over clue", async () => {
        const wrapper = mountCell({ puzzleCell: new PuzzleCell(5) });
        expect(wrapper.classes()).toContain("bg-cell-clue");
        expect(wrapper.find("[data-testid='cell-value']").classes()).toContain("font-bold");

        await wrapper.setProps({ peer: true });
        expect(wrapper.classes()).toContain("bg-cell-peer");

        await wrapper.setProps({ selectedDigit: 5 });
        expect(wrapper.classes()).toContain("bg-highlight");

        await wrapper.setProps({ selected: true });
        expect(wrapper.classes()).toContain("bg-cell-selected");
    });

    it("should still mark a selected error cell as selected, though the error decides its look", () => {
        const puzzleCell = new PuzzleCell(0);
        puzzleCell.entry = 5;

        const wrapper = mountCell({ puzzleCell, error: true, selected: true, selectedDigit: 5 });

        expect(wrapper.attributes("data-variant")).toBe("error");
        expect(wrapper.attributes("data-selected")).toBe("");
        expect(mountCell({ puzzleCell, error: true }).attributes("data-selected")).toBeUndefined();
    });

    it("should tell a player's entry from a clue", () => {
        const entered = new PuzzleCell(0);
        entered.entry = 5;

        expect(mountCell({ puzzleCell: entered }).attributes("data-value-kind")).toBe("entered");
        expect(mountCell({ puzzleCell: new PuzzleCell(5) }).attributes("data-value-kind")).toBe("given");
    });

    it("should not present itself as a button on a board that only shows the game", () => {
        const wrapper = mountCell({ puzzleCell: new PuzzleCell(0), interactive: false });

        expect(wrapper.attributes("role")).toBeUndefined();
        expect(wrapper.attributes("tabindex")).toBeUndefined();
        expect(wrapper.classes()).not.toContain("cursor-pointer");
        expect(wrapper.attributes("aria-label")).toBe("Row 1, column 1, empty");
    });

    describe("spoken label", () => {
        const mountAt = (puzzleCell: PuzzleCell) => mount(Cell, { props: { row: 0, column: 2, puzzleCell } });

        it("should name an empty cell by row and column", () => {
            const wrapper = mountAt(new PuzzleCell(0));

            expect(wrapper.attributes("aria-label")).toBe("Row 1, column 3, empty");
            expect(wrapper.attributes("role")).toBe("button");
        });

        it("should read out the cell's digit", () => {
            const puzzleCell = new PuzzleCell(0);
            puzzleCell.entry = 5;

            expect(mountAt(puzzleCell).attributes("aria-label")).toBe("Row 1, column 3, 5");
        });

        it("should read out the notes", () => {
            const puzzleCell = new PuzzleCell(0);
            puzzleCell.toggleNote(1);
            puzzleCell.toggleNote(3);

            expect(mountAt(puzzleCell).attributes("aria-label")).toBe("Row 1, column 3, notes 1 3");
        });

        it("should name the cell in Traditional Chinese", async () => {
            const wrapper = mountAt(new PuzzleCell(0));
            i18n.global.locale.value = "zh-Hant";
            await nextTick();

            expect(wrapper.attributes("aria-label")).toBe("第 1 列第 3 欄，空白");
        });
    });

    describe("click handling", () => {
        beforeEach(() => {
            vi.useFakeTimers();
        });

        afterEach(() => {
            vi.useRealTimers();
        });

        const pointerdown = (wrapper: { element: Element }) => {
            const event = new Event("pointerdown", { bubbles: true });
            Object.assign(event, { isPrimary: true, pointerType: "touch", button: 0, clientX: 5, clientY: 5 });
            wrapper.element.dispatchEvent(event);
        };

        it("should emit click for a normal tap", async () => {
            const wrapper = mountCell({ puzzleCell: new PuzzleCell(0) });

            pointerdown(wrapper);
            await wrapper.trigger("pointerup");
            await wrapper.trigger("click");

            expect(wrapper.emitted("click")).toHaveLength(1);
            expect(wrapper.emitted("longPress")).toBeUndefined();
        });

        it("should emit longPress and suppress the following click", async () => {
            const wrapper = mountCell({ puzzleCell: new PuzzleCell(0) });

            pointerdown(wrapper);
            vi.advanceTimersByTime(400);
            await wrapper.trigger("pointerup");
            await wrapper.trigger("click");

            expect(wrapper.emitted("longPress")).toHaveLength(1);
            expect(wrapper.emitted("click")).toBeUndefined();
        });
    });
});

import { nextTick } from "vue";
import { flushPromises, mount } from "@vue/test-utils";
import { createPinia, getActivePinia, setActivePinia } from "pinia";
import { createMemoryHistory, createRouter } from "vue-router";
import GameReview from "@/presentation/pages/game-review/GameReview.vue";
import { useStatisticsStore } from "@/stores/statisticsStore";
import { i18n } from "@/presentation/i18n";
import type { GameStep } from "@/domain/game/GameStep";
import { StubBoardFrame, frameMinimalWithStubInEachTest, frameTarget } from "@/__tests__/fixtures/boardFrameStub";
import { ROUTER_PATH } from "@/routerPaths";

const emptyBoard = () => Array.from({ length: 9 }, () =>
    Array.from({ length: 9 }, () => ({ clue: 0, entry: 0, notes: [] as number[] }))
);

const fillStep: GameStep = {
    board: Array.from({ length: 9 }, () =>
        Array.from({ length: 9 }, () => ({ entry: 0, notes: [] as number[] }))
    ),
    action: "fill",
    row: 0,
    column: 1,
    value: 5,
};

const mountReview = async (options: { action?: GameStep["action"]; completed?: boolean; nextClicks?: number; initialBoard?: ReturnType<typeof emptyBoard> } = {}) => {
    const { action = "fill", completed = false, nextClicks = 1, initialBoard = emptyBoard() } = options;
    setActivePinia(createPinia());
    useStatisticsStore().recordGame({
        difficulty: "hard",
        elapsedSeconds: 100,
        completed,
        replay: { initialBoard, steps: [{ ...fillStep, action }] },
    });
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [{ path: ROUTER_PATH.home, component: { template: "<div />" } }],
    });
    const pinia = getActivePinia();
    if (pinia === undefined) throw new Error("pinia not active");
    const wrapper = mount(GameReview, {
        props: { index: "0" },
        global: { plugins: [router, pinia] },
    });
    await flushPromises();
    for (let click = 0; click < nextClicks; click++) {
        await wrapper.find("[data-testid='review-next']").trigger("click");
    }
    return wrapper;
};

beforeEach(() => {
    localStorage.clear();
});

afterEach(() => {
    localStorage.clear();
    vi.useRealTimers();
});

const boldTexts = (wrapper: Awaited<ReturnType<typeof mountReview>>) =>
    wrapper.findAll(".font-semibold").map((element) => element.text());

describe("GameReview", () => {
    // Quick presses of the next arrow must each count: Safari zooms the page on a double tap it is not told to leave alone
    it("should hold the next arrow where a double tap never zooms the page", async () => {
        const wrapper = await mountReview({ nextClicks: 0 });

        const next = wrapper.get("[data-testid='review-next']").element;

        expect(next.closest(".touch-manipulation")).not.toBeNull();
    });

    it("should mark the screen so a double tap never zooms it", async () => {
        const wrapper = await mountReview({ nextClicks: 0 });

        expect(wrapper.get("[data-testid='review-scroll-area']").classes()).toContain("touch-manipulation");
    });

    it("should show a game's starting notes on its first board", async () => {
        const initialBoard = emptyBoard();
        initialBoard[4][4].notes = [7, 8];

        const wrapper = await mountReview({ initialBoard, nextClicks: 0 });

        expect(wrapper.get("[data-testid='review-cell-4-4']").text()).toContain("7");
    });

    it("should describe a fill step in English with bold numbers", async () => {
        const wrapper = await mountReview();

        expect(wrapper.text()).toContain(i18n.global.t("review.fill", { value: 5, row: 1, column: 2 }));
        expect(boldTexts(wrapper)).toEqual(expect.arrayContaining(["5", "1", "2"]));
    });

    it("should describe a fill step in Traditional Chinese with bold numbers", async () => {
        const wrapper = await mountReview();

        i18n.global.locale.value = "zh-Hant";
        await nextTick();

        expect(wrapper.text()).toContain(i18n.global.t("review.fill", { value: 5, row: 1, column: 2 }));
        expect(boldTexts(wrapper)).toEqual(expect.arrayContaining(["5", "1", "2"]));
    });

    it("should still show an older game's auto notes step", async () => {
        const wrapper = await mountReview({ action: "autoNotes" });

        expect(wrapper.get("[data-testid='review-action']").text()).toBe(i18n.global.t("review.actions.autoNotes"));
        expect(wrapper.get("[data-testid='review-explanation']").text()).toBe(i18n.global.t("review.autoNotes"));
    });

    it("should describe a hint step", async () => {
        const wrapper = await mountReview({ action: "hint" });

        expect(wrapper.find("[data-testid='review-explanation']").text()).toBe(i18n.global.t("review.hint", { value: 5, row: 1, column: 2 }));
    });

    it("should describe an erase step", async () => {
        const wrapper = await mountReview({ action: "erase" });

        expect(wrapper.find("[data-testid='review-action']").text()).toBe(i18n.global.t("review.actions.erase"));
        expect(wrapper.find("[data-testid='review-explanation']").text()).toBe(i18n.global.t("review.erase", { row: 1, column: 2 }));
    });

    it("should tag each position with its stage or action", async () => {
        const initial = await mountReview({ nextClicks: 0 });
        expect(initial.find("[data-testid='review-action']").text()).toBe(i18n.global.t("review.stages.initial"));
        expect(initial.find("[data-testid='review-explanation']").text()).toBe(i18n.global.t("review.initialBoard"));

        const fill = await mountReview({ nextClicks: 1 });
        expect(fill.find("[data-testid='review-action']").text()).toBe(i18n.global.t("review.actions.fill"));

        const completed = await mountReview({ completed: true, nextClicks: 2 });
        expect(completed.find("[data-testid='review-action']").text()).toBe(i18n.global.t("review.stages.completed"));

        const gaveUp = await mountReview({ completed: false, nextClicks: 2 });
        expect(gaveUp.find("[data-testid='review-action']").text()).toBe(i18n.global.t("review.stages.gaveUp"));
    });

    it("should outline the cell the step changed", async () => {
        const wrapper = await mountReview({ nextClicks: 1 });

        expect(wrapper.find("[data-testid='review-cell-0-1']").classes()).toContain("ring-primary");
        expect(wrapper.find("[data-testid='review-cell-0-0']").classes()).not.toContain("ring-primary");
    });

    it("should name the step's cell on the board, and none before the first step", async () => {
        const initial = await mountReview({ nextClicks: 0 });
        expect(initial.find("[data-testid='review-board']").attributes("data-selected-cell")).toBeUndefined();

        const stepped = await mountReview({ nextClicks: 1 });
        expect(stepped.find("[data-testid='review-board']").attributes("data-selected-cell")).toBe("R1C2");
    });

    it.each(["autoNotes", "undo"] as const)("should not outline any cell for auto notes or undo (%s)", async (action) => {
        const wrapper = await mountReview({ action, nextClicks: 1 });

        const cells = wrapper.findAll("[data-testid^='review-cell-']");
        expect(cells).toHaveLength(81);
        expect(cells.filter((cell) => cell.classes().includes("ring-primary"))).toHaveLength(0);
    });

    describe("board frame", () => {
        frameMinimalWithStubInEachTest();

        it("should frame the review board and point it at no cell before the first step", async () => {
            const wrapper = await mountReview({ nextClicks: 0 });

            expect(wrapper.findComponent(StubBoardFrame).find("[data-testid='review-board']").exists()).toBe(true);
            expect(frameTarget(wrapper)).toBeNull();
        });

        it("should point the frame at the cell the step changed, with no group effect or celebration", async () => {
            const wrapper = await mountReview({ nextClicks: 1 });

            expect(wrapper.findComponent(StubBoardFrame).props()).toEqual({ target: { row: 0, column: 1 }, effect: null, celebration: null });
        });
    });

    it("should count positions with dots for a short game", async () => {
        const wrapper = await mountReview({ nextClicks: 1 });

        for (let index = 0; index < 3; index++) {
            expect(wrapper.find(`[data-testid='review-dot-${index}']`).exists()).toBe(true);
        }
        expect(wrapper.find("[data-testid='review-dot-3']").exists()).toBe(false);
        expect(wrapper.find("[data-testid='review-dot-1']").attributes("aria-current")).toBe("step");
    });

    it("should auto-play to the end and stop", async () => {
        vi.useFakeTimers({ shouldAdvanceTime: true });
        const wrapper = await mountReview({ nextClicks: 0 });

        await wrapper.find("[data-testid='review-play']").trigger("click");

        await vi.advanceTimersByTimeAsync(800);
        expect(wrapper.find("[data-testid='review-action']").text()).toBe(i18n.global.t("review.actions.fill"));

        await vi.advanceTimersByTimeAsync(800);
        expect(wrapper.find("[data-testid='review-action']").text()).toBe(i18n.global.t("review.stages.gaveUp"));
        expect(wrapper.find("[data-testid='review-play']").attributes("aria-label")).toBe("Play");
    });

    it("should hold the 81 cells in the board's grid hook", async () => {
        const grid = (await mountReview({ nextClicks: 0 })).find("[data-testid='review-board'] [data-skin~='board-grid']");

        expect(grid.exists()).toBe(true);
        expect(grid.findAll("[data-testid^='review-cell-']").filter(cell => /^review-cell-\d-\d$/.test(cell.attributes("data-testid") ?? ""))).toHaveLength(81);
    });

    it("should keep the seek bar and play button inside the panel", async () => {
        const wrapper = await mountReview({ nextClicks: 0 });

        const panel = wrapper.find("[data-testid='review-panel']");
        expect(panel.find("[data-testid='review-progress-bar']").exists()).toBe(true);
        expect(panel.find("[data-testid='review-play']").exists()).toBe(true);
    });

    it("should follow the board with the step panel in the page's own scroll flow, like the walkthrough", async () => {
        const wrapper = await mountReview({ nextClicks: 0 });

        // One scrolling page holds header, summary, board and panel; nothing is docked to the bottom
        const page = wrapper.element as HTMLElement;
        expect([...page.classList]).toEqual(expect.arrayContaining(["flex-col", "h-full", "overflow-y-auto"]));
        expect(wrapper.find("[data-testid='review-panel-dock']").exists()).toBe(false);

        const board = wrapper.get("[data-testid='review-board']");
        const panel = wrapper.get("[data-testid='review-panel']");
        expect(page.contains(panel.element)).toBe(true);
        expect(board.element.nextElementSibling).toBe(panel.element);

        // Growing spacers above and below the board and panel centre them on a tall screen, as in the walkthrough
        const group = board.element.parentElement;
        expect(group?.previousElementSibling?.classList).toContain("flex-1");
        expect(group?.nextElementSibling?.classList).toContain("flex-1");
    });

    it("should never scroll sideways, though the board reaches into the page gutter", async () => {
        const wrapper = await mountReview({ nextClicks: 0 });

        // A scroller counts its end padding past a widened child as overflow, 12px to scroll sideways,
        // so the board widens inside a full-width wrapper instead, and the scroller clips sideways anyway
        const scrollArea = wrapper.get("[data-testid='review-scroll-area']");
        expect(scrollArea.classes()).toContain("overflow-x-hidden");
        const boardWrapper = wrapper.get("[data-testid='review-board']").element.parentElement;
        expect(boardWrapper?.parentElement).toBe(scrollArea.element);
        expect(boardWrapper?.classList).toContain("flex-col");
    });

    it("should run the sticky header across the page gutter, so cards scrolling under it stay hidden", async () => {
        const wrapper = await mountReview({ nextClicks: 0 });

        // The summary card's shadow reaches past the content box; a header only as wide as the
        // content would let it show at both sides
        const header = wrapper.get("[data-testid='review-header']");
        expect(header.classes()).toEqual(expect.arrayContaining(["sticky", "top-0", "-mx-5", "px-5"]));
        expect(wrapper.get("[data-testid='review-scroll-area']").classes()).toContain("px-5");
    });

    describe("keeping the changed cell in view", () => {
        // The scroll area shows y 0–400 and its sticky header covers y 0–68
        const SCROLL_AREA = { top: 0, bottom: 400 };
        const HEADER = { top: 0, bottom: 68 };
        let scrollBy: ReturnType<typeof vi.fn>;

        const placeChangedCell = (cell: { top: number; bottom: number }) => {
            const rects: Record<string, { top: number; bottom: number }> = {
                "review-scroll-area": SCROLL_AREA,
                "review-header": HEADER,
                "review-cell-0-1": cell,
            };
            // Every other cell sits far below the fold, so only the changed one may be chased
            vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
                const rect = rects[this.dataset.testid ?? ""] ?? { top: 900, bottom: 930 };
                return { ...rect, left: 0, right: 0, width: 0, height: rect.bottom - rect.top, x: 0, y: rect.top } as DOMRect;
            });
        };

        const stubReducedMotion = (reduce: boolean) => {
            vi.stubGlobal("matchMedia", (query: string) => ({
                matches: reduce && query === "(prefers-reduced-motion: reduce)",
                media: query,
            }));
        };

        beforeEach(() => {
            scrollBy = vi.fn();
            Object.defineProperty(HTMLElement.prototype, "scrollBy", { value: scrollBy, configurable: true, writable: true });
            stubReducedMotion(false);
        });

        afterEach(() => {
            Reflect.deleteProperty(HTMLElement.prototype, "scrollBy");
            vi.unstubAllGlobals();
            vi.restoreAllMocks();
        });

        it("should scroll a changed cell hidden below the scroll area up into view, clear of the edge", async () => {
            placeChangedCell({ top: 420, bottom: 450 });

            const wrapper = await mountReview({ nextClicks: 1 });

            expect(wrapper.find("[data-testid='review-action']").text()).toBe(i18n.global.t("review.actions.fill"));
            // 50px to bring its bottom edge in, and 16px more so the board's frame below a bottom-row cell shows
            expect(scrollBy).toHaveBeenCalledExactlyOnceWith({ top: 66, behavior: "smooth" });
        });

        it("should scroll a changed cell hidden behind the sticky header down into view", async () => {
            placeChangedCell({ top: 40, bottom: 70 });

            await mountReview({ nextClicks: 1 });

            expect(scrollBy).toHaveBeenCalledExactlyOnceWith({ top: -44, behavior: "smooth" });
        });

        it("should nudge a changed cell that shows but touches the panel, so the board's frame shows too", async () => {
            placeChangedCell({ top: 365, bottom: 398 });

            await mountReview({ nextClicks: 1 });

            expect(scrollBy).toHaveBeenCalledExactlyOnceWith({ top: 14, behavior: "smooth" });
        });

        it("should not scroll when the changed cell is already in view", async () => {
            placeChangedCell({ top: 200, bottom: 230 });

            await mountReview({ nextClicks: 1 });

            expect(scrollBy).not.toHaveBeenCalled();
        });

        it.each(["autoNotes", "undo"] as const)("should not scroll for a step that changed no single cell (%s)", async (action) => {
            placeChangedCell({ top: 420, bottom: 450 });

            await mountReview({ action, nextClicks: 1 });

            expect(scrollBy).not.toHaveBeenCalled();
        });

        it("should not scroll for the initial or final board", async () => {
            placeChangedCell({ top: 420, bottom: 450 });

            const wrapper = await mountReview({ nextClicks: 0 });
            await wrapper.find("[data-testid='review-dot-2']").trigger("click");

            expect(wrapper.find("[data-testid='review-action']").text()).toBe(i18n.global.t("review.stages.gaveUp"));
            expect(scrollBy).not.toHaveBeenCalled();
        });

        it("should jump instead of gliding when the user asks for reduced motion", async () => {
            stubReducedMotion(true);
            placeChangedCell({ top: 420, bottom: 450 });

            await mountReview({ nextClicks: 1 });

            expect(scrollBy).toHaveBeenCalledExactlyOnceWith({ top: 66, behavior: "instant" });
        });
    });

    it("should show a board of cells that are not buttons", async () => {
        const wrapper = await mountReview({ nextClicks: 0 });

        expect(wrapper.findAll("[data-testid^='review-cell-'][role='button']")).toHaveLength(0);
    });
});

describe("GameReview with an index that names no game", () => {
    const mountAt = async (index: string) => {
        setActivePinia(createPinia());
        useStatisticsStore().recordGame({
            difficulty: "easy",
            elapsedSeconds: 60,
            completed: true,
            replay: { initialBoard: emptyBoard(), steps: [fillStep] },
        });
        const router = createRouter({
            history: createMemoryHistory(),
            routes: [
                { path: ROUTER_PATH.home, component: { template: "<div />" } },
                { path: ROUTER_PATH.statistics, component: { template: "<div />" } },
                { path: ROUTER_PATH.gameReview, component: { template: "<div />" } },
            ],
        });
        await router.push(`/game-review/${index}`);
        const pinia = getActivePinia();
        if (pinia === undefined) throw new Error("pinia not active");
        const wrapper = mount(GameReview, {
            props: { index },
            global: { plugins: [router, pinia] },
        });
        await flushPromises();
        return { wrapper, router };
    };

    it.each(["1", "99", "-1", "abc", "1.5", ""])("should send the player back to Statistics for index %j", async (index) => {
        const { wrapper, router } = await mountAt(index);

        expect(router.currentRoute.value.path).toBe("/statistics");
        expect(wrapper.find("[data-testid='review-board']").exists()).toBe(false);
    });
});

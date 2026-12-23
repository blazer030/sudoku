import { readFileSync } from "fs";
import { flushPromises, mount } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import type { Lesson, LessonBoard } from "@/domain/lessons/Lesson";
import { ALL_LESSON_IDS } from "@/domain/lessons/curriculum";
import { LESSONS } from "@/domain/lessons/content";
import { handleBackButton } from "@/presentation/composables/backDismissal";
import LessonScreen from "@/presentation/pages/lessons/LessonScreen.vue";
import { useGameStore } from "@/stores/gameStore";
import { useLessonStore } from "@/stores/lessonStore";
import { useSettingsStore } from "@/stores/settingsStore";
import { useStatisticsStore } from "@/stores/statisticsStore";
import { i18n } from "@/presentation/i18n";
import { showStepName } from "@/__tests__/fixtures/lessonSteps";

/*
 . . .  2 6 .  7 . 1
 6 8 .  . 7 .  . 9 .
 1 9 .  . . 4  5 . .
*/
const BOARD: LessonBoard = {
    values: "000260701680070090190004500820100040004602900050003028009300074040050036703018000",
    showsCandidates: false,
};
const cell = (row: number, column: number) => ({ row, column });

const LESSON: Lesson = {
    id: "hiddenSingle",
    steps: [
        { kind: "show", stage: "explain", board: BOARD, marks: {}, textKey: "lessons.names.rules" },
        { kind: "show", stage: "explain", board: BOARD, marks: { crossed: [cell(0, 0)] }, textKey: "lessons.names.fillingIn" },
        {
            kind: "place",
            stage: "follow",
            board: BOARD,
            marks: {},
            digit: 3,
            answer: cell(2, 4),
            promptKey: "lessons.names.pointing",
            successKey: "lessons.names.claiming",
            hints: [
                { textKey: "lessons.names.nakedPair" },
                { textKey: "lessons.names.hiddenPair", marks: { lit: [cell(2, 4)] } },
            ],
        },
        {
            kind: "fill",
            stage: "alone",
            board: BOARD,
            marks: {},
            rule: "answer",
            required: 2,
            promptKey: "lessons.names.xWing",
            successKey: "lessons.names.fish",
            hints: [],
        },
        { kind: "done", stage: "done", board: BOARD, marks: {}, takeawayKey: "lessons.names.xyWing" },
    ],
};

const NOTE_LESSON: Lesson = {
    id: "fillingIn",
    steps: [
        {
            kind: "note",
            stage: "follow",
            board: BOARD,
            marks: {},
            controls: true,
            cell: cell(2, 2),
            digits: [2, 7],
            promptKey: "lessons.names.xWing",
            successKey: "lessons.names.fish",
            hints: [],
        },
    ],
};

// Tapping a filled cell that is not a target changes nothing on a pick step
const PICK_LESSON: Lesson = {
    id: "pointing",
    steps: [
        {
            kind: "pick",
            stage: "follow",
            board: BOARD,
            marks: {},
            targets: [cell(2, 4)],
            wrongKey: "lessons.names.claiming",
            promptKey: "lessons.names.xWing",
            successKey: "lessons.names.fish",
            hints: [{ textKey: "lessons.names.nakedPair" }],
        },
    ],
};

const FILL_LESSON: Lesson = {
    id: "fillingIn",
    steps: [
        {
            kind: "fill",
            stage: "follow",
            board: BOARD,
            marks: {},
            rule: "answer",
            required: 1,
            area: [cell(2, 3)],
            promptKey: "lessons.names.xWing",
            successKey: "lessons.names.fish",
            hints: [],
        },
    ],
};

const mountScreen = (lesson: Lesson = LESSON) => mount(LessonScreen, { props: { lesson } });
type Screen = ReturnType<typeof mountScreen>;

// What the step says now: its bubble's words, or nothing on the closing step, which has none
const explanation = (wrapper: Screen) => wrapper.find("[data-testid='lesson-coach']").text();
const primary = (wrapper: Screen) => wrapper.get("[data-testid='lesson-primary']");
const secondary = (wrapper: Screen) => wrapper.get("[data-testid='lesson-hint-button']");
const tap = async (wrapper: Screen, row: number, column: number) => {
    await wrapper.get(`[data-testid='lesson-cell-${row}-${column}']`).trigger("click");
    await flushPromises();
};
const pressDigit = async (wrapper: Screen, digit: number) => {
    await wrapper.get(`[data-testid='floating-number-${digit}']`).trigger("click");
    await flushPromises();
};
// Turns Notes on in Filling in's notes practice, with the game's Notes control
const turnNotesOn = async (wrapper: Screen) => {
    await wrapper.get("[data-testid='note-button']").trigger("click");
    await flushPromises();
};

// Where a step of the real Filling in lesson is: by an explanation's name, or by its place, counted from 0
const fillingInStepAt = (step: string | number): number => {
    if (typeof step === "number") return step;
    const index = LESSONS.fillingIn.steps.findIndex(candidate => showStepName(candidate) === `lessons.content.fillingIn.${step}`);
    if (index === -1) throw new Error(`No step ${step}`);
    return index;
};

// Goes through the real Filling in lesson up to the given step, solving each practice on the way through the screen
const walkFillingIn = async (wrapper: Screen, until: string | number) => {
    const steps = LESSONS.fillingIn.steps;
    const target = fillingInStepAt(until);
    for (let index = 0; index < target; index++) {
        const step = steps[index];
        if (step.kind === "fill") {
            await tap(wrapper, step.area?.[0]?.row ?? 0, step.area?.[0]?.column ?? 0);
            await pressDigit(wrapper, 8);
        } else if (step.kind === "light") {
            await tap(wrapper, step.answer.row, step.answer.column);
        } else if (step.kind === "note") {
            await turnNotesOn(wrapper);
            await tap(wrapper, step.cell.row, step.cell.column);
            for (const digit of step.digits) await pressDigit(wrapper, digit);
        } else if (step.kind === "undo") {
            await wrapper.get("[data-testid='undo-button']").trigger("click");
            await flushPromises();
        }
        const beats = step.kind === "show" ? step.beats?.length ?? 1 : 1;
        for (let beat = 0; beat < beats; beat++) {
            await wrapper.get("[data-testid='lesson-primary']").trigger("click");
            await flushPromises();
        }
    }
};
const nameOf = (lesson: string) => (i18n.global.messages.value.en.lessons.names as Record<string, string>)[lesson];

describe("LessonScreen", () => {
    beforeEach(() => {
        setActivePinia(createPinia());
        i18n.global.locale.value = "en";
    });

    afterEach(() => {
        localStorage.clear();
    });

    // Goes on to the next practice: Next until it is disabled, as it is on an unsolved practice
    const toPractice = async (wrapper: Screen) => {
        for (let press = 0; press < 40 && primary(wrapper).attributes("disabled") === undefined; press++) {
            await primary(wrapper).trigger("click");
            await flushPromises();
        }
    };

    it("should begin with the explanation's first step", () => {
        const wrapper = mountScreen();

        expect(explanation(wrapper)).toContain(nameOf("rules"));
    });

    it("should mark the screen so a double tap never zooms it", () => {
        const wrapper = mountScreen();

        expect(wrapper.get("[data-testid='lesson-screen']").classes()).toContain("touch-manipulation");
    });

    it("should move through the explanation step by step", async () => {
        const wrapper = mountScreen();

        await primary(wrapper).trigger("click");
        await flushPromises();

        expect(explanation(wrapper)).toContain(nameOf("fillingIn"));
        expect(wrapper.find("[data-testid='cell-cross']").exists()).toBe(true);
    });

    it("should skip to the first practice step", async () => {
        const wrapper = mountScreen();

        await toPractice(wrapper);

        expect(explanation(wrapper)).toContain(nameOf("pointing"));
    });

    describe("a lesson that alternates explanation and practice", () => {
        const place = (promptKey: string) => ({
            kind: "place" as const,
            stage: "follow" as const,
            board: BOARD,
            marks: {},
            digit: 3,
            answer: cell(2, 4),
            promptKey,
            successKey: "lessons.names.claiming",
            hints: [],
        });
        const show = (textKey: string) => ({ kind: "show" as const, stage: "explain" as const, board: BOARD, marks: {}, textKey });
        const ALTERNATING: Lesson = {
            id: "fillingIn",
            steps: [
                show("lessons.names.rules"),
                show("lessons.names.hiddenSingle"),
                place("lessons.names.pointing"),
                show("lessons.names.fillingIn"),
                show("lessons.names.claiming"),
                place("lessons.names.xWing"),
                show("lessons.names.nakedPair"),
                { kind: "done", stage: "done", board: BOARD, marks: {}, takeawayKey: "lessons.names.xyWing" },
            ],
        };
        const action = (key: string) => i18n.global.t(`lessons.common.actions.${key}`);
        const solveAndGoOn = async (wrapper: Screen) => {
            await tap(wrapper, 2, 4);
            await primary(wrapper).trigger("click");
            await flushPromises();
        };

        it("should offer the practice as the next step", async () => {
            const wrapper = mountScreen(ALTERNATING);
            await primary(wrapper).trigger("click");
            await flushPromises();

            expect(explanation(wrapper)).toContain(nameOf("hiddenSingle"));
            expect(primary(wrapper).text()).toBe(action("tryIt"));
        });

        it("should offer no skip to practice on any explanation", async () => {
            const wrapper = mountScreen(ALTERNATING);
            const explanations: string[] = [];
            for (let index = 0; index < ALTERNATING.steps.length - 1; index++) {
                if (ALTERNATING.steps[index].kind === "show") explanations.push(wrapper.find("[data-testid='lesson-hint-button']").exists() ? "skip" : "none");
                else await tap(wrapper, 2, 4);
                await primary(wrapper).trigger("click");
                await flushPromises();
            }

            expect(explanations).toEqual(["none", "none", "none", "none", "none"]);
        });

        // Next only moves a beat on until the last: the practice is what the last beat's Next opens
        it("should offer the practice only on the last beat of a step told in beats", async () => {
            const wrapper = mountScreen({
                id: "fillingIn",
                steps: [
                    {
                        kind: "show",
                        stage: "explain",
                        board: BOARD,
                        marks: {},
                        beats: [
                            { textKey: "lessons.names.nakedPair", points: cell(0, 6), marks: { lit: [cell(0, 6)] } },
                            { textKey: "lessons.names.hiddenPair", points: cell(1, 6), marks: { lit: [cell(1, 6)] } },
                        ],
                    },
                    place("lessons.names.pointing"),
                ],
            });
            expect(primary(wrapper).text()).toBe(action("next"));

            await primary(wrapper).trigger("click");
            await flushPromises();

            expect(primary(wrapper).text()).toBe(action("tryIt"));
        });

        it("should go on with Next when no practice is left", async () => {
            const wrapper = mountScreen(ALTERNATING);
            await toPractice(wrapper);
            await solveAndGoOn(wrapper);
            await toPractice(wrapper);
            await solveAndGoOn(wrapper);

            expect(explanation(wrapper)).toContain(nameOf("nakedPair"));
            expect(primary(wrapper).attributes("disabled")).toBeUndefined();
            expect(primary(wrapper).text()).toBe(action("next"));
        });
    });

    it("should not let an unsolved practice be passed", async () => {
        const wrapper = mountScreen();
        await toPractice(wrapper);

        expect(primary(wrapper).attributes("disabled")).toBeDefined();
        expect(wrapper.get("[data-testid='lesson-primary']").attributes("disabled")).toBeDefined();
    });

    it("should let a solved practice be passed, and say so", async () => {
        const wrapper = mountScreen();
        await toPractice(wrapper);

        await tap(wrapper, 2, 4);

        expect(explanation(wrapper)).toContain(nameOf("claiming"));
        expect(primary(wrapper).attributes("disabled")).toBeUndefined();
        expect(wrapper.get("[data-testid='lesson-primary']").attributes("disabled")).toBeUndefined();
    });

    it("should keep what was done when going back to a step", async () => {
        const wrapper = mountScreen();
        await toPractice(wrapper);
        await tap(wrapper, 2, 4);
        await primary(wrapper).trigger("click");
        await flushPromises();

        await wrapper.get("[data-testid='lesson-back']").trigger("click");
        await flushPromises();

        expect(wrapper.get("[data-testid='lesson-cell-2-4'] [data-testid='cell-value']").text()).toBe("3");
    });

    it("should add the reason for a wrong tap under the prompt, until the next tap", async () => {
        const wrapper = mountScreen();
        await toPractice(wrapper);

        await tap(wrapper, 1, 3);

        expect(wrapper.find("[data-testid='lesson-wrong']").exists()).toBe(true);
        expect(wrapper.get("[data-testid='lesson-prompt']").text()).toBe(nameOf("pointing"));
        expect(wrapper.find("[data-testid='lesson-cell-1-3'] [data-testid='cell-value']").exists()).toBe(false);

        await tap(wrapper, 0, 3);

        expect(wrapper.find("[data-testid='lesson-wrong']").exists()).toBe(false);
        expect(explanation(wrapper)).toContain(nameOf("pointing"));
    });

    it("should let a light step go on once its digit is lit", async () => {
        const wrapper = mountScreen({
            id: "hiddenSingle",
            steps: [
                {
                    kind: "light",
                    stage: "follow",
                    board: BOARD,
                    marks: {},
                    digit: 7,
                    answer: cell(0, 6),
                    wrongKey: "lessons.names.rules",
                    promptKey: "lessons.names.pointing",
                    successKey: "lessons.names.claiming",
                    hints: [],
                },
                { kind: "done", stage: "done", board: BOARD, marks: {}, takeawayKey: "lessons.names.xyWing" },
            ],
        });
        expect(primary(wrapper).attributes("disabled")).toBeDefined();

        await tap(wrapper, 0, 0); // empty
        expect(wrapper.find("[data-testid='lesson-wrong']").exists()).toBe(true);
        expect(primary(wrapper).attributes("disabled")).toBeDefined();

        await tap(wrapper, 0, 6); // a 7

        expect(wrapper.get("[data-testid='lesson-cell-1-4']").attributes("data-variant")).toBe("target");
        expect(explanation(wrapper)).toContain(nameOf("claiming"));
        expect(primary(wrapper).attributes("disabled")).toBeUndefined();
    });

    it("should light every matching digit when a filled cell is tapped on a place step", async () => {
        const wrapper = mountScreen();
        await toPractice(wrapper);
        const variantAt = (row: number, column: number) =>
            wrapper.get(`[data-testid='lesson-cell-${row}-${column}']`).attributes("data-variant");

        await tap(wrapper, 0, 6); // a 7

        expect(variantAt(1, 4)).toBe("target"); // the 7 of row 2
        expect(variantAt(0, 3)).not.toBe("target"); // a 2
        expect(wrapper.find("[data-testid='lesson-wrong']").exists()).toBe(false);
    });

    it.each([
        ["row", 5, "conflictRow", { number: 3, digit: 5 }],
        ["column", 2, "conflictColumn", { number: 4, digit: 2 }],
        ["box", 7, "conflictBox", { number: 2, digit: 7 }],
    ] as const)("should say which %s already has the digit", async (_, digit, key, params) => {
        const wrapper = mountScreen(FILL_LESSON);

        await tap(wrapper, 2, 3);
        await wrapper.get(`[data-testid='floating-number-${digit}']`).trigger("click");
        await flushPromises();

        expect(wrapper.get("[data-testid='lesson-wrong']").text()).toBe(i18n.global.t(`lessons.common.feedback.${key}`, params));
    });

    it("should give hints one level at a time, then disable the action", async () => {
        const wrapper = mountScreen();
        await toPractice(wrapper);

        await secondary(wrapper).trigger("click");
        await flushPromises();
        expect(wrapper.get("[data-testid='lesson-hint']").text()).toContain(nameOf("nakedPair"));
        expect(secondary(wrapper).attributes("disabled")).toBeUndefined();

        await secondary(wrapper).trigger("click");
        await flushPromises();
        expect(wrapper.get("[data-testid='lesson-hint']").text()).toContain(nameOf("hiddenPair"));
        expect(wrapper.get("[data-testid='lesson-cell-2-4']").attributes("data-variant")).toBe("answer");
        expect(secondary(wrapper).attributes("disabled")).toBeDefined();
    });

    it("should have no digit pad until a step leaves the digit to the player", async () => {
        const wrapper = mountScreen();
        await toPractice(wrapper);

        await tap(wrapper, 2, 4);

        expect(wrapper.find("[data-testid='digit-pad']").exists()).toBe(false);
        expect(wrapper.find("[data-testid='floating-digit-pad']").exists()).toBe(false);
    });

    it("should open the floating pad on a cell the player must fill, even with its setting off", async () => {
        const settings = useSettingsStore();
        settings.setFloatingDigitPad(false);
        const wrapper = mountScreen();
        await toPractice(wrapper);
        await tap(wrapper, 2, 4);
        await primary(wrapper).trigger("click");
        await flushPromises();

        expect(wrapper.find("[data-testid='floating-digit-pad']").exists()).toBe(false);

        await tap(wrapper, 0, 0);

        expect(wrapper.find("[data-testid='floating-digit-pad']").exists()).toBe(true);
        expect(wrapper.find("[data-testid='digit-pad']").exists()).toBe(false);
    });

    it("should fill a digit from the pad and show progress on the tag", async () => {
        const wrapper = mountScreen();
        await toPractice(wrapper);
        await tap(wrapper, 2, 4);
        await primary(wrapper).trigger("click");
        await flushPromises();

        await tap(wrapper, 2, 2);
        await wrapper.get("[data-testid='floating-number-7']").trigger("click");
        await flushPromises();

        expect(wrapper.get("[data-testid='lesson-cell-2-2'] [data-testid='cell-value']").text()).toBe("7");
        expect(wrapper.get("[data-testid='lesson-tag']").text()).toContain("1");
        expect(wrapper.find("[data-testid='floating-digit-pad']").exists()).toBe(false);
    });

    it("should write notes with the game's Notes control, which shows it is on", async () => {
        const wrapper = mountScreen(NOTE_LESSON);
        expect(wrapper.get("[data-testid='note-button']").attributes("aria-disabled")).toBeUndefined();

        await wrapper.get("[data-testid='note-button']").trigger("click");
        await tap(wrapper, 2, 2);
        await wrapper.get("[data-testid='floating-number-2']").trigger("click");
        await flushPromises();

        expect(wrapper.get("[data-testid='note-button']").attributes("aria-pressed")).toBe("true");
        expect(wrapper.get("[data-testid='lesson-cell-2-2']").text()).toContain("2");
    });

    it("should say to turn Notes on first when a digit is pressed with it off", async () => {
        const wrapper = mountScreen(NOTE_LESSON);
        const before = explanation(wrapper);

        await tap(wrapper, 2, 2);
        await wrapper.get("[data-testid='floating-number-2']").trigger("click");
        await flushPromises();

        expect(wrapper.get("[data-testid='lesson-cell-2-2']").text()).not.toContain("2");
        expect(explanation(wrapper)).not.toBe(before);
    });

    it("should draw a step's lines under the digits, only on a step that has them", async () => {
        const line = { from: cell(0, 0), to: cell(0, 2), digit: 4, type: "strong" as const };
        const wrapper = mountScreen({
            id: "xWing",
            steps: [
                { kind: "show", stage: "explain", board: BOARD, marks: {}, textKey: "lessons.names.rules" },
                { kind: "show", stage: "explain", board: BOARD, marks: { links: [line] }, textKey: "lessons.names.xWing" },
            ],
        });
        const grid = () => wrapper.get("[data-skin='board-grid']");
        expect(grid().classes()).not.toContain("has-step-links");

        await primary(wrapper).trigger("click");
        await flushPromises();

        expect(wrapper.find("[data-testid='step-link-overlay']").exists()).toBe(true);
        expect(grid().classes()).toContain("has-step-links");
    });

    // Notes are written with the game's control: the panel has no notes button of its own on any step
    it.each(LESSONS.fillingIn.steps.map((_, index) => index))("should have no notes button of the panel's own on Filling in's step %i", async (index) => {
        const wrapper = mountScreen(LESSONS.fillingIn);
        await walkFillingIn(wrapper, index);

        expect(wrapper.find("[data-testid='lesson-note-toggle']").exists()).toBe(false);
    });

    describe("finishing", () => {
        const finish = async (wrapper: Screen) => {
            await toPractice(wrapper);
            await tap(wrapper, 2, 4);
            await primary(wrapper).trigger("click");
            await flushPromises();
            await tap(wrapper, 2, 2);
            await wrapper.get("[data-testid='floating-number-7']").trigger("click");
            await tap(wrapper, 2, 4);
            await tap(wrapper, 0, 0);
            await wrapper.get("[data-testid='floating-number-4']").trigger("click");
            await flushPromises();
            await primary(wrapper).trigger("click");
            await flushPromises();
        };

        const lessonNamed = (id: Lesson["id"]): Lesson => ({ ...LESSON, id });
        const dialog = (wrapper: Screen) => wrapper.find("[data-testid='lesson-complete']");
        const nextAction = (wrapper: Screen) => wrapper.get("[data-testid='lesson-complete-next']");

        it("should record the lesson and open a dialog with its name and takeaway on reaching the end", async () => {
            const store = useLessonStore();
            const wrapper = mountScreen();
            expect(dialog(wrapper).exists()).toBe(false);

            await finish(wrapper);

            expect(store.isFinished("hiddenSingle")).toBe(true);
            expect(dialog(wrapper).text()).toContain(nameOf("xyWing"));
            expect(dialog(wrapper).text()).toContain(nameOf("hiddenSingle"));
        });

        it("should say how many lessons are finished", async () => {
            const wrapper = mountScreen();

            await finish(wrapper);

            expect(dialog(wrapper).text()).toContain(i18n.global.t("lessons.common.complete.progress", { done: 1, total: ALL_LESSON_IDS.length }));
        });

        it("should celebrate through the hooks each style draws its completion by", async () => {
            const wrapper = mountScreen();

            await finish(wrapper);

            expect(wrapper.get("[data-testid='lesson-complete-card']").attributes("data-skin")?.split(" ")).toContain("celebration");
            expect(wrapper.find("[data-skin~='trophy']").exists()).toBe(true);
            expect(wrapper.find("[data-skin~='complete-title']").exists()).toBe(true);
        });

        it("should take the bar and the bubble away while the dialog is open", async () => {
            const wrapper = mountScreen();

            await finish(wrapper);

            expect(wrapper.find("[data-testid='lesson-bar']").exists()).toBe(false);
            expect(wrapper.find("[data-testid='lesson-coach']").exists()).toBe(false);
        });

        it("should offer only going on and going back to the list", async () => {
            const wrapper = mountScreen();

            await finish(wrapper);

            expect(wrapper.get("[data-testid='lesson-complete-card']").findAll("button")).toHaveLength(2);
        });

        it("should go back to the list on the system Back key", async () => {
            const wrapper = mountScreen();
            await finish(wrapper);

            handleBackButton(true);
            await flushPromises();

            expect(wrapper.emitted("back")).toHaveLength(1);
        });

        it("should keep the last practice's board on the closing step", async () => {
            const wrapper = mountScreen();

            await finish(wrapper);

            expect(wrapper.get("[data-testid='lesson-cell-2-2'] [data-testid='cell-value']").text()).toBe("7");
        });

        it("should not record a lesson left before its end", async () => {
            const store = useLessonStore();
            const wrapper = mountScreen();

            await toPractice(wrapper);
            await tap(wrapper, 2, 4);
            await wrapper.get("[data-testid='back-button']").trigger("click");

            expect(store.isFinished("hiddenSingle")).toBe(false);
        });

        it("should offer the next lesson mid-group", async () => {
            const wrapper = mountScreen();

            await finish(wrapper);
            await nextAction(wrapper).trigger("click");

            expect(nextAction(wrapper).text()).toContain(nameOf("nakedSingle"));
            expect(wrapper.emitted("openLesson")).toEqual([["nakedSingle"]]);
        });

        it.each([
            ["nakedSingle", "easy"],
            ["hiddenSubset", "medium"],
            ["xyChain", "hard"],
        ] as const)("should offer a new game after %s, the end of %s", async (id, difficulty) => {
            const wrapper = mountScreen(lessonNamed(id));

            await finish(wrapper);
            await nextAction(wrapper).trigger("click");

            expect(wrapper.emitted("playDifficulty")).toEqual([[difficulty]]);
            expect(wrapper.emitted("openLesson")).toBeUndefined();
        });

        it("should go on to the next lesson after the basics, which have no difficulty", async () => {
            const wrapper = mountScreen(lessonNamed("rules"));

            await finish(wrapper);
            await nextAction(wrapper).trigger("click");

            expect(wrapper.emitted("openLesson")).toEqual([["hiddenSingle"]]);
            expect(wrapper.emitted("playDifficulty")).toBeUndefined();
        });

        it("should go back to the list from its second action", async () => {
            const wrapper = mountScreen();

            await finish(wrapper);
            await wrapper.get("[data-testid='lesson-complete-back']").trigger("click");

            expect(wrapper.emitted("back")).toHaveLength(1);
        });

        it("should leave game statistics and the saved game alone", async () => {
            const statistics = useStatisticsStore();
            const game = useGameStore();
            const wrapper = mountScreen();
            const recordGame = vi.spyOn(statistics, "recordGame");

            await finish(wrapper);

            expect(recordGame).not.toHaveBeenCalled();
            expect(game.savedGame).toBeNull();
        });
    });

    it("should show how many cells are left on a step that needs several", async () => {
        const pick: Lesson = {
            id: "nakedPair",
            steps: [{
                kind: "pick",
                stage: "follow",
                board: BOARD,
                marks: {},
                targets: [cell(2, 2), cell(1, 2)],
                wrongKey: "lessons.names.xWing",
                promptKey: "lessons.names.xWing",
                successKey: "lessons.names.fish",
                hints: [],
            }],
        };
        const wrapper = mountScreen(pick);
        const tag = () => wrapper.get("[data-testid='lesson-tag']").text();

        expect(tag()).toContain("0");
        await tap(wrapper, 2, 2);

        expect(tag()).toContain("1");
    });

    it("should ask to go back", async () => {
        const wrapper = mountScreen();

        await wrapper.get("[data-testid='back-button']").trigger("click");

        expect(wrapper.emitted("back")).toHaveLength(1);
    });

    it("should switch language with the app", async () => {
        const wrapper = mountScreen();
        const before = explanation(wrapper);

        i18n.global.locale.value = "zh-Hant";
        await flushPromises();

        expect(explanation(wrapper)).not.toBe(before);
    });

    describe("the header's name", () => {
        const XYZ_WING: Lesson = { ...LESSON, id: "xyzWing" };
        const title = (wrapper: Screen) => wrapper.get("[data-testid='lesson-title']").text();

        it("should show the short name where the language has one", () => {
            const wrapper = mountScreen(XYZ_WING);

            expect(title(wrapper)).toBe(i18n.global.t("lessons.shortNames.xyzWing"));
            expect(title(wrapper)).not.toBe(nameOf("xyzWing"));
        });

        it("should show the full name where it has none", async () => {
            const wrapper = mountScreen(XYZ_WING);

            i18n.global.locale.value = "zh-Hant";
            await flushPromises();

            expect(title(wrapper)).toBe(i18n.global.t("lessons.names.xyzWing"));
        });

        // The title is resized to fit, so watching its size too would make the browser report a ResizeObserver loop
        it("should watch the header and its actions for the title's room, not the title", () => {
            const watched = new Set<Element>();
            vi.stubGlobal("ResizeObserver", class {
                observe(element: Element) { watched.add(element); }
                unobserve(element: Element) { watched.delete(element); }
                disconnect() { watched.clear(); }
            });
            try {
                const wrapper = mountScreen(XYZ_WING);
                const isWatched = (testId: string) => watched.has(wrapper.get(`[data-testid='${testId}']`).element);

                expect(["lesson-header", "back-button", "lesson-skip"].map(isWatched)).toEqual([true, true, true]);
                expect(isWatched("lesson-title")).toBe(false);
            } finally {
                vi.unstubAllGlobals();
            }
        });
    });

    describe("skipping to the end", () => {
        const skip = (wrapper: Screen) => wrapper.get("[data-testid='lesson-skip']");
        const skipDialog = (wrapper: Screen) => wrapper.find("[data-testid='lesson-skip-dialog']");
        const completion = (wrapper: Screen) => wrapper.find("[data-testid='lesson-complete']");
        const TWO_BEATS: Lesson = {
            ...LESSON,
            steps: [
                {
                    kind: "show",
                    stage: "explain",
                    board: BOARD,
                    marks: {},
                    beats: [
                        { textKey: "lessons.names.nakedPair", points: cell(0, 6), marks: { lit: [cell(0, 6)] } },
                        { textKey: "lessons.names.hiddenPair", points: cell(1, 6), marks: { lit: [cell(1, 6)] } },
                    ],
                },
                ...LESSON.steps,
            ],
        };
        const openDialog = async (wrapper: Screen) => {
            await skip(wrapper).trigger("click");
            await flushPromises();
        };

        it("should ask first, then finish the lesson and open the completion", async () => {
            const store = useLessonStore();
            const wrapper = mountScreen();
            await primary(wrapper).trigger("click");
            await flushPromises();

            await openDialog(wrapper);
            expect(skipDialog(wrapper).exists()).toBe(true);
            expect(store.isFinished("hiddenSingle")).toBe(false);
            await wrapper.get("[data-testid='lesson-skip-confirm']").trigger("click");
            await flushPromises();

            expect(store.isFinished("hiddenSingle")).toBe(true);
            expect(completion(wrapper).exists()).toBe(true);
            expect(skipDialog(wrapper).exists()).toBe(false);
        });

        it("should keep the player on the same beat when they keep going", async () => {
            const store = useLessonStore();
            const wrapper = mountScreen(TWO_BEATS);
            await primary(wrapper).trigger("click");
            await flushPromises();
            expect(explanation(wrapper)).toBe(nameOf("hiddenPair"));

            await openDialog(wrapper);
            await wrapper.get("[data-testid='lesson-skip-cancel']").trigger("click");
            await flushPromises();

            expect(skipDialog(wrapper).exists()).toBe(false);
            expect(explanation(wrapper)).toBe(nameOf("hiddenPair"));
            expect(store.isFinished("hiddenSingle")).toBe(false);
        });

        it("should close on a tap outside or Back, staying where the player was", async () => {
            const wrapper = mountScreen(TWO_BEATS);
            await primary(wrapper).trigger("click");
            await flushPromises();

            await openDialog(wrapper);
            await skipDialog(wrapper).trigger("click");
            await flushPromises();
            expect(skipDialog(wrapper).exists()).toBe(false);

            await openDialog(wrapper);
            handleBackButton(true);
            await flushPromises();
            expect(skipDialog(wrapper).exists()).toBe(false);
            expect(explanation(wrapper)).toBe(nameOf("hiddenPair"));
            expect(useLessonStore().isFinished("hiddenSingle")).toBe(false);
        });

        it("should go straight to the end of a lesson finished before", async () => {
            useLessonStore().finish("hiddenSingle");
            const wrapper = mountScreen();

            await openDialog(wrapper);

            expect(skipDialog(wrapper).exists()).toBe(false);
            expect(completion(wrapper).exists()).toBe(true);
        });

        it("should finish from an unsolved practice", async () => {
            const store = useLessonStore();
            const wrapper = mountScreen();
            await toPractice(wrapper);

            await openDialog(wrapper);
            await wrapper.get("[data-testid='lesson-skip-confirm']").trigger("click");
            await flushPromises();

            expect(completion(wrapper).exists()).toBe(true);
            expect(store.isFinished("hiddenSingle")).toBe(true);
        });

        it("should follow the language", async () => {
            const wrapper = mountScreen();
            await openDialog(wrapper);
            const before = skipDialog(wrapper).text();

            i18n.global.locale.value = "zh-Hant";
            await flushPromises();

            expect(skipDialog(wrapper).text()).not.toBe(before);
        });

        it("should not offer to skip on the closing step", async () => {
            useLessonStore().finish("hiddenSingle");
            const wrapper = mountScreen();

            await openDialog(wrapper);

            expect(wrapper.find("[data-testid='lesson-skip']").exists()).toBe(false);
        });
    });

    describe("the lesson bar", () => {
        const back = (wrapper: Screen) => wrapper.get("[data-testid='lesson-back']");
        const progress = (wrapper: Screen) => wrapper.get("[data-testid='lesson-progress']");
        const THREE_BEATS: Lesson = {
            id: "xWing",
            steps: [
                {
                    kind: "show",
                    stage: "explain",
                    board: BOARD,
                    marks: {},
                    beats: [
                        { textKey: "lessons.names.nakedPair", points: cell(0, 6), marks: { lit: [cell(0, 6)] } },
                        { textKey: "lessons.names.hiddenPair", points: cell(1, 6), marks: { lit: [cell(1, 6)] } },
                        { textKey: "lessons.names.nakedSubset", points: cell(2, 6), marks: { lit: [cell(2, 6)] } },
                    ],
                },
                { kind: "show", stage: "explain", board: BOARD, marks: {}, textKey: "lessons.names.fillingIn" },
            ],
        };

        it("should start with the previous button disabled and the first segment current", () => {
            const wrapper = mountScreen();

            expect(back(wrapper).attributes("disabled")).toBeDefined();
            expect(wrapper.find("[data-testid='lesson-tag']").exists()).toBe(true);
            const states = wrapper.findAll("[data-skin~='lesson-progress']").map(segment => segment.attributes("data-state"));
            expect(states).toEqual(["now", "rest", "rest", "rest", "rest"]);
        });

        it("should go back to the third beat of the step before", async () => {
            const wrapper = mountScreen(THREE_BEATS);
            for (let press = 0; press < 3; press++) {
                await primary(wrapper).trigger("click");
                await flushPromises();
            }
            expect(explanation(wrapper)).toBe(nameOf("fillingIn"));

            await back(wrapper).trigger("click");
            await flushPromises();

            expect(explanation(wrapper)).toBe(nameOf("nakedSubset"));
        });

        it("should keep the main action disabled on an unsolved practice", async () => {
            const wrapper = mountScreen();
            await toPractice(wrapper);

            expect(primary(wrapper).attributes("disabled")).toBeDefined();
            expect(wrapper.find("[data-testid='lesson-hint-button']").exists()).toBe(true);
        });

        it("should follow the step on its progress strip, which taps never move", async () => {
            const wrapper = mountScreen();
            expect(progress(wrapper).attributes("role")).toBe("progressbar");
            expect(progress(wrapper).attributes("aria-valuenow")).toBe("1");
            expect(progress(wrapper).attributes("aria-valuemax")).toBe("5");

            await primary(wrapper).trigger("click");
            await flushPromises();
            expect(progress(wrapper).attributes("aria-valuenow")).toBe("2");

            for (const segment of wrapper.findAll("[data-skin~='lesson-progress']")) await segment.trigger("click");
            await progress(wrapper).trigger("click");
            await flushPromises();
            expect(progress(wrapper).attributes("aria-valuenow")).toBe("2");
            const states = wrapper.findAll("[data-skin~='lesson-progress']").map(segment => segment.attributes("data-state"));
            expect(states).toEqual(["past", "now", "rest", "rest", "rest"]);
        });

        it("should hold no step arrows, no step dots and no panel", () => {
            const wrapper = mountScreen();

            expect(wrapper.find("[data-testid='lesson-panel']").exists()).toBe(false);
            expect(wrapper.find("[data-testid='lesson-explanation-region']").exists()).toBe(false);
            expect(wrapper.find("[data-testid^='lesson-dot']").exists()).toBe(false);
            expect(wrapper.find("[data-testid='lesson-next']").exists()).toBe(false);
            expect(wrapper.find("[data-testid='lesson-previous']").exists()).toBe(false);
        });

        it("should switch language: the tag, the hint, the main action and the names of the previous button and the strip", async () => {
            const wrapper = mountScreen();
            await toPractice(wrapper);
            const read = () => [
                wrapper.get("[data-testid='lesson-tag']").text(),
                secondary(wrapper).text(),
                primary(wrapper).text(),
                back(wrapper).attributes("aria-label"),
                progress(wrapper).attributes("aria-label"),
            ];
            const english = read();

            i18n.global.locale.value = "zh-Hant";
            await flushPromises();

            const chinese = read();
            english.forEach((words, index) => {
                expect(words).toBeTruthy();
                expect(chinese[index]).not.toBe(words);
            });
        });

        it("should not show on the closing step", async () => {
            const wrapper = mountScreen({ id: "rules", steps: [LESSON.steps[4]] });
            await flushPromises();

            expect(wrapper.find("[data-testid='lesson-bar']").exists()).toBe(false);
        });

        // One card of three parts: the title row, the progress strip, the action row
        const partsOf = (wrapper: Screen) => [...wrapper.get("[data-testid='lesson-bar']").element.children]
            .map(child => child.getAttribute("data-testid"));
        const testIdsIn = (wrapper: Screen, part: string) => wrapper.get(`[data-testid='${part}']`).findAll("[data-testid]")
            .map(element => element.attributes("data-testid"));

        it("should stand the tag and the replay in the title row, above the strip", async () => {
            const wrapper = mountScreen(THREE_BEATS);
            await primary(wrapper).trigger("click");
            await flushPromises();

            expect(partsOf(wrapper)).toEqual(["lesson-bar-title", "lesson-progress", "lesson-bar-actions"]);
            expect(testIdsIn(wrapper, "lesson-bar-title")).toEqual(expect.arrayContaining(["lesson-tag", "lesson-replay"]));
        });

        it("should hold only the previous button, the hint and the main action in the action row", async () => {
            const wrapper = mountScreen();
            await toPractice(wrapper);

            expect(testIdsIn(wrapper, "lesson-bar-actions")).toEqual(["lesson-back", "lesson-hint-button", "lesson-primary"]);
        });
    });

    // A practice's bubble only tells, so a tap on it lands on the cell under it; an explanation's goes on a beat
    describe("taps on the bubble", () => {
        const pointerEventsOf = (wrapper: Screen) => wrapper.get<HTMLElement>("[data-testid='lesson-coach']").element.style.pointerEvents;

        it("should let taps through a practice's bubble, with the reason for a wrong answer shown", async () => {
            const wrapper = mountScreen();
            await toPractice(wrapper);
            await tap(wrapper, 1, 3);
            expect(wrapper.find("[data-testid='lesson-wrong']").exists()).toBe(true);

            expect(pointerEventsOf(wrapper)).toBe("none");
        });

        it("should take taps on an explanation's bubble", () => {
            const wrapper = mountScreen();

            expect(pointerEventsOf(wrapper)).toBe("auto");
        });
    });

    // The button at the title row's right end hides the bubble for the sentence on screen
    describe("hiding the bubble", () => {
        const hide = (wrapper: Screen) => wrapper.get("[data-testid='lesson-hide']");
        const toggle = async (wrapper: Screen) => {
            await hide(wrapper).trigger("click");
            await flushPromises();
        };
        // jsdom keeps an element's computed style from its first reading, so the bubble's own visibility is read
        const bubbleShows = (wrapper: Screen) => {
            const bubble = wrapper.find<HTMLElement>("[data-testid='lesson-coach']");
            return bubble.exists() && bubble.element.style.visibility !== "hidden";
        };
        const TWO_BEATS: Lesson = {
            id: "xWing",
            steps: [
                {
                    kind: "show",
                    stage: "explain",
                    board: BOARD,
                    marks: {},
                    beats: [
                        { textKey: "lessons.names.nakedPair", points: cell(0, 6), marks: { lit: [cell(0, 6)] } },
                        { textKey: "lessons.names.hiddenPair", points: cell(1, 6), marks: { lit: [cell(1, 6)] } },
                    ],
                },
                { kind: "done", stage: "done", board: BOARD, marks: {}, takeawayKey: "lessons.names.xyWing" },
            ],
        };

        it("should take the bubble off and leave the board as it is, then show the same sentence again", async () => {
            const wrapper = mountScreen(LESSONS.rules);
            const sentence = explanation(wrapper);
            const board = wrapper.get("[data-testid='lesson-board']").html();
            const name = hide(wrapper).attributes("aria-label");
            expect(hide(wrapper).attributes("aria-pressed")).toBe("false");

            await toggle(wrapper);

            expect(bubbleShows(wrapper)).toBe(false);
            expect(hide(wrapper).attributes("aria-pressed")).toBe("true");
            expect(hide(wrapper).attributes("aria-label")).toBe(name);
            expect(wrapper.get("[data-testid='lesson-board']").html()).toBe(board);

            await toggle(wrapper);

            expect(bubbleShows(wrapper)).toBe(true);
            expect(hide(wrapper).attributes("aria-pressed")).toBe("false");
            expect(explanation(wrapper)).toBe(sentence);
        });

        it("should bring the bubble back with the next beat's sentence", async () => {
            const wrapper = mountScreen(TWO_BEATS);
            await toggle(wrapper);

            await primary(wrapper).trigger("click");
            await flushPromises();

            expect(bubbleShows(wrapper)).toBe(true);
            expect(explanation(wrapper)).toBe(nameOf("hiddenPair"));
            expect(hide(wrapper).attributes("aria-pressed")).toBe("false");
        });

        it("should bring the bubble back with the reason for a wrong answer", async () => {
            const wrapper = mountScreen();
            await toPractice(wrapper);
            await toggle(wrapper);

            await tap(wrapper, 1, 3);

            expect(bubbleShows(wrapper)).toBe(true);
            expect(wrapper.find("[data-testid='lesson-prompt']").exists()).toBe(true);
            expect(wrapper.find("[data-testid='lesson-wrong']").exists()).toBe(true);
        });

        it("should hide a bubble that stands above the bar", async () => {
            const wrapper = mountScreen({ id: "hiddenSingle", steps: LESSONS.hiddenSingle.steps.slice(15) });
            await flushPromises();
            expect(wrapper.get("[data-testid='lesson-coach']").attributes("data-place")).toBe("docked");

            await toggle(wrapper);

            expect(bubbleShows(wrapper)).toBe(false);
        });

        // Hidden Single opens on a step of one beat, with no replay, before a step of two
        it("should keep the button at the title row's end when the replay comes in", async () => {
            const wrapper = mountScreen(LESSONS.hiddenSingle);
            const last = () => wrapper.get("[data-testid='lesson-bar-title']").element.lastElementChild?.getAttribute("data-testid");
            expect(wrapper.find("[data-testid='lesson-replay']").exists()).toBe(false);
            expect(last()).toBe("lesson-hide");

            await primary(wrapper).trigger("click");
            await flushPromises();

            expect(wrapper.find("[data-testid='lesson-replay']").exists()).toBe(true);
            expect(last()).toBe("lesson-hide");
        });

        it("should not show the button on the step that shows the hint menu", async () => {
            const wrapper = mountScreen(LESSONS.fillingIn);
            await walkFillingIn(wrapper, "hint");

            expect(wrapper.find("[data-testid='lesson-hide']").exists()).toBe(false);
        });

        it("should switch the button's name with the language and keep the bubble hidden and the button pressed", async () => {
            const wrapper = mountScreen(LESSONS.rules);
            await toggle(wrapper);
            const english = hide(wrapper).attributes("aria-label");

            i18n.global.locale.value = "zh-Hant";
            await flushPromises();

            expect(english).toBeTruthy();
            expect(hide(wrapper).attributes("aria-label")).not.toBe(english);
            expect(hide(wrapper).attributes("aria-pressed")).toBe("true");
            expect(bubbleShows(wrapper)).toBe(false);
        });
    });

    // On a window wider than the page, the lesson screen is the page's column, which clips what runs past it: a bubble
    // pointing at a cell at the board's edge stays inside the column, its tail still over the cell
    describe("the bubble on a window wider than the page", () => {
        // A 768px window, the page's column 64–704; the grid 576px wide from 84, 64px cells, the header on top and
        // the bar at 950
        const COLUMN = { left: 64, width: 640 };
        const GRID_LEFT = 84;
        const GRID_TOP = 150;
        const CELL = 64;
        const EDGE_LESSON: Lesson = {
            id: "hiddenSingle",
            steps: [
                { kind: "show", stage: "explain", board: BOARD, marks: { lit: [cell(4, 0)] }, textKey: "lessons.names.rules" },
                { kind: "show", stage: "explain", board: BOARD, marks: { lit: [cell(4, 8)] }, textKey: "lessons.names.fillingIn" },
                { kind: "done", stage: "done", board: BOARD, marks: {}, takeawayKey: "lessons.names.xyWing" },
            ],
        };

        const box = (left: number, top: number, width: number, height: number) =>
            ({ left, top, width, height, right: left + width, bottom: top + height, x: left, y: top, toJSON: () => ({}) }) as DOMRect;

        beforeEach(() => {
            vi.spyOn(Element.prototype, "clientWidth", "get").mockImplementation(function (this: Element) {
                return this === document.documentElement ? 768 : 0;
            });
            vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
                const testId = this.getAttribute("data-testid") ?? "";
                const at = /^lesson-cell-(\d)-(\d)$/.exec(testId);
                if (at !== null) return box(GRID_LEFT + Number(at[2]) * CELL, GRID_TOP + Number(at[1]) * CELL, CELL, CELL);
                if (testId === "lesson-screen") return box(COLUMN.left, 0, COLUMN.width, 1024);
                if (testId === "lesson-header") return box(COLUMN.left + 20, 20, 600, 40);
                if (testId === "lesson-bar") return box(COLUMN.left + 20, 950, 600, 56);
                return box(0, 0, 0, 0);
            });
        });

        afterEach(() => {
            vi.restoreAllMocks();
        });

        const bubbleAcross = async (wrapper: Screen) => {
            await flushPromises();
            const style = (wrapper.get("[data-testid='lesson-coach']").element as HTMLElement).style;
            const left = Number.parseFloat(style.left);
            return { left, right: left + Number.parseFloat(style.width) };
        };

        it("should keep a bubble pointing at the board's first column inside the page's column", async () => {
            const wrapper = mountScreen(EDGE_LESSON);

            const { left } = await bubbleAcross(wrapper);

            expect(left).toBeGreaterThanOrEqual(12);
        });

        it("should keep a bubble pointing at the board's last column inside the page's column", async () => {
            const wrapper = mountScreen(EDGE_LESSON);
            await primary(wrapper).trigger("click");

            const { right } = await bubbleAcross(wrapper);

            expect(right).toBeLessThanOrEqual(COLUMN.width - 12);
        });
    });

    describe("the bubble tells every sentence", () => {
        const bubble = (wrapper: Screen) => wrapper.get("[data-testid='lesson-coach']");
        const solveHere = async (wrapper: Screen) => { await tap(wrapper, 2, 4); };

        it("should tell an explanation told at once, once", () => {
            const wrapper = mountScreen(LESSONS.rules);

            expect(wrapper.findAll("[data-testid='lesson-coach']")).toHaveLength(1);
            expect(bubble(wrapper).text()).toBe(i18n.global.t("lessons.content.rules.row"));
            expect(bubble(wrapper).element.tagName).toBe("BUTTON");
        });

        it("should go on from an explanation told at once when the board is tapped, as from one told in beats", async () => {
            const wrapper = mountScreen(LESSONS.rules);

            await tap(wrapper, 8, 8);

            expect(bubble(wrapper).text()).toBe(i18n.global.t("lessons.content.rules.column"));
        });

        it("should keep a practice's prompt, with the reason for a wrong tap under it", async () => {
            const wrapper = mountScreen();
            await toPractice(wrapper);

            await tap(wrapper, 0, 5);

            expect(bubble(wrapper).get("[data-testid='lesson-prompt']").text()).toBe(nameOf("pointing"));
            expect(bubble(wrapper).get("[data-testid='lesson-wrong']").attributes("role")).toBe("alert");
        });

        it("should show a hint under the prompt in place of the reason", async () => {
            const wrapper = mountScreen();
            await toPractice(wrapper);
            await tap(wrapper, 0, 5);

            await secondary(wrapper).trigger("click");
            await flushPromises();

            expect(bubble(wrapper).get("[data-testid='lesson-prompt']").text()).toBe(nameOf("pointing"));
            expect(bubble(wrapper).get("[data-testid='lesson-hint']").text()).toBe(nameOf("nakedPair"));
            expect(bubble(wrapper).find("[data-testid='lesson-wrong']").exists()).toBe(false);
        });

        it("should hold only the closing sentence once the practice is solved", async () => {
            const wrapper = mountScreen();
            await toPractice(wrapper);

            await solveHere(wrapper);

            expect(bubble(wrapper).text()).toBe(nameOf("claiming"));
            expect(bubble(wrapper).find("[data-testid='lesson-prompt']").exists()).toBe(false);
        });

        it("should not be a button on a practice, nor take focus", async () => {
            const wrapper = mountScreen();
            await toPractice(wrapper);

            expect(bubble(wrapper).element.tagName).not.toBe("BUTTON");
            expect(bubble(wrapper).attributes("tabindex")).toBeUndefined();
        });

        it("should show no count of beats on X-Wing's caseOne", async () => {
            const wrapper = mountScreen(LESSONS.xWing);
            const steps = LESSONS.xWing.steps;
            const caseOne = steps.findIndex(step => showStepName(step) === "lessons.content.xWing.caseOne");
            const presses = steps.slice(0, caseOne).reduce((sum, step) => sum + (step.kind === "show" ? step.beats?.length ?? 1 : 1), 0);
            for (let press = 0; press < presses; press++) {
                await primary(wrapper).trigger("click");
                await flushPromises();
            }

            expect(bubble(wrapper).text()).toBe(i18n.global.t("lessons.content.xWing.caseOneBeat1"));
            expect(bubble(wrapper).text()).not.toContain("1/2");
        });

        it("should switch language", async () => {
            const wrapper = mountScreen(LESSONS.rules);
            const before = bubble(wrapper).text();

            i18n.global.locale.value = "zh-Hant";
            await flushPromises();

            expect(bubble(wrapper).text()).not.toBe(before);
        });

        it("should stand docked above the bar on Hidden Single's independent practice", async () => {
            const alone = LESSONS.hiddenSingle.steps.find(step => step.kind === "place" && step.stage === "alone");
            if (alone === undefined) throw new Error("Hidden Single has an independent practice");
            const wrapper = mountScreen({ id: "hiddenSingle", steps: [alone] });
            await flushPromises();

            expect(bubble(wrapper).attributes("data-place")).toBe("docked");
            expect(bubble(wrapper).find(".lesson-coach-tail").exists()).toBe(false);
        });
    });

    describe("a practice that offers no hint", () => {
        it.each([1, 3, 5, 7])("should show no hint button on Filling in's step %i, counted from 0", async (step) => {
            const wrapper = mountScreen(LESSONS.fillingIn);
            await walkFillingIn(wrapper, step);

            expect(primary(wrapper).attributes("disabled")).toBeDefined();
            expect(wrapper.find("[data-testid='lesson-hint-button']").exists()).toBe(false);
        });

        it("should show the hint button on Hidden Single's practice", () => {
            const place = LESSONS.hiddenSingle.steps.find(step => step.kind === "place");
            if (place === undefined) throw new Error("Hidden Single has a place practice");
            const wrapper = mountScreen({ id: "hiddenSingle", steps: [place] });

            expect(wrapper.find("[data-testid='lesson-hint-button']").exists()).toBe(true);
        });
    });

    describe("pointing a stuck player to the hint", () => {
        const nudgeText = () => i18n.global.messages.value.en.lessons.common.nudge;
        // Row 1, column 6 is empty, but column 6 has a 3
        const missThreeTimes = async (wrapper: Screen) => {
            for (let miss = 0; miss < 3; miss++) await tap(wrapper, 0, 5);
        };

        afterEach(() => { vi.useRealTimers(); });

        it("should flash the hint button and add a word on the hint after three wrong answers", async () => {
            const wrapper = mountScreen();
            await toPractice(wrapper);
            await tap(wrapper, 0, 5);
            expect(secondary(wrapper).attributes("data-nudge")).toBeUndefined();

            await missThreeTimes(wrapper);

            expect(secondary(wrapper).attributes("data-nudge")).toBe("flash");
            expect(explanation(wrapper)).toContain(nudgeText());
        });

        it("should start the count again when the player leaves the step and comes back", async () => {
            const wrapper = mountScreen();
            await toPractice(wrapper);
            await missThreeTimes(wrapper);

            await wrapper.get("[data-testid='lesson-back']").trigger("click");
            await wrapper.get("[data-testid='lesson-primary']").trigger("click");
            await flushPromises();

            expect(secondary(wrapper).attributes("data-nudge")).toBeUndefined();
            expect(explanation(wrapper)).not.toContain(nudgeText());
        });

        it("should count the ten seconds again after a tap that changes nothing", async () => {
            vi.useFakeTimers();
            const wrapper = mountScreen(PICK_LESSON);
            // The first tap keeps the step's state from then on
            await tap(wrapper, 0, 3);
            vi.advanceTimersByTime(9_000);

            await tap(wrapper, 0, 3);
            vi.advanceTimersByTime(1_000);
            await flushPromises();

            expect(secondary(wrapper).attributes("data-nudge")).toBeUndefined();
        });

        it("should keep the hint button lit without flashing when motion is off", async () => {
            useSettingsStore().motionEffects = false;
            const wrapper = mountScreen();
            await toPractice(wrapper);

            await missThreeTimes(wrapper);

            expect(secondary(wrapper).attributes("data-nudge")).toBe("still");
        });

        it("should leave a hint's own words alone while it nudges", async () => {
            vi.useFakeTimers();
            const wrapper = mountScreen();
            await toPractice(wrapper);
            await secondary(wrapper).trigger("click");
            await flushPromises();

            vi.advanceTimersByTime(10_000);
            await flushPromises();

            expect(secondary(wrapper).attributes("data-nudge")).toBe("flash");
            expect(explanation(wrapper)).toContain(nameOf("nakedPair"));
            expect(explanation(wrapper)).not.toContain(nudgeText());
        });
    });

    describe("frames and taps", () => {
        // Row 1 (from 0: [0]) holds 2 and 6 at columns 4 and 5, a 7 at column 7; the frames follow the beats
        const FRAMES_LESSON: Lesson = {
            id: "hiddenSingle",
            steps: [
                {
                    kind: "show",
                    stage: "explain",
                    board: BOARD,
                    marks: { range: [cell(0, 0), cell(0, 1), cell(0, 2)] },
                    beats: [
                        { textKey: "lessons.names.nakedPair", points: cell(0, 1), marks: { framed: [cell(0, 0), cell(0, 1), cell(0, 2)] } },
                        { textKey: "lessons.names.hiddenPair", points: cell(0, 1), marks: {} },
                        { textKey: "lessons.names.xWing", points: cell(0, 6), marks: { targets: [cell(0, 6), cell(1, 4)], framed: [cell(0, 6), cell(1, 4)] } },
                    ],
                },
                {
                    kind: "light",
                    stage: "follow",
                    board: BOARD,
                    marks: { tapHere: [cell(0, 6)] },
                    digit: 7,
                    answer: cell(0, 6),
                    wrongKey: "lessons.names.fish",
                    promptKey: "lessons.names.pointing",
                    successKey: "lessons.names.claiming",
                    hints: [],
                },
                {
                    kind: "fill",
                    stage: "follow",
                    board: BOARD,
                    marks: { framed: [cell(2, 3)], tapHere: [cell(2, 3)] },
                    rule: "answer",
                    required: 1,
                    area: [cell(2, 3)],
                    promptKey: "lessons.names.xWing",
                    successKey: "lessons.names.fish",
                    hints: [],
                },
            ],
        };
        const frames = (wrapper: Screen) => wrapper.findAll("[data-skin~='step-frame']");
        const ripples = (wrapper: Screen) => wrapper.findAll("[data-testid^='lesson-tap-']");
        const press = async (wrapper: Screen, testId: string) => {
            await wrapper.get(`[data-testid='${testId}']`).trigger("click");
            await flushPromises();
        };
        // Through the three beats to the practice
        const toLight = async (wrapper: Screen) => {
            for (let beat = 0; beat < 3; beat++) await press(wrapper, "lesson-primary");
        };

        it("should draw one frame round a run of adjacent cells, placed over them", () => {
            const wrapper = mountScreen(FRAMES_LESSON);

            expect(frames(wrapper)).toHaveLength(1);
            const style = frames(wrapper)[0].attributes("style");
            expect(style).toContain("left: 0%");
            expect(style).toContain("top: 0%");
            expect(style).toContain(`width: ${(3 / 9) * 100}%`);
            expect(style).toContain(`height: ${(1 / 9) * 100}%`);
            expect(frames(wrapper)[0].attributes("data-shape")).toBe("run");
        });

        it("should draw a frame for each cell apart from the others", async () => {
            const wrapper = mountScreen(FRAMES_LESSON);
            await press(wrapper, "lesson-primary");
            await press(wrapper, "lesson-primary");

            expect(frames(wrapper)).toHaveLength(2);
            expect(frames(wrapper).map(frame => frame.attributes("data-shape"))).toEqual(["cell", "cell"]);
        });

        it("should light a frame up as its beat is reached going forward, and not again on a beat that keeps it", async () => {
            const wrapper = mountScreen(FRAMES_LESSON);
            expect(frames(wrapper)[0].attributes("data-frame-joining")).toBe("");

            await press(wrapper, "lesson-primary");
            expect(frames(wrapper)[0].attributes("data-frame-joining")).toBeUndefined();

            await press(wrapper, "lesson-primary");
            expect(frames(wrapper).every(frame => frame.attributes("data-frame-joining") === "")).toBe(true);
        });

        it("should show a frame gone back to without lighting it up", async () => {
            const wrapper = mountScreen(FRAMES_LESSON);
            await press(wrapper, "lesson-primary");
            await press(wrapper, "lesson-primary");

            await press(wrapper, "lesson-back");

            expect(frames(wrapper)).toHaveLength(1);
            expect(frames(wrapper)[0].attributes("data-frame-joining")).toBeUndefined();
        });

        it("should never light a frame up with motion off", () => {
            useSettingsStore().motionEffects = false;
            const wrapper = mountScreen(FRAMES_LESSON);

            expect(frames(wrapper)).toHaveLength(1);
            expect(frames(wrapper)[0].attributes("data-frame-joining")).toBeUndefined();
        });

        it("should show where to tap until it is tapped", async () => {
            const wrapper = mountScreen(FRAMES_LESSON);
            expect(ripples(wrapper)).toHaveLength(0);

            await toLight(wrapper);
            expect(ripples(wrapper).map(ripple => ripple.attributes("data-testid"))).toEqual(["lesson-tap-0-6"]);

            await tap(wrapper, 0, 6);
            expect(ripples(wrapper)).toHaveLength(0);
        });

        // The player needs it to know what to do, so it keeps moving with motion off
        it("should show where to tap with motion off too", async () => {
            useSettingsStore().motionEffects = false;
            const wrapper = mountScreen(FRAMES_LESSON);

            await toLight(wrapper);

            expect(ripples(wrapper)).toHaveLength(1);
        });

        it("should stop showing where to tap once that cell is chosen", async () => {
            const wrapper = mountScreen(FRAMES_LESSON);
            await toLight(wrapper);
            await tap(wrapper, 0, 6);
            await press(wrapper, "lesson-primary");
            expect(ripples(wrapper).map(ripple => ripple.attributes("data-testid"))).toEqual(["lesson-tap-2-3"]);
            expect(frames(wrapper)[0].attributes("data-frame-joining")).toBeUndefined();

            await tap(wrapper, 2, 3);

            expect(ripples(wrapper)).toHaveLength(0);
        });

        // A chosen cell draws its own frame, so the beat's frame round it would be a second
        it("should leave a cell framed alone to its own frame once it is chosen", async () => {
            const wrapper = mountScreen(FRAMES_LESSON);
            await toLight(wrapper);
            await tap(wrapper, 0, 6);
            await press(wrapper, "lesson-primary");
            expect(frames(wrapper)).toHaveLength(1);

            await tap(wrapper, 2, 3);

            expect(frames(wrapper)).toHaveLength(0);
        });
    });

    describe("a step that lights up in beats", () => {
        // Rows 1 and 2, column 7 (from 0: [0][6], [1][6]) hold a 7 and a 9 and light in the step's two beats
        const BEATS_LESSON: Lesson = {
            id: "xWing",
            steps: [
                {
                    kind: "show",
                    stage: "explain",
                    board: BOARD,
                    marks: { pattern: [cell(0, 6), cell(1, 6)] },
                    beats: [
                        { textKey: "lessons.names.nakedPair", points: cell(0, 6), marks: { lit: [cell(0, 6)] } },
                        { textKey: "lessons.names.hiddenPair", points: cell(1, 6), marks: { lit: [cell(1, 6)] } },
                    ],
                },
                { kind: "show", stage: "explain", board: BOARD, marks: {}, textKey: "lessons.names.fillingIn" },
            ],
        };
        const replay = (wrapper: Screen) => wrapper.find("[data-testid='lesson-replay']");
        const variantOf = (wrapper: Screen, row: number) => wrapper.get(`[data-testid='lesson-cell-${row}-6']`).attributes("data-variant");
        const variantOfLitCell = (wrapper: Screen) => variantOf(wrapper, 0);
        const press = async (wrapper: Screen, testId: string) => {
            await wrapper.get(`[data-testid='${testId}']`).trigger("click");
            await flushPromises();
        };

        it("should offer a replay button on a step with beats only", async () => {
            const wrapper = mountScreen(BEATS_LESSON);
            expect(replay(wrapper).exists()).toBe(true);

            await press(wrapper, "lesson-primary");
            await press(wrapper, "lesson-primary");
            expect(replay(wrapper).exists()).toBe(false);
        });

        it("should show the step's first beat at once, and keep it on replay", async () => {
            const wrapper = mountScreen(BEATS_LESSON);
            expect(variantOfLitCell(wrapper)).toBe("answer");

            await replay(wrapper).trigger("click");
            await flushPromises();
            expect(variantOfLitCell(wrapper)).toBe("answer");
        });

        it("should go through the beats on Next before the next step", async () => {
            const wrapper = mountScreen(BEATS_LESSON);
            expect(variantOf(wrapper, 1)).toBe("pattern");

            await press(wrapper, "lesson-primary");
            expect(variantOf(wrapper, 1)).toBe("answer");
            expect(replay(wrapper).exists()).toBe(true);

            await press(wrapper, "lesson-primary");
            expect(replay(wrapper).exists()).toBe(false);
        });

        it("should go back through the beats on the bar's back button, to the step's last beat", async () => {
            const wrapper = mountScreen(BEATS_LESSON);
            await press(wrapper, "lesson-primary");
            await press(wrapper, "lesson-primary");

            await press(wrapper, "lesson-back");
            expect(variantOf(wrapper, 1)).toBe("answer");

            await press(wrapper, "lesson-back");
            expect(variantOf(wrapper, 0)).toBe("answer");
            expect(variantOf(wrapper, 1)).toBe("pattern");
        });

        it("should go back to the first beat on replay", async () => {
            const wrapper = mountScreen(BEATS_LESSON);
            await press(wrapper, "lesson-primary");

            await press(wrapper, "lesson-replay");

            expect(variantOf(wrapper, 0)).toBe("answer");
            expect(variantOf(wrapper, 1)).toBe("pattern");
        });

        const bubble = (wrapper: Screen) => wrapper.find("[data-testid='lesson-coach']");

        // One cell to point at, one sentence: a count of 1/1 and a replay of the same say nothing
        it("should tell a step of one beat in a bubble, with no count and no replay", () => {
            const wrapper = mountScreen({
                id: "xWing",
                steps: [{
                    kind: "show",
                    stage: "explain",
                    board: BOARD,
                    marks: {},
                    beats: [{ textKey: "lessons.names.nakedPair", points: cell(0, 6), marks: { lit: [cell(0, 6)] } }],
                }],
            });

            expect(bubble(wrapper).text()).toContain(nameOf("nakedPair"));
            expect(bubble(wrapper).find(".lesson-coach-count").exists()).toBe(false);
            expect(replay(wrapper).exists()).toBe(false);
        });

        it("should tell the beat beside its cell in a bubble, with no count", () => {
            const wrapper = mountScreen(BEATS_LESSON);

            expect(bubble(wrapper).text()).toBe(nameOf("nakedPair"));
            expect(bubble(wrapper).attributes("data-skin")?.split(" ")).toContain("coach");
        });

        it("should go on a beat when the bubble is tapped", async () => {
            const wrapper = mountScreen(BEATS_LESSON);

            await press(wrapper, "lesson-coach");

            expect(variantOf(wrapper, 1)).toBe("answer");
            expect(bubble(wrapper).text()).toBe(nameOf("hiddenPair"));
        });

        // Each beat brings a bubble of its own, so a keyboard's focus is handed on, to the next explanation's bubble too
        it("should keep the keyboard's focus on the bubble beat after beat and step after step", async () => {
            const lesson: Lesson = { ...BEATS_LESSON, steps: [...BEATS_LESSON.steps, BEATS_LESSON.steps[0]] };
            const wrapper = mount(LessonScreen, { props: { lesson }, attachTo: document.body });
            try {
                (bubble(wrapper).element as HTMLElement).focus();

                await press(wrapper, "lesson-coach");
                expect(document.activeElement).toBe(bubble(wrapper).element);

                await press(wrapper, "lesson-coach");
                expect(bubble(wrapper).text()).toBe(nameOf("fillingIn"));
                expect(document.activeElement).toBe(bubble(wrapper).element);

                await press(wrapper, "lesson-coach");
                expect(bubble(wrapper).text()).toBe(nameOf("nakedPair"));
                expect(document.activeElement).toBe(bubble(wrapper).element);
            } finally {
                wrapper.unmount();
            }
        });

        it("should leave the focus alone when the bubble is tapped without it", async () => {
            const wrapper = mount(LessonScreen, { props: { lesson: BEATS_LESSON }, attachTo: document.body });
            try {
                await press(wrapper, "lesson-coach");

                expect(document.activeElement).toBe(document.body);
            } finally {
                wrapper.unmount();
            }
        });

        it("should go on a beat when the board is tapped, and on to the next step from the last", async () => {
            const wrapper = mountScreen(BEATS_LESSON);

            await tap(wrapper, 4, 4);
            expect(variantOf(wrapper, 1)).toBe("answer");

            await tap(wrapper, 4, 4);
            expect(bubble(wrapper).text()).toBe(nameOf("fillingIn"));
            expect(replay(wrapper).exists()).toBe(false);
        });

        // Fonts load and words wrap after a bubble is placed, so its own size is watched: each beat's bubble anew
        it("should watch the size of the bubble on the board, beat after beat", async () => {
            const watched = new Set<Element>();
            vi.stubGlobal("ResizeObserver", class {
                observe(element: Element) { watched.add(element); }
                unobserve(element: Element) { watched.delete(element); }
                disconnect() { watched.clear(); }
            });
            try {
                const wrapper = mountScreen(BEATS_LESSON);
                await flushPromises();
                expect(watched.has(bubble(wrapper).element)).toBe(true);

                await press(wrapper, "lesson-coach");

                expect(watched.has(bubble(wrapper).element)).toBe(true);
            } finally {
                vi.unstubAllGlobals();
            }
        });

        it("should tell the beat in the player's language", async () => {
            const wrapper = mountScreen(BEATS_LESSON);
            const english = bubble(wrapper).text();

            i18n.global.locale.value = "zh-Hant";
            await flushPromises();

            expect(bubble(wrapper).text()).not.toBe(english);
        });

        it("should name the replay button in the player's language", async () => {
            const wrapper = mountScreen(BEATS_LESSON);
            const english = replay(wrapper).attributes("aria-label");

            i18n.global.locale.value = "zh-Hant";
            await flushPromises();

            expect(english).toBeTruthy();
            expect(replay(wrapper).attributes("aria-label")).not.toBe(english);
        });
    });

    describe("a step told on the Settings screen", () => {
        const SETTINGS_LESSON: Lesson = {
            id: "fillingIn",
            steps: [
                {
                    kind: "show",
                    stage: "explain",
                    board: BOARD,
                    marks: {},
                    settings: "input",
                    beats: [
                        { textKey: "lessons.names.nakedPair", framed: ["autoNotesAtStart"] },
                        { textKey: "lessons.names.hiddenPair", framed: ["autoNotesAtStart", "autoRemoveNotes"] },
                    ],
                },
                { kind: "show", stage: "explain", board: BOARD, marks: {}, textKey: "lessons.names.fillingIn" },
            ],
        };
        const scene = (wrapper: Screen) => wrapper.find("[data-testid='lesson-settings-scene']");
        const toggles = (wrapper: Screen) => scene(wrapper).findAll("[data-toggle]");
        const framed = (wrapper: Screen) => toggles(wrapper).filter(toggle => toggle.attributes("data-framed") !== undefined).map(toggle => toggle.attributes("data-toggle"));
        const press = async (wrapper: Screen, selector: string) => {
            await wrapper.get(selector).trigger("click");
            await flushPromises();
        };

        it("should show the Settings group's toggles, all on, in place of the board", () => {
            const wrapper = mountScreen(SETTINGS_LESSON);

            expect(wrapper.get("[data-testid='lesson-screen']").attributes("data-scene")).toBe("settings");
            expect(toggles(wrapper).map(toggle => toggle.attributes("data-toggle"))).toEqual(["floatingDigitPad", "doubleTapFill", "autoNotesAtStart", "autoRemoveNotes"]);
            expect(toggles(wrapper).every(toggle => toggle.attributes("aria-pressed") === "true")).toBe(true);
            expect(scene(wrapper).attributes("aria-hidden")).toBe("true");
            expect(scene(wrapper).find("[inert]").exists()).toBe(true);
        });

        it("should frame the toggles each beat names, with the style's lesson frame", async () => {
            const wrapper = mountScreen(SETTINGS_LESSON);
            expect(framed(wrapper)).toEqual(["autoNotesAtStart"]);
            expect(scene(wrapper).get("[data-testid='lesson-settings-frame']").attributes("data-skin")).toBe("step-frame");

            await press(wrapper, "[data-testid='lesson-primary']");

            expect(framed(wrapper)).toEqual(["autoNotesAtStart", "autoRemoveNotes"]);
        });

        it("should tell the beat in a bubble, with no count", () => {
            const wrapper = mountScreen(SETTINGS_LESSON);
            const bubble = wrapper.get("[data-testid='lesson-coach']");

            expect(bubble.text()).toBe(nameOf("nakedPair"));
        });

        it("should go on a beat when a toggle is tapped, leaving the setting as it was", async () => {
            const settings = useSettingsStore();
            settings.setAutoNotesAtStart(false);
            const wrapper = mountScreen(SETTINGS_LESSON);

            await press(wrapper, "[data-toggle='autoNotesAtStart']");

            expect(framed(wrapper)).toEqual(["autoNotesAtStart", "autoRemoveNotes"]);
            expect(settings.autoNotesAtStart).toBe(false);
        });

        it("should show the board again on a step told on it", async () => {
            const wrapper = mountScreen(SETTINGS_LESSON);

            await press(wrapper, "[data-testid='lesson-primary']");
            await press(wrapper, "[data-testid='lesson-primary']");

            expect(scene(wrapper).exists()).toBe(false);
            expect(wrapper.get("[data-testid='lesson-screen']").attributes("data-scene")).toBeUndefined();
        });

        it("should light the frame up as a beat moves it going forward, and not going back or with motion off", async () => {
            const frame = (wrapper: Screen) => scene(wrapper).get("[data-testid='lesson-settings-frame']");
            const wrapper = mountScreen(SETTINGS_LESSON);
            expect(frame(wrapper).attributes("data-frame-joining")).toBe("");

            await press(wrapper, "[data-testid='lesson-primary']");
            expect(frame(wrapper).attributes("data-frame-joining")).toBe("");

            await press(wrapper, "[data-testid='lesson-back']");
            expect(frame(wrapper).attributes("data-frame-joining")).toBeUndefined();

            useSettingsStore().motionEffects = false;
            await press(wrapper, "[data-testid='lesson-replay']");
            expect(frame(wrapper).attributes("data-frame-joining")).toBeUndefined();
        });

        // Filling in tells its notes on the board, then Auto Notes on the Settings screen
        it("should take Filling in from its notes practice to the Settings screen", async () => {
            const wrapper = mountScreen(LESSONS.fillingIn);
            await walkFillingIn(wrapper, "autoNotes");

            expect(wrapper.get("[data-testid='lesson-screen']").attributes("data-scene")).toBe("settings");
            expect(framed(wrapper)).toEqual(["autoNotesAtStart"]);
        });

        it("should open Pointing on its example, on the board", () => {
            const wrapper = mountScreen(LESSONS.pointing);

            expect(scene(wrapper).exists()).toBe(false);
            expect(wrapper.find("[data-testid='lesson-coach']").text()).toContain(i18n.global.t("lessons.content.pointing.lookAtBoxBeat1"));
        });

        it("should switch the toggles' words with the language", async () => {
            const wrapper = mountScreen(SETTINGS_LESSON);
            const english = scene(wrapper).text();

            i18n.global.locale.value = "zh-Hant";
            await flushPromises();

            expect(scene(wrapper).text()).not.toBe(english);
        });
    });

    describe("the game's controls in a lesson", () => {
        const controls = (wrapper: Screen) => wrapper.find("[data-testid='game-controls']");
        const place = (wrapper: Screen) => wrapper.find("[data-testid='lesson-controls-place']");
        const fillingInIndexes = LESSONS.fillingIn.steps.map((_, index) => index);
        const showsControls = (index: number) => LESSONS.fillingIn.steps[index].controls === true;

        it("should mark notes, its practice and the closing step of Filling in to show the controls, and no step before", () => {
            const named = LESSONS.fillingIn.steps.map(step => (step.kind === "show"
                ? showStepName(step)?.replace("lessons.content.fillingIn.", "")
                : step.kind));
            const shown = fillingInIndexes.filter(showsControls).map(index => named[index]);

            expect(shown).toEqual(expect.arrayContaining(["notes", "note", "done"]));
            expect(shown).not.toContain("fill");
            expect(shown).not.toContain("tapToLight");
            expect(shown).not.toContain("light");
            expect(shown).not.toContain("autoNotes");
        });

        it.each(fillingInIndexes)("should show the controls on Filling in's step %i only where it is marked to, keeping their place on every step", async (index) => {
            const wrapper = mountScreen(LESSONS.fillingIn);
            await walkFillingIn(wrapper, index);

            expect(place(wrapper).exists()).toBe(true);
            expect(controls(wrapper).exists()).toBe(showsControls(index));
        });

        it("should keep no place for the controls in a lesson that never shows them", () => {
            const wrapper = mountScreen(LESSONS.hiddenSingle);

            expect(place(wrapper).exists()).toBe(false);
            expect(controls(wrapper).exists()).toBe(false);
        });

        it("should hide the controls from assistive technology on an explanation, a tap on them going on", async () => {
            const wrapper = mountScreen(LESSONS.fillingIn);
            await walkFillingIn(wrapper, "notes");
            const before = explanation(wrapper);
            expect(wrapper.get("[data-testid='lesson-controls']").attributes("aria-hidden")).toBe("true");
            expect(wrapper.get("[data-testid='lesson-controls']").find("[inert]").exists()).toBe(true);

            await wrapper.get("[data-testid='note-button']").trigger("click");
            await flushPromises();

            expect(explanation(wrapper)).not.toBe(before);
            expect(wrapper.find("[data-testid='note-button']").attributes("aria-pressed")).toBe("false");
        });

        it("should leave Undo and Hint unanswered on the notes practice, marked as such", async () => {
            const wrapper = mountScreen(LESSONS.fillingIn);
            await walkFillingIn(wrapper, fillingInStepAt("notes") + 1);
            const before = explanation(wrapper);

            for (const control of ["undo-button", "hint-button"]) {
                expect(wrapper.get(`[data-testid='${control}']`).attributes("aria-disabled"), control).toBe("true");
                await wrapper.get(`[data-testid='${control}']`).trigger("click");
                await flushPromises();
            }

            expect(explanation(wrapper)).toBe(before);
            expect(wrapper.find("[data-testid='hint-overlay']").exists()).toBe(false);
        });

        describe("once a practice on a control is solved", () => {
            const CONTROL_IDS = ["undo-button", "note-button", "hint-button"];
            const disabledOf = (wrapper: Screen) => CONTROL_IDS.map(control => wrapper.get(`[data-testid='${control}']`).attributes("aria-disabled"));
            const notesIn = (wrapper: Screen) => wrapper.get("[data-testid='lesson-cell-2-2']").text().replace(/\s/g, "");

            it("should mark all three controls disabled after the notes practice, Notes staying on and pressing it changing nothing", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, fillingInStepAt("notes") + 1);
                await turnNotesOn(wrapper);
                await tap(wrapper, 2, 2);
                await pressDigit(wrapper, 2);
                await pressDigit(wrapper, 7);

                expect(disabledOf(wrapper)).toEqual(["true", "true", "true"]);
                expect(wrapper.get("[data-testid='note-button']").attributes("aria-pressed")).toBe("true");

                await wrapper.get("[data-testid='note-button']").trigger("click");
                await flushPromises();

                expect(wrapper.get("[data-testid='note-button']").attributes("aria-pressed")).toBe("true");
                expect(notesIn(wrapper)).toBe("27");
            });

            it("should mark all three controls disabled after the undo practice", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, fillingInStepAt("undo") + 1);
                await wrapper.get("[data-testid='undo-button']").trigger("click");
                await flushPromises();

                expect(disabledOf(wrapper)).toEqual(["true", "true", "true"]);
                expect(notesIn(wrapper)).toBe("2");
            });
        });

        describe("undo", () => {
            const notesIn = (wrapper: Screen) => wrapper.get("[data-testid='lesson-cell-2-2']").text().replace(/\s/g, "");
            const undoPractice = fillingInStepAt("undo") + 1;

            // The spec's scenario: Undo takes away what the player wrote last, in either order
            it.each([
                { order: [2, 7], goes: 7, stays: "2" },
                { order: [7, 2], goes: 2, stays: "7" },
            ])("should take away $goes on the undo practice when $order were written, leaving $stays to the end", async ({ order, goes, stays }) => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                const next = async () => {
                    await wrapper.get("[data-testid='lesson-primary']").trigger("click");
                    await flushPromises();
                };
                await walkFillingIn(wrapper, fillingInStepAt("notes") + 1);
                await turnNotesOn(wrapper);
                await tap(wrapper, 2, 2);
                for (const digit of order) await pressDigit(wrapper, digit);
                await next();

                expect(wrapper.get("[data-testid='lesson-progress']").attributes("aria-valuenow")).toBe(String(fillingInStepAt("undo") + 1));
                expect(notesIn(wrapper)).toBe("27");
                expect(wrapper.get("[data-testid='note-button']").attributes("aria-pressed")).toBe("false");

                await next();
                const prompt = explanation(wrapper);
                expect(prompt).toContain(String(goes));
                expect(prompt).toBe(i18n.global.t("lessons.content.fillingIn.undoPrompt", { digit: goes }));
                await wrapper.get("[data-testid='undo-button']").trigger("click");
                await flushPromises();
                expect(notesIn(wrapper)).toBe(stays);

                await next();
                expect(wrapper.find("[data-testid='hint-menu']").exists()).toBe(true);
                expect(notesIn(wrapper)).toBe(stays);

                for (let beat = 0; beat < 4; beat++) await next();
                expect(wrapper.find("[data-testid='lesson-complete']").exists()).toBe(true);
                expect(notesIn(wrapper)).toBe(stays);
            });

            it("should frame Undo on undo, and on its practice, where the rings show it until it is pressed", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "undo");
                expect(wrapper.get("[data-testid='lesson-control-frame']").attributes("data-control")).toBe("undo");

                await wrapper.get("[data-testid='lesson-primary']").trigger("click");
                await flushPromises();
                expect(wrapper.get("[data-testid='lesson-control-frame']").attributes("data-control")).toBe("undo");
                expect(wrapper.get("[data-testid='lesson-control-tap']").attributes("data-control")).toBe("undo");
                expect(wrapper.findAll("[data-testid^='lesson-tap-']")).toHaveLength(0);

                await wrapper.get("[data-testid='undo-button']").trigger("click");
                await flushPromises();
                expect(wrapper.find("[data-testid='lesson-control-tap']").exists()).toBe(false);
            });

            it("should take the 7 away with one press of Undo and say the practice is done", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, undoPractice);
                const prompt = explanation(wrapper);
                await tap(wrapper, 2, 2);
                expect(explanation(wrapper)).toBe(prompt);

                await wrapper.get("[data-testid='undo-button']").trigger("click");
                await flushPromises();

                expect(notesIn(wrapper)).toBe("2");
                expect(explanation(wrapper)).toContain(i18n.global.t("lessons.content.fillingIn.undoSuccess"));
            });

            it("should show undo's frame without its light-up, going back from the practice", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, undoPractice);

                await wrapper.get("[data-testid='lesson-back']").trigger("click");
                await flushPromises();

                expect(wrapper.get("[data-testid='lesson-control-frame']").attributes("data-control")).toBe("undo");
                expect(wrapper.get("[data-testid='lesson-control-frame']").attributes("data-frame-joining")).toBeUndefined();
            });
        });

        // The closing step is the end: reaching it records the lesson and opens the completion card
        it("should take Filling in from its first step to the end, recording it as finished", async () => {
            const store = useLessonStore();
            const wrapper = mountScreen(LESSONS.fillingIn);
            expect(store.isFinished("fillingIn")).toBe(false);

            await walkFillingIn(wrapper, LESSONS.fillingIn.steps.length - 1);

            expect(wrapper.find("[data-testid='lesson-complete']").exists()).toBe(true);
            expect(store.isFinished("fillingIn")).toBe(true);
            expect(wrapper.find("[data-testid='lesson-complete']").text()).toContain(i18n.global.t("lessons.content.fillingIn.takeaway"));
            // The closing step shows the undo practice's board as it was left: the note 2
            expect(wrapper.get("[data-testid='lesson-cell-2-2']").text().replace(/\s/g, "")).toBe("2");
        });

        describe("the hint menu", () => {
            const menu = (wrapper: Screen) => wrapper.find("[data-testid='hint-menu']");

            it("should lay the game's hint menu card over a scrim on hint, framing the card, not Hint", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "hint");
                const layer = wrapper.get("[data-testid='lesson-hint-menu']");

                expect(menu(wrapper).exists()).toBe(true);
                expect(layer.find("[data-skin='dialog-scrim']").exists()).toBe(true);
                expect(layer.find("[data-testid='lesson-tap-to-continue']").exists()).toBe(true);
                expect(layer.find("[data-testid='lesson-hint-menu-frame']").attributes("data-skin")).toBe("step-frame");
                expect(wrapper.find("[data-testid='lesson-control-frame']").exists()).toBe(false);
                expect(wrapper.get("[data-testid='lesson-cell-2-2']").text().replace(/\s/g, "")).toBe("2");
                expect(layer.attributes("aria-hidden")).toBe("true");
            });

            // The game's card stands 6rem up, clear of its digit keys; a lesson has none there, so its card sits low,
            // over the bottom bar, 24px above the bottom inset
            it("should set the card 24px above the bottom inset, lower than the game's", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "hint");
                const css = readFileSync("src/style/index.css", "utf8");
                const rule = /@utility bottom-safe-6\s*\{([^}]*)\}/.exec(css)?.[1] ?? "";

                expect(wrapper.get("[data-testid='lesson-hint-menu-card']").classes()).toContain("bottom-safe-6");
                expect(rule).toContain("bottom: calc(1.5rem + var(--safe-area-inset-bottom, env(safe-area-inset-bottom)))");
            });

            it("should keep the covered bar out of keyboard reach, the bubble still a button", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "hint");

                expect(wrapper.get("[data-testid='lesson-bar']").attributes("inert")).toBeDefined();
                expect(wrapper.get("[data-testid='lesson-coach']").element.tagName).toBe("BUTTON");
            });

            it("should keep the covered header out of keyboard reach while the menu shows, and give it back after", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "hint");

                expect(wrapper.get("[data-testid='lesson-header']").attributes("inert")).toBeDefined();

                await wrapper.get("[data-testid='lesson-hint-menu-scrim']").trigger("click");
                await flushPromises();

                expect(wrapper.get("[data-testid='lesson-header']").attributes("inert")).toBeUndefined();
            });

            it("should go on when the scrim is tapped", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "hint");

                await wrapper.get("[data-testid='lesson-hint-menu-scrim']").trigger("click");
                await flushPromises();

                expect(wrapper.get("[data-testid='lesson-progress']").attributes("aria-valuenow")).toBe(String(fillingInStepAt("hint") + 2));
                expect(wrapper.get("[data-testid='lesson-bar']").attributes("inert")).toBeUndefined();
            });

            // A browser sends no tap to an inert element, nor through it to the row: the card inside is inert, the
            // layer round it takes the tap and goes on
            it("should go on when the card is tapped anywhere, its buttons inert inside a layer that is not", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "hint");
                const layer = wrapper.get("[data-testid='lesson-hint-menu']");

                expect(layer.attributes("inert")).toBeUndefined();
                expect(layer.find("[inert] [data-testid='hint-menu']").exists()).toBe(true);

                await layer.trigger("click");
                await flushPromises();

                expect(wrapper.get("[data-testid='lesson-progress']").attributes("aria-valuenow")).toBe(String(fillingInStepAt("hint") + 2));
            });

            it("should go on, revealing nothing, when Reveal Cell is tapped on the card", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "hint");
                const values = () => wrapper.findAll("[data-testid='cell-value']").map(value => value.text()).join("");
                const before = values();

                await wrapper.get("[data-testid='hint-reveal-cell']").trigger("click");
                await flushPromises();

                expect(wrapper.get("[data-testid='lesson-progress']").attributes("aria-valuenow")).toBe(String(fillingInStepAt("hint") + 2));
                expect(menu(wrapper).exists()).toBe(false);
                expect(values()).toBe(before);
            });

            it("should switch the card's words with the language", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "hint");
                const english = wrapper.get("[data-testid='hint-title']").text();
                const englishReveal = wrapper.get("[data-testid='hint-reveal-cell']").text();
                const englishLine = wrapper.get("[data-testid='lesson-tap-to-continue']").text();

                i18n.global.locale.value = "zh-Hant";
                await flushPromises();

                expect(wrapper.get("[data-testid='hint-title']").text()).not.toBe(english);
                expect(wrapper.get("[data-testid='hint-reveal-cell']").text()).not.toBe(englishReveal);
                expect(wrapper.get("[data-testid='lesson-tap-to-continue']").text()).not.toBe(englishLine);
            });

            it("should show no hint menu on any other step of Filling in", async () => {
                const hintStep = LESSONS.fillingIn.steps.findIndex(step => showStepName(step) === "lessons.content.fillingIn.hint");
                for (const index of LESSONS.fillingIn.steps.map((_, at) => at).filter(at => at !== hintStep)) {
                    const wrapper = mountScreen(LESSONS.fillingIn);
                    await walkFillingIn(wrapper, index);

                    expect(menu(wrapper).exists(), `step ${index}`).toBe(false);
                    expect(wrapper.find("[data-testid='lesson-hint-menu']").exists(), `step ${index}`).toBe(false);
                    wrapper.unmount();
                }
            });
        });

        describe("where a practice on a control asks to be tapped", () => {
            const controlTap = (wrapper: Screen) => wrapper.find("[data-testid='lesson-control-tap']");
            const NOTE_CELL = "[data-testid='lesson-tap-2-2']";

            it("should show the rings on Notes until notes are on, then on the cell, and back on Notes once they are off", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, fillingInStepAt("notes") + 1);

                expect(controlTap(wrapper).attributes("data-skin")).toBe("tap-ripple");
                expect(controlTap(wrapper).attributes("data-control")).toBe("notes");
                expect(wrapper.find(NOTE_CELL).exists()).toBe(false);

                await turnNotesOn(wrapper);
                expect(controlTap(wrapper).exists()).toBe(false);
                expect(wrapper.find(NOTE_CELL).attributes("data-skin")).toBe("tap-ripple");

                await turnNotesOn(wrapper);
                expect(controlTap(wrapper).attributes("data-control")).toBe("notes");
                expect(wrapper.find(NOTE_CELL).exists()).toBe(false);
            });

            it("should show no rings on a control on an explanation", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "notes");

                expect(controlTap(wrapper).exists()).toBe(false);
            });
        });

        describe("a beat on a control", () => {
            const controlFrame = (wrapper: Screen) => wrapper.find("[data-testid='lesson-control-frame']");
            const toSecondBeat = async (wrapper: Screen) => {
                await walkFillingIn(wrapper, "notes");
                await wrapper.get("[data-testid='lesson-primary']").trigger("click");
                await flushPromises();
            };

            it("should frame the Notes control on notes' second beat, and nothing on the board", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "notes");
                expect(controlFrame(wrapper).exists()).toBe(false);
                expect(wrapper.findAll("[data-testid='lesson-frames'] [data-skin~='step-frame']")).toHaveLength(1);

                await wrapper.get("[data-testid='lesson-primary']").trigger("click");
                await flushPromises();

                expect(controlFrame(wrapper).attributes("data-skin")).toBe("step-frame");
                expect(controlFrame(wrapper).attributes("data-control")).toBe("notes");
                expect(wrapper.findAll("[data-testid='lesson-frames'] [data-skin~='step-frame']")).toHaveLength(0);
                expect(wrapper.get("[data-testid='lesson-coach']").text()).toBe(i18n.global.t("lessons.content.fillingIn.notesBeat2"));
            });

            it("should show the hint menu's frame at once, without its light-up, with motion off", async () => {
                useSettingsStore().motionEffects = false;
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "hint");
                const menuFrame = wrapper.get("[data-testid='lesson-hint-menu-frame']");

                expect(controlFrame(wrapper).exists()).toBe(false);
                expect(menuFrame.attributes("data-frame-joining")).toBeUndefined();
            });

            it("should light the hint menu's frame up with motion allowed", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await walkFillingIn(wrapper, "hint");

                expect(wrapper.get("[data-testid='lesson-hint-menu-frame']").attributes("data-frame-joining")).toBe("");
            });

            it("should light the control's frame up going forward, and not going back or with motion off", async () => {
                const wrapper = mountScreen(LESSONS.fillingIn);
                await toSecondBeat(wrapper);
                expect(controlFrame(wrapper).attributes("data-frame-joining")).toBe("");

                await wrapper.get("[data-testid='lesson-primary']").trigger("click");
                await flushPromises();
                await wrapper.get("[data-testid='lesson-back']").trigger("click");
                await flushPromises();
                expect(controlFrame(wrapper).attributes("data-frame-joining")).toBeUndefined();

                useSettingsStore().motionEffects = false;
                await wrapper.get("[data-testid='lesson-replay']").trigger("click");
                await wrapper.get("[data-testid='lesson-primary']").trigger("click");
                await flushPromises();
                expect(controlFrame(wrapper).attributes("data-frame-joining")).toBeUndefined();
            });
        });

        it("should switch the controls' words with the language", async () => {
            const wrapper = mountScreen(LESSONS.fillingIn);
            await walkFillingIn(wrapper, "notes");
            const english = controls(wrapper).text();

            i18n.global.locale.value = "zh-Hant";
            await flushPromises();

            expect(controls(wrapper).text()).not.toBe(english);
        });
    });
});

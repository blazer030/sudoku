<template>
    <div
        ref="screen"
        class="relative flex flex-col gap-(--game-page-gap) h-full overflow-hidden pt-(--game-page-top) pb-(--game-page-bottom) px-5 bg-background"
        :data-scene="session.settingsScene.value === null ? undefined : 'settings'"
        :style="keepsControlsPlace ? CONTROLS_PLACE_STYLE : undefined"
        data-skin="page"
        data-testid="lesson-screen"
    >
        <div class="grid grid-cols-[1fr_auto_1fr] items-center shrink-0">
            <button
                class="flex items-center gap-2 cursor-pointer justify-self-start"
                data-testid="back-button"
                type="button"
                @click="emit('back')"
            >
                <ChevronLeft
                    :size="24"
                    class="text-foreground"
                />
                <span class="text-foreground text-base font-medium whitespace-nowrap">{{ t("common.back") }}</span>
            </button>
            <span
                class="text-foreground text-lg [@media(max-height:719.98px)]:text-base font-semibold text-center whitespace-nowrap"
                data-testid="lesson-title"
            >{{ t(`lessons.names.${lesson.id}`) }}</span>
        </div>

        <!-- The board's place depends only on the window: the panel grows up towards it, and a message too long for
             the room scrolls inside it. The panel's area asks for the tallest panel (measured: 126.5px plus four
             lines of 23.2px) and its gap; what a tall window has beyond that goes five parts above the board and two
             below it, which, with the panel's usual two lines, leaves the board about midway. A window without that
             much keeps the board right under the header. -->
        <div class="flex-[5_1_0px] -mb-(--game-page-gap)" />

        <BoardFrame
            :celebration="null"
            :effect="null"
            :target="frameTarget"
        >
            <SudokuBoard
                :cells="session.puzzleCells.value"
                :class="{ 'relative z-20': session.padCell.value !== null }"
                class="shrink-0"
                :has-step-links="links.length > 0"
                data-testid="lesson-board"
            >
                <template #cell="{ cell: puzzleCell, row: rowIndex, column: columnIndex }">
                    <Cell
                        :column="columnIndex"
                        :data-testid="`lesson-cell-${rowIndex}-${columnIndex}`"
                        :hint="session.cellViews.value[rowIndex][columnIndex]"
                        :interactive="isPractising"
                        :puzzle-cell="puzzleCell"
                        :row="rowIndex"
                        @click="tapCell(rowIndex, columnIndex)"
                    />
                </template>
                <StepLinkOverlay :links="links" />
                <LessonFrames
                    :cells="session.frame.value.cells"
                    :frame-key="session.frame.value.key"
                    :joining="session.frame.value.joining && motionAllowed()"
                />
                <LessonTaps :cells="session.tapHere.value" />
                <FloatingDigitPad
                    v-if="session.padCell.value !== null"
                    :cell="session.padCell.value"
                    :current-notes="[...session.practice.value.notes]"
                    :digit-counts="NO_DIGITS_USED_UP"
                    :erase-disabled="true"
                    :note-mode="session.practice.value.noteMode"
                    @select-digit="session.pressDigit"
                />
            </SudokuBoard>
        </BoardFrame>

        <div
            class="flex-[2_1_calc(219px+var(--game-section-gap))] min-h-0 flex flex-col justify-end pt-(--game-section-gap)"
            :style="keepsControlsPlace ? PANEL_AREA_WITH_CONTROLS_STYLE : undefined"
        >
            <!-- A lesson that shows the game's controls keeps their place right under the board on every step, so the
                 board never moves. A step that does not show them gives the place up first on a window without room
                 for it, and the panel keeps the room it had; one that shows them holds it, and the panel gives way. -->
            <div
                v-if="keepsControlsPlace"
                :class="showsControls ? 'shrink-0' : 'min-h-0 overflow-hidden'"
                class="h-(--lesson-controls-place) mb-auto"
                data-testid="lesson-controls-place"
            >
                <LessonControls
                    v-if="showsControls"
                    :answering="answeringControl"
                    :asks-tap="session.controlTap.value"
                    :hint-menu="session.step.value.kind === 'show' && session.step.value.hintMenu === true"
                    :frame-key="session.controlFrame.value?.key ?? ''"
                    :framed="session.controlFrame.value?.control ?? null"
                    :joining="(session.controlFrame.value?.joining ?? false) && motionAllowed()"
                    :note-active="session.practice.value.noteMode"
                    :practising="isPractising"
                    @advance="session.next"
                    @laid-out="controlLayouts++"
                    @press="session.pressControl"
                />
            </div>
            <LessonPanel
                v-if="!isDone"
                :class="{ 'shrink-0': keepsControlsPlace }"
                :style="showsControls ? PANEL_BESIDE_CONTROLS_STYLE : undefined"
                :can-go-next="session.canGoNext.value"
                :message-key="messageKey"
                :message-kind="session.message.value.kind"
                :message-text="messageText"
                :nudge="nudge"
                :nudge-text="nudgeText"
                :primary-disabled="primaryDisabled"
                :primary-label="primaryLabel"
                :progress="progress"
                :secondary-disabled="secondaryDisabled"
                :secondary-label="secondaryLabel"
                :replayable="session.beats.count.value > 1"
                :beat-after="session.beats.current.value < session.beats.count.value"
                :beat-before="session.beats.current.value > 1"
                :beat-sentences="beatSentences"
                :stage="session.step.value.stage"
                :step-index="session.stepIndex.value"
                :total-steps="lesson.steps.length"
                @go-to="session.goTo"
                @next="session.next"
                @previous="session.previous"
                @primary="session.next"
                @secondary="handleSecondary"
                @replay="session.beats.replay"
            />
        </div>

        <!-- A step told on the Settings screen shows the group in the board's place; the board stays there unseen -->
        <LessonSettingsScene
            v-if="session.settingsScene.value !== null"
            :frame-key="session.settingsScene.value.key"
            :framed="session.settingsScene.value.framed"
            :group="session.settingsScene.value.group"
            :joining="session.settingsScene.value.joining && motionAllowed()"
            :place="boardPlace"
            @advance="session.next"
            @laid-out="sceneLayouts++"
        />

        <!-- A beat's bubble lies on its own layer over the whole screen, outside the board and its clip (cyber's), so it
             can stand past the board's edge -->
        <div
            aria-live="polite"
            class="absolute inset-0 z-30 pointer-events-none"
            data-testid="lesson-coach-layer"
        >
            <LessonCoach
                v-if="session.currentBeat.value !== null"
                :key="`${session.stepIndex.value}-${session.beats.current.value}`"
                :animated="session.beats.forwards.value && motionAllowed()"
                :count="session.beats.count.value"
                :data-cell="'points' in session.currentBeat.value ? `${session.currentBeat.value.points.row}-${session.currentBeat.value.points.column}` : undefined"
                :number="session.beats.current.value"
                :placement="coachPlacement.placement.value"
                :text="t(session.currentBeat.value.textKey)"
                :width="coachPlacement.width.value"
                @advance="advanceFromBubble"
            />
        </div>

        <LessonCompleteDialog
            :action-label="finishLabel"
            :lesson-id="lesson.id"
            :takeaway="messageText"
            :visible="isDone"
            @leave="emit('back')"
            @next="finishAction"
        />
    </div>
</template>

<script lang="ts" setup>
import { NO_DIGITS_USED_UP } from "@/presentation/components/digit-pad/digitKeys";
import { computed, nextTick, ref, useTemplateRef, watch } from "vue";
import { useI18n } from "vue-i18n";
import type { Difficulty } from "@/domain/generator/SudokuGenerator";
import { ALL_LESSON_IDS, groupOfLesson } from "@/domain/lessons/curriculum";
import { isPracticeStep, type Lesson, type LessonId, type LessonStep } from "@/domain/lessons/Lesson";
import { controlOfPractice, type PracticeFeedback } from "@/domain/lessons/practice";
import type { CellReference, Elimination } from "@/domain/solver/SolveStep";
import BoardFrame from "@/presentation/components/board-frame/BoardFrame.vue";
import Cell from "@/presentation/components/board-cell/Cell.vue";
import SudokuBoard from "@/presentation/components/sudoku-board/SudokuBoard.vue";
import FloatingDigitPad from "@/presentation/components/floating-digit-pad/FloatingDigitPad.vue";
import { ChevronLeft } from "@/presentation/components/icon";
import StepLinkOverlay from "@/presentation/components/step-presentation/StepLinkOverlay.vue";
import { useMotionAllowed } from "@/presentation/composables/useMotionAllowed";
import { useDifficultyLabel } from "@/presentation/i18n/difficultyLabels";
import LessonCoach from "@/presentation/pages/lessons/LessonCoach.vue";
import LessonCompleteDialog from "@/presentation/pages/lessons/LessonCompleteDialog.vue";
import LessonControls from "@/presentation/pages/lessons/LessonControls.vue";
import LessonFrames from "@/presentation/pages/lessons/LessonFrames.vue";
import LessonTaps from "@/presentation/pages/lessons/LessonTaps.vue";
import LessonPanel from "@/presentation/pages/lessons/LessonPanel.vue";
import LessonSettingsScene from "@/presentation/pages/lessons/LessonSettingsScene.vue";
import { useBoardPlace } from "@/presentation/pages/lessons/useBoardPlace";
import { useCoachPlacement, type CoachTarget } from "@/presentation/pages/lessons/useCoachPlacement";
import { useStuckNudge } from "@/presentation/pages/lessons/useStuckNudge";
import { useLessonSession } from "@/presentation/pages/lessons/useLessonSession";
import { useLessonStore } from "@/stores/lessonStore";
import { useSettingsStore } from "@/stores/settingsStore";

const props = defineProps<{ lesson: Lesson }>();

const emit = defineEmits<{
    back: [];
    openLesson: [lesson: LessonId];
    playDifficulty: [difficulty: Difficulty];
}>();

// No key is greyed out for having all nine on the board: that would give the answer away

const { t, locale } = useI18n();
const difficultyLabel = useDifficultyLabel();
const lessonStore = useLessonStore();
const session = useLessonSession(props.lesson);

const isPractising = computed(() => isPracticeStep(session.step.value));

// The game's controls row: its height as the game lays it out, and the section gap under it before the panel
const keepsControlsPlace = props.lesson.steps.some(step => step.controls === true);
const showsControls = computed(() => session.step.value.controls === true);
// Once the practice is solved its control answers no more either, so all three say so to assistive technology
const answeringControl = computed(() => {
    const current = session.step.value;
    return isPracticeStep(current) && !session.practice.value.solved ? controlOfPractice(current) : null;
});
const CONTROLS_PLACE_STYLE = {
    "--lesson-controls-place": "calc(var(--game-control-size) + var(--game-control-label-gap) + var(--game-control-label-text) + var(--game-section-gap))",
};
const PANEL_AREA_WITH_CONTROLS_STYLE = { flexBasis: "calc(219px + var(--game-section-gap) + var(--lesson-controls-place))" };
const PANEL_BESIDE_CONTROLS_STYLE = { maxHeight: "calc(100% - var(--lesson-controls-place))" };

const links = computed(() => [...(session.marks.value.links ?? [])]);

// On a step told in beats, a tap on the board goes on a beat, as a tap on its bubble does
const tapCell = (row: number, column: number) => {
    if (session.currentBeat.value !== null) session.next();
    else session.tapCell(row, column);
};

// A step told in beats grows its panel a sentence at a time, the one being told marked. A short window's panel scrolls,
// kept to its end, rather than holding back the sentence the bubble says (the owner's call, 2026-11-16)
const beatSentences = computed((): { text: string; now: boolean }[] | null => {
    const current = session.step.value;
    if (current.kind !== "show" || current.beats === undefined || session.beats.current.value === 0) return null;
    const shown = session.beats.current.value;
    const between = locale.value === "zh-Hant" ? "" : " ";
    return current.beats.slice(0, shown).map((beat, index) => ({
        text: t(beat.textKey) + (index < shown - 1 ? between : ""),
        now: index === shown - 1,
    }));
});

const screen = useTemplateRef<HTMLElement>("screen");
const bubbleElement = () => screen.value?.querySelector<HTMLElement>("[data-testid='lesson-coach']") ?? null;

// Each beat brings a bubble of its own, so a keyboard's focus on the bubble goes on to the next beat's, and to Next
// once the step's beats are told
const advanceFromBubble = async () => {
    const hadFocus = document.activeElement !== null && document.activeElement === bubbleElement();
    session.next();
    if (!hadFocus) return;
    await nextTick();
    (bubbleElement() ?? screen.value?.querySelector<HTMLElement>("[data-testid='lesson-primary']"))?.focus();
};
const settingsStore = useSettingsStore();
const boardPlace = useBoardPlace(screen, () => session.settingsScene.value !== null);
// Counts each new layout of the Settings group, so the bubble beside its frame is placed again
const sceneLayouts = ref(0);
// The same for the frame round a control
const controlLayouts = ref(0);
const coachTarget = computed((): CoachTarget | null => {
    const beat = session.currentBeat.value;
    if (beat === null) return null;
    if ("points" in beat) return { kind: "cell", cell: beat.points };
    return "control" in beat ? { kind: "control" } : { kind: "settingsFrame" };
});
const coachPlacement = useCoachPlacement({
    screen,
    bubble: bubbleElement,
    target: coachTarget,
    cellViews: session.cellViews,
    links,
    alsoWatch: [locale, () => settingsStore.style, sceneLayouts, controlLayouts],
});

const frameTarget = computed((): CellReference | null =>
    session.padCell.value ?? session.marks.value.answers?.[0]?.cell ?? session.marks.value.lit?.[0] ?? null);

const feedbackText = (feedback: PracticeFeedback): string => {
    switch (feedback.kind) {
    case "conflict": {
        const key = { row: "conflictRow", column: "conflictColumn", box: "conflictBox" }[feedback.house];
        return t(`lessons.common.feedback.${key}`, { number: feedback.number, digit: feedback.digit });
    }
    case "message":
        return t(feedback.key);
    default:
        return t(`lessons.common.feedback.${feedback.kind}`);
    }
};

const messageText = computed(() => {
    const message = session.message.value;
    if (message.kind === "wrong") return feedbackText(message.feedback);
    if (message.kind === "hint") return t(message.hint.textKey, message.hint.params ?? {});
    return t(message.key, message.params ?? {});
});

const stuck = useStuckNudge(session);
const motionAllowed = useMotionAllowed();
const nudge = computed((): "flash" | "still" | null => {
    if (!stuck.value) return null;
    return motionAllowed() ? "flash" : "still";
});

// A hint keeps its own words; anything else gets a word on the hint after it
const nudgeText = computed(() => (stuck.value && session.message.value.kind !== "hint" ? t("lessons.common.nudge") : null));

// A new message swaps in; the same message on a new step does too
// A step told in beats keeps its panel in place while its sentences gather
const messageKey = computed(() => (beatSentences.value !== null ? `${session.stepIndex.value}-beats` : `${session.stepIndex.value}-${messageText.value}`));

const progress = computed(() => {
    const step = session.step.value;
    const practice = session.practice.value;
    if (step.kind === "fill" && step.required > 1) return { done: practice.placed.length, total: step.required };
    if (step.kind === "pick" && step.targets.length > 1) return { done: practice.picked.length, total: step.targets.length };
    if (step.kind === "remove") {
        const cellsOf = (removals: readonly Elimination[]) => new Set(removals.map(({ cell }) => `${cell.row}-${cell.column}`)).size;
        const total = cellsOf(step.removals);
        if (total > 1) return { done: cellsOf(practice.removed), total };
    }
    return null;
});

// Before a step's last beat, Next only moves a beat on, so the practice is next only from the last
const nextIsPractice = computed(() => {
    const following = props.lesson.steps[session.stepIndex.value + 1] as LessonStep | undefined;
    const beatsLeft = session.beats.current.value < session.beats.count.value;
    return session.step.value.kind === "show" && !beatsLeft && following !== undefined && isPracticeStep(following);
});

const isDone = computed(() => session.step.value.kind === "done");

watch(isDone, (done) => {
    if (done) lessonStore.finish(props.lesson.id);
});

const group = groupOfLesson(props.lesson.id);
const isLastOfGroup = group.lessons[group.lessons.length - 1] === props.lesson.id;
// Never read after the last lesson: that one ends the hard group, which hands on to a game
const followingLesson = ALL_LESSON_IDS[ALL_LESSON_IDS.indexOf(props.lesson.id) + 1];

const finishLabel = computed((): string => {
    if (isLastOfGroup && group.difficulty !== null) {
        return t("lessons.common.actions.playDifficulty", { difficulty: difficultyLabel(group.difficulty) });
    }
    return t("lessons.common.actions.nextLesson", { name: t(`lessons.names.${followingLesson}`) });
});

const finishAction = () => {
    if (isLastOfGroup && group.difficulty !== null) emit("playDifficulty", group.difficulty);
    else emit("openLesson", followingLesson);
};

const primaryLabel = computed(() => t(nextIsPractice.value ? "lessons.common.actions.tryIt" : "lessons.common.actions.next"));
const primaryDisabled = computed(() => !session.canGoNext.value);

// Null where there is no second way on: past the last practice
const secondaryLabel = computed((): string | null => {
    if (session.step.value.kind !== "show") return t("lessons.common.actions.hint");
    return session.canSkipToPractice.value ? t("lessons.common.actions.skipToPractice") : null;
});
const secondaryDisabled = computed(() => session.step.value.kind !== "show" && !session.hintsLeft.value);
const handleSecondary = () => {
    if (session.step.value.kind === "show") session.skipToPractice();
    else session.requestHint();
};
</script>

<style scoped>
/* A step told on the Settings screen hides the board, its style's frame too, in its place */
[data-scene="settings"] :deep(:is([data-testid="board-frame"], [data-skin~="board"])) {
    visibility: hidden;
}
</style>

<template>
    <div
        ref="screen"
        class="relative flex flex-col gap-(--game-page-gap) h-full overflow-hidden pt-(--game-page-top) pb-(--game-page-bottom) px-5 bg-background touch-manipulation"
        :data-scene="session.settingsScene.value === null ? undefined : 'settings'"
        :style="keepsControlsPlace ? CONTROLS_PLACE_STYLE : undefined"
        data-skin="page"
        data-testid="lesson-screen"
    >
        <div
            ref="header"
            :inert="showsHintMenu || undefined"
            class="grid grid-cols-[1fr_auto_1fr] items-center shrink-0"
            data-testid="lesson-header"
        >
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
            <!-- A title too long for the room between the actions shrinks, and past a floor is cut (lessonTitleFit) -->
            <span
                ref="titleElement"
                class="text-foreground text-lg [@media(max-height:719.98px)]:text-base font-semibold text-center whitespace-nowrap"
                data-testid="lesson-title"
            >{{ title }}</span>
            <button
                v-if="!isDone"
                class="justify-self-end text-foreground-secondary text-sm font-medium whitespace-nowrap cursor-pointer"
                data-testid="lesson-skip"
                type="button"
                @click="skipToEnd"
            >
                {{ t("lessons.common.skip.action") }}
            </button>
        </div>

        <!-- The board's place depends only on the window, and is where it was while a panel stood under it: the bar's
             area still asks for that panel's tallest (126.5px plus four lines of 23.2px) and its gap, and what a tall
             window has beyond that goes five parts above the board and two below it. A window without that much keeps
             the board right under the header. The bar stands at the bottom of its area; the room above it is the
             docked bubble's. -->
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
                 board never moves; a step that does not show them gives the place up first on a window without room
                 for it. -->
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
                    :frame-key="session.controlFrame.value?.key ?? ''"
                    :framed="showsHintMenu ? null : session.controlFrame.value?.control ?? null"
                    :joining="(session.controlFrame.value?.joining ?? false) && motionAllowed()"
                    :note-active="session.practice.value.noteMode"
                    :practising="isPractising"
                    @advance="session.next"
                    @laid-out="controlLayouts++"
                    @press="session.pressControl"
                />
            </div>
            <LessonBar
                v-if="!isDone"
                :inert="showsHintMenu || undefined"
                :can-go-back="session.stepIndex.value > 0 || session.beats.current.value > 1"
                :hint="hintAction"
                :primary-disabled="primaryDisabled"
                :primary-label="primaryLabel"
                :progress="progress"
                :replayable="session.beats.count.value > 1"
                :stage="session.step.value.stage"
                :step-index="session.stepIndex.value"
                :total-steps="lesson.steps.length"
                :hideable="!showsHintMenu"
                :bubble-hidden="bubbleHidden"
                @back="session.previous"
                @hide="bubbleHidden = !bubbleHidden"
                @hint="session.requestHint"
                @primary="session.next"
                @replay="replay"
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

        <!-- The step that shows the hint menu lays it over the whole screen, the bar too, as the game does; the frame goes
             round its card, and the bubble stands above it on the layer over this one -->
        <LessonHintMenu
            v-if="showsHintMenu"
            :frame-key="session.controlFrame.value?.key ?? ''"
            :framed="session.controlFrame.value !== null"
            :joining="(session.controlFrame.value?.joining ?? false) && motionAllowed()"
            @advance="session.next"
        />

        <!-- The bubble lies on its own layer over the whole screen, outside the board and its clip (cyber's), so it can
             stand past the board's edge, or docked above the bar -->
        <div
            aria-live="polite"
            class="absolute inset-0 z-30 pointer-events-none"
            data-testid="lesson-coach-layer"
        >
            <LessonCoach
                v-if="!isDone"
                :key="`${session.stepIndex.value}-${session.beats.current.value}`"
                :animated="session.beats.forwards.value && motionAllowed()"
                :data-cell="beatCell"
                :dock="coachPlacement.dock.value"
                :hidden="bubbleHidden"
                :interactive="session.step.value.kind === 'show'"
                :placement="coachPlacement.placement.value"
                :width="coachPlacement.width.value"
                @advance="advanceFromBubble"
            >
                <template v-if="promptText !== null">
                    <span data-testid="lesson-prompt">{{ promptText }}</span>
                    <span
                        v-if="session.message.value.kind === 'wrong'"
                        class="lesson-coach-line text-error"
                        data-testid="lesson-wrong"
                        role="alert"
                    >
                        <CircleAlert
                            :size="15"
                            class="lesson-coach-icon"
                        />
                        <span>{{ messageText }}<span
                            v-if="nudgeText !== null"
                            class="ms-1 text-foreground"
                            data-testid="lesson-nudge"
                        >{{ nudgeText }}</span></span>
                    </span>
                    <span
                        v-else-if="session.message.value.kind === 'hint'"
                        class="lesson-coach-line text-primary"
                        data-testid="lesson-hint"
                    >
                        <Lightbulb
                            :size="15"
                            class="lesson-coach-icon"
                        />
                        <span>{{ messageText }}</span>
                    </span>
                    <span
                        v-else-if="nudgeText !== null"
                        class="lesson-coach-line"
                        data-testid="lesson-nudge"
                    >
                        <Lightbulb
                            :size="15"
                            class="lesson-coach-icon"
                        />
                        <span>{{ nudgeText }}</span>
                    </span>
                </template>
                <template v-else>
                    {{ messageText }}
                </template>
            </LessonCoach>
        </div>

        <LessonSkipDialog />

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
import { ChevronLeft, CircleAlert, Lightbulb } from "@/presentation/components/icon";
import StepLinkOverlay from "@/presentation/components/step-presentation/StepLinkOverlay.vue";
import { useMotionAllowed } from "@/presentation/composables/useMotionAllowed";
import { useDifficultyLabel } from "@/presentation/i18n/difficultyLabels";
import LessonBar from "@/presentation/pages/lessons/LessonBar.vue";
import LessonCoach from "@/presentation/pages/lessons/LessonCoach.vue";
import LessonCompleteDialog from "@/presentation/pages/lessons/LessonCompleteDialog.vue";
import LessonControls from "@/presentation/pages/lessons/LessonControls.vue";
import LessonFrames from "@/presentation/pages/lessons/LessonFrames.vue";
import LessonHintMenu from "@/presentation/pages/lessons/LessonHintMenu.vue";
import LessonTaps from "@/presentation/pages/lessons/LessonTaps.vue";
import LessonSettingsScene from "@/presentation/pages/lessons/LessonSettingsScene.vue";
import LessonSkipDialog from "@/presentation/pages/lessons/LessonSkipDialog.vue";
import { useBoardPlace } from "@/presentation/pages/lessons/useBoardPlace";
import { resolveCoachTarget } from "@/presentation/pages/lessons/coachTarget";
import { useCoachPlacement } from "@/presentation/pages/lessons/useCoachPlacement";
import { useStuckNudge } from "@/presentation/pages/lessons/useStuckNudge";
import { useLessonSession } from "@/presentation/pages/lessons/useLessonSession";
import { useLessonTitleFit } from "@/presentation/pages/lessons/lessonTitleFit";
import { provideLessonSkipDialog } from "@/presentation/pages/lessons/useLessonSkip";
import { useLessonStore } from "@/stores/lessonStore";
import { useSettingsStore } from "@/stores/settingsStore";

const props = defineProps<{ lesson: Lesson }>();

const emit = defineEmits<{
    back: [];
    openLesson: [lesson: LessonId];
    playDifficulty: [difficulty: Difficulty];
}>();

// No key is greyed out for having all nine on the board: that would give the answer away

const i18n = useI18n();
const { t, locale } = i18n;
const difficultyLabel = useDifficultyLabel();
const lessonStore = useLessonStore();
const session = useLessonSession(props.lesson);

const isPractising = computed(() => isPracticeStep(session.step.value));

// The game's controls row: its height as the game lays it out, and the section gap under it before the bar's area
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

const links = computed(() => [...(session.marks.value.links ?? [])]);

// On a step told in beats, a tap on the board goes on a beat, as a tap on its bubble does
const tapCell = (row: number, column: number) => {
    if (session.currentBeat.value !== null) session.next();
    else session.tapCell(row, column);
};

const screen = useTemplateRef<HTMLElement>("screen");
const bubbleElement = () => screen.value?.querySelector<HTMLElement>("[data-testid='lesson-coach']") ?? null;

// Each beat brings a bubble of its own, so a keyboard's focus on the bubble goes on to the next beat's or the next
// explanation's, and to Next where a practice comes, whose bubble takes no focus
const advanceFromBubble = async () => {
    const hadFocus = document.activeElement !== null && document.activeElement === bubbleElement();
    session.next();
    if (!hadFocus) return;
    await nextTick();
    const bubble = bubbleElement();
    (bubble?.tagName === "BUTTON" ? bubble : screen.value?.querySelector<HTMLElement>("[data-testid='lesson-primary']"))?.focus();
};
const settingsStore = useSettingsStore();
const boardPlace = useBoardPlace(screen, () => session.settingsScene.value !== null);
// Counts each new layout of the Settings group, so the bubble beside its frame is placed again
const sceneLayouts = ref(0);
// The same for the frame round a control
const controlLayouts = ref(0);
const coachTarget = computed(() => resolveCoachTarget({
    step: session.step.value,
    beat: session.currentBeat.value,
    practice: session.practice.value,
    hint: session.hint.value,
}));
const coachPlacement = useCoachPlacement({
    screen,
    bubble: bubbleElement,
    target: coachTarget,
    cellViews: session.cellViews,
    links,
    alsoWatch: [locale, () => settingsStore.style, sceneLayouts, controlLayouts, session.padCell],
});
const beatCell = computed(() => {
    const beat = session.currentBeat.value;
    return beat !== null && "points" in beat ? `${beat.points.row}-${beat.points.column}` : undefined;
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

// An unsolved practice's prompt, which its bubble keeps above whatever else it says; null elsewhere
const promptText = computed((): string | null => {
    const prompt = session.prompt.value;
    if (prompt === null || session.practice.value.solved) return null;
    return t(prompt.key, prompt.params ?? {});
});

const stuck = useStuckNudge(session);
const motionAllowed = useMotionAllowed();
const nudge = computed((): "flash" | "still" | null => {
    if (!stuck.value) return null;
    return motionAllowed() ? "flash" : "still";
});

// A hint keeps its own words; anything else gets a word on the hint after it
const nudgeText = computed(() => (stuck.value && session.message.value.kind !== "hint" ? t("lessons.common.nudge") : null));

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


const showsHintMenu = computed(() => session.step.value.kind === "show" && session.step.value.hintMenu === true);

// The header takes the short name where the player's language has one; the list and the completion keep the full one
const title = computed(() => {
    const shortName = `lessons.shortNames.${props.lesson.id}`;
    return i18n.te(shortName, locale.value) ? t(shortName) : t(`lessons.names.${props.lesson.id}`);
});

useLessonTitleFit(useTemplateRef<HTMLElement>("header"), useTemplateRef<HTMLElement>("titleElement"), () => [title.value, isDone.value]);

// A lesson not finished yet asks first; one finished before goes straight to its end
const skipDialog = provideLessonSkipDialog();
const skipToEnd = async () => {
    if (!lessonStore.isFinished(props.lesson.id) && await skipDialog.open() !== "skip") return;
    session.skipToEnd();
};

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

// The player can take the bubble off for the sentence on screen: it comes back once what the bubble says changes. What it
// says is read by its keys and the practice's state, never its words, so a change of language keeps it hidden; nor does
// a change of style or of the window's size touch these. A replay tells the first beat again, which may be the one
// on screen, so it brings the bubble back by itself.
const bubbleHidden = ref(false);
const saying = computed(() => {
    const practice = session.practice.value;
    return JSON.stringify([
        session.stepIndex.value,
        session.beats.current.value,
        session.message.value,
        session.prompt.value,
        practice.missed,
        practice.wrong,
        nudgeText.value !== null,
    ]);
});
watch(saying, () => { bubbleHidden.value = false; });
const replay = () => {
    bubbleHidden.value = false;
    session.beats.replay();
};

// The hint, on a practice that offers one; null elsewhere
const hintAction = computed(() => {
    const current = session.step.value;
    if (!isPracticeStep(current) || current.noHint === true) return null;
    return { disabled: !session.hintsLeft.value, nudge: nudge.value };
});
</script>

<style scoped>
.lesson-coach-line {
    display: flex;
    align-items: flex-start;
    gap: 6px;
}

.lesson-coach-icon {
    flex: none;
    margin-top: 3px;
}

/* A step told on the Settings screen hides the board, its style's frame too, in its place */
[data-scene="settings"] :deep(:is([data-testid="board-frame"], [data-skin~="board"])) {
    visibility: hidden;
}
</style>

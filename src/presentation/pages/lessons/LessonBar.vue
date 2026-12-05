<template>
    <!-- One card of three parts, from the top: the title row, the progress strip and the action row. Every sentence is
         the bubble's -->
    <div
        :aria-label="t('lessons.title')"
        class="lesson-bar"
        data-skin="card lesson-bar"
        data-testid="lesson-bar"
        role="group"
    >
        <!-- The title row: the stage and, on a step of several beats, the replay; the button that hides the bubble at its
             end -->
        <div
            class="lesson-bar-title"
            data-testid="lesson-bar-title"
        >
            <StepTag
                :icon="tagIcon"
                :label="tagLabel"
                :step-key="stepIndex"
                :strong="stage === 'done'"
                test-id="lesson-tag"
            />
            <button
                v-if="replayable"
                v-press
                :aria-label="t('lessons.common.actions.replay')"
                class="lesson-replay"
                data-testid="lesson-replay"
                type="button"
                @click="emit('replay')"
            >
                <RotateCcw :size="18" />
            </button>
            <!-- At the row's right end, wherever the tag and the replay end, so a press after a new sentence finds it
                 where it was -->
            <button
                v-if="hideable"
                v-press
                :aria-label="t(bubbleHidden ? 'lessons.common.actions.showTip' : 'lessons.common.actions.hideTip')"
                :aria-pressed="bubbleHidden"
                class="lesson-hide"
                data-skin="lesson-hide"
                data-testid="lesson-hide"
                type="button"
                @click="emit('hide')"
            >
                <Eye
                    v-if="bubbleHidden"
                    :size="18"
                />
                <EyeOff
                    v-else
                    :size="18"
                />
            </button>
        </div>
        <!-- Shows where the step lies; going to a step is the arrows' and the main action's, so it takes no taps -->
        <div
            :aria-label="t('lessons.common.stepOf', { step: stepIndex + 1, total: totalSteps })"
            :aria-valuemax="totalSteps"
            aria-valuemin="1"
            :aria-valuenow="stepIndex + 1"
            class="lesson-progress"
            data-testid="lesson-progress"
            role="progressbar"
        >
            <span
                v-for="segment in totalSteps"
                :key="segment"
                :data-state="segment - 1 < stepIndex ? 'past' : segment - 1 === stepIndex ? 'now' : 'rest'"
                data-skin="lesson-progress"
            />
        </div>
        <!-- The action row: back, the hint and on -->
        <div
            class="lesson-bar-actions"
            data-testid="lesson-bar-actions"
        >
            <button
                v-press
                :aria-label="t('lessons.common.actions.previous')"
                class="lesson-back hint-secondary"
                data-skin="button lesson-back"
                data-testid="lesson-back"
                :disabled="!canGoBack"
                type="button"
                @click="emit('back')"
            >
                <ChevronLeft :size="22" />
            </button>
            <button
                v-if="hint !== null"
                v-press
                :data-nudge="hint.nudge ?? undefined"
                :disabled="hint.disabled"
                class="lesson-hint-action hint-secondary"
                data-skin="button lesson-hint"
                data-testid="lesson-hint-button"
                type="button"
                @click="emit('hint')"
            >
                {{ t("lessons.common.actions.hint") }}
            </button>
            <button
                v-press
                :disabled="primaryDisabled"
                class="lesson-primary-action hint-primary"
                data-skin="button"
                data-testid="lesson-primary"
                type="button"
                @click="emit('primary')"
            >
                {{ primaryLabel }}
            </button>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import type { LessonStage } from "@/domain/lessons/Lesson";
import { Check, ChevronLeft, Crosshair, Eye, EyeOff, Info, PencilLine, RotateCcw } from "@/presentation/components/icon";
import StepTag from "@/presentation/components/step-presentation/StepTag.vue";
import { vPress } from "@/presentation/directives/press";

const props = defineProps<{
    stage: LessonStage;
    stepIndex: number;
    totalSteps: number;
    /** Of a step that fills several cells. */
    progress: { done: number; total: number } | null;
    /** False only on the first beat of the first step. */
    canGoBack: boolean;
    /** The step lights up in beats, which the player can play again. */
    replayable: boolean;
    /** The hint action of a practice that offers hints: disabled once they are used or the practice is solved, and
     *  pointed out to a stuck player, flashing or lit while motion is not allowed. Null where there is none. */
    hint: { disabled: boolean; nudge: "flash" | "still" | null } | null;
    primaryLabel: string;
    primaryDisabled: boolean;
    /** The bubble can be hidden: on every step but the one that shows the hint menu. */
    hideable: boolean;
    /** The bubble is hidden, for the sentence on screen. */
    bubbleHidden: boolean;
}>();

const emit = defineEmits<{
    back: [];
    replay: [];
    hint: [];
    primary: [];
    hide: [];
}>();

const { t } = useI18n();

const STAGE_ICONS = { explain: Info, follow: PencilLine, alone: Crosshair, done: Check };

const tagIcon = computed(() => STAGE_ICONS[props.stage]);

const tagLabel = computed(() => {
    const stage = t(`lessons.common.stages.${props.stage}`);
    return props.progress === null ? stage : t("lessons.common.progress", { stage, ...props.progress });
});
</script>

<!-- Its buttons carry the hint panel's hint-primary and hint-secondary, which every style draws as its own -->
<style scoped>
@reference "../../../style/index.css";

/* The design's sizes (「說明欄重新設計」, version 5): 118px tall, and 95px on a window less than 720px tall. From the
   top: 10px, the title row 30, 8, the strip 4, 10, the action row 44 and 12px; on a short window 6, 30, 5, 4, 6, 36
   and 8 */
.lesson-bar {
    @apply bg-card rounded-2xl shadow-card-lg w-full shrink-0 flex flex-col h-[118px] pt-2.5 px-3.5 pb-3;
}

.lesson-bar-title {
    @apply flex items-center gap-1.5 h-[30px] shrink-0 min-w-0 mb-2;
}

.lesson-progress {
    @apply flex gap-[3px] h-1 shrink-0 mb-2.5;
}

/* Each style sets the three colours on its bar and draws the segments' shape */
.lesson-progress > span {
    @apply flex-1;
    background-color: var(--lesson-progress-rest);
}

.lesson-progress > [data-state="past"] {
    background-color: var(--lesson-progress-past);
}

.lesson-progress > [data-state="now"] {
    background-color: var(--lesson-progress-now);
}

.lesson-bar-actions {
    @apply flex items-center gap-1.5 h-11 shrink-0 min-w-0;
}

.lesson-back {
    @apply size-11 shrink-0 rounded-[14px] flex items-center justify-center bg-foreground/5 text-foreground cursor-pointer transition-all duration-200 hover:bg-foreground/10 disabled:cursor-default;
}

.lesson-replay {
    @apply size-[30px] shrink-0 rounded-full flex items-center justify-center text-foreground-secondary cursor-pointer transition-all duration-200 hover:bg-foreground/5;
}

/* The quiet round button the replay is. Switched on, each style draws it as its own controls that are on, so its fill
   and colour then are the style's alone */
.lesson-hide {
    @apply size-[30px] shrink-0 ml-auto rounded-full flex items-center justify-center text-foreground-secondary cursor-pointer transition-all duration-200 not-aria-pressed:hover:bg-foreground/5;
}

/* The hint and the main action keep to the right end: the first of them takes the row's free room as its margin. A style
   with a wide face gives them less room round their words through --lesson-hint-padding and --lesson-primary-padding */
.lesson-hint-action {
    @apply ml-auto h-9 shrink-0 rounded-xl bg-foreground/6 text-foreground text-sm font-semibold whitespace-nowrap cursor-pointer transition-all duration-200 hover:bg-foreground/10 disabled:opacity-40 disabled:cursor-default;
    padding-inline: var(--lesson-hint-padding, 0.75rem);
}

.lesson-primary-action {
    @apply h-full shrink-0 ml-auto rounded-[14px] bg-primary text-on-primary text-[15px] font-semibold whitespace-nowrap cursor-pointer shadow-primary transition-all duration-200 hover:bg-primary-hover disabled:opacity-40 disabled:cursor-default disabled:shadow-none;
    padding-inline: var(--lesson-primary-padding, 0.875rem);
}

.lesson-hint-action + .lesson-primary-action {
    @apply ml-1;
}

@media (max-height: 719.98px) {
    .lesson-bar {
        @apply h-[95px] pt-1.5 pb-2;
    }

    .lesson-bar-title {
        @apply mb-[5px];
    }

    .lesson-progress {
        @apply mb-1.5;
    }

    .lesson-bar-actions {
        @apply h-9;
    }

    .lesson-back {
        @apply size-9;
    }

    .lesson-hint-action {
        @apply h-8;
    }
}
</style>

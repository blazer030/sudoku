<template>
    <!-- On an explanation or the closing step the row tells nothing the bubble and the panel don't: it is hidden from
         assistive technology, its buttons inert, and a tap on it goes on a beat, as a tap on the board does -->
    <div
        :aria-hidden="practising ? undefined : 'true'"
        :class="{ 'cursor-pointer': !practising }"
        data-testid="lesson-controls"
        @click="advance"
    >
        <div
            ref="row"
            class="relative"
        >
            <div :inert="practising ? undefined : true">
                <GameControls
                    :disabled="disabled"
                    :note-active="noteActive"
                    @show-hint-menu="press('hint')"
                    @toggle-note-mode="press('notes')"
                    @undo="press('undo')"
                />
            </div>
            <div
                v-if="framed !== null"
                :key="frameKey"
                :data-control="framed"
                :data-frame-joining="joining ? '' : undefined"
                :style="frameStyle"
                aria-hidden="true"
                class="absolute pointer-events-none"
                data-shape="run"
                data-skin="step-frame"
                data-testid="lesson-control-frame"
            />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";
import { useI18n } from "vue-i18n";
import type { LessonControlId } from "@/domain/lessons/Lesson";
import GameControls from "@/presentation/components/game-controls/GameControls.vue";
import type { Box } from "@/presentation/pages/lessons/coachPlacement";

/**
 * The game's controls row in a lesson, drawn by the game's own component, so each style's look for it applies.
 * Only the control a practice is done with answers; the others change nothing and say so to assistive technology.
 * A beat on a control frames it in the style's lesson frame, as a board's frame and the Settings screen's are drawn.
 */
const props = defineProps<{
    /** The control the practice is done with; null for none, and on an explanation or the closing step. */
    answering: LessonControlId | null;
    /** Whether the row is a practice's, as against an explanation's or the closing step's. */
    practising: boolean;
    noteActive: boolean;
    /** The control the shown beat frames, in the style's lesson frame; null for none. */
    framed: LessonControlId | null;
    /** Changes with each new frame, so its light-up starts again. */
    frameKey: string;
    joining: boolean;
}>();

const emit = defineEmits<{
    advance: [];
    press: [control: LessonControlId];
    /** Its frame has moved or changed size, so the bubble above it is placed again. */
    laidOut: [];
}>();

const { locale } = useI18n();

const BUTTON_TEST_IDS: Record<LessonControlId, string> = { undo: "undo-button", notes: "note-button", hint: "hint-button" };
// How far the frame stands out from the control's tile across and from the control, tile and words, up and down
const FRAME_INLINE_GAP = 7;
const FRAME_BLOCK_GAP = 6;

const row = useTemplateRef<HTMLElement>("row");
const frameBox = ref<Box | null>(null);
const frameStyle = computed(() => (frameBox.value === null ? {} : {
    left: `${frameBox.value.left}px`,
    top: `${frameBox.value.top}px`,
    width: `${frameBox.value.width}px`,
    height: `${frameBox.value.height}px`,
}));

// Round the framed control's tile across, and its tile and words up and down, measured from the row
const layOut = async () => {
    await nextTick();
    const element = row.value;
    const button = props.framed === null ? null : element?.querySelector(`[data-testid='${BUTTON_TEST_IDS[props.framed]}']`) ?? null;
    const tile = button?.querySelector("[data-testid='control-tile']") ?? null;
    if (element === null || button === null || tile === null) {
        frameBox.value = null;
        return;
    }
    const origin = element.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const tileRect = tile.getBoundingClientRect();
    frameBox.value = {
        left: tileRect.left - origin.left - FRAME_INLINE_GAP,
        top: buttonRect.top - origin.top - FRAME_BLOCK_GAP,
        width: tileRect.width + FRAME_INLINE_GAP * 2,
        height: buttonRect.height + FRAME_BLOCK_GAP * 2,
    };
    emit("laidOut");
};

watch(() => [props.framed, props.noteActive, locale.value], () => { void layOut(); });

const resizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => { void layOut(); });
onMounted(() => {
    if (row.value !== null) resizes?.observe(row.value);
    void layOut();
});
onBeforeUnmount(() => { resizes?.disconnect(); });

const CONTROLS: readonly LessonControlId[] = ["undo", "notes", "hint"];

const disabled = computed((): readonly LessonControlId[] =>
    (props.practising ? CONTROLS.filter(control => control !== props.answering) : []));

const press = (control: LessonControlId) => {
    if (props.practising && control === props.answering) emit("press", control);
};

const advance = () => {
    if (!props.practising) emit("advance");
};
</script>

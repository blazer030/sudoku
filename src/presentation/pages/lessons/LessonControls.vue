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
            <!-- The game's hint menu card, for show. The card is inert, but not this layer round it: a browser sends a tap
                 on an inert element to whatever lies under it on the screen, not to the row, so the layer takes the tap
                 and it goes on a beat, as a tap on the row does -->
            <div
                v-if="hintMenu"
                aria-hidden="true"
                class="absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 z-20"
                data-testid="lesson-hint-menu"
            >
                <div inert>
                    <HintMenuCard />
                </div>
            </div>
            <div
                v-if="asksTap !== null"
                :data-control="asksTap"
                :style="boxStyle(tapBox)"
                aria-hidden="true"
                class="absolute pointer-events-none"
                data-skin="tap-ripple"
                data-testid="lesson-control-tap"
            >
                <span
                    v-for="ring in RINGS"
                    :key="ring"
                    :data-ring="ring"
                />
            </div>
            <div
                v-if="framed !== null"
                :key="frameKey"
                :data-control="framed"
                :data-frame-joining="joining ? '' : undefined"
                :style="boxStyle(frameBox)"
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
import HintMenuCard from "@/presentation/components/hint-menu/HintMenuCard.vue";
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
    /** The control a practice asks to be pressed, shown by the same rings as a cell to tap; null for none. */
    asksTap: LessonControlId | null;
    /** Shows the game's hint menu card above the row, centred, without its scrim; nothing on it can be chosen. */
    hintMenu: boolean;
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

const RINGS = [1, 2, 3] as const;

const row = useTemplateRef<HTMLElement>("row");
const frameBox = ref<Box | null>(null);
const tapBox = ref<Box | null>(null);
const boxStyle = (box: Box | null) => (box === null ? {} : {
    left: `${box.left}px`,
    top: `${box.top}px`,
    width: `${box.width}px`,
    height: `${box.height}px`,
});

// A control's button and its tile, measured from the row
const measured = (control: LessonControlId | null): { button: Box; tile: Box } | null => {
    const element = row.value;
    const button = control === null ? null : element?.querySelector(`[data-testid='${BUTTON_TEST_IDS[control]}']`) ?? null;
    const tile = button?.querySelector("[data-testid='control-tile']") ?? null;
    if (element === null || button === null || tile === null) return null;
    const origin = element.getBoundingClientRect();
    const boxOf = (target: Element): Box => {
        const rect = target.getBoundingClientRect();
        return { left: rect.left - origin.left, top: rect.top - origin.top, width: rect.width, height: rect.height };
    };
    return { button: boxOf(button), tile: boxOf(tile) };
};

// The frame goes round the framed control's tile across, and its tile and words up and down; the rings spread from its tile
const layOut = async () => {
    await nextTick();
    const framed = measured(props.framed);
    frameBox.value = framed === null ? null : {
        left: framed.tile.left - FRAME_INLINE_GAP,
        top: framed.button.top - FRAME_BLOCK_GAP,
        width: framed.tile.width + FRAME_INLINE_GAP * 2,
        height: framed.button.height + FRAME_BLOCK_GAP * 2,
    };
    tapBox.value = measured(props.asksTap)?.tile ?? null;
    emit("laidOut");
};

watch(() => [props.framed, props.asksTap, props.noteActive, props.hintMenu, locale.value], () => { void layOut(); });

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

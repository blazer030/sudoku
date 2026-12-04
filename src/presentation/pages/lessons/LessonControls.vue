<template>
    <!-- On an explanation or the closing step the row tells nothing the bubble and the panel don't: it is hidden from
         assistive technology, its buttons inert, and a tap on it goes on a beat, as a tap on the board does -->
    <div
        :aria-hidden="practising ? undefined : 'true'"
        :class="{ 'cursor-pointer': !practising }"
        data-testid="lesson-controls"
        @click="advance"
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
    </div>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import type { LessonControlId } from "@/domain/lessons/Lesson";
import GameControls from "@/presentation/components/game-controls/GameControls.vue";

/**
 * The game's controls row in a lesson, drawn by the game's own component, so each style's look for it applies.
 * Only the control a practice is done with answers; the others change nothing and say so to assistive technology.
 */
const props = defineProps<{
    /** The control the practice is done with; null for none, and on an explanation or the closing step. */
    answering: LessonControlId | null;
    /** Whether the row is a practice's, as against an explanation's or the closing step's. */
    practising: boolean;
    noteActive: boolean;
}>();

const emit = defineEmits<{
    advance: [];
    press: [control: LessonControlId];
}>();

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

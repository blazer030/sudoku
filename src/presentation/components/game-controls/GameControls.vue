<template>
    <div
        class="flex justify-center gap-6"
        data-tap-area
        data-testid="game-controls"
    >
        <ControlButton
            :icon="Undo2"
            :aria-disabled="isDisabled('undo')"
            :label="t('game.controls.undo')"
            data-testid="undo-button"
            @click="emit('undo')"
        />
        <ControlButton
            :aria-disabled="isDisabled('notes')"
            :icon="Pencil"
            :label="t('game.controls.notes')"
            :pressed="noteActive"
            :visible-text="noteActive ? t('game.controls.notesOn') : undefined"
            data-testid="note-button"
            @click="emit('toggleNoteMode')"
        />
        <ControlButton
            :aria-disabled="isDisabled('hint')"
            :icon="Lightbulb"
            :label="t('game.controls.hint')"
            data-testid="hint-button"
            @click="emit('showHintMenu')"
        />
    </div>
</template>

<script lang="ts" setup>
import { useI18n } from "vue-i18n";
import { Lightbulb, Pencil, Undo2 } from "@/presentation/components/icon";
import ControlButton from "@/presentation/components/game-controls/ControlButton.vue";

export type GameControlId = "undo" | "notes" | "hint";

const props = defineProps<{
    noteActive: boolean;
    /** Controls shown but not answering, marked as such for assistive technology (a lesson's); none in a game. */
    disabled?: readonly GameControlId[];
}>();

const isDisabled = (control: GameControlId): "true" | undefined => (props.disabled?.includes(control) ? "true" : undefined);

const emit = defineEmits<{
    undo: [];
    toggleNoteMode: [];
    showHintMenu: [];
}>();

const { t } = useI18n();
</script>

<template>
    <DialogShell
        :icon="SkipForward"
        :title="t('lessons.common.skip.title')"
        title-class="text-center text-balance"
        tone="primary"
        :visible="visible"
        test-id="lesson-skip-dialog"
        @scrim-click="close('keepGoing')"
    >
        <template #message>
            <p class="text-sm text-foreground-secondary text-center text-balance">
                {{ t("lessons.common.skip.body") }}
            </p>
        </template>

        <div class="flex flex-col gap-2 w-full">
            <button
                v-press
                class="w-full h-[52px] rounded-button bg-primary text-on-primary text-base font-semibold flex items-center justify-center gap-2 shadow-primary cursor-pointer"
                data-skin="button"
                data-testid="lesson-skip-confirm"
                type="button"
                @click="close('skip')"
            >
                <SkipForward :size="18" />
                {{ t("lessons.common.skip.confirm") }}
            </button>
            <button
                v-press
                class="h-11 px-3 flex items-center justify-center text-foreground-secondary font-medium cursor-pointer"
                data-skin="text-button"
                data-testid="lesson-skip-cancel"
                type="button"
                @click="close('keepGoing')"
            >
                {{ t("lessons.common.skip.cancel") }}
            </button>
        </div>
    </DialogShell>
</template>

<script lang="ts" setup>
import DialogShell from "@/presentation/components/dialog-shell/DialogShell.vue";
import { useI18n } from "vue-i18n";
import { SkipForward } from "@/presentation/components/icon";
import { vPress } from "@/presentation/directives/press";
import { useLessonSkipDialog } from "@/presentation/pages/lessons/useLessonSkip";

const { t } = useI18n();
const { visible, close } = useLessonSkipDialog();
</script>

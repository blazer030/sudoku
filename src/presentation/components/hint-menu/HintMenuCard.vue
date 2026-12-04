<template>
    <div
        class="bg-card rounded-popup shadow-popup w-72 flex flex-col gap-1 py-4 px-3"
        data-skin="card"
        data-testid="hint-menu"
    >
        <span
            class="px-3 pb-1 text-foreground text-sm font-bold"
            data-testid="hint-title"
        >{{ t("game.hints.title") }}</span>

        <button
            v-press
            class="hint-option"
            data-skin="menu-option"
            data-testid="hint-check-conflicts"
            @click="emit('choose', 'checkConflicts')"
        >
            <ScanSearch
                :size="20"
                class="text-foreground shrink-0"
            />
            <span class="flex flex-col items-start text-left">
                <span>{{ t("game.hints.checkConflicts") }}</span>
                <span
                    class="text-[12px] text-foreground-secondary font-normal text-balance"
                    data-testid="hint-check-conflicts-description"
                >{{ t("game.hints.checkConflictsDescription") }}</span>
            </span>
        </button>

        <div
            class="h-px bg-border mx-3"
            data-skin="menu-divider"
        />

        <button
            v-press
            class="hint-option"
            data-skin="menu-option"
            data-testid="hint-reveal-cell"
            @click="emit('choose', 'revealCell')"
        >
            <Eye
                :size="20"
                class="text-primary shrink-0"
            />
            <span class="text-primary font-semibold">{{ t("game.hints.revealCell") }}</span>
        </button>
    </div>
</template>

<script lang="ts" setup>
import { useI18n } from "vue-i18n";
import { Eye, ScanSearch } from "@/presentation/components/icon";
import { vPress } from "@/presentation/directives/press";

/** The hint menu's card: its title and two options, drawn alike by the game's popup and a lesson's step. */
const emit = defineEmits<{ choose: ["checkConflicts" | "revealCell"] }>();

const { t } = useI18n();
</script>

<style scoped>
@reference "../../../style/index.css";

.hint-option {
    @apply w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[15px] font-medium text-foreground cursor-pointer transition-all duration-200 hover:bg-foreground/5;
}
</style>

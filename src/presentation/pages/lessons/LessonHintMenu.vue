<template>
    <!-- The game's hint menu, for show: its card over its scrim, set lower than the game's, over the bottom bar, as a
         lesson has no digit keys under it. The card is inert, but not this layer round it: a browser sends a tap on an
         inert element to whatever lies under it on the screen, so the layer takes every tap, on the scrim or the card,
         and it goes on a beat -->
    <div
        aria-hidden="true"
        class="fixed inset-0 z-[25] cursor-pointer"
        data-testid="lesson-hint-menu"
        @click="emit('advance')"
    >
        <div
            class="absolute inset-0 bg-scrim/30"
            data-skin="dialog-scrim"
            data-testid="lesson-hint-menu-scrim"
        />
        <div
            class="absolute bottom-safe-6 left-1/2 -translate-x-1/2 z-10"
            data-testid="lesson-hint-menu-card"
        >
            <div inert>
                <HintMenuCard />
            </div>
            <div
                v-if="framed"
                :key="frameKey"
                :data-frame-joining="joining ? '' : undefined"
                aria-hidden="true"
                class="lesson-hint-menu-frame absolute pointer-events-none"
                data-shape="run"
                data-skin="step-frame"
                data-testid="lesson-hint-menu-frame"
            />
            <p
                class="lesson-tap-to-continue absolute top-full left-1/2 -translate-x-1/2 mt-1 m-0 text-xs font-medium text-on-scrim whitespace-nowrap"
                data-testid="lesson-tap-to-continue"
            >
                {{ t("lessons.common.tapToContinue") }}
            </p>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useI18n } from "vue-i18n";
import HintMenuCard from "@/presentation/components/hint-menu/HintMenuCard.vue";

defineProps<{
    /** Whether the shown beat frames the card, in the style's lesson frame. */
    framed: boolean;
    /** Changes with each new frame, so its light-up starts again. */
    frameKey: string;
    joining: boolean;
}>();

const emit = defineEmits<{ advance: [] }>();

const { t } = useI18n();
</script>

<style scoped>
/* As far round the card as a control's frame stands round the control: 7px across, 6px up and down */
.lesson-hint-menu-frame {
    inset: -6px -7px;
}

/* A soft shadow keeps the line legible where the page under the scrim is pale */
.lesson-tap-to-continue {
    text-shadow: 0 1px 2px color-mix(in srgb, var(--color-scrim) 35%, transparent);
}
</style>

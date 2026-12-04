<template>
    <Transition name="hint-popup">
        <div
            v-if="visible"
            class="fixed inset-0 z-50"
        >
            <div
                class="absolute inset-0 bg-scrim/30"
                data-skin="dialog-scrim"
                data-testid="hint-overlay"
                @click="close('close')"
            />
            <HintMenuCard
                class="absolute bottom-safe-24 left-1/2 -translate-x-1/2 z-10"
                @choose="close"
            />
        </div>
    </Transition>
</template>

<script lang="ts" setup>
import HintMenuCard from "@/presentation/components/hint-menu/HintMenuCard.vue";
import { useHintMenu } from "@/presentation/pages/game/components/useHintMenu";

const { visible, close } = useHintMenu();
</script>

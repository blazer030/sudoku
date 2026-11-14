<template>
    <!-- The only part that gives way when a long explanation would push the buttons off screen.
         It stays mounted across steps, so it can announce each new explanation. -->
    <div
        ref="box"
        :class="[
            clipped ? (anchorEnd ? 'step-explanation-fade-top' : 'step-explanation-fade') : '',
            compact ? 'min-h-[1.45rem]' : 'min-h-[4.6rem]',
            anchorEnd ? 'flex flex-col-reverse' : '',
        ]"
        data-step-explanation
        :data-testid="`${testIdPrefix}-explanation-region`"
        :aria-live="live ? 'polite' : undefined"
        class="step-explanation-box shrink! overflow-y-auto"
        @scroll="updateClipped"
    >
        <Transition
            mode="out-in"
            name="step-swap"
            @before-enter="scrollToTop"
            @after-enter="updateClipped"
        >
            <p
                :key="`explanation-${stepKey}`"
                :data-testid="`${testIdPrefix}-explanation`"
                class="text-foreground text-[14.5px] leading-[1.6]"
            >
                <slot />
            </p>
        </Transition>
    </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, onUpdated, ref, useTemplateRef } from "vue";

const props = withDefaults(defineProps<{
    stepKey: string | number;
    testIdPrefix: string;
    /** Reserve one line instead of three, for explanations that always fit one. */
    compact?: boolean;
    /** Reads each new explanation out; off where something else says it first (a lesson beat's bubble). */
    live?: boolean;
    /** Keeps the end in view as the explanation grows, rather than its start. */
    anchorEnd?: boolean;
}>(), { compact: false, live: true, anchorEnd: false });

// When the panel is height-capped, fade the cut-off edge so a long explanation reads as scrollable.
const box = useTemplateRef<HTMLElement>("box");
const clipped = ref(false);

// Kept to its end, a reversed column scrolls from 0 at its end to minus the overflow at its start, so what lies
// hidden is above it rather than below
const updateClipped = () => {
    const element = box.value;
    if (element === null) return;
    const hidden = props.anchorEnd
        ? element.scrollHeight - element.clientHeight + element.scrollTop
        : element.scrollHeight - element.clientHeight - element.scrollTop;
    clipped.value = hidden > 1;
};

const scrollToTop = () => {
    if (box.value !== null) box.value.scrollTop = 0;
};

// Words can grow inside the slot without this drawing itself again (a lesson beat's next sentence), so it watches them
let watcher: MutationObserver | null = null;
onMounted(() => {
    updateClipped();
    if (box.value === null || typeof MutationObserver === "undefined") return;
    watcher = new MutationObserver(updateClipped);
    watcher.observe(box.value, { childList: true, subtree: true, characterData: true });
});
onUpdated(updateClipped);
onBeforeUnmount(() => { watcher?.disconnect(); });

defineExpose({ updateClipped });
</script>

<style scoped>
/* Short screens let the explanation shrink to one line, so the buttons below stay on screen. */
@media (max-height: 700px) {
    .step-explanation-box {
        min-height: 1.45rem;
    }
}

.step-explanation-fade {
    /* The mask only reads alpha, so any opaque token works */
    mask-image: linear-gradient(to bottom, var(--color-foreground) calc(100% - 1.5rem), transparent);
}

.step-explanation-fade-top {
    mask-image: linear-gradient(to top, var(--color-foreground) calc(100% - 1.5rem), transparent);
}
</style>

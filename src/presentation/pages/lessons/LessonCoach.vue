<template>
    <!-- An explanation's bubble is a button that goes on a beat; a practice's only tells, and takes neither taps nor focus -->
    <component
        :is="interactive ? 'button' : 'div'"
        :class="[
            'lesson-coach',
            visible ? '' : 'invisible',
            placement !== null && dock === null ? placement.side : '',
            animated ? 'lesson-coach-enter' : '',
        ]"
        :data-place="dock === null ? 'board' : 'docked'"
        :style="bubbleStyle"
        :type="interactive ? 'button' : undefined"
        data-skin="coach"
        data-testid="lesson-coach"
        @click="interactive && emit('advance')"
    >
        <slot />
        <span
            v-if="dock === null"
            aria-hidden="true"
            class="lesson-coach-tail"
            :style="tailStyle"
        >
            <svg
                :height="tail.height"
                :shape-rendering="tail.squares.length > 0 ? 'crispEdges' : undefined"
                :viewBox="`0 0 ${tail.width} ${tail.height}`"
                :width="tail.width"
            >
                <template v-if="tail.squares.length > 0">
                    <rect
                        v-for="square in tail.squares"
                        :key="`${square.x}-${square.y}`"
                        :class="square.ink ? 'lesson-coach-ink' : 'lesson-coach-paper'"
                        :height="tailSpec.border"
                        :width="tailSpec.border"
                        :x="square.x * tailSpec.border"
                        :y="square.y * tailSpec.border"
                    />
                </template>
                <template v-else>
                    <path
                        class="lesson-coach-paper"
                        :d="tail.fill"
                    />
                    <path
                        class="lesson-coach-sheet"
                        :d="tail.fill"
                    />
                    <path
                        class="lesson-coach-line"
                        :d="tail.line"
                        :stroke-width="tailSpec.border"
                    />
                    <path
                        v-if="tail.innerLine !== null"
                        class="lesson-coach-inner"
                        :d="tail.innerLine"
                    />
                </template>
            </svg>
        </span>
    </component>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import type { CoachPlacement } from "@/presentation/pages/lessons/coachPlacement";
import { drawTail, useCoachTail } from "@/presentation/pages/lessons/coachTails";

const props = defineProps<{
    /** Its width while it points at the board; one standing docked takes the bar's. */
    width: number;
    /** Where it stands pointing at the board; null until it is measured, when it waits unseen. */
    placement: CoachPlacement | null;
    /** Where it stands docked above the bar, without a tail; null while it points at the board. */
    dock: { left: number; top: number; width: number } | null;
    /** An explanation's, which a tap goes on from; a practice's is not. */
    interactive: boolean;
    /** Comes in with a short rise, only while motion is allowed. */
    animated: boolean;
    /** Taken off the screen by the player, still placed, so it shows again where it stood. */
    hidden: boolean;
}>();

const emit = defineEmits<{ advance: [] }>();

const tailSpec = useCoachTail();
const tail = computed(() => drawTail(tailSpec.value));

const visible = computed(() => props.dock !== null || props.placement !== null);

const bubbleStyle = computed(() => {
    const box = props.dock ?? { left: props.placement?.left ?? 0, top: props.placement?.top ?? 0, width: props.width };
    return {
        "--coach-b": `${tailSpec.value.border}px`,
        width: `${box.width}px`,
        left: `${box.left}px`,
        top: `${box.top}px`,
        // Only an explanation's bubble takes taps; a practice's lets them through to the cells it stands over
        pointerEvents: props.interactive ? "auto" : "none",
        ...(props.hidden ? { visibility: "hidden" as const } : {}),
    };
});

// The tail sits in the bubble's padding box, its tip over the cell's middle
const tailStyle = computed(() => ({
    left: `${(props.placement?.tail ?? 0) - tailSpec.value.border - tail.value.half}px`,
    [props.placement?.side === "above" ? "bottom" : "top"]: `${-tail.value.rise}px`,
}));
</script>

<style scoped>
.lesson-coach {
    position: absolute;
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin: 0;
    padding: var(--coach-padding, 9px 12px);
    border: var(--coach-b) solid var(--coach-line);
    background: linear-gradient(var(--coach-sheet, transparent), var(--coach-sheet, transparent)), var(--coach-fill);
    color: var(--color-foreground);
    font: inherit;
    font-size: 14px;
    line-height: 20px;
    text-align: left;
}

button.lesson-coach {
    cursor: pointer;
}

.lesson-coach-tail {
    position: absolute;
    display: block;
    line-height: 0;
    pointer-events: none;
}

.lesson-coach.above .lesson-coach-tail {
    transform: scaleY(-1);
}

.lesson-coach-tail svg {
    display: block;
    overflow: visible;
}

.lesson-coach-paper {
    fill: var(--coach-fill);
}

.lesson-coach-sheet {
    fill: var(--coach-sheet, transparent);
}

.lesson-coach-ink {
    fill: var(--coach-line);
}

.lesson-coach-line {
    fill: none;
    stroke: var(--coach-line);
    stroke-linejoin: round;
    stroke-linecap: round;
}

.lesson-coach-inner {
    fill: none;
    stroke: var(--coach-inner, var(--coach-line));
    stroke-width: 1.5;
    stroke-linejoin: round;
    stroke-linecap: round;
}
</style>

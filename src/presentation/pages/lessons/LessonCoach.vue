<template>
    <button
        :class="[
            'lesson-coach',
            placement === null ? 'invisible' : placement.side,
            animated ? 'lesson-coach-enter' : '',
        ]"
        :style="bubbleStyle"
        data-skin="coach"
        data-testid="lesson-coach"
        type="button"
        @click="emit('advance')"
    >
        <span class="lesson-coach-text">{{ text }}</span>
        <span
            v-if="count > 1"
            aria-hidden="true"
            class="lesson-coach-count"
        >{{ number }}/{{ count }}</span>
        <span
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
    </button>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import type { CoachPlacement } from "@/presentation/pages/lessons/coachPlacement";
import { drawTail, useCoachTail } from "@/presentation/pages/lessons/coachTails";

const props = defineProps<{
    text: string;
    /** The beat's place among the step's, from 1. */
    number: number;
    count: number;
    width: number;
    /** Where it goes; null until it is measured, when it waits unseen. */
    placement: CoachPlacement | null;
    /** Comes in with a short rise, only while motion is allowed. */
    animated: boolean;
}>();

const emit = defineEmits<{ advance: [] }>();

const tailSpec = useCoachTail();
const tail = computed(() => drawTail(tailSpec.value));

const bubbleStyle = computed(() => ({
    "--coach-b": `${tailSpec.value.border}px`,
    width: `${props.width}px`,
    left: `${props.placement?.left ?? 0}px`,
    top: `${props.placement?.top ?? 0}px`,
}));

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
    align-items: flex-end;
    gap: 8px;
    margin: 0;
    padding: var(--coach-padding, 9px 12px);
    border: var(--coach-b) solid var(--coach-line);
    background: linear-gradient(var(--coach-sheet, transparent), var(--coach-sheet, transparent)), var(--coach-fill);
    color: var(--color-foreground);
    font: inherit;
    font-size: 14px;
    line-height: 20px;
    text-align: left;
    pointer-events: auto;
    cursor: pointer;
}

.lesson-coach-text {
    flex: 1 1 auto;
    min-width: 0;
}

.lesson-coach-count {
    flex: none;
    font-size: 12px;
    line-height: 20px;
    font-weight: 600;
    color: var(--color-foreground-secondary);
    font-variant-numeric: tabular-nums;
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

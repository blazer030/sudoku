<template>
    <div
        class="absolute inset-0 z-[5] pointer-events-none"
        data-testid="lesson-frames"
    >
        <div
            v-for="(run, index) in runs"
            :key="`${frameKey}-${index}`"
            :data-shape="run.top === run.bottom && run.left === run.right ? 'cell' : 'run'"
            :data-frame-joining="joining ? '' : undefined"
            :style="placeOf(run)"
            class="absolute"
            data-skin="step-frame"
        />
    </div>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { BOARD_SIZE } from "@/domain/board/constants";
import type { CellReference } from "@/domain/solver/SolveStep";
import { frameRuns, type FrameRun } from "@/presentation/pages/lessons/frameRuns";

/**
 * The frames of a lesson beat, laid over the board's grid: one round each run of adjacent cells it looks at. Each style
 * draws them (`data-skin~="step-frame"`, `data-shape` `cell` or `run`) and plays its light-up on them while they carry
 * `data-frame-joining`, set only on the beat that brings them, going forward, with motion allowed.
 */
const props = defineProps<{
    cells: readonly CellReference[];
    /** Changes with each new frame, so its light-up starts again. */
    frameKey: string;
    joining: boolean;
}>();

const runs = computed(() => frameRuns(props.cells));

// The grid's cells are equal ninths of it, as the step links take them
const percent = (cells: number) => `${(cells / BOARD_SIZE) * 100}%`;
const placeOf = (run: FrameRun) => ({
    left: percent(run.left),
    top: percent(run.top),
    width: percent(run.right - run.left + 1),
    height: percent(run.bottom - run.top + 1),
});
</script>

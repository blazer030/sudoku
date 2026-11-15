<template>
    <div
        class="absolute inset-0 z-[6] pointer-events-none"
        data-testid="lesson-taps"
    >
        <div
            v-for="cell in cells"
            :key="`${cell.row}-${cell.column}`"
            :data-testid="`lesson-tap-${cell.row}-${cell.column}`"
            :style="placeOf(cell)"
            class="absolute"
            data-skin="tap-ripple"
        >
            <span
                v-for="ring in RINGS"
                :key="ring"
                :data-ring="ring"
            />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { BOARD_SIZE } from "@/domain/board/constants";
import type { CellReference } from "@/domain/solver/SolveStep";

/**
 * Where a practice asks to be tapped: rings spreading out from the cell, again and again, the same in every style.
 * The player needs them to know what to do, so they keep moving with motion off.
 */
defineProps<{ cells: readonly CellReference[] }>();

const RINGS = [1, 2, 3] as const;

const percent = (cells: number) => `${(cells / BOARD_SIZE) * 100}%`;
const placeOf = (cell: CellReference) => ({
    left: percent(cell.column),
    top: percent(cell.row),
    width: percent(1),
    height: percent(1),
});
</script>

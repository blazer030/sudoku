import type { CellReference } from "@/domain/solver/SolveStep";

/** The cells a frame goes round, counted from 0, its corners included. */
export interface FrameRun {
    top: number;
    left: number;
    bottom: number;
    right: number;
}

const keyOf = ({ row, column }: CellReference) => `${row},${column}`;

/**
 * One frame for each run of adjacent cells (side by side, not corner to corner), each going round the whole run, in
 * the order of their first cells row by row. The lessons only frame runs that fill their box: a house, or cells side
 * by side in a line.
 */
export const frameRuns = (cells: readonly CellReference[]): FrameRun[] => {
    const left = new Map(cells.map(cell => [keyOf(cell), cell]));
    const ordered = [...left.values()].sort((first, second) => first.row - second.row || first.column - second.column);
    const runs: FrameRun[] = [];
    for (const start of ordered) {
        if (!left.has(keyOf(start))) continue;
        left.delete(keyOf(start));
        const run = { top: start.row, left: start.column, bottom: start.row, right: start.column };
        const waiting = [start];
        for (let reached = waiting.pop(); reached !== undefined; reached = waiting.pop()) {
            const { row, column } = reached;
            for (const next of [{ row: row - 1, column }, { row: row + 1, column }, { row, column: column - 1 }, { row, column: column + 1 }]) {
                if (!left.has(keyOf(next))) continue;
                left.delete(keyOf(next));
                waiting.push(next);
                run.top = Math.min(run.top, next.row);
                run.bottom = Math.max(run.bottom, next.row);
                run.left = Math.min(run.left, next.column);
                run.right = Math.max(run.right, next.column);
            }
        }
        runs.push(run);
    }
    return runs;
};

import { BOARD_SIZE } from "@/domain/board/constants";
import { boardState } from "@/domain/lessons/lessonBoard";
import type { LessonBoard, StepMarks } from "@/domain/lessons/Lesson";
import { practiceValueAt, type PracticeState } from "@/domain/lessons/practice";
import { sameCell } from "@/domain/solver/cellRelations";
import type { CellReference } from "@/domain/solver/SolveStep";
import type { StepCellView, StepHighlight } from "@/presentation/components/step-presentation/stepCellView";

const has = (cells: readonly CellReference[] | undefined, cell: CellReference): boolean =>
    (cells ?? []).some(other => sameCell(other, cell));

const highlightOf = (marks: StepMarks, practice: PracticeState, cell: CellReference, value: number): StepHighlight => {
    if (practice.wrong !== null && sameCell(practice.wrong.cell, cell)) return "wrong";
    if (has(marks.refuted, cell)) return "wrong";
    if ((marks.supposed ?? []).some(supposed => sameCell(supposed.cell, cell))) return "answer";
    if (practice.selected !== null && sameCell(practice.selected, cell)) return "answer";
    if (has(marks.lit, cell)) return "answer";
    if ((marks.answers ?? []).some(answer => sameCell(answer.cell, cell))) return "answer";
    if (practice.placed.some(placed => sameCell(placed.cell, cell))) return "answer";
    if (has(marks.targets, cell) || (practice.sameDigit !== 0 && value === practice.sameDigit)) return "target";
    if (has(marks.pattern, cell) || has(practice.picked, cell)) return "pattern";
    if (has(marks.range, cell)) return "scope";
    return "none";
};

const viewsOf = (board: LessonBoard, marks: StepMarks, practice: PracticeState): StepCellView[][] => {
    const state = board.showsCandidates ? boardState(board) : null;
    const removed = [...(marks.eliminated ?? []), ...practice.removed];

    return Array.from({ length: BOARD_SIZE }, (_, row) => Array.from({ length: BOARD_SIZE }, (_, column): StepCellView => {
        const cell = { row, column };
        const answer = (marks.answers ?? []).find(item => sameCell(item.cell, cell));
        const supposed = (marks.supposed ?? []).find(item => sameCell(item.cell, cell));
        const value = answer?.digit ?? supposed?.digit ?? practiceValueAt(board, practice, cell);
        const candidates = state !== null && value === 0 ? state.candidatesOf(row, column) : null;
        const isKept = has(marks.range, cell) || has(marks.pattern, cell) || has(marks.targets, cell) || has(marks.lit, cell)
            || has(practice.picked, cell) || removed.some(item => sameCell(item.cell, cell));
        const isDimmedCell = marks.dimOthers === true && !isKept;

        return {
            highlight: highlightOf(marks, practice, cell, value),
            candidates,
            eliminated: removed.filter(item => sameCell(item.cell, cell)).map(item => item.digit),
            emphasized: (has(marks.pattern, cell) || has(practice.picked, cell))
                ? (candidates ?? []).filter(digit => (marks.emphasized ?? []).includes(digit))
                : [],
            dimmed: value !== 0 && isDimmedCell && value !== marks.keepDigit && value !== practice.sameDigit && answer === undefined && supposed === undefined,
            dimmedNotes: (candidates ?? []).filter(digit =>
                isDimmedCell || (marks.noteDigit !== undefined && digit !== marks.noteDigit)),
            crossed: has(marks.crossed, cell),
        };
    }));
};

// What a beat can point a cell out by: the house it frames and the dimming it lifts only say where to look
const pointedOut = (view: StepCellView) => ({
    ...view,
    highlight: view.highlight === "scope" ? "none" : view.highlight,
    dimmed: false,
    dimmedNotes: [],
});

const samePointing = (first: StepCellView, second: StepCellView): boolean =>
    JSON.stringify(pointedOut(first)) === JSON.stringify(pointedOut(second));

/**
 * How each cell of a lesson's board shows the current step, indexed [row][column].
 * Given the marks before the latest beat, the cells that beat points out are joining: not those it only frames.
 * A beat that frames where it looks lights its frame instead, so none of its cells is joining.
 */
export const lessonCellViews = (board: LessonBoard, marks: StepMarks, practice: PracticeState, beforeBeat?: StepMarks): StepCellView[][] => {
    const views = viewsOf(board, marks, practice);
    const before = beforeBeat === undefined || marks.framed !== undefined ? null : viewsOf(board, beforeBeat, practice);
    return views.map((row, rowIndex) => row.map((view, column) => ({
        ...view,
        joining: before !== null && !samePointing(view, before[rowIndex][column]),
    })));
};

import { isPracticeStep, type ControlBeat, type LessonBeat, type LessonControlId, type LessonHint, type LessonStep, type SettingsBeat, type StepMarks } from "@/domain/lessons/Lesson";
import { controlOfPractice, type PracticeState } from "@/domain/lessons/practice";
import type { CellReference } from "@/domain/solver/SolveStep";

/**
 * What the bubble points at: a beat's cell; the frame round the toggles of a beat told on the Settings screen; one of
 * the game's controls under the board (or the hint menu shown over them); a cell of the board, standing clear of
 * `avoid`, on an explanation told at once or a practice; or nothing to look at, when it stands docked above the bar.
 */
export type CoachTarget =
    | { kind: "cell"; cell: CellReference }
    | { kind: "settingsFrame" }
    | { kind: "control"; control: LessonControlId }
    | { kind: "cells"; point: CellReference; avoid: readonly CellReference[] }
    | { kind: "docked" };

export interface CoachTargetInput {
    step: LessonStep;
    /** The beat shown, or null on a step not told in beats. */
    beat: LessonBeat | ControlBeat | SettingsBeat | null;
    /** The practice as it stands; read only on a practice step. */
    practice: PracticeState;
    /** The hint shown, if any. */
    hint: LessonHint | null;
}

const DOCKED: CoachTarget = { kind: "docked" };

// The lowest cell, the rightmost of its row
const lowestRightmost = (cells: readonly CellReference[]): CellReference | undefined =>
    (cells.length === 0 ? undefined : [...cells].sort((first, second) => second.row - first.row || second.column - first.column)[0]);

// The cell that stands for a frame or a range: the middle of its lowest row (of an even number, the one right of the
// middle), so a tail pointing at a whole box or row sits under the middle of it
const middleOfLowestRow = (cells: readonly CellReference[]): CellReference | undefined => {
    if (cells.length === 0) return undefined;
    const lowest = Math.max(...cells.map(({ row }) => row));
    const row = cells.filter(cell => cell.row === lowest).sort((first, second) => first.column - second.column);
    return row[Math.floor(row.length / 2)];
};

const lastOf = <Item>(items: readonly Item[]): Item | undefined => (items.length === 0 ? undefined : items[items.length - 1]);

const pointing = (point: CellReference | undefined, avoid: readonly CellReference[]): CoachTarget =>
    (point === undefined ? DOCKED : { kind: "cells", point, avoid });

// An explanation told at once: its pattern's lowest cell, or else its frame's middle, its answers', lit cells' or
// targets' lowest cell, or its range's middle
const explanationTarget = (marks: StepMarks): CoachTarget => {
    const answers = (marks.answers ?? []).map(({ cell }) => cell);
    const point = [
        lowestRightmost(marks.pattern ?? []),
        middleOfLowestRow(marks.framed ?? []),
        lowestRightmost(answers),
        lowestRightmost(marks.lit ?? []),
        lowestRightmost(marks.targets ?? []),
        middleOfLowestRow(marks.range ?? []),
    ].find(cell => cell !== undefined);
    const links = (marks.links ?? []).flatMap(({ from, to }) => [from, to]);
    return pointing(point, [...(marks.range ?? []), ...(marks.pattern ?? []), ...(marks.framed ?? []), ...answers, ...links]);
};

// What a practice asks the player to look at, whatever its bubble points at: its frame, its range, the cells it asks to
// be tapped and the cell chosen
const practiceArea = (marks: StepMarks, selected: CellReference | null): CellReference[] =>
    [...(marks.framed ?? []), ...(marks.range ?? []), ...(marks.tapHere ?? []), ...(selected === null ? [] : [selected])];

// A practice's prompt: the first cell it asks to be tapped, or else the middle of its frame's or range's lowest row
const promptTarget = (marks: StepMarks, area: readonly CellReference[]): CoachTarget => {
    const tapHere = marks.tapHere ?? [];
    if (tapHere.length > 0) return pointing(tapHere[0], area);
    return pointing(middleOfLowestRow(marks.framed ?? []) ?? middleOfLowestRow(marks.range ?? []), area);
};

// The cell answered last: placed, picked or removed, whichever the practice does
const answeredLast = (practice: PracticeState): CellReference | undefined =>
    lastOf(practice.placed)?.cell ?? lastOf(practice.picked) ?? lastOf(practice.removed)?.cell;

/** What the bubble points at, worked out from the step alone, without the screen. Null for no bubble: the closing step. */
export const resolveCoachTarget = ({ step, beat, practice, hint }: CoachTargetInput): CoachTarget | null => {
    if (beat !== null) {
        if ("points" in beat) return { kind: "cell", cell: beat.points };
        return "control" in beat ? { kind: "control", control: beat.control } : { kind: "settingsFrame" };
    }
    if (step.kind === "show") return explanationTarget(step.marks);
    if (!isPracticeStep(step)) return null;

    const control = controlOfPractice(step);
    if (control !== null) return { kind: "control", control };
    // Whatever the bubble points at, it keeps clear of the practice's own area, standing below it all or above it all
    const area = practiceArea(step.marks, practice.selected);
    const prompt = promptTarget(step.marks, area);
    if (practice.solved) {
        const answered = answeredLast(practice);
        return answered === undefined ? prompt : pointing(answered, [answered, ...area]);
    }
    if (practice.feedback !== null) {
        const tapped = practice.missed ?? practice.wrong?.cell ?? null;
        return tapped === null ? prompt : pointing(tapped, [tapped, ...area]);
    }
    if (hint !== null) {
        const shown = [...(hint.marks?.lit ?? []), ...(hint.marks?.range ?? [])];
        const point = lowestRightmost(hint.marks?.lit ?? []) ?? middleOfLowestRow(hint.marks?.range ?? []);
        return point === undefined ? prompt : pointing(point, [...shown, ...area]);
    }
    return prompt;
};

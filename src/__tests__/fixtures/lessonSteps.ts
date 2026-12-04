import { isBoardBeat, type LessonBeat, type LessonStep } from "@/domain/lessons/Lesson";

/**
 * An explanation step's message key, which names it: its own, or for a step told in beats, its first beat's less
 * the beat's number (`lessons.content.xWing.caseOneBeat1` names `lessons.content.xWing.caseOne`).
 */
export const showStepName = (step: LessonStep): string | undefined => {
    if (step.kind !== "show") return undefined;
    return step.textKey ?? step.beats[0]?.textKey.replace(/Beat1$/, "");
};

/** A step's beats told on the board: none for a step told on the Settings screen, or one that is not an explanation; never one on a control. */
export const boardBeats = (step: LessonStep): readonly LessonBeat[] =>
    step.kind === "show" && step.settings === undefined ? (step.beats ?? []).filter(isBoardBeat) : [];

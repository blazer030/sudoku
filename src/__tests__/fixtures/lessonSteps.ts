import type { LessonStep } from "@/domain/lessons/Lesson";

/**
 * An explanation step's message key, which names it: its own, or for a step told in beats, its first beat's less
 * the beat's number (`lessons.content.xWing.caseOneBeat1` names `lessons.content.xWing.caseOne`).
 */
export const showStepName = (step: LessonStep): string | undefined => {
    if (step.kind !== "show") return undefined;
    return step.textKey ?? step.beats[0]?.textKey.replace(/Beat1$/, "");
};

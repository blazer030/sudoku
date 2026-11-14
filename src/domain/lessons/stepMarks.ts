import type { LessonStep, StepMarks } from "@/domain/lessons/Lesson";

/** A step's marks with a hint's or a beat's on top: its cells and links added, its digits taking over. */
export const mergeMarks = (marks: StepMarks, hint: StepMarks | undefined): StepMarks => {
    if (hint === undefined) return marks;
    const joined = <Item>(first: readonly Item[] | undefined, second: readonly Item[] | undefined): readonly Item[] =>
        [...(first ?? []), ...(second ?? [])];
    return {
        ...marks,
        ...hint,
        range: joined(marks.range, hint.range),
        pattern: joined(marks.pattern, hint.pattern),
        targets: joined(marks.targets, hint.targets),
        crossed: joined(marks.crossed, hint.crossed),
        lit: joined(marks.lit, hint.lit),
        answers: joined(marks.answers, hint.answers),
        eliminated: joined(marks.eliminated, hint.eliminated),
        links: joined(marks.links, hint.links),
        supposed: joined(marks.supposed, hint.supposed),
        refuted: joined(marks.refuted, hint.refuted),
    };
};

/** What a step shows once every beat has been added. */
export const fullMarks = (step: LessonStep): StepMarks =>
    step.kind === "show" ? (step.beats ?? []).map(beat => beat.marks).reduce(mergeMarks, step.marks) : step.marks;

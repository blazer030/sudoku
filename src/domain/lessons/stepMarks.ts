import type { LessonBeat, LessonStep, StepMarks } from "@/domain/lessons/Lesson";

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

/** The marks before a beat with the beat added: its own range and lit digits, when it has them, in place of those before. */
export const addBeat = (marks: StepMarks, beat: LessonBeat): StepMarks => mergeMarks({
    ...marks,
    ...(beat.range === undefined ? {} : { range: beat.range }),
    ...(beat.targets === undefined ? {} : { targets: beat.targets }),
}, beat.marks);

/** A step's base marks with its first `count` beats added; beats told on the Settings screen add nothing to the board. */
export const marksWithBeats = (step: LessonStep, count: number): StepMarks =>
    step.kind === "show" && step.settings === undefined ? (step.beats ?? []).slice(0, count).reduce(addBeat, step.marks) : step.marks;

/** What a step shows once every beat has been added. */
export const fullMarks = (step: LessonStep): StepMarks =>
    marksWithBeats(step, step.kind === "show" ? step.beats?.length ?? 0 : 0);

import { computed, ref } from "vue";
import { PuzzleCell } from "@/domain/board/PuzzleCell";
import { isPracticeStep, type ControlBeat, type Lesson, type LessonBeat, type LessonControlId, type LessonHint, type LessonSettingsGroup, type LessonToggleId, type SettingsBeat, type StepMarks } from "@/domain/lessons/Lesson";
import { boardGrid } from "@/domain/lessons/lessonBoard";
import { controlOfPractice, freshPracticeState, hintsFor, noteToUndo, playerNoteOrders, practiceReducer, writtenNotes, type PracticeAction, type PracticeFeedback, type PracticeState } from "@/domain/lessons/practice";
import { marksWithBeats as stepMarksWithBeats, mergeMarks } from "@/domain/lessons/stepMarks";
import { sameCell } from "@/domain/solver/cellRelations";
import type { CellReference } from "@/domain/solver/SolveStep";
import { framedByThemselves, lessonCellViews } from "@/presentation/pages/lessons/lessonCellView";
import { useLessonBeats } from "@/presentation/pages/lessons/useLessonBeats";

export type LessonMessage =
    | { kind: "plain"; key: string; params?: Record<string, number> }
    | { kind: "hint"; hint: LessonHint }
    | { kind: "wrong"; feedback: PracticeFeedback };

const EMPTY_MARKS: StepMarks = {};

/** Where the player is in a lesson, and what each of its steps shows. Practice stays as it was left when they go back, but for its wrong answers in a row. */
export const useLessonSession = (lesson: Lesson) => {
    const stepIndex = ref(0);
    const practices = ref<Record<number, PracticeState>>({});

    const step = computed(() => lesson.steps[stepIndex.value]);

    // The closing step keeps the board of the last practice, as the player left it
    const shownIndex = computed(() => {
        if (step.value.kind !== "done") return stepIndex.value;
        const steps = lesson.steps.slice(0, stepIndex.value);
        const last = steps.map(isPracticeStep).lastIndexOf(true);
        return last === -1 ? stepIndex.value : last;
    });
    const shownStep = computed(() => lesson.steps[shownIndex.value]);

    const practiceAt = (index: number): PracticeState => practices.value[index] ?? freshPracticeState();
    const practice = computed(() => practiceAt(shownIndex.value));

    const hint = computed((): LessonHint | null => {
        const current = step.value;
        if (!isPracticeStep(current)) return null;
        const state = practice.value;
        if (state.solved || state.hintLevel === 0) return null;
        return hintsFor(current, state)[state.hintLevel - 1] ?? null;
    });

    const beats = useLessonBeats(step);
    const currentBeat = computed((): LessonBeat | ControlBeat | SettingsBeat | null => {
        const current = step.value;
        if (current.kind !== "show" || beats.current.value === 0) return null;
        return current.beats?.[beats.current.value - 1] ?? null;
    });

    // A step told on the Settings screen: its group, the toggles the shown beat frames, and when that frame lights up,
    // as a board's frame does: only on the beat that brings it, reached going forward
    const settingsScene = computed((): { group: LessonSettingsGroup; framed: readonly LessonToggleId[]; key: string; joining: boolean } | null => {
        const current = step.value;
        if (current.kind !== "show" || current.settings === undefined) return null;
        const shown = Math.max(1, beats.current.value);
        const framedOn = (beat: number): readonly LessonToggleId[] => current.beats[beat - 1]?.framed ?? [];
        let start = shown;
        while (start > 1 && framedOn(start - 1).join() === framedOn(shown).join()) start--;
        return {
            group: current.settings,
            framed: framedOn(shown),
            key: `${stepIndex.value}-${start}`,
            joining: beats.forwards.value && start === beats.current.value,
        };
    });
    // The control the shown beat frames, lit up as a board's frame is: only on the beat that brings it, going forward.
    // An undo practice frames Undo throughout, as a practice's frame never lights up
    const controlFrame = computed((): { control: LessonControlId; key: string; joining: boolean } | null => {
        const current = step.value;
        if (current.kind === "undo") return { control: "undo", key: `${stepIndex.value}`, joining: false };
        if (current.kind !== "show" || current.settings !== undefined || current.beats === undefined) return null;
        const controlOn = (beat: number): LessonControlId | null => {
            const told = current.beats[beat - 1] as LessonBeat | ControlBeat | undefined;
            return told !== undefined && "control" in told ? told.control : null;
        };
        const control = controlOn(beats.current.value);
        if (control === null) return null;
        let start = beats.current.value;
        while (start > 1 && controlOn(start - 1) === control) start--;
        return { control, key: `${stepIndex.value}-${start}`, joining: beats.forwards.value && start === beats.current.value };
    });
    // The step's base marks with the first `count` of its beats added
    const marksWithBeats = (count: number): StepMarks => stepMarksWithBeats(shownStep.value, count);

    const marks = computed((): StepMarks => {
        if (step.value.kind === "done") return EMPTY_MARKS;
        return mergeMarks(marksWithBeats(beats.current.value), hint.value?.marks);
    });

    const cellViews = computed(() => {
        // A beat reached going forward lights up the cells it adds; one gone back to shows as it is
        const beforeBeat = beats.forwards.value && beats.current.value > 0 ? marksWithBeats(beats.current.value - 1) : undefined;
        return lessonCellViews(shownStep.value.board, marks.value, practice.value, beforeBeat);
    });

    // Where the shown beat looks; a frame lights up only on the beat that brings it, reached going forward
    const sameFrame = (first: StepMarks, second: StepMarks): boolean =>
        JSON.stringify(first.framed ?? []) === JSON.stringify(second.framed ?? []);
    const frameStart = computed((): number => {
        let start = beats.current.value;
        while (start > 0 && sameFrame(marksWithBeats(start - 1), marksWithBeats(beats.current.value))) start--;
        return start;
    });
    // A cell framed by its own frame (an answer or a wrong one, framed alone) is left out, or it would be framed twice
    const framedCells = computed((): CellReference[] => {
        const framed = step.value.kind === "done" ? [] : marks.value.framed ?? [];
        const ownFrames = framedByThemselves(framed, cellViews.value);
        return framed.filter(cell => !ownFrames.some(own => sameCell(own, cell)));
    });
    const frame = computed(() => ({
        cells: framedCells.value,
        // Changes with each new frame, so it is drawn afresh
        key: `${stepIndex.value}-${frameStart.value}`,
        joining: beats.forwards.value && beats.current.value > 0 && frameStart.value === beats.current.value,
    }));

    // The control a practice asks to be pressed first, until it is: Notes until notes are on
    const controlTap = computed((): LessonControlId | null => {
        const current = step.value;
        if (!isPracticeStep(current) || practice.value.solved) return null;
        const control = controlOfPractice(current);
        return control === "notes" && practice.value.noteMode ? null : control;
    });

    // Where a practice asks to be tapped, until it is: the cell chosen or the practice solved; none while a control is first
    const tapHere = computed((): readonly CellReference[] => {
        if (!isPracticeStep(step.value) || practice.value.solved || controlTap.value !== null) return [];
        const selected = practice.value.selected;
        return (marks.value.tapHere ?? []).filter(cell => selected === null || !sameCell(cell, selected));
    });

    // The order the player wrote notes in on the lesson's note practices, which later boards' notes follow
    const noteOrders = computed(() => playerNoteOrders(lesson.steps, shownIndex.value, practiceAt));

    const puzzleCells = computed((): PuzzleCell[][] => {
        const state = practice.value;
        const cells = boardGrid(shownStep.value.board).map(row => row.map(digit => new PuzzleCell(digit)));
        (marks.value.answers ?? []).forEach(({ cell, digit }) => { cells[cell.row][cell.column].entry = digit; });
        (marks.value.supposed ?? []).forEach(({ cell, digit }) => { cells[cell.row][cell.column].entry = digit; });
        state.placed.forEach(({ cell, digit }) => { cells[cell.row][cell.column].entry = digit; });
        if (state.wrong !== null) cells[state.wrong.cell.row][state.wrong.cell.column].entry = state.wrong.digit;
        writtenNotes(shownStep.value, state, noteOrders.value).forEach(({ cell, digits }) => {
            digits.forEach(digit => { cells[cell.row][cell.column].toggleNote(digit); });
        });
        return cells;
    });

    // A practice's prompt, which its bubble keeps for as long as it is unsolved; null on any other step
    const prompt = computed((): { key: string; params?: Record<string, number> } | null => {
        const current = step.value;
        if (!isPracticeStep(current)) return null;
        if (current.kind === "undo") return { key: current.promptKey, params: { digit: noteToUndo(current, practice.value, noteOrders.value) ?? 0 } };
        return { key: current.promptKey };
    });

    const message = computed((): LessonMessage => {
        const current = step.value;
        if (current.kind === "show") return { kind: "plain", key: current.beats === undefined ? current.textKey : current.beats[Math.max(0, beats.current.value - 1)].textKey };
        if (current.kind === "done") return { kind: "plain", key: current.takeawayKey };
        const state = practice.value;
        if (state.solved) return { kind: "plain", key: current.successKey };
        if (state.feedback !== null) return { kind: "wrong", feedback: state.feedback };
        if (hint.value !== null) return { kind: "hint", hint: hint.value };
        return { kind: "plain", ...(prompt.value ?? { key: current.promptKey }) };
    });

    // A digit is only ever typed where the step leaves it to the player
    const padCell = computed((): CellReference | null => {
        const current = step.value;
        if (current.kind !== "fill" && current.kind !== "note") return null;
        return practice.value.solved ? null : practice.value.selected;
    });

    const canLeave = (index: number): boolean => {
        const candidate = lesson.steps[index];
        return !isPracticeStep(candidate) || practiceAt(index).solved;
    };
    const hasBeatAhead = computed(() => beats.current.value < beats.count.value);
    const canGoNext = computed(() => hasBeatAhead.value || (stepIndex.value < lesson.steps.length - 1 && canLeave(stepIndex.value)));

    const canReach = (index: number): boolean => lesson.steps.slice(0, index).every((_, earlier) => canLeave(earlier));

    // Leaving a step starts its wrong answers in a row again; the rest of its practice stays
    const forgetMisses = (index: number) => {
        const state = practiceAt(index);
        if (state.missesInARow > 0) practices.value = { ...practices.value, [index]: { ...state, missesInARow: 0 } };
    };

    const goTo = (index: number) => {
        if (index === stepIndex.value || index < 0 || index >= lesson.steps.length || !canReach(index)) return;
        forgetMisses(stepIndex.value);
        stepIndex.value = index;
    };
    // A step's beats come first: Next goes through them before the step after, and back from the first beat goes to
    // the step before, at its last beat when it has beats
    const next = () => {
        if (!beats.forward()) goTo(stepIndex.value + 1);
    };
    const previous = () => {
        if (beats.back()) return;
        const from = stepIndex.value;
        goTo(from - 1);
        if (stepIndex.value !== from) beats.showLast();
    };

    // Straight to the closing step, whether or not the practices on the way are solved
    const skipToEnd = () => {
        forgetMisses(stepIndex.value);
        stepIndex.value = lesson.steps.length - 1;
    };

    // Every tap and key, whether or not it changes the practice
    const actions = ref(0);

    const dispatch = (action: PracticeAction) => {
        actions.value++;
        const current = step.value;
        if (!isPracticeStep(current)) return;
        practices.value = { ...practices.value, [stepIndex.value]: practiceReducer(current, practice.value, action) };
    };

    // On an explanation, told in beats or at once, a tap on the board goes on, as a tap on its bubble does
    const tapCell = (row: number, column: number) => {
        if (step.value.kind === "show") next();
        else dispatch({ kind: "tapCell", row, column });
    };

    const hintsLeft = computed(() => {
        const current = step.value;
        if (!isPracticeStep(current) || practice.value.solved) return false;
        return practice.value.hintLevel < hintsFor(current, practice.value).length;
    });

    return {
        stepIndex,
        step,
        practice,
        marks,
        beats,
        currentBeat,
        settingsScene,
        controlFrame,
        cellViews,
        frame,
        tapHere,
        controlTap,
        puzzleCells,
        message,
        prompt,
        padCell,
        canGoNext,
        hint,
        hintsLeft,
        actions,
        goTo,
        next,
        previous,
        skipToEnd,
        tapCell,
        pressDigit: (digit: number) => { dispatch({ kind: "pressDigit", digit }); },
        pressControl: (control: LessonControlId) => { dispatch({ kind: "pressControl", control }); },
        requestHint: () => { dispatch({ kind: "requestHint" }); },
    };
};

import type { Assignment, CellReference, ChainLink, Elimination, TechniqueId } from "@/domain/solver/SolveStep";

export type LessonId =
    | "rules"
    | "fillingIn"
    | "hiddenSingle"
    | "nakedSingle"
    | "pointing"
    | "claiming"
    | "nakedPair"
    | "hiddenPair"
    | "nakedSubset"
    | "hiddenSubset"
    | "xWing"
    | "fish"
    | "xyWing"
    | "wWing"
    | "xyzWing"
    | "xChain"
    | "xyChain";

export type LessonGroupId = "basics" | "easy" | "medium" | "hard";

export type LessonStage = "explain" | "follow" | "alone" | "done";

/** Notes written in a cell, in the order they were written. */
export interface WrittenNotes {
    cell: CellReference;
    digits: readonly number[];
}

/** A position to teach on: the digits on the board (row by row, 0 for empty) and the candidates already ruled out. */
export interface LessonBoard {
    values: string;
    removedCandidates?: readonly Elimination[];
    /** Whether empty cells list their candidates, as hint mode does. */
    showsCandidates: boolean;
    /** Notes the board comes with, as a player wrote them, drawn as the game draws notes; each must be a candidate of its cell. */
    notes?: readonly WrittenNotes[];
}

/** What a step, or a hint on it, picks out on the board. */
export interface StepMarks {
    range?: readonly CellReference[];
    pattern?: readonly CellReference[];
    targets?: readonly CellReference[];
    crossed?: readonly CellReference[];
    lit?: readonly CellReference[];
    answers?: readonly Assignment[];
    eliminated?: readonly Elimination[];
    /** Candidates stressed in the pattern's cells. */
    emphasized?: readonly number[];
    /** Dims the digits and notes that have nothing to do with this step. */
    dimOthers?: boolean;
    /** This digit stays undimmed anywhere on the board. */
    keepDigit?: number;
    /**
     * Other candidates are dimmed, wherever they are. A beat's digit takes the place of the one before; a beat that
     * gives `noteDigit: undefined` clears it, and one that leaves it out keeps it.
     */
    noteDigit?: number;
    links?: readonly ChainLink[];
    /** Digits supposed for the length of an argument, in the order it places them; never part of the board. */
    supposed?: readonly Assignment[];
    /** Supposed cells shown as refuted. */
    refuted?: readonly CellReference[];
    /**
     * Where this beat, or a step without beats, looks: a frame round each run of adjacent cells, the place its
     * light-up plays. A later frame takes the place of an earlier one; it never gathers.
     */
    framed?: readonly CellReference[];
    /** The cells a practice asks the player to tap, each shown by a ripple until it is tapped or the practice solved. */
    tapHere?: readonly CellReference[];
}

/** One beat of an explanation: the marks it adds, its sentence, and the cell its bubble points at. */
export interface LessonBeat {
    marks: StepMarks;
    textKey: string;
    points: CellReference;
    /** The range from this beat on, in place of the one before it; empty for none. Without it, the beat's marks add to the range. */
    range?: readonly CellReference[];
    /** The lit digits from this beat on, in place of those before it; empty for none. Without it, the beat's marks add to them. */
    targets?: readonly CellReference[];
}

/** One of the game's controls under its board, which a lesson can show: Undo, Notes and Hint. */
export type LessonControlId = "undo" | "notes" | "hint";

/**
 * One beat of an explanation told on a control under the board: its sentence and the control it frames, its bubble
 * standing above it. It marks nothing on the board, not even what the beats before it marked.
 */
export interface ControlBeat {
    textKey: string;
    control: LessonControlId;
}

/** Whether a beat is told on the board, as against on a control. */
export const isBoardBeat = (beat: LessonBeat | ControlBeat): beat is LessonBeat => "points" in beat;

export interface LessonHint {
    textKey: string;
    params?: Record<string, number>;
    marks?: StepMarks;
    /** The cell a fill step's last hint selects, so the digit pad opens there. */
    selects?: CellReference;
}

interface LessonStepBase {
    stage: LessonStage;
    board: LessonBoard;
    marks: StepMarks;
    /**
     * Shows the game's controls between the board and the panel on this step. A lesson with any such step keeps
     * their place on every step, empty where it is not set, so the board stays put; a lesson with none keeps no place.
     */
    controls?: true;
}

interface ShowStepBase extends LessonStepBase {
    kind: "show";
    /** When set, the marks' eliminations are checked against this technique. */
    technique?: TechniqueId;
    /** Claims that, with every supposed digit on the board, the range has no place left for the digit. */
    contradiction?: Contradiction;
    /** Shows the game's hint menu card over the controls, for show only, on a step that shows the controls. */
    hintMenu?: true;
}

/** One idea of an explanation, told at once; nothing to do but read it. */
export interface WholeShowStep extends ShowStepBase {
    textKey: string;
    beats?: undefined;
    settings?: undefined;
}

/**
 * An argument told a beat at a time, in the order its text goes from cell to cell: each beat adds its marks to the
 * base marks, tells its sentence and points at its cell; all of them make the step's full marks. A beat on a control
 * may come among them, on a step that shows the controls.
 */
export interface BeatShowStep extends ShowStepBase {
    beats: readonly (LessonBeat | ControlBeat)[];
    textKey?: undefined;
    settings?: undefined;
}

/** A group of the Settings screen a lesson can show. */
export type LessonSettingsGroup = "input";

/** A toggle of the Settings screen, by its key in the settings. */
export type LessonToggleId = "floatingDigitPad" | "doubleTapFill" | "autoNotesAtStart" | "autoRemoveNotes";

/** One beat told on the Settings screen: its sentence and the toggles it frames, its bubble pointing at the frame. */
export interface SettingsBeat {
    textKey: string;
    framed: readonly LessonToggleId[];
}

/**
 * An explanation told a beat at a time on a group of the Settings screen, shown in the board's place with every
 * toggle on; nothing on it can be changed. The board stays in its place, unseen, so nothing moves when it comes back.
 */
export interface SettingsShowStep extends ShowStepBase {
    settings: LessonSettingsGroup;
    beats: readonly SettingsBeat[];
    textKey?: undefined;
}

export type ShowStep = WholeShowStep | BeatShowStep | SettingsShowStep;

export interface Contradiction {
    digit: number;
    range: readonly CellReference[];
}

interface PracticeStepBase extends LessonStepBase {
    promptKey: string;
    successKey: string;
    hints: readonly LessonHint[];
    /** Offers no hint at all, not even one worked out from the board, and so never nudges toward one; `hints` stays empty. */
    noHint?: true;
}

/** The digit is known: tap the cell it goes in. */
export interface PlaceStep extends PracticeStepBase {
    kind: "place";
    digit: number;
    /** The cell hints lead to. */
    answer: CellReference;
    /** Any cell where the digit is a hidden single counts, not just `answer`. */
    acceptsAnyHiddenSingle?: boolean;
    /** Tapping outside this says to look here first. */
    range?: readonly CellReference[];
    /** Said for a cell where the digit fits but isn't the answer. A step where that can happen must have it (a test checks). */
    notYetKey?: string;
    /** The step is about this digit alone: tapping a filled cell lights no other. */
    holdsDigit?: boolean;
}

/** Tap any cell holding the digit, which lights it across the board. */
export interface LightStep extends PracticeStepBase {
    kind: "light";
    digit: number;
    /** The cell hints lead to. */
    answer: CellReference;
    /** Said for an empty cell. */
    wrongKey: string;
}

/**
 * The order a pattern's cells are tapped in. `chain`: `targets` run along the chain, tapped from either end, each joined to the last.
 * `pivotFirst`: `targets[0]` is the pivot, tapped before the rest, which come in any order.
 */
export interface PickOrder {
    rule: "chain" | "pivotFirst";
    /** Said for a cell of the pattern tapped before its turn. */
    key: string;
}

/** Tap the cells of a pattern, in any order unless it has one. */
export interface PickStep extends PracticeStepBase {
    kind: "pick";
    targets: readonly CellReference[];
    wrongKey: string;
    order?: PickOrder;
}

/** Tap the cells that can lose a candidate. */
export interface RemoveStep extends PracticeStepBase {
    kind: "remove";
    removals: readonly Elimination[];
    /** The pattern the removals follow from: tapping it says to keep it. */
    pattern: readonly CellReference[];
    technique?: TechniqueId;
    keepKey: string;
    wrongKey: string;
    /** The digits the step is about; a cell with none of them says so. */
    digits?: readonly number[];
}

export type FillRule = "answer" | "nakedSingle";

/** The digit has to be worked out: tap a cell, then use the digit pad. */
export interface FillStep extends PracticeStepBase {
    kind: "fill";
    rule: FillRule;
    /** How many cells to fill before the step is solved. */
    required: number;
    /** Only these cells can be chosen. */
    area?: readonly CellReference[];
    areaKey?: string;
    /** Said for a digit that fits the cell but isn't the answer. A step where that can happen must have it (a test checks). */
    notYetKey?: string;
}

/** Filling in and notes only: write the given candidates in a cell, with the note mode on. */
export interface NoteStep extends PracticeStepBase {
    kind: "note";
    cell: CellReference;
    digits: readonly number[];
}

/** Press Undo once, which takes away the note written last in the cell; the board comes with notes there. */
export interface UndoStep extends PracticeStepBase {
    kind: "undo";
    cell: CellReference;
}

export interface DoneStep extends LessonStepBase {
    kind: "done";
    takeawayKey: string;
}

export type PracticeStep = PlaceStep | LightStep | PickStep | RemoveStep | FillStep | NoteStep | UndoStep;

export type LessonStep = ShowStep | PracticeStep | DoneStep;

/** Whether the player does the step, as against reading it or finishing the lesson. */
export const isPracticeStep = (step: LessonStep): step is PracticeStep => step.kind !== "show" && step.kind !== "done";

export interface Lesson {
    id: LessonId;
    steps: readonly LessonStep[];
}

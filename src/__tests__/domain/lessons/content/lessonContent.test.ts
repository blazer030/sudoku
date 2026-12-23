import { BOARD_SIZE } from "@/domain/board/constants";
import { LESSONS } from "@/domain/lessons/content";
import { ALL_LESSON_IDS } from "@/domain/lessons/curriculum";
import { isBoardBeat, type Lesson, type LessonStep, type PracticeStep, type ShowStep, type StepMarks } from "@/domain/lessons/Lesson";
import { boardGrid, boardState } from "@/domain/lessons/lessonBoard";
import { freshPracticeState, practiceReducer, practiceValueAt, writtenNotes, type PracticeAction, type PracticeState } from "@/domain/lessons/practice";
import { fullMarks, marksWithBeats } from "@/domain/lessons/stepMarks";
import { verifyLessonStep } from "@/domain/lessons/verifyLesson";
import { arePeers } from "@/domain/solver/cellRelations";
import type { CellReference } from "@/domain/solver/SolveStep";
import { en } from "@/presentation/i18n/messages/en";
import { zhHant } from "@/presentation/i18n/messages/zh-Hant";
import { resolveCoachTarget } from "@/presentation/pages/lessons/coachTarget";
import { lessonCellViews } from "@/presentation/pages/lessons/lessonCellView";
import { MARKS_BEFORE_BEATS } from "@/__tests__/domain/lessons/content/marksBeforeBeats";
import { boardBeats, showStepName } from "@/__tests__/fixtures/lessonSteps";

const lessons: Lesson[] = Object.values(LESSONS);

const isPractice = (step: LessonStep): step is PracticeStep => step.kind !== "show" && step.kind !== "done";

const stringAt = (messages: object, key: string): unknown =>
    key.split(".").reduce<unknown>((node, part) => (node as Record<string, unknown> | undefined)?.[part], messages);

const linkKeys = (links: StepMarks["links"]): string[] =>
    (links ?? []).map(({ from, to, digit, type }) => `${from.row},${from.column}>${to.row},${to.column}:${digit}${type}`).sort();

const keysOf = (step: LessonStep): string[] => {
    if (step.kind === "show") return step.beats === undefined ? [step.textKey] : step.beats.map(beat => beat.textKey);
    if (step.kind === "done") return [step.takeawayKey];
    const keys = [step.promptKey, step.successKey, ...step.hints.map(hint => hint.textKey)];
    if (step.kind === "remove") keys.push(step.keepKey, step.wrongKey);
    if (step.kind === "pick" || step.kind === "light") keys.push(step.wrongKey);
    if (step.kind === "pick" && step.order) keys.push(step.order.key);
    if (step.kind === "place" && step.notYetKey !== undefined) keys.push(step.notYetKey);
    if (step.kind === "fill") {
        if (step.notYetKey !== undefined) keys.push(step.notYetKey);
        if (step.areaKey !== undefined) keys.push(step.areaKey);
    }
    return keys;
};

// The moves that solve a step, worked out from the step's own claims
const solution = (step: PracticeStep): PracticeAction[] => {
    const tap = ({ row, column }: { row: number; column: number }): PracticeAction => ({ kind: "tapCell", row, column });
    switch (step.kind) {
        case "place":
        case "light": return [tap(step.answer)];
        case "pick": return step.targets.map(tap);
        case "remove": return step.removals.map(({ cell }) => tap(cell));
        case "note": return [{ kind: "pressControl", control: "notes" }, tap(step.cell), ...step.digits.map((digit): PracticeAction => ({ kind: "pressDigit", digit }))];
        case "undo": return [{ kind: "pressControl", control: "undo" }];
        case "fill": return [];
    }
};

// Where a step's answer lies; a fill step's hints are worked out from the board, and tested with the reducer
const answerCells = (step: Exclude<PracticeStep, { kind: "fill" }>): readonly CellReference[] => {
    switch (step.kind) {
        case "place":
        case "light": return [step.answer];
        case "pick": return step.targets;
        case "remove": return step.removals.map(({ cell }) => cell);
        case "note":
        case "undo": return [step.cell];
    }
};

const cellsShownBy = (marks: StepMarks = {}): readonly CellReference[] => [
    ...(marks.lit ?? []),
    ...(marks.targets ?? []),
    ...(marks.pattern ?? []),
    ...(marks.answers ?? []).map(({ cell }) => cell),
    ...(marks.eliminated ?? []).map(({ cell }) => cell),
];

interface NamedHouse {
    house: "row" | "column" | "box";
    number: number;
}

const housesNamedInChinese = (prompt: string): NamedHouse[] =>
    [...prompt.matchAll(/第 ([\d、]+) ([列欄宮])/g)].flatMap(([, numbers, house]) =>
        numbers.split("、").map(number => ({
            house: ({ 列: "row", 欄: "column", 宮: "box" } as const)[house as "列" | "欄" | "宮"],
            number: Number(number),
        })));

const housesNamedInEnglish = (prompt: string): NamedHouse[] =>
    [...prompt.matchAll(/\b(row|column|box)(?:e?s)? (\d+(?:, \d+)*(?: and \d+)?)/gi)].flatMap(([, house, numbers]) =>
        [...numbers.matchAll(/\d+/g)].map(([number]) => ({
            house: house.toLowerCase() as NamedHouse["house"],
            number: Number(number),
        })));

const cellsOfHouse = ({ house, number }: NamedHouse): CellReference[] => {
    const cells: CellReference[] = [];
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let column = 0; column < BOARD_SIZE; column++) {
            const box = Math.floor(row / 3) * 3 + Math.floor(column / 3) + 1;
            const isIn = house === "row" ? row === number - 1 : house === "column" ? column === number - 1 : box === number;
            if (isIn) cells.push({ row, column });
        }
    }
    return cells;
};

const sortedDigits = (digits: readonly number[]): number[] => [...digits].sort((first, second) => first - second);

const sortedCells = (cells: readonly CellReference[]): CellReference[] =>
    [...cells].sort((first, second) => first.row - second.row || first.column - second.column);

// The cells the player has picked by this step of the same stage
const foundBefore = (lesson: Lesson, step: PracticeStep): readonly CellReference[] =>
    lesson.steps
        .slice(0, lesson.steps.indexOf(step))
        .flatMap(earlier => (earlier.kind === "pick" && earlier.stage === step.stage ? earlier.targets : []));

const solveFill = (step: PracticeStep): PracticeState => {
    // A fill step's hints lead to a next move until it is solved, which is what a stuck player gets; one that offers
    // no hint has its one cell to fill named by its area
    let state = freshPracticeState();
    if (step.kind === "fill" && step.noHint === true) {
        const [cell] = step.area ?? [];
        state = practiceReducer(step, state, { kind: "tapCell", row: cell.row, column: cell.column });
        return practiceReducer(step, state, { kind: "pressDigit", digit: fillDigit(state, step) });
    }
    for (let move = 0; move < 20 && !state.solved; move++) {
        for (let use = 0; use < 4; use++) state = practiceReducer(step, state, { kind: "requestHint" });
        const selected = state.selected;
        if (selected === null) throw new Error("A fill step's last hint selects no cell");
        const answer = /* digit */ fillDigit(state, step);
        state = practiceReducer(step, state, { kind: "pressDigit", digit: answer });
    }
    return state;
};

const fillDigit = (state: PracticeState, step: PracticeStep): number => {
    for (let digit = 1; digit <= 9; digit++) {
        const after = practiceReducer(step, state, { kind: "pressDigit", digit });
        if (after.placed.length > state.placed.length) return digit;
    }
    throw new Error("No digit fits the selected cell");
};

describe("the curriculum's content", () => {
    it("should have every lesson", () => {
        expect(lessons.map(lesson => lesson.id).sort()).toEqual([...ALL_LESSON_IDS].sort());
    });
});

describe.each(lessons.map(lesson => [lesson.id, lesson] as const))("lesson %s", (_, lesson) => {
    it("should run explanation, practice and closing, ending on its takeaway", () => {
        const order = ["explain", "follow", "alone", "done"];
        const stages = lesson.steps.map(step => step.stage);
        const isRulesOrInput = lesson.id === "rules" || lesson.id === "fillingIn";

        expect(stages[0]).toBe("explain");
        expect(stages[stages.length - 1]).toBe("done");
        expect(stages.filter(stage => stage === "done")).toHaveLength(1);
        expect(stages.includes("follow")).toBe(true);
        expect(stages.includes("alone")).toBe(!isRulesOrInput);
        if (!isRulesOrInput) {
            const ranks = stages.map(stage => order.indexOf(stage));
            expect(ranks).toEqual([...ranks].sort((first, second) => first - second));
        }
    });

    it("should only claim what the board and the solver back up", () => {
        lesson.steps.forEach((step, index) => { expect(verifyLessonStep(step, lesson.steps.slice(0, index))).toEqual([]); });
    });

    it("should have every word in both languages", () => {
        const keys = lesson.steps.flatMap(keysOf);

        for (const key of keys) {
            expect(typeof stringAt(en, key), `${key} in English`).toBe("string");
            expect(typeof stringAt(zhHant, key), `${key} in Chinese`).toBe("string");
        }
    });

    it("should have practice that can be solved, by a hint's lead where the digit is worked out", () => {
        for (const step of lesson.steps.filter(isPractice)) {
            const state = step.kind === "fill"
                ? solveFill(step)
                : solution(step).reduce((current, action) => practiceReducer(step, current, action), freshPracticeState());

            expect(state.solved, step.promptKey).toBe(true);
        }
    });

    // An undo practice's one hint names the control, as its prompt does: there is no place on the board to lead to
    it("should have hints that end on the answer's place, for steps with their own", () => {
        for (const step of lesson.steps.filter(isPractice)) {
            if (step.kind === "fill" || step.kind === "undo" || step.hints.length === 0) continue;
            expect(step.hints.length, step.promptKey).toBeGreaterThanOrEqual(2);

            const shown = cellsShownBy(step.hints[step.hints.length - 1].marks);
            for (const answer of answerCells(step)) {
                expect(shown, `${step.promptKey}, row ${answer.row} column ${answer.column}`).toContainEqual(answer);
            }
        }
    });

    // An undo practice is done with the Undo control: a tap on the board is no move, and says nothing
    it("should say why for every wrong move on an empty cell", () => {
        for (const step of lesson.steps.filter(isPractice).filter(step => step.kind !== "undo")) {
            const fresh = step.kind === "note" ? { ...freshPracticeState(), noteMode: true } : freshPracticeState();
            for (let row = 0; row < BOARD_SIZE; row++) {
                for (let column = 0; column < BOARD_SIZE; column++) {
                    if (practiceValueAt(step.board, fresh, { row, column }) !== 0) continue;
                    const where = `${step.promptKey}, row ${row} column ${column}`;

                    const tapped = practiceReducer(step, fresh, { kind: "tapCell", row, column });
                    const moved = tapped.solved || tapped.selected !== null || tapped.picked.length > 0 || tapped.removed.length > 0;
                    if (!moved) expect(tapped.feedback, where).not.toBeNull();
                    if (tapped.selected === null) continue;

                    for (let digit = 1; digit <= BOARD_SIZE; digit++) {
                        const pressed = practiceReducer(step, tapped, { kind: "pressDigit", digit });
                        const accepted = pressed.placed.length > 0 || pressed.notes.length > 0;
                        if (!accepted) expect(pressed.feedback, `${where}, digit ${digit}`).not.toBeNull();
                    }
                }
            }
        }
    });

    it("should leave a player on their own to find the place, with only the house the prompt names framed", () => {
        for (const step of lesson.steps.filter(isPractice)) {
            if (step.stage !== "alone") continue;
            // Only what the player has already found is marked for them
            const found = foundBefore(lesson, step);
            for (const cell of [...(step.marks.pattern ?? []), ...(step.marks.targets ?? [])]) {
                expect(found, step.promptKey).toContainEqual(cell);
            }
            if (step.kind === "remove") expect(step.marks.pattern, step.promptKey).toEqual(step.pattern);

            for (const [language, named] of [["zh-Hant", housesNamedInChinese], ["en", housesNamedInEnglish]] as const) {
                const messages = language === "en" ? en : zhHant;
                const prompt = stringAt(messages, step.promptKey) as string;
                const framed = named(prompt).flatMap(cellsOfHouse);
                expect(sortedCells(step.marks.range ?? []), `${language}: ${prompt}`).toEqual(sortedCells(framed));
            }
        }
    });

    it("should have a player on their own find the pattern, then remove, as the guided steps taught", () => {
        for (const step of lesson.steps.filter(isPractice)) {
            if (step.stage !== "alone" || step.kind !== "remove") continue;
            const found = foundBefore(lesson, step);

            for (const cell of step.pattern) expect(found, step.promptKey).toContainEqual(cell);
        }
    });

    // Each beat, or the step itself where it has none, and each practice as it starts
    it("should have something for its bubble to point at on every step but the closing one, never docked over the controls", () => {
        for (const step of lesson.steps) {
            const beats = step.kind === "show" && step.beats !== undefined ? step.beats : [null];
            for (const beat of beats) {
                const target = resolveCoachTarget({ step, beat, practice: freshPracticeState(), hint: null });
                if (step.kind === "done") expect(target).toBeNull();
                else expect(target, beat?.textKey ?? showStepName(step) ?? `${step.kind} ${step.stage}`).not.toBeNull();
                if (step.controls === true && step.kind !== "done") expect(target?.kind).not.toBe("docked");
            }
        }
    });

    it("should only have notes in the lesson that teaches them, or on boards past the basics", () => {
        const isSingles = lesson.id === "hiddenSingle" || lesson.id === "nakedSingle" || lesson.id === "rules";
        for (const step of lesson.steps) {
            if (isSingles) expect(step.board.showsCandidates).toBe(false);
            else if (lesson.id !== "fillingIn" && step.kind !== "done") expect(step.board.showsCandidates).toBe(true);
        }
    });
});

describe("the order a pattern is picked in", () => {
    const ORDERS: Partial<Record<Lesson["id"], "chain" | "pivotFirst">> = { xChain: "chain", xyChain: "chain", xyWing: "pivotFirst", xyzWing: "pivotFirst" };
    const picksOf = (lesson: Lesson) => lesson.steps.filter(step => step.kind === "pick");

    it.each(lessons.map(lesson => [lesson.id, lesson] as const))("should give %s's picks an order only where its explanation has one", (id, lesson) => {
        for (const step of picksOf(lesson)) expect(step.order?.rule).toBe(ORDERS[id]);
    });

    it.each(["xChain", "xyChain"] as const)("should list %s's picks along the chain, each cell seeing the next", (id) => {
        for (const { targets } of picksOf(LESSONS[id])) {
            for (let index = 1; index < targets.length; index++) expect(arePeers(targets[index - 1], targets[index])).toBe(true);
        }
    });

    it.each(["xyWing", "xyzWing"] as const)("should list %s's pivot first, seeing every other cell", (id) => {
        for (const { targets: [pivot, ...rest] } of picksOf(LESSONS[id])) {
            for (const cell of rest) expect(arePeers(pivot, cell)).toBe(true);
        }
    });
});

describe("the W-Wing lesson", () => {
    const practiceOf = (stage: "follow" | "alone") => LESSONS.wWing.steps.filter(isPractice).filter(step => step.stage === stage);

    it.each(["follow", "alone"] as const)("should go pair, join, then removal when %s, as its explanation does", (stage) => {
        const [pair, join, remove] = practiceOf(stage);

        expect([pair.kind, join.kind, remove.kind]).toEqual(["pick", "pick", "remove"]);
        if (pair.kind !== "pick" || join.kind !== "pick" || remove.kind !== "remove") return;
        expect(sortedCells(pair.targets)).toEqual(sortedCells(remove.pattern));
        expect(join.targets).toHaveLength(2);
        for (const cell of join.targets) expect(pair.targets).not.toContainEqual(cell);
    });

    it.each([
        ["follow", 2, "row"],
        ["alone", 7, "column"],
    ] as const)("should join the pair when %s through a digit with just two places in its line", (stage, digit, line) => {
        const [, join] = practiceOf(stage);
        if (join.kind !== "pick") throw new Error("The second step picks what joins the pair");
        const state = boardState(join.board);
        const [first] = join.targets;
        const places: CellReference[] = [];
        for (let other = 0; other < BOARD_SIZE; other++) {
            const cell = line === "row" ? { row: first.row, column: other } : { row: other, column: first.column };
            if (state.candidatesOf(cell.row, cell.column).includes(digit)) places.push(cell);
        }

        expect(sortedCells(places)).toEqual(sortedCells(join.targets));
    });

    it("should have no other cell with the pair when the player is on their own, so there is one answer to find", () => {
        const [pair] = practiceOf("alone");
        if (pair.kind !== "pick") throw new Error("The first step picks the pair");
        const state = boardState(pair.board);
        const candidates = (row: number, column: number) => state.candidatesOf(row, column).join();
        const wanted = candidates(pair.targets[0].row, pair.targets[0].column);
        const holders: CellReference[] = [];
        for (let row = 0; row < BOARD_SIZE; row++) {
            for (let column = 0; column < BOARD_SIZE; column++) {
                if (candidates(row, column) === wanted) holders.push({ row, column });
            }
        }

        expect(sortedCells(holders)).toEqual(sortedCells(pair.targets));
    });
});

describe("the Hidden Single lesson", () => {
    const steps = LESSONS.hiddenSingle.steps;

    it("should have the player light the digit, then look for its place with that digit held", () => {
        const [first, second] = steps.filter(isPractice);

        expect(first.kind).toBe("light");
        expect(second.kind).toBe("place");
        if (first.kind !== "light" || second.kind !== "place") return;
        expect(first.stage).toBe("follow");
        expect(second.stage).toBe("follow");
        expect(second.digit).toBe(first.digit);
        expect(second.holdsDigit).toBe(true);
    });

    // The ripple shows where to tap, so lighting needs no hint
    it("should show where to tap to light the digit", () => {
        const light = steps.find(isPractice);

        expect(light?.kind).toBe("light");
        if (light?.kind !== "light") return;
        expect(light.marks.tapHere).toEqual([light.answer]);
        expect(light.hints).toEqual([]);
    });

    // An explanation step by its name, a practice by its kind, stage and digit
    const outline = (step: LessonStep): string => {
        if (step.kind === "show") return showStepName(step)?.replace("lessons.content.hiddenSingle.", "") ?? "";
        if (step.kind === "light" || step.kind === "place") return `${step.kind} ${step.stage} ${step.digit}`;
        return step.kind;
    };

    it("should have 17 steps in the order the owner laid out", () => {
        expect(steps.map(outline)).toEqual([
            "lookAtBox", "firstRow", "secondRow", "onlyCell", "lookAtRow", "rowColumn", "rowBox", "rowOnly",
            "supposeFits", "supposeFollows", "supposeFails", "onlyCertain",
            "light follow 3", "place follow 3", "place follow 8", "place alone 5", "done",
        ]);
    });

    it("should leave the digit free to change when the player is on their own", () => {
        const alone = steps.find(step => step.stage === "alone");

        expect(alone?.kind).toBe("place");
        if (alone?.kind === "place") expect(alone.holdsDigit).toBeUndefined();
    });
});

describe("hidden singles in a row", () => {
    const steps = LESSONS.hiddenSingle.steps;
    const firstPracticeAt = steps.findIndex(isPractice);
    const cellsOfRow = (row: number): CellReference[] => Array.from({ length: BOARD_SIZE }, (_, column) => ({ row, column }));
    const cellsOfBox = ({ row, column }: CellReference): CellReference[] => Array.from({ length: BOARD_SIZE }, (_, index) => ({
        row: Math.floor(row / 3) * 3 + Math.floor(index / 3),
        column: Math.floor(column / 3) * 3 + (index % 3),
    }));
    // Where the digit can still go among these cells
    const placesOf = (step: LessonStep, digit: number, among: CellReference[]): CellReference[] => {
        const state = boardState(step.board);
        return among.filter(cell => state.candidatesOf(cell.row, cell.column).includes(digit));
    };
    // Only the row gives the answer: it is the row's one place for the digit, while its box has more
    const isRowOnly = (step: LessonStep, cell: CellReference, digit: number): boolean =>
        placesOf(step, digit, cellsOfRow(cell.row)).length === 1 && placesOf(step, digit, cellsOfBox(cell)).length >= 2;

    it("should show a hidden single that only its row gives, before the first practice", () => {
        const rowExamples = steps.slice(0, firstPracticeAt).filter(step => (fullMarks(step).answers ?? [])
            .some(({ cell, digit }) => isRowOnly(step, cell, digit)));

        expect(rowExamples.length).toBeGreaterThan(0);
    });

    it("should cross out the row's other empty cells in its example", () => {
        const exampleAt = steps.findIndex(step => step.kind === "show" && (fullMarks(step).answers ?? [])
            .some(({ cell, digit }) => isRowOnly(step, cell, digit)));
        const example = steps[exampleAt];
        const [{ cell: answer }] = fullMarks(example).answers ?? [];
        const state = boardState(example.board);
        const othersEmpty = cellsOfRow(answer.row)
            .filter(cell => cell.column !== answer.column && state.candidatesOf(cell.row, cell.column).length > 0);

        expect(sortedCells(fullMarks(example).crossed ?? [])).toEqual(sortedCells(othersEmpty));
    });

    it("should have the player place a digit that only its row gives", () => {
        const rowSteps = steps.filter(step => step.kind === "place" && step.stage === "follow" && isRowOnly(step, step.answer, step.digit));

        expect(rowSteps).toHaveLength(1);
        const [rowStep] = rowSteps;
        if (rowStep.kind !== "place") return;
        expect(sortedCells(rowStep.range ?? [])).toEqual(sortedCells(cellsOfRow(rowStep.answer.row)));
        expect(rowStep.holdsDigit).toBe(true);
    });
});

describe("following a supposed digit to a dead end", () => {
    const steps = LESSONS.hiddenSingle.steps;
    const indexOf = (name: string) => steps.findIndex(step => showStepName(step) === `lessons.content.hiddenSingle.${name}`);
    const supposing = steps.flatMap((step, index) => ((fullMarks(step).supposed ?? []).length > 0 ? [index] : []));

    it("should come after the row explanation and before the first practice", () => {
        expect(supposing.length).toBeGreaterThan(0);
        expect(supposing[0]).toBeGreaterThan(indexOf("rowOnly"));
        expect(supposing[supposing.length - 1]).toBeLessThan(steps.findIndex(isPractice));
    });

    it("should suppose one digit, add one at each step, and end on a contradiction that refutes the first", () => {
        const runs = supposing.map(index => steps[index]);
        const last = runs[runs.length - 1];
        // The last step adds no digit: it frames the house the digits so far leave empty
        runs.slice(0, -1).forEach((step, order) => { expect(fullMarks(step).supposed).toHaveLength(order + 1); });
        expect(fullMarks(last).supposed).toHaveLength(runs.length - 1);

        expect(last.kind === "show" && last.contradiction !== undefined).toBe(true);
        expect(fullMarks(last).refuted).toEqual([fullMarks(runs[0]).supposed?.[0].cell]);
    });

    it("should frame the contradiction's house and cross every cell in it the supposed digits leave empty", () => {
        const last = steps[supposing[supposing.length - 1]];
        const range = last.kind === "show" ? last.contradiction?.range ?? [] : [];
        const state = boardState(last.board);
        const supposed = (fullMarks(last).supposed ?? []).map(({ cell }) => cell);
        const empty = range.filter(cell => state.valueAt(cell.row, cell.column) === 0
            && !supposed.some(other => other.row === cell.row && other.column === cell.column));

        expect(range.length).toBeGreaterThan(0);
        expect(sortedCells(fullMarks(last).range ?? [])).toEqual(sortedCells(range));
        expect(sortedCells(fullMarks(last).crossed ?? [])).toEqual(sortedCells(empty));
    });

    it("should close with a step that supposes nothing", () => {
        const after = steps[supposing[supposing.length - 1] + 1];

        expect(after.kind).toBe("show");
        expect(fullMarks(after).supposed).toBeUndefined();
    });
});

describe("counter-examples", () => {
    const showStep = (lesson: Lesson, name: string): LessonStep | undefined =>
        lesson.steps.find(step => showStepName(step) === `lessons.content.${lesson.id}.${name}`);
    const distinct = (values: number[]) => new Set(values).size;
    const boxNumber = ({ row, column }: CellReference) => Math.floor(row / 3) * 3 + Math.floor(column / 3);

    // The marked cells are every place the step's digit has in its house, and nothing is removed
    const expectWholeHouse = (step: LessonStep | undefined, inHouse: (cell: CellReference) => boolean) => {
        expect(step).toBeDefined();
        if (step === undefined) return [];
        const digit = fullMarks(step).noteDigit ?? 0;
        const state = boardState(step.board);
        const places: CellReference[] = [];
        for (let row = 0; row < BOARD_SIZE; row++) {
            for (let column = 0; column < BOARD_SIZE; column++) {
                if (inHouse({ row, column }) && state.candidatesOf(row, column).includes(digit)) places.push({ row, column });
            }
        }
        expect(sortedCells(fullMarks(step).pattern ?? [])).toEqual(sortedCells(places));
        expect(fullMarks(step).eliminated ?? []).toEqual([]);
        return places;
    };

    it("should show a box whose candidates for a digit lie on more than one row and column", () => {
        const step = showStep(LESSONS.pointing, "notOneLine");
        const box = (step === undefined ? undefined : fullMarks(step).pattern)?.[0];
        const places = expectWholeHouse(step, cell => box !== undefined && boxNumber(cell) === boxNumber(box));

        expect(distinct(places.map(cell => cell.row))).toBeGreaterThan(1);
        expect(distinct(places.map(cell => cell.column))).toBeGreaterThan(1);
    });

    it("should show a row whose candidates for a digit lie in more than one box", () => {
        const step = showStep(LESSONS.claiming, "notOneBox");
        const row = (step === undefined ? undefined : fullMarks(step).pattern)?.[0]?.row;
        const places = expectWholeHouse(step, cell => cell.row === row);

        expect(distinct(places.map(boxNumber))).toBeGreaterThan(1);
    });
});

describe("search tips", () => {
    const showStep = (lesson: Lesson, name: string): LessonStep | undefined =>
        lesson.steps.find(step => showStepName(step) === `lessons.content.${lesson.id}.${name}`);
    const allCells = Array.from({ length: BOARD_SIZE * BOARD_SIZE }, (_, index) => ({ row: Math.floor(index / BOARD_SIZE), column: index % BOARD_SIZE }));

    // X-Wing's findIt, beat by beat: the rows with two places, two that do not line up, then two that do
    const xWingSearch = () => {
        const step = showStep(LESSONS.xWing, "findIt");
        if (step === undefined) throw new Error("No step findIt");
        const state = boardState(step.board);
        const digit = marksWithBeats(step, 1).noteDigit ?? 0;
        const placesIn = (row: number) => allCells.filter(cell => cell.row === row && state.candidatesOf(row, cell.column).includes(digit));
        const rowsOf = (cells: readonly CellReference[]) => [...new Set(cells.map(cell => cell.row))].sort((first, second) => first - second);
        const columnsIn = (row: number) => placesIn(row).map(cell => cell.column).join();
        return { step, digit, placesIn, rowsOf, columnsIn };
    };

    it("should frame on X-Wing's first findIt beat every row where its digit has exactly two places, and those places", () => {
        const { step, digit, placesIn, rowsOf } = xWingSearch();
        const first = marksWithBeats(step, 1);
        const rows = rowsOf(first.range ?? []);
        const rowsWithTwo = Array.from({ length: BOARD_SIZE }, (_, row) => row).filter(row => placesIn(row).length === 2);

        expect(digit).toBe(4);
        expect(rows.length).toBeGreaterThan(2);
        for (const row of rows) expect(placesIn(row)).toHaveLength(2);
        expect(rows).toEqual(rowsWithTwo);
        expect(sortedCells(first.framed ?? [])).toEqual(sortedCells(rows.flatMap(placesIn)));
    });

    // The counter-example first, removing nothing, then the two rows that make the X-Wing
    it("should keep on X-Wing's second findIt beat two rows whose places use different columns, and on its third two that share them", () => {
        const { step, placesIn, rowsOf, columnsIn } = xWingSearch();
        const second = marksWithBeats(step, 2);
        const third = marksWithBeats(step, 3);
        const [secondFirst, secondOther, ...secondMore] = rowsOf(second.range ?? []);
        const [thirdFirst, thirdOther, ...thirdMore] = rowsOf(third.range ?? []);

        expect(secondMore).toEqual([]);
        expect(columnsIn(secondFirst)).not.toBe(columnsIn(secondOther));
        expect(sortedCells(second.framed ?? [])).toEqual(sortedCells([...placesIn(secondFirst), ...placesIn(secondOther)]));
        expect(second.eliminated ?? []).toEqual([]);
        expect(thirdMore).toEqual([]);
        expect(columnsIn(thirdFirst)).toBe(columnsIn(thirdOther));
        expect(sortedCells(third.framed ?? [])).toEqual(sortedCells([...placesIn(thirdFirst), ...placesIn(thirdOther)]));
    });

    // From columns: columns 1 and 9 hold their 4s in the same two rows
    it("should frame on X-Wing's second columns beat every place of 4 in columns 1 and 9, two in each, in the same two rows", () => {
        const step = showStep(LESSONS.xWing, "columns");
        if (step === undefined) throw new Error("No step columns");
        const state = boardState(step.board);
        const placesIn = (column: number) => allCells.filter(cell => cell.column === column && state.candidatesOf(cell.row, column).includes(4));
        const rowsIn = (column: number) => placesIn(column).map(cell => cell.row).join();

        expect(placesIn(0)).toHaveLength(2);
        expect(placesIn(8)).toHaveLength(2);
        expect(rowsIn(0)).toBe(rowsIn(8));
        expect(sortedCells(marksWithBeats(step, 2).framed ?? [])).toEqual(sortedCells([...placesIn(0), ...placesIn(8)]));
    });

    // Swordfish and Jellyfish: a step's places of a digit, read from its board's candidates, and the lines they fall on
    const fishPlaces = (name: string, digit: number) => {
        const step = showStep(LESSONS.fish, name);
        if (step === undefined) throw new Error(`No step ${name}`);
        const state = boardState(step.board);
        const places = allCells.filter(cell => state.candidatesOf(cell.row, cell.column).includes(digit));
        const inRows = (numbers: readonly number[]) => places.filter(cell => numbers.includes(cell.row + 1));
        const inColumns = (numbers: readonly number[]) => places.filter(cell => numbers.includes(cell.column + 1));
        const rowsOf = (cells: readonly CellReference[]) => sortedDigits([...new Set(cells.map(cell => cell.row + 1))]);
        const columnsOf = (cells: readonly CellReference[]) => sortedDigits([...new Set(cells.map(cell => cell.column + 1))]);
        return { step, inRows, inColumns, rowsOf, columnsOf };
    };

    it.each([
        [1, 3],
        [2, 5],
    ])("should frame on Swordfish's findIt beat %i every place of 9 in its three rows, on %i columns together, removing nothing", (beat, columnCount) => {
        const { step, inRows, rowsOf, columnsOf } = fishPlaces("findIt", 9);
        const marks = marksWithBeats(step, beat);
        const rows = rowsOf(marks.range ?? []);
        const places = inRows(rows);

        expect(rows).toHaveLength(3);
        expect(columnsOf(places)).toHaveLength(columnCount);
        expect(sortedCells(marks.framed ?? [])).toEqual(sortedCells(places));
        expect(marks.eliminated ?? []).toEqual([]);
    });

    // One column holds its 9 in two places only, and the three columns still make a Swordfish
    it("should frame on Swordfish's third columns beat every place of 9 in columns 2, 5 and 7, on three rows together, one column with just two", () => {
        const { step, inColumns, rowsOf } = fishPlaces("columns", 9);
        const places = inColumns([2, 5, 7]);

        expect(rowsOf(places)).toHaveLength(3);
        expect(sortedDigits([2, 5, 7].map(column => inColumns([column]).length))).toEqual([2, 3, 3]);
        expect(sortedCells(marksWithBeats(step, 3).framed ?? [])).toEqual(sortedCells(places));
    });

    it("should frame on Jellyfish's third fourRows beat every place of 6 in rows 2, 3, 6 and 7, on four columns together", () => {
        const { step, inRows, columnsOf } = fishPlaces("fourRows", 6);
        const places = inRows([2, 3, 6, 7]);

        expect(columnsOf(places)).toHaveLength(4);
        expect(sortedCells(marksWithBeats(step, 3).framed ?? [])).toEqual(sortedCells(places));
    });

    it("should mark XY-Wing's two-candidate cells, all of them and nothing else", () => {
        const step = showStep(LESSONS.xyWing, "findIt");
        expect(step).toBeDefined();
        if (step === undefined) return;
        const state = boardState(step.board);
        const twoCandidates = allCells.filter(cell => state.candidatesOf(cell.row, cell.column).length === 2);

        expect(sortedCells(fullMarks(step).pattern ?? [])).toEqual(sortedCells(twoCandidates));
    });

    it("should show an XY-Wing whose shared digit is in no cell that sees both ends", () => {
        const step = showStep(LESSONS.xyWing, "nothingToRemove");
        expect(step).toBeDefined();
        if (step === undefined) return;
        const state = boardState(step.board);
        const candidates = (cell: CellReference) => state.candidatesOf(cell.row, cell.column);
        const [pivot, firstEnd, secondEnd] = fullMarks(step).pattern ?? [];
        const [shared] = fullMarks(step).emphasized ?? [];
        const [x, y] = candidates(pivot);

        expect(candidates(pivot)).toHaveLength(2);
        expect(arePeers(pivot, firstEnd) && arePeers(pivot, secondEnd)).toBe(true);
        expect(sortedDigits(candidates(firstEnd))).toEqual(sortedDigits([x, shared]));
        expect(sortedDigits(candidates(secondEnd))).toEqual(sortedDigits([y, shared]));
        const seers = allCells.filter(cell => arePeers(cell, firstEnd) && arePeers(cell, secondEnd));
        expect(seers.filter(cell => candidates(cell).includes(shared))).toEqual([]);
        // Besides the pivot, only row 3, column 2 sees both ends, and it holds a digit already
        const besidesPivot = seers.filter(cell => cell.row !== pivot.row || cell.column !== pivot.column);
        expect(besidesPivot).toEqual([{ row: 2, column: 1 }]);
        expect(state.valueAt(besidesPivot[0].row, besidesPivot[0].column)).not.toBe(0);
        expect(fullMarks(step).eliminated ?? []).toEqual([]);
    });
});

describe("complementary subsets", () => {
    const steps = LESSONS.hiddenSubset.steps;
    const indexOf = (name: string) => steps.findIndex(step => showStepName(step) === `lessons.content.hiddenSubset.${name}`);

    const complementOf = () => {
        const at = indexOf("complement");
        expect(at).toBeGreaterThan(indexOf("taken"));
        const step = steps[at];
        // The second beat marks the other cells, before the third adds the hidden triple's to them
        const cells = (step.kind === "show" ? marksWithBeats(step, 2).pattern : undefined) ?? [];
        const state = boardState(step.board);
        const digits = new Set(cells.flatMap(cell => state.candidatesOf(cell.row, cell.column)));
        const tripleCells = fullMarks(steps[indexOf("taken")]).pattern ?? [];
        const [first] = tripleCells;
        const sameRow = tripleCells.every(cell => cell.row === first.row);
        const house = Array.from({ length: BOARD_SIZE }, (_, index) => (sameRow ? { row: first.row, column: index } : { row: index, column: first.column }));
        const isIn = (cell: CellReference, group: readonly CellReference[]) => group.some(other => other.row === cell.row && other.column === cell.column);
        const otherEmpty = house.filter(cell => state.valueAt(cell.row, cell.column) === 0 && !isIn(cell, tripleCells));
        return { step, cells, state, digits, house, isIn, otherEmpty };
    };

    it("should mark, after the hidden triple, the house's other empty cells as a naked group of two to four", () => {
        const { cells, digits, otherEmpty } = complementOf();

        expect(cells.length).toBeGreaterThanOrEqual(2);
        expect(cells.length).toBeLessThanOrEqual(4);
        expect(digits.size).toBe(cells.length);
        expect(sortedCells(cells)).toEqual(sortedCells(otherEmpty));
    });

    // Both groups remove the same candidates: the naked group's digits, in the rest of the house, are the hidden triple's removals
    it("should show removed, while it tells of the naked group, exactly the candidates its digits remove from the house", () => {
        const { step, cells, digits, state, house, isIn } = complementOf();
        const removedByNaked = house
            .filter(cell => state.valueAt(cell.row, cell.column) === 0 && !isIn(cell, cells))
            .flatMap(cell => state.candidatesOf(cell.row, cell.column).filter(digit => digits.has(digit)).map(digit => ({ cell, digit })));
        const byCell = (first: { cell: CellReference; digit: number }, second: { cell: CellReference; digit: number }) =>
            first.cell.row - second.cell.row || first.cell.column - second.cell.column || first.digit - second.digit;

        expect(removedByNaked.length).toBeGreaterThan(0);
        expect([...step.marks.eliminated ?? []].sort(byCell)).toEqual(removedByNaked.sort(byCell));
        expect([...fullMarks(steps[indexOf("taken")]).eliminated ?? []].sort(byCell)).toEqual(removedByNaked.sort(byCell));
    });
});

describe("one claim per explanation step", () => {
    const indexOf = (lesson: Lesson, name: string) =>
        lesson.steps.findIndex(step => showStepName(step) === `lessons.content.${lesson.id}.${name}`);

    it.each(["caseFive", "caseNine"])("should light only XYZ-Wing's pivot and the end its %s step names", (name) => {
        const lesson = LESSONS.xyzWing;
        const step = lesson.steps[indexOf(lesson, name)];
        const [pivot] = fullMarks(step).pattern ?? [];

        expect(fullMarks(step).lit).toHaveLength(2);
        expect(fullMarks(step).lit).toContainEqual(pivot);
    });

    it("should light a different end of XYZ-Wing in each of its two cases", () => {
        const lesson = LESSONS.xyzWing;
        const endOf = (name: string) => {
            const step = lesson.steps[indexOf(lesson, name)];
            const [pivot] = fullMarks(step).pattern ?? [];
            const end = (fullMarks(step).lit ?? []).find(cell => cell.row !== pivot.row || cell.column !== pivot.column);
            expect(fullMarks(step).pattern).toContainEqual(end);
            return end;
        };

        expect(endOf("caseFive")).not.toEqual(endOf("caseNine"));
    });

    it.each([
        ["fish", "fourRows", "jellyfishRemove", "jellyfish"],
        ["xyzWing", "wxyz", "wxyzRemove", "wxyzWing"],
    ] as const)("should show %s's %s pattern with nothing removed, then the removal in its own step", (id, patternName, removalName, technique) => {
        const lesson = LESSONS[id];
        const at = indexOf(lesson, patternName);
        const pattern = lesson.steps[at];
        const removal = lesson.steps[at + 1];

        expect(at).toBeGreaterThan(-1);
        expect(fullMarks(pattern).eliminated ?? []).toEqual([]);
        expect(showStepName(removal)).toBe(`lessons.content.${id}.${removalName}`);
        expect(removal.kind === "show" && removal.technique).toBe(technique);
        expect(fullMarks(removal).eliminated?.length).toBeGreaterThan(0);
    });
});

describe("the Filling in lesson", () => {
    // Its Settings step names the settings' own words, rows, columns and boxes among them (the owner's call, 2026-12-05)
    it("should point at its cells rather than name them, as it comes before the lesson on rows and columns", () => {
        for (const step of LESSONS.fillingIn.steps.filter(candidate => candidate.kind !== "show" || candidate.settings === undefined)) {
            for (const key of keysOf(step)) {
                expect(stringAt(zhHant, key), key).not.toMatch(/[列欄宮]/);
                expect(stringAt(en, key), key).not.toMatch(/\b(row|column|box)\b/i);
            }
        }
    });

    it("should show the tip lighting every 7 on the board, each in its own frame, then have the player light a digit", () => {
        const steps = LESSONS.fillingIn.steps;
        const tipAt = steps.findIndex(step => showStepName(step) === "lessons.content.fillingIn.tapToLight");
        const { board, marks } = steps[tipAt];
        const sevens: CellReference[] = [];
        for (let row = 0; row < BOARD_SIZE; row++) {
            for (let column = 0; column < BOARD_SIZE; column++) {
                if (board.values[row * BOARD_SIZE + column] === "7") sevens.push({ row, column });
            }
        }

        expect(marks.targets).toEqual(sevens);
        expect(marks.framed).toEqual(sevens);
        expect(steps[tipAt + 1].kind).toBe("light");
    });

    it("should have 11 steps, lighting a digit between filling one in and notes, then undo and the hint", () => {
        expect(LESSONS.fillingIn.steps.map(step => showStepName(step)?.replace("lessons.content.fillingIn.", "") ?? step.kind)).toEqual([
            "fill", "fill", "tapToLight", "light", "notes", "note", "undo", "undo", "hint", "autoNotes", "done",
        ]);
    });

    // An undo practice shows where to tap on the Undo control, by its kind, not on a cell
    it("should show where to tap on every practice done on the board", () => {
        for (const step of LESSONS.fillingIn.steps.filter(isPractice).filter(step => step.kind !== "undo")) {
            expect(step.marks.tapHere?.length ?? 0, step.kind).toBeGreaterThan(0);
        }
    });

    it("should dim nothing, as working out a cell takes the digits around it", () => {
        for (const step of LESSONS.fillingIn.steps) {
            expect(step.marks.dimOthers).toBeUndefined();
            expect(step.marks.noteDigit).toBeUndefined();
        }
    });
});

// The spec's example, Filling in's steps (FillingInControls.dc.html version 1, 2026-12-05): each step, or beat, with
// whether it shows the controls, what it frames, and the notes in row 3, column 3 (counted from 1)
describe("Filling in's steps", () => {
    const cellsAt = (...places: [number, number][]) => places.map(([row, column]) => ({ row: row - 1, column: column - 1 }));
    const NOTE_CELL = { row: 2, column: 2 };
    const notesIn = (step: LessonStep, state: PracticeState) =>
        writtenNotes(step, state).find(({ cell }) => cell.row === NOTE_CELL.row && cell.column === NOTE_CELL.column)?.digits ?? [];
    // What a step, at a beat, frames: cells of the board, a control, or toggles of the Settings screen
    const framedOn = (step: LessonStep, beat: number): unknown => {
        if (step.kind === "undo") return { control: "undo" };
        if (step.kind === "done") return null;
        if (step.kind !== "show" || step.beats === undefined) return step.marks.framed ?? null;
        if (step.settings !== undefined) return { toggles: step.beats[beat - 1].framed };
        const told = step.beats[beat - 1];
        return isBoardBeat(told) ? marksWithBeats(step, beat).framed ?? null : { control: told.control };
    };
    const steps = LESSONS.fillingIn.steps;
    const practices = steps.filter(isPractice);
    const lastPractice = practices[practices.length - 1] as PracticeStep | undefined;

    it("should have 11 steps", () => {
        expect(steps).toHaveLength(11);
    });

    it.each([
        { row: "1 fill", index: 0, beat: 0, kind: "show", controls: false, menu: false, framed: cellsAt([3, 4]), notes: [] },
        { row: "2 fill 8", index: 1, beat: 0, kind: "fill", controls: false, menu: false, framed: cellsAt([3, 4]), notes: [] },
        { row: "3 tapToLight", index: 2, beat: 0, kind: "show", controls: false, menu: false, framed: cellsAt([1, 7], [2, 5], [7, 8], [9, 1]), notes: [] },
        { row: "4 light a 3", index: 3, beat: 0, kind: "light", controls: false, menu: false, framed: null, notes: [] },
        { row: "5 notes, beat 1", index: 4, beat: 1, kind: "show", controls: true, menu: false, framed: cellsAt([3, 3]), notes: [] },
        { row: "5 notes, beat 2", index: 4, beat: 2, kind: "show", controls: true, menu: false, framed: { control: "notes" }, notes: [] },
        { row: "6 write 2 and 7", index: 5, beat: 0, kind: "note", controls: true, menu: false, framed: cellsAt([3, 3]), notes: [] },
        { row: "7 undo", index: 6, beat: 1, kind: "show", controls: true, menu: false, framed: { control: "undo" }, notes: [2, 7] },
        { row: "8 press Undo", index: 7, beat: 0, kind: "undo", controls: true, menu: false, framed: { control: "undo" }, notes: [2, 7] },
        { row: "9 hint", index: 8, beat: 1, kind: "show", controls: true, menu: true, framed: { control: "hint" }, notes: [2] },
        { row: "10 autoNotes, beat 1", index: 9, beat: 1, kind: "show", controls: false, menu: false, framed: { toggles: ["autoNotesAtStart"] }, notes: [] },
        { row: "10 autoNotes, beat 2", index: 9, beat: 2, kind: "show", controls: false, menu: false, framed: { toggles: ["autoRemoveNotes"] }, notes: [] },
        { row: "10 autoNotes, beat 3", index: 9, beat: 3, kind: "show", controls: false, menu: false, framed: { toggles: ["autoNotesAtStart", "autoRemoveNotes"] }, notes: [] },
        { row: "11 closing", index: 10, beat: 0, kind: "done", controls: true, menu: false, framed: null, notes: [] },
    ])("should match step $row", ({ index, beat, kind, controls, menu, framed, notes }) => {
        const step = steps[index];

        expect(step.kind).toBe(kind);
        expect(step.controls === true).toBe(controls);
        expect(step.kind === "show" && step.hintMenu === true).toBe(menu);
        expect(framedOn(step, beat)).toEqual(framed);
        expect(notesIn(step, freshPracticeState())).toEqual(notes);
    });

    it("should leave the note 2 once the undo practice is solved, which the closing step shows", () => {
        if (lastPractice?.kind !== "undo") throw new Error("The last practice is not the undo practice");
        const solved = practiceReducer(lastPractice, freshPracticeState(), { kind: "pressControl", control: "undo" });

        expect(notesIn(lastPractice, solved)).toEqual([2]);
    });

    it("should have every sentence of the lesson in both languages, with no old ones left", () => {
        const englishKeys = Object.keys((en.lessons.content as Record<string, object>).fillingIn).sort();
        const chineseKeys = Object.keys((zhHant.lessons.content as Record<string, object>).fillingIn).sort();

        expect(chineseKeys).toEqual(englishKeys);
        expect(englishKeys).not.toContain("notes");
        expect(englishKeys).not.toContain("autoNotes");
    });
});

describe("steps that light up in beats", () => {
    const showSteps = lessons.flatMap(lesson => lesson.steps.flatMap(step => (step.kind === "show" ? [{ lesson, step }] : [])));
    const stepNamed = (name: string): ShowStep => {
        const [lessonId, stepName] = name.split(".");
        const found = showSteps.filter(({ lesson, step }) => lesson.id === lessonId && showStepName(step) === `lessons.content.${lessonId}.${stepName}`);
        expect(found, name).toHaveLength(1);
        return found[0].step;
    };

    // Rules and Filling in keep whole sentences; beats are where the owner chose them, and Hidden Single, Naked Single,
    // Pointing, Claiming, Naked Pair, Hidden Pair, Naked Subset, Hidden Subset, X-Wing, Swordfish and Jellyfish, and
    // XY-Wing were laid out again beat by beat on the design canvas
    it("should tell in beats exactly the steps chosen for them", () => {
        const HIDDEN_SINGLE = ["lookAtBox", "firstRow", "secondRow", "onlyCell", "lookAtRow", "rowColumn", "rowBox", "rowOnly", "supposeFits", "supposeFollows", "supposeFails"];
        const NAKED_SINGLE = ["lookAtCell", "houses", "onlyDigit"];
        const FILLING_IN = ["notes", "undo", "hint", "autoNotes"];
        const POINTING = ["lookAtBox", "lineTaken", "notOneLine"];
        const CLAIMING = ["lookAtLine", "boxTaken", "notOneBox"];
        const NAKED_PAIR = ["lookAtRow", "taken", "notSame", "anyHouse"];
        const HIDDEN_PAIR = ["lookAtDigit", "taken", "notSame"];
        const NAKED_SUBSET = ["threeCells", "taken", "notThree", "quad"];
        const HIDDEN_SUBSET = ["lookAtDigit", "taken", "complement", "notThree", "quad"];
        const X_WING = ["twoRows", "caseOne", "caseTwo", "remove", "findIt", "columns"];
        const FISH = ["threeRows", "caseOne", "caseTwo", "remove", "findIt", "columns", "fourRows", "jellyfishRemove"];
        const XY_WING = ["threeCells", "caseOne", "caseTwo", "remove", "findIt", "nothingToRemove"];
        const inBeats = lessons.flatMap(lesson => lesson.steps
            .filter(step => step.kind === "show" && (step.beats?.length ?? 0) > 0)
            .map(step => showStepName(step)?.replace("lessons.content.", "")));

        expect(inBeats.sort()).toEqual([
            ...Object.keys(MARKS_BEFORE_BEATS),
            ...HIDDEN_SINGLE.map(name => `hiddenSingle.${name}`),
            ...NAKED_SINGLE.map(name => `nakedSingle.${name}`),
            ...FILLING_IN.map(name => `fillingIn.${name}`),
            ...POINTING.map(name => `pointing.${name}`),
            ...CLAIMING.map(name => `claiming.${name}`),
            ...NAKED_PAIR.map(name => `nakedPair.${name}`),
            ...HIDDEN_PAIR.map(name => `hiddenPair.${name}`),
            ...NAKED_SUBSET.map(name => `nakedSubset.${name}`),
            ...HIDDEN_SUBSET.map(name => `hiddenSubset.${name}`),
            ...X_WING.map(name => `xWing.${name}`),
            ...FISH.map(name => `fish.${name}`),
            ...XY_WING.map(name => `xyWing.${name}`),
        ].sort());
    });

    it.each(Object.entries(MARKS_BEFORE_BEATS))("should end %s on the marks it had before beats", (name, before) => {
        const step = stepNamed(name);
        const full = fullMarks(step);

        expect(lessonCellViews(step.board, full, freshPracticeState())).toEqual(lessonCellViews(step.board, before, freshPracticeState()));
        expect(linkKeys(full.links)).toEqual(linkKeys(before.links));
    });

    it.each(Object.keys(MARKS_BEFORE_BEATS))("should light %s up in beats", name => {
        expect(stepNamed(name).beats?.length ?? 0).toBeGreaterThan(0);
    });

    // Told a beat at a time, a step's words are its beats' sentences; there is no whole-step sentence beside them
    it.each(Object.keys(MARKS_BEFORE_BEATS))("should tell %s only through its beats", name => {
        const [lessonId, stepName] = name.split(".");

        expect(stepNamed(name).textKey).toBeUndefined();
        expect(stringAt(en, `lessons.content.${lessonId}.${stepName}`)).toBeUndefined();
        expect(stringAt(zhHant, `lessons.content.${lessonId}.${stepName}`)).toBeUndefined();
    });

    it.each(Object.keys(MARKS_BEFORE_BEATS))("should give every beat of %s its words in both languages", name => {
        for (const [index, beat] of (stepNamed(name).beats ?? []).entries()) {
            expect(typeof stringAt(en, beat.textKey), `beat ${index + 1} in English`).toBe("string");
            expect(typeof stringAt(zhHant, beat.textKey), `beat ${index + 1} in Chinese`).toBe("string");
        }
    });

    // The bubble stands at the cell a beat adds, so that cell must look different once the beat is on the board; a
    // beat that adds nothing goes on about the cell before it, and stays there
    it.each(Object.keys(MARKS_BEFORE_BEATS))("should point every beat of %s at a cell it changes, or at the last one", name => {
        const step = stepNamed(name);
        const beats = boardBeats(step);
        const withBeats = (count: number): StepMarks => marksWithBeats(step, count);

        for (const [index, beat] of beats.entries()) {
            const { row, column } = beat.points;
            const before = lessonCellViews(step.board, withBeats(index), freshPracticeState());
            const after = lessonCellViews(step.board, withBeats(index + 1), freshPracticeState());
            if (index > 0 && JSON.stringify(after) === JSON.stringify(before) && linkKeys(withBeats(index + 1).links).join() === linkKeys(withBeats(index).links).join()) {
                expect(beat.points, `beat ${index + 1} adds nothing`).toEqual(beats[index - 1].points);
            } else {
                // The cell the beat points out, lit by its effect, not one it only frames
                const joining = lessonCellViews(step.board, withBeats(index + 1), freshPracticeState(), withBeats(index));
                expect(joining[row][column].joining, `beat ${index + 1}`).toBe(true);
            }
        }
    });
});

// Laid out on the owner's design canvas, step by step: each beat frames the place it is about
describe("steps that frame where each beat looks", () => {
    const FRAMED_STEPS = {
        hiddenSingle: ["lookAtBox", "firstRow", "secondRow", "onlyCell", "lookAtRow", "rowColumn", "rowBox", "rowOnly", "supposeFits", "supposeFollows", "supposeFails"],
        nakedSingle: ["lookAtCell", "houses", "onlyDigit"],
        pointing: ["lookAtBox", "lineTaken", "notOneLine"],
        claiming: ["lookAtLine", "boxTaken", "notOneBox"],
        nakedPair: ["lookAtRow", "taken", "notSame", "anyHouse"],
        hiddenPair: ["lookAtDigit", "taken", "notSame"],
        nakedSubset: ["threeCells", "taken", "notThree", "quad"],
        hiddenSubset: ["lookAtDigit", "taken", "complement", "notThree", "quad"],
        xWing: ["twoRows", "caseOne", "caseTwo", "remove", "findIt", "columns"],
        // jellyfishRemove is not here: its last beat clears the frame, so it has a test of its own
        fish: ["threeRows", "caseOne", "caseTwo", "remove", "findIt", "columns", "fourRows"],
        // findIt is not here: its first beat marks twelve cells and frames none, so it has a test of its own
        xyWing: ["threeCells", "caseOne", "caseTwo", "remove", "nothingToRemove"],
    } as const;
    const framedSteps = Object.entries(FRAMED_STEPS).flatMap(([lessonId, names]) => names.map((name) => {
        const step = LESSONS[lessonId as keyof typeof FRAMED_STEPS].steps.find(candidate => showStepName(candidate) === `lessons.content.${lessonId}.${name}`);
        return [`${lessonId}.${name}`, step] as const;
    }));

    it.each(framedSteps)("should tell %s in beats, each with its words in both languages", (_, step) => {
        expect(step?.kind).toBe("show");
        const beats = step?.kind === "show" ? step.beats ?? [] : [];
        expect(beats.length).toBeGreaterThan(0);
        for (const [index, beat] of beats.entries()) {
            expect(typeof stringAt(en, beat.textKey), `beat ${index + 1} in English`).toBe("string");
            expect(typeof stringAt(zhHant, beat.textKey), `beat ${index + 1} in Chinese`).toBe("string");
        }
    });

    // Rows, columns, boxes and cells from 1, as the spec names them
    const row = (number: number, columns = [1, 2, 3, 4, 5, 6, 7, 8, 9]) => columns.map(column => ({ row: number - 1, column: column - 1 }));
    const column = (number: number) => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(rowNumber => ({ row: rowNumber - 1, column: number - 1 }));
    const box = (number: number) => {
        const top = Math.floor((number - 1) / 3) * 3;
        const left = ((number - 1) % 3) * 3;
        return [0, 1, 2].flatMap(down => [0, 1, 2].map(across => ({ row: top + down, column: left + across })));
    };
    const at = (rowNumber: number, columnNumber: number) => [{ row: rowNumber - 1, column: columnNumber - 1 }];
    const sorted = (cells: readonly CellReference[] | undefined) =>
        [...(cells ?? [])].sort((first, second) => first.row - second.row || first.column - second.column);
    const hiddenSingleStep = (name: string): ShowStep => {
        const step = LESSONS.hiddenSingle.steps.find(candidate => showStepName(candidate) === `lessons.content.hiddenSingle.${name}`);
        if (step?.kind !== "show") throw new Error(`No step ${name}`);
        return step;
    };

    it.each([
        ["lookAtBox", [1], box(1), box(1)],
        ["firstRow", [2], row(1), row(1, [1, 2, 3])],
        ["onlyCell", [1, 2, 3], box(1), at(3, 3)],
        ["rowBox", [2], box(9), row(9, [7, 8, 9])],
        ["supposeFits", [2], [], at(8, 4)],
        ["supposeFails", [1], column(3), at(3, 3)],
    ])("should colour and frame Hidden Single's %s as the spec's table has it", (name, beats, range, framed) => {
        const step = hiddenSingleStep(name);
        for (const beat of beats) {
            const marks = marksWithBeats(step, beat);
            expect(sorted(marks.range), `beat ${beat}'s range`).toEqual(sorted(range));
            expect(sorted(marks.framed), `beat ${beat}'s frame`).toEqual(sorted(framed));
        }
    });

    it("should frame the first row's 7 alone, the row coloured and box 1 not", () => {
        const marks = marksWithBeats(hiddenSingleStep("firstRow"), 1);

        expect(sorted(marks.range)).toEqual(row(1));
        expect(marks.targets).toContainEqual({ row: 0, column: 6 });
        expect(marks.framed).toEqual(at(1, 7));
    });

    it("should move supposeFollows's range from column 4 to row 6, framing row 6, column 3", () => {
        const step = hiddenSingleStep("supposeFollows");

        expect(sorted(marksWithBeats(step, 1).range)).toEqual(sorted(column(4)));
        expect(sorted(marksWithBeats(step, 2).range)).toEqual(row(6));
        expect(marksWithBeats(step, 2).framed).toEqual(at(6, 3));
    });

    const nakedSingleStep = (name: string): ShowStep => {
        const step = LESSONS.nakedSingle.steps.find(candidate => showStepName(candidate) === `lessons.content.nakedSingle.${name}`);
        if (step?.kind !== "show") throw new Error(`No step ${name}`);
        return step;
    };
    const cells = (...positions: readonly (readonly [number, number])[]) => positions.flatMap(([rowNumber, columnNumber]) => at(rowNumber, columnNumber));
    const ROW_FOUR_DIGITS = cells([4, 1], [4, 2], [4, 4], [4, 8]);
    const COLUMN_FIVE_DIGITS = cells([1, 5], [2, 5], [8, 5]);
    const BOX_FIVE_DIGIT = at(6, 6);
    const HOUSES_OF_THE_CELL = [...row(4), ...column(5), ...box(5)];

    // The owner's design canvas, NakedSingle.dc.html version 3 (2026-11-19)
    it.each([
        ["lookAtCell", 1, [], [], at(4, 5)],
        ["houses", 1, row(4), ROW_FOUR_DIGITS, row(4)],
        ["houses", 2, column(5), COLUMN_FIVE_DIGITS, column(5)],
        ["houses", 3, box(5), BOX_FIVE_DIGIT, BOX_FIVE_DIGIT],
        ["onlyDigit", 1, HOUSES_OF_THE_CELL, [...ROW_FOUR_DIGITS, ...COLUMN_FIVE_DIGITS, ...BOX_FIVE_DIGIT], at(4, 5)],
        ["onlyDigit", 2, HOUSES_OF_THE_CELL, [], at(4, 5)],
    ] as const)("should colour, light and frame Naked Single's %s beat %i as the canvas has it", (name, beat, range, targets, framed) => {
        const marks = marksWithBeats(nakedSingleStep(name), beat);
        const distinct = (cellsToSort: readonly CellReference[]) =>
            sorted(cellsToSort.filter((cell, index) => cellsToSort.findIndex(other => other.row === cell.row && other.column === cell.column) === index));

        expect(distinct(marks.range ?? []), "range").toEqual(distinct(range));
        expect(sorted(marks.targets), "lit digits").toEqual(sorted(targets));
        expect(sorted(marks.framed), "frame").toEqual(sorted(framed));
    });

    it.each(["lookAtCell", "houses", "onlyDigit"])("should keep row 4, column 5 lit through Naked Single's %s", (name) => {
        const step = nakedSingleStep(name);
        for (const beat of (step.beats ?? []).keys()) {
            expect(marksWithBeats(step, beat + 1).lit, `beat ${beat + 1}`).toContainEqual({ row: 3, column: 4 });
        }
    });

    it("should place 9 in row 4, column 5 when the houses are summed up", () => {
        expect(marksWithBeats(nakedSingleStep("onlyDigit"), 1).answers).toEqual([{ cell: { row: 3, column: 4 }, digit: 9 }]);
    });

    const pointingStep = (name: string): ShowStep => {
        const step = LESSONS.pointing.steps.find(candidate => showStepName(candidate) === `lessons.content.pointing.${name}`);
        if (step?.kind !== "show") throw new Error(`No step ${name}`);
        return step;
    };
    const ROW_ONE_PAIR = row(1, [8, 9]);
    const ROW_ONE_TWO = { cell: { row: 0, column: 1 }, digit: 2 };

    // The owner's design canvas, Pointing.dc.html version 3 (2026-12-05)
    it.each([
        ["lookAtBox", 1, box(3), [], [], box(3)],
        ["lookAtBox", 2, box(3), at(1, 8), [], at(1, 8)],
        ["lookAtBox", 3, box(3), ROW_ONE_PAIR, [], ROW_ONE_PAIR],
        ["lineTaken", 1, row(1), ROW_ONE_PAIR, [], row(1)],
        ["lineTaken", 2, row(1), ROW_ONE_PAIR, [ROW_ONE_TWO], at(1, 2)],
        ["lineTaken", 3, row(1), ROW_ONE_PAIR, [ROW_ONE_TWO], ROW_ONE_PAIR],
        ["notOneLine", 1, box(3), ROW_ONE_PAIR, [], ROW_ONE_PAIR],
        ["notOneLine", 2, box(3), [...ROW_ONE_PAIR, ...at(3, 9)], [], at(3, 9)],
    ] as const)("should colour, mark and frame Pointing's %s beat %i as the canvas has it", (name, beat, range, pattern, removed, framed) => {
        const marks = marksWithBeats(pointingStep(name), beat);

        expect(sorted(marks.range), "range").toEqual(sorted(range));
        expect(sorted(marks.pattern), "pattern").toEqual(sorted(pattern));
        expect(marks.eliminated ?? [], "removed").toEqual(removed);
        expect(sorted(marks.framed), "frame").toEqual(sorted(framed));
    });

    // FillingInControls.dc.html version 1 (2026-12-05): the cell first, then the Notes control, nothing on the board
    it("should tell Filling in's notes on its cell, then on the Notes control with the board left bare", () => {
        const step = LESSONS.fillingIn.steps.find(candidate => showStepName(candidate) === "lessons.content.fillingIn.notes");
        if (step?.kind !== "show") throw new Error("No step notes");
        const [first, second] = step.beats ?? [];

        expect(step.beats).toHaveLength(2);
        expect(sorted(marksWithBeats(step, 1).framed)).toEqual(at(3, 3));
        expect(sorted(marksWithBeats(step, 1).targets)).toEqual(at(3, 3));
        expect("points" in first ? first.points : null).toEqual(at(3, 3)[0]);
        expect("control" in second ? second.control : null).toBe("notes");
        expect(marksWithBeats(step, 2).framed ?? []).toEqual([]);
        expect(marksWithBeats(step, 2).targets ?? []).toEqual([]);
        for (const beat of step.beats ?? []) {
            expect(typeof stringAt(en, beat.textKey), beat.textKey).toBe("string");
            expect(typeof stringAt(zhHant, beat.textKey), beat.textKey).toBe("string");
        }
    });

    // Told on the Settings screen's input group in place of the board, FillingInControls.dc.html version 1 (2026-12-05)
    it("should tell Filling in's autoNotes on the Settings screen, framing the toggles the canvas frames", () => {
        const step = LESSONS.fillingIn.steps.find(candidate => showStepName(candidate) === "lessons.content.fillingIn.autoNotes");
        if (step?.kind !== "show") throw new Error("No step autoNotes");

        expect(step.settings).toBe("input");
        expect((step.beats ?? []).map(beat => "framed" in beat && !("points" in beat) ? beat.framed : null)).toEqual([
            ["autoNotesAtStart"],
            ["autoRemoveNotes"],
            ["autoNotesAtStart", "autoRemoveNotes"],
        ]);
        for (const beat of step.beats ?? []) {
            expect(typeof stringAt(en, beat.textKey), beat.textKey).toBe("string");
            expect(typeof stringAt(zhHant, beat.textKey), beat.textKey).toBe("string");
        }
    });

    it.each([["lookAtBox", 2], ["lineTaken", 2], ["notOneLine", 3]] as const)("should undim only one digit's candidates on every beat of Pointing's %s", (name, digit) => {
        const step = pointingStep(name);
        for (const beat of (step.beats ?? []).keys()) {
            expect(marksWithBeats(step, beat + 1).noteDigit, `beat ${beat + 1}`).toBe(digit);
        }
    });

    const claimingStep = (name: string): ShowStep => {
        const step = LESSONS.claiming.steps.find(candidate => showStepName(candidate) === `lessons.content.claiming.${name}`);
        if (step?.kind !== "show") throw new Error(`No step ${name}`);
        return step;
    };
    const ROW_SIX_PAIR = row(6, [1, 3]);
    const ROW_FIVE_FIVE = { cell: { row: 4, column: 2 }, digit: 5 };

    // The owner's design canvas, Claiming.dc.html version 1 (2026-12-04)
    it.each([
        ["lookAtLine", 1, row(6), [], [], row(6), at(6, 2)],
        ["lookAtLine", 2, row(6), at(6, 1), [], at(6, 1), at(6, 1)],
        ["lookAtLine", 3, row(6), ROW_SIX_PAIR, [], ROW_SIX_PAIR, at(6, 3)],
        ["boxTaken", 1, box(4), ROW_SIX_PAIR, [], box(4), at(6, 2)],
        ["boxTaken", 2, box(4), ROW_SIX_PAIR, [ROW_FIVE_FIVE], at(5, 3), at(5, 3)],
        ["boxTaken", 3, box(4), ROW_SIX_PAIR, [ROW_FIVE_FIVE], ROW_SIX_PAIR, at(6, 3)],
        ["notOneBox", 1, row(6), at(6, 3), [], at(6, 3), at(6, 3)],
        ["notOneBox", 2, row(6), row(6, [3, 7]), [], at(6, 7), at(6, 7)],
    ] as const)("should colour, mark and frame Claiming's %s beat %i as the canvas has it, the bubble at its cell", (name, beat, range, pattern, removed, framed, points) => {
        const step = claimingStep(name);
        const marks = marksWithBeats(step, beat);

        expect(sorted(marks.range), "range").toEqual(sorted(range));
        expect(sorted(marks.pattern), "pattern").toEqual(sorted(pattern));
        expect(marks.eliminated ?? [], "removed").toEqual(removed);
        expect(sorted(marks.framed), "frame").toEqual(sorted(framed));
        expect(boardBeats(step)[beat - 1]?.points, "bubble").toEqual(points[0]);
    });

    it.each([["lookAtLine", 5], ["boxTaken", 5], ["notOneBox", 2]] as const)("should undim only one digit's candidates on every beat of Claiming's %s", (name, digit) => {
        const step = claimingStep(name);
        for (const beat of (step.beats ?? []).keys()) {
            const marks = marksWithBeats(step, beat + 1);
            expect(marks.noteDigit, `beat ${beat + 1}`).toBe(digit);
            expect(marks.emphasized, `beat ${beat + 1}`).toEqual([digit]);
            expect(marks.dimOthers, `beat ${beat + 1}`).toBe(true);
        }
    });

    // The name comes once the removal is on the board, as in Naked Single and Pointing
    it("should name Claiming on the step that removes the candidate", () => {
        expect(claimingStep("boxTaken").technique).toBe("claiming");
    });

    const nakedPairStep = (name: string): ShowStep => {
        const step = LESSONS.nakedPair.steps.find(candidate => showStepName(candidate) === `lessons.content.nakedPair.${name}`);
        if (step?.kind !== "show") throw new Error(`No step ${name}`);
        return step;
    };
    const ROW_NINE_PAIR = row(9, [2, 8]);
    const ROW_NINE_FIVE = { cell: { row: 8, column: 6 }, digit: 5 };
    const COLUMN_FOUR_PAIR = cells([8, 4], [9, 4]);
    const BOX_ONE_PAIR = cells([1, 2], [3, 1]);

    // The owner's design canvas, NakedPair.dc.html version 2 (2026-12-22)
    it.each([
        ["lookAtRow", 1, row(9), [], [], [5, 6], row(9), at(9, 5), "lookAtRowBeat1"],
        ["lookAtRow", 2, row(9), at(9, 2), [], [5, 6], at(9, 2), at(9, 2), "lookAtRowBeat2"],
        ["lookAtRow", 3, row(9), ROW_NINE_PAIR, [], [5, 6], ROW_NINE_PAIR, at(9, 8), "lookAtRowBeat3"],
        ["taken", 1, row(9), ROW_NINE_PAIR, [], [5, 6], row(9), at(9, 5), "takenBeat1"],
        ["taken", 2, row(9), ROW_NINE_PAIR, [ROW_NINE_FIVE], [5, 6], at(9, 7), at(9, 7), "takenBeat2"],
        ["taken", 3, row(9), ROW_NINE_PAIR, [ROW_NINE_FIVE], [5, 6], ROW_NINE_PAIR, at(9, 8), "takenBeat3"],
        ["notSame", 1, row(1), at(1, 7), [], [5, 6, 7], at(1, 7), at(1, 7), "notSameBeat1"],
        ["notSame", 2, row(1), row(1, [7, 9]), [], [5, 6, 7], at(1, 9), at(1, 9), "notSameBeat2"],
        ["anyHouse", 1, column(4), COLUMN_FOUR_PAIR, [], [1, 7], COLUMN_FOUR_PAIR, at(8, 4), "anyHouseBeat1"],
        ["anyHouse", 2, box(1), [...COLUMN_FOUR_PAIR, ...BOX_ONE_PAIR], [], [1, 2, 5, 7], BOX_ONE_PAIR, at(3, 1), "anyHouseBeat2"],
    ] as const)("should tell, colour, mark and frame Naked Pair's %s beat %i as the canvas has it, the bubble at its cell", (name, beat, range, pattern, removed, emphasized, framed, points, textKey) => {
        const step = nakedPairStep(name);
        const marks = marksWithBeats(step, beat);

        expect(sorted(marks.range), "range").toEqual(sorted(range));
        expect(sorted(marks.pattern), "pattern").toEqual(sorted(pattern));
        expect(marks.eliminated ?? [], "removed").toEqual(removed);
        expect(sortedDigits(marks.emphasized ?? []), "emphasized").toEqual(emphasized);
        expect(sorted(marks.framed), "frame").toEqual(sorted(framed));
        expect(marks.dimOthers, "dimmed").toBe(true);
        expect(boardBeats(step)[beat - 1]?.points, "bubble").toEqual(points[0]);
        // The beats' order, so the name cannot come before the removal; the sentences themselves are not pinned
        expect(step.beats?.[beat - 1]?.textKey, "words").toBe(`lessons.content.nakedPair.${textKey}`);
    });

    it.each([["lookAtRow", 3], ["taken", 3], ["notSame", 2], ["anyHouse", 2]] as const)("should tell Naked Pair's %s in %i beats", (name, count) => {
        expect(nakedPairStep(name).beats).toHaveLength(count);
    });

    // The name comes once the removal is on the board, as in the lessons laid out before it
    it("should name the naked pair on the step that removes the candidate", () => {
        expect(nakedPairStep("taken").technique).toBe("nakedPair");
    });

    const candidatesIn = (step: ShowStep, cell: CellReference): number[] => boardState(step.board).candidatesOf(cell.row, cell.column);

    // The counter-example: two cells of two candidates each, but not the same two
    it("should show two cells of two different candidates each when the pair is no pair", () => {
        const step = nakedPairStep("notSame");
        const [first, second] = sorted(marksWithBeats(step, 2).pattern);

        expect(candidatesIn(step, first)).toHaveLength(2);
        expect(candidatesIn(step, second)).toHaveLength(2);
        expect(candidatesIn(step, first)).not.toEqual(candidatesIn(step, second));
    });

    it("should show a pair of 1 and 7 in one column, and a pair of 2 and 5 in one box on no shared row or column", () => {
        const step = nakedPairStep("anyHouse");
        const [columnFirst, columnSecond] = COLUMN_FOUR_PAIR;
        const [boxFirst, boxSecond] = BOX_ONE_PAIR;
        const boxNumber = (cell: CellReference) => Math.floor(cell.row / 3) * 3 + Math.floor(cell.column / 3);

        expect(sortedDigits(candidatesIn(step, columnFirst))).toEqual([1, 7]);
        expect(sortedDigits(candidatesIn(step, columnSecond))).toEqual([1, 7]);
        expect(columnFirst.column).toBe(columnSecond.column);
        expect(sortedDigits(candidatesIn(step, boxFirst))).toEqual([2, 5]);
        expect(sortedDigits(candidatesIn(step, boxSecond))).toEqual([2, 5]);
        expect(boxNumber(boxFirst)).toBe(boxNumber(boxSecond));
        expect(boxFirst.row).not.toBe(boxSecond.row);
        expect(boxFirst.column).not.toBe(boxSecond.column);
    });

    const hiddenPairStep = (name: string): ShowStep => {
        const step = LESSONS.hiddenPair.steps.find(candidate => showStepName(candidate) === `lessons.content.hiddenPair.${name}`);
        if (step?.kind !== "show") throw new Error(`No step ${name}`);
        return step;
    };
    const HIDDEN_ROW_NINE_PAIR = row(9, [6, 8]);
    const ROW_NINE_FOUR = { cell: { row: 8, column: 7 }, digit: 4 };

    // The owner's design canvas, HiddenPair.dc.html version 2 (2026-12-23)
    it.each([
        ["lookAtDigit", 1, [], [], 2, [], HIDDEN_ROW_NINE_PAIR, at(9, 6), "lookAtDigitBeat1"],
        ["lookAtDigit", 2, [], [], 9, [], HIDDEN_ROW_NINE_PAIR, at(9, 8), "lookAtDigitBeat2"],
        ["lookAtDigit", 3, HIDDEN_ROW_NINE_PAIR, [], undefined, [2, 9], HIDDEN_ROW_NINE_PAIR, at(9, 8), "lookAtDigitBeat3"],
        ["taken", 1, HIDDEN_ROW_NINE_PAIR, [], undefined, [2, 9], HIDDEN_ROW_NINE_PAIR, at(9, 8), "takenBeat1"],
        ["taken", 2, HIDDEN_ROW_NINE_PAIR, [ROW_NINE_FOUR], undefined, [2, 9], at(9, 8), at(9, 8), "takenBeat2"],
        ["taken", 3, HIDDEN_ROW_NINE_PAIR, [ROW_NINE_FOUR], undefined, [2, 9], HIDDEN_ROW_NINE_PAIR, at(9, 8), "takenBeat3"],
        ["taken", 4, HIDDEN_ROW_NINE_PAIR, [ROW_NINE_FOUR], undefined, [2, 9], HIDDEN_ROW_NINE_PAIR, at(9, 8), "takenBeat4"],
        ["notSame", 1, [], [], 1, [], row(9, [3, 7]), at(9, 3), "notSameBeat1"],
        ["notSame", 2, [], [], 8, [], row(9, [2, 3]), at(9, 2), "notSameBeat2"],
    ] as const)("should tell, colour, mark and frame Hidden Pair's %s beat %i as the canvas has it, the bubble at its cell", (name, beat, pattern, removed, noteDigit, emphasized, framed, points, textKey) => {
        const step = hiddenPairStep(name);
        const marks = marksWithBeats(step, beat);

        expect(sorted(marks.range), "range").toEqual(row(9));
        expect(sorted(marks.pattern), "pattern").toEqual(sorted(pattern));
        expect(marks.eliminated ?? [], "removed").toEqual(removed);
        expect(marks.noteDigit, "undimmed digit").toBe(noteDigit);
        expect(sortedDigits(marks.emphasized ?? []), "emphasized").toEqual(emphasized);
        expect(sorted(marks.framed), "frame").toEqual(sorted(framed));
        expect(marks.dimOthers, "dimmed").toBe(true);
        expect(boardBeats(step)[beat - 1]?.points, "bubble").toEqual(points[0]);
        // The beats' order, so the name cannot come before the removal; the sentences themselves are not pinned
        expect(step.beats?.[beat - 1]?.textKey, "words").toBe(`lessons.content.hiddenPair.${textKey}`);
    });

    it.each([["lookAtDigit", 3], ["taken", 4], ["notSame", 2]] as const)("should tell Hidden Pair's %s in %i beats", (name, count) => {
        expect(hiddenPairStep(name).beats).toHaveLength(count);
    });

    // The name comes once the removal is on the board, as in the lessons laid out before it
    it("should name the hidden pair on the step that removes the candidate", () => {
        expect(hiddenPairStep("taken").technique).toBe("hiddenPair");
    });

    // The counter-example: two digits each in only two cells of row 9, but not the same two
    it.each([[1, 1], [2, 8]] as const)("should frame on Hidden Pair's notSame beat %i the two cells of row 9 where %i is a candidate", (beat, digit) => {
        const step = hiddenPairStep("notSame");
        const places = (candidate: number) => row(9).filter(cell => boardState(step.board).candidatesOf(cell.row, cell.column).includes(candidate));

        expect(places(digit)).toHaveLength(2);
        expect(sorted(marksWithBeats(step, beat).framed)).toEqual(places(digit));
    });

    it("should show in notSame two digits of row 9 that are no pair", () => {
        const step = hiddenPairStep("notSame");
        const places = (candidate: number) => row(9).filter(cell => boardState(step.board).candidatesOf(cell.row, cell.column).includes(candidate));

        expect(places(1)).toHaveLength(2);
        expect(places(8)).toHaveLength(2);
        expect(places(1)).not.toEqual(places(8));
    });

    const nakedSubsetStep = (name: string): ShowStep => {
        const step = LESSONS.nakedSubset.steps.find(candidate => showStepName(candidate) === `lessons.content.nakedSubset.${name}`);
        if (step?.kind !== "show") throw new Error(`No step ${name}`);
        return step;
    };
    const digitsIn = (step: ShowStep, cellsToJoin: readonly CellReference[]): number[] =>
        sortedDigits([...new Set(cellsToJoin.flatMap(cell => boardState(step.board).candidatesOf(cell.row, cell.column)))]);
    const ROW_ONE_TRIPLE = row(1, [3, 4, 9]);
    const ROW_ONE_ONE = { cell: { row: 0, column: 6 }, digit: 1 };
    const ROW_TWO_THREE = row(2, [6, 7, 8]);
    const ROW_FOUR_QUAD = row(4, [1, 2, 3, 6]);
    const ROW_FOUR_NINE = { cell: { row: 3, column: 8 }, digit: 9 };

    // The owner's design canvas, NakedSubset.dc.html version 2 (2026-12-23)
    it.each([
        ["threeCells", 1, row(1), [], [], [1, 7, 8], row(1), at(1, 5), "threeCellsBeat1"],
        ["threeCells", 2, row(1), row(1, [3, 4]), [], [1, 7, 8], row(1, [3, 4]), at(1, 3), "threeCellsBeat2"],
        ["threeCells", 3, row(1), ROW_ONE_TRIPLE, [], [1, 7, 8], ROW_ONE_TRIPLE, at(1, 9), "threeCellsBeat3"],
        ["threeCells", 4, row(1), ROW_ONE_TRIPLE, [], [1, 7, 8], ROW_ONE_TRIPLE, at(1, 4), "threeCellsBeat4"],
        ["taken", 1, row(1), ROW_ONE_TRIPLE, [], [1, 7, 8], row(1), at(1, 5), "takenBeat1"],
        ["taken", 2, row(1), ROW_ONE_TRIPLE, [ROW_ONE_ONE], [1, 7, 8], at(1, 7), at(1, 7), "takenBeat2"],
        ["taken", 3, row(1), ROW_ONE_TRIPLE, [ROW_ONE_ONE], [1, 7, 8], ROW_ONE_TRIPLE, at(1, 4), "takenBeat3"],
        ["notThree", 1, row(2), [], [], [], ROW_TWO_THREE, at(2, 7), "notThreeBeat1"],
        ["notThree", 2, row(2), [], [], [], ROW_TWO_THREE, at(2, 7), "notThreeBeat2"],
        ["quad", 1, row(4), row(4, [1, 2, 3]), [], [6, 7, 8, 9], row(4, [1, 2, 3]), at(4, 2), "quadBeat1"],
        ["quad", 2, row(4), ROW_FOUR_QUAD, [], [6, 7, 8, 9], ROW_FOUR_QUAD, at(4, 6), "quadBeat2"],
        ["quad", 3, row(4), ROW_FOUR_QUAD, [ROW_FOUR_NINE], [6, 7, 8, 9], at(4, 9), at(4, 9), "quadBeat3"],
        ["quad", 4, row(4), ROW_FOUR_QUAD, [ROW_FOUR_NINE], [6, 7, 8, 9], ROW_FOUR_QUAD, at(4, 2), "quadBeat4"],
    ] as const)("should tell, colour, mark and frame Naked Subset's %s beat %i as the canvas has it, the bubble at its cell", (name, beat, range, pattern, removed, emphasized, framed, points, textKey) => {
        const step = nakedSubsetStep(name);
        const marks = marksWithBeats(step, beat);

        expect(sorted(marks.range), "range").toEqual(sorted(range));
        expect(sorted(marks.pattern), "pattern").toEqual(sorted(pattern));
        expect(marks.eliminated ?? [], "removed").toEqual(removed);
        expect(sortedDigits(marks.emphasized ?? []), "emphasized").toEqual(emphasized);
        expect(sorted(marks.framed), "frame").toEqual(sorted(framed));
        expect(marks.dimOthers, "dimmed").toBe(true);
        expect(boardBeats(step)[beat - 1]?.points, "bubble").toEqual(points[0]);
        // The beats' order, so the name cannot come before the removal; the sentences themselves are not pinned
        expect(step.beats?.[beat - 1]?.textKey, "words").toBe(`lessons.content.nakedSubset.${textKey}`);
    });

    it.each([["threeCells", 4], ["taken", 3], ["notThree", 2], ["quad", 4]] as const)("should tell Naked Subset's %s in %i beats", (name, count) => {
        expect(nakedSubsetStep(name).beats).toHaveLength(count);
    });

    // The name comes once the removal is on the board, as in the lessons laid out before it
    it.each([["taken", "nakedTriple"], ["quad", "nakedQuad"]] as const)("should name Naked Subset's technique on %s, the step that removes the candidate", (name, technique) => {
        expect(nakedSubsetStep(name).technique).toBe(technique);
    });

    it("should show three cells of row 1 that hold exactly three digits between them", () => {
        const step = nakedSubsetStep("threeCells");

        expect(digitsIn(step, fullMarks(step).pattern ?? [])).toEqual([1, 7, 8]);
    });

    it("should show four cells of row 4 that hold exactly four digits between them", () => {
        const step = nakedSubsetStep("quad");

        expect(digitsIn(step, fullMarks(step).pattern ?? [])).toEqual([6, 7, 8, 9]);
    });

    // The counter-example: three cells side by side that look like a triple, but hold four digits
    it("should frame in notThree three cells of row 2 that hold four digits between them", () => {
        const step = nakedSubsetStep("notThree");

        expect(digitsIn(step, fullMarks(step).framed ?? [])).toEqual([1, 7, 8, 9]);
    });

    const hiddenSubsetStep = (name: string): ShowStep => {
        const step = LESSONS.hiddenSubset.steps.find(candidate => showStepName(candidate) === `lessons.content.hiddenSubset.${name}`);
        if (step?.kind !== "show") throw new Error(`No step ${name}`);
        return step;
    };
    const ROW_EIGHT_TRIPLE = row(8, [2, 8, 9]);
    const ROW_EIGHT_REST = row(8, [4, 5, 6]);
    const ROW_EIGHT_BOTH = row(8, [2, 4, 5, 6, 8, 9]);
    const ROW_EIGHT_ONES = [{ cell: { row: 7, column: 7 }, digit: 1 }, { cell: { row: 7, column: 8 }, digit: 1 }];
    const BOTH_DIGITS = [1, 5, 6, 7, 8, 9];
    const COLUMN_THREE_QUAD = [1, 4, 5, 7].flatMap(rowNumber => at(rowNumber, 3));
    const COLUMN_THREE_REMOVED = ([[1, 5], [1, 8], [4, 8], [5, 5], [5, 7], [7, 4], [7, 5]] as const)
        .map(([rowNumber, digit]) => ({ cell: { row: rowNumber - 1, column: 2 }, digit }));

    // The owner's design canvas, HiddenSubset.dc.html version 2 (2026-12-23)
    it.each([
        ["lookAtDigit", 1, row(8), [], [], 5, [], row(8, [2, 8]), at(8, 2), "lookAtDigitBeat1"],
        ["lookAtDigit", 2, row(8), [], [], 8, [], row(8, [2, 9]), at(8, 9), "lookAtDigitBeat2"],
        ["lookAtDigit", 3, row(8), [], [], 7, [], ROW_EIGHT_TRIPLE, at(8, 8), "lookAtDigitBeat3"],
        ["lookAtDigit", 4, row(8), ROW_EIGHT_TRIPLE, [], undefined, [5, 7, 8], ROW_EIGHT_TRIPLE, at(8, 8), "lookAtDigitBeat4"],
        ["taken", 1, row(8), ROW_EIGHT_TRIPLE, [], undefined, [5, 7, 8], ROW_EIGHT_TRIPLE, at(8, 8), "takenBeat1"],
        ["taken", 2, row(8), ROW_EIGHT_TRIPLE, ROW_EIGHT_ONES.slice(0, 1), undefined, [5, 7, 8], at(8, 8), at(8, 8), "takenBeat2"],
        ["taken", 3, row(8), ROW_EIGHT_TRIPLE, ROW_EIGHT_ONES, undefined, [5, 7, 8], at(8, 9), at(8, 9), "takenBeat3"],
        ["taken", 4, row(8), ROW_EIGHT_TRIPLE, ROW_EIGHT_ONES, undefined, [5, 7, 8], ROW_EIGHT_TRIPLE, at(8, 8), "takenBeat4"],
        ["complement", 1, row(8), [], ROW_EIGHT_ONES, undefined, [], ROW_EIGHT_REST, at(8, 5), "complementBeat1"],
        ["complement", 2, row(8), ROW_EIGHT_REST, ROW_EIGHT_ONES, undefined, [1, 6, 9], ROW_EIGHT_REST, at(8, 5), "complementBeat2"],
        ["complement", 3, row(8), ROW_EIGHT_BOTH, ROW_EIGHT_ONES, undefined, BOTH_DIGITS, row(8), at(8, 5), "complementBeat3"],
        ["complement", 4, row(8), ROW_EIGHT_BOTH, ROW_EIGHT_ONES, undefined, BOTH_DIGITS, row(8, [8, 9]), at(8, 8), "complementBeat4"],
        ["complement", 5, row(8), ROW_EIGHT_BOTH, ROW_EIGHT_ONES, undefined, BOTH_DIGITS, row(8), at(8, 5), "complementBeat5"],
        ["notThree", 1, column(3), COLUMN_THREE_QUAD, [], undefined, [2, 3, 6], COLUMN_THREE_QUAD, at(1, 3), "notThreeBeat1"],
        ["notThree", 2, column(3), COLUMN_THREE_QUAD, [], undefined, [2, 3, 6], COLUMN_THREE_QUAD, at(1, 3), "notThreeBeat2"],
        ["quad", 1, column(3), COLUMN_THREE_QUAD, [], 9, [], [...at(4, 3), ...at(5, 3)], at(4, 3), "quadBeat1"],
        ["quad", 2, column(3), COLUMN_THREE_QUAD, [], undefined, [2, 3, 6, 9], COLUMN_THREE_QUAD, at(4, 3), "quadBeat2"],
        ["quad", 3, column(3), COLUMN_THREE_QUAD, COLUMN_THREE_REMOVED, undefined, [2, 3, 6, 9], COLUMN_THREE_QUAD, at(4, 3), "quadBeat3"],
        ["quad", 4, column(3), COLUMN_THREE_QUAD, COLUMN_THREE_REMOVED, undefined, [2, 3, 6, 9], COLUMN_THREE_QUAD, at(4, 3), "quadBeat4"],
    ] as const)("should tell, colour, mark and frame Hidden Subset's %s beat %i as the canvas has it, the bubble at its cell", (name, beat, range, pattern, removed, noteDigit, emphasized, framed, points, textKey) => {
        const step = hiddenSubsetStep(name);
        const marks = marksWithBeats(step, beat);

        expect(sorted(marks.range), "range").toEqual(sorted(range));
        expect(sorted(marks.pattern), "pattern").toEqual(sorted(pattern));
        expect(marks.eliminated ?? [], "removed").toEqual(removed);
        expect(marks.noteDigit, "undimmed digit").toBe(noteDigit);
        expect(sortedDigits(marks.emphasized ?? []), "emphasized").toEqual(emphasized);
        expect(sorted(marks.framed), "frame").toEqual(sorted(framed));
        expect(marks.dimOthers, "dimmed").toBe(true);
        expect(boardBeats(step)[beat - 1]?.points, "bubble").toEqual(points[0]);
        // The beats' order, so the name cannot come before the removal; the sentences themselves are not pinned
        expect(step.beats?.[beat - 1]?.textKey, "words").toBe(`lessons.content.hiddenSubset.${textKey}`);
    });

    it.each([["lookAtDigit", 4], ["taken", 4], ["complement", 5], ["notThree", 2], ["quad", 4]] as const)("should tell Hidden Subset's %s in %i beats", (name, count) => {
        expect(hiddenSubsetStep(name).beats).toHaveLength(count);
    });

    // The name comes once the removal is on the board, as in the lessons laid out before it
    it.each([["taken", "hiddenTriple"], ["quad", "hiddenQuad"]] as const)("should name Hidden Subset's technique on %s, the step that removes the candidates", (name, technique) => {
        expect(hiddenSubsetStep(name).technique).toBe(technique);
    });

    // The new board is told at once, so its bubble stands below the board, clear of the column it frames
    it("should tell Hidden Subset's newBoard at once, framing column 3 with its 2s, 3s and 6s stressed on the quad's board", () => {
        const step = hiddenSubsetStep("newBoard");

        expect(step.beats).toBeUndefined();
        expect(step.textKey).toBe("lessons.content.hiddenSubset.newBoard");
        expect(sorted(step.marks.range)).toEqual(column(3));
        expect(sorted(step.marks.framed)).toEqual(column(3));
        expect(sorted(step.marks.pattern)).toEqual(COLUMN_THREE_QUAD);
        expect(sortedDigits(step.marks.emphasized ?? [])).toEqual([2, 3, 6]);
        expect(step.marks.eliminated ?? []).toEqual([]);
        expect(step.marks.dimOthers).toBe(true);
        expect(step.board).toBe(hiddenSubsetStep("quad").board);
        expect(step.board).not.toBe(hiddenSubsetStep("complement").board);
    });

    // The counter-example leads to the quad: three digits spread over four cells, and a fourth that keeps to them
    it("should spread column 3's 2, 3 and 6 over the four cells that 9 keeps to as well", () => {
        const step = hiddenSubsetStep("notThree");
        const placesOf = (digits: readonly number[]) => column(3).filter(cell =>
            boardState(step.board).candidatesOf(cell.row, cell.column).some(digit => digits.includes(digit)));

        expect(placesOf([2, 3, 6])).toEqual(COLUMN_THREE_QUAD);
        expect(placesOf([2, 3, 6, 9])).toEqual(COLUMN_THREE_QUAD);
    });

    // Looking at one digit at a time: each beat frames every place it has in row 8
    it.each([1, 2, 3])("should frame on Hidden Subset's lookAtDigit beat %i every cell of row 8 where its digit is a candidate", (beat) => {
        const step = hiddenSubsetStep("lookAtDigit");
        const marks = marksWithBeats(step, beat);
        const places = row(8).filter(cell => marks.noteDigit !== undefined
            && boardState(step.board).candidatesOf(cell.row, cell.column).includes(marks.noteDigit));

        expect(places.length).toBeGreaterThan(0);
        expect(sorted(marks.framed)).toEqual(places);
    });

    const xWingStep = (name: string): ShowStep => {
        const step = LESSONS.xWing.steps.find(candidate => showStepName(candidate) === `lessons.content.xWing.${name}`);
        if (step?.kind !== "show") throw new Error(`No step ${name}`);
        return step;
    };
    // A dashed line for 4 between two cells, counted from 1, as linkKeys writes it
    const dashedFour = (from: readonly [number, number], to: readonly [number, number]) =>
        `${from[0] - 1},${from[1] - 1}>${to[0] - 1},${to[1] - 1}:4weak`;
    const X_WING_CORNERS = [...at(1, 3), ...at(1, 7), ...at(7, 3), ...at(7, 7)];
    const X_WING_SIDES = [dashedFour([1, 3], [1, 7]), dashedFour([7, 3], [7, 7]), dashedFour([1, 3], [7, 3]), dashedFour([1, 7], [7, 7])];
    const X_WING_COLUMNS = [...column(3), ...column(7)];
    const X_WING_REMOVED = [{ cell: { row: 8, column: 6 }, digit: 4 }];

    // The owner's design canvas, XWing.dc.html version 2 (2026-12-23)
    it.each([
        ["twoRows", 1, row(1), [], [], [], [], row(1, [3, 7]), at(1, 3), "twoRowsBeat1"],
        ["twoRows", 2, row(7), [], [], [], [], row(7, [3, 7]), at(7, 3), "twoRowsBeat2"],
        ["twoRows", 3, [...row(1), ...row(7)], X_WING_CORNERS, [], [], X_WING_SIDES, X_WING_CORNERS, at(7, 3), "twoRowsBeat3"],
        ["caseOne", 1, [], X_WING_CORNERS, at(1, 3), [], [], at(1, 3), at(1, 3), "caseOneBeat1"],
        ["caseOne", 2, [], X_WING_CORNERS, [...at(1, 3), ...at(7, 7)], [], [], at(7, 7), at(7, 7), "caseOneBeat2"],
        ["caseTwo", 1, [], X_WING_CORNERS, at(1, 7), [], [], at(1, 7), at(1, 7), "caseTwoBeat1"],
        ["caseTwo", 2, [], X_WING_CORNERS, [...at(1, 7), ...at(7, 3)], [], [], at(7, 3), at(7, 3), "caseTwoBeat2"],
        ["remove", 1, X_WING_COLUMNS, X_WING_CORNERS, [], [], [], X_WING_CORNERS, at(1, 3), "removeBeat1"],
        ["remove", 2, X_WING_COLUMNS, X_WING_CORNERS, [], X_WING_REMOVED, [], at(9, 7), at(9, 7), "removeBeat2"],
        ["remove", 3, X_WING_COLUMNS, X_WING_CORNERS, [], X_WING_REMOVED, [], X_WING_CORNERS, at(1, 7), "removeBeat3"],
        ["findIt", 1, [...row(1), ...row(2), ...row(7)], [], [], [], [], [...row(1, [3, 7]), ...row(2, [1, 9]), ...row(7, [3, 7])], at(2, 1), "findItBeat1"],
        ["findIt", 2, [...row(1), ...row(2)], [], [], [], [], [...row(1, [3, 7]), ...row(2, [1, 9])], at(2, 1), "findItBeat2"],
        ["findIt", 3, [...row(1), ...row(7)], [], [], [], [], X_WING_CORNERS, at(7, 3), "findItBeat3"],
        ["columns", 1, column(1), [], [], [], [], [...at(2, 1), ...at(9, 1)], at(2, 1), "columnsBeat1"],
        ["columns", 2, [...column(1), ...column(9)], [], [], [], [], [...row(2, [1, 9]), ...row(9, [1, 9])], at(2, 9), "columnsBeat2"],
        ["columns", 3, [...row(2), ...row(9)], [], [], X_WING_REMOVED, [], at(9, 7), at(9, 7), "columnsBeat3"],
    ] as const)("should tell, colour, mark and frame X-Wing's %s beat %i as the canvas has it, the bubble at its cell", (name, beat, range, pattern, lit, removed, lines, framed, points, textKey) => {
        const step = xWingStep(name);
        const marks = marksWithBeats(step, beat);

        expect(sorted(marks.range), "range").toEqual(sorted(range));
        expect(sorted(marks.pattern), "pattern").toEqual(sorted(pattern));
        expect(sorted(marks.lit), "lit").toEqual(sorted(lit));
        expect(marks.crossed ?? [], "crossed").toEqual([]);
        expect(marks.eliminated ?? [], "removed").toEqual(removed);
        expect(linkKeys(marks.links), "lines").toEqual([...lines].sort());
        expect(sorted(marks.framed), "frame").toEqual(sorted(framed));
        expect(marks.noteDigit, "undimmed digit").toBe(4);
        expect(marks.emphasized, "emphasized").toEqual([4]);
        expect(marks.dimOthers, "dimmed").toBe(true);
        expect(boardBeats(step)[beat - 1]?.points, "bubble").toEqual(points[0]);
        // The beats' order, so the name cannot come before the removal; the sentences themselves are not pinned
        expect(step.beats?.[beat - 1]?.textKey, "words").toBe(`lessons.content.xWing.${textKey}`);
    });

    it.each([["twoRows", 3], ["caseOne", 2], ["caseTwo", 2], ["remove", 3], ["findIt", 3], ["columns", 3]] as const)("should tell X-Wing's %s in %i beats", (name, count) => {
        expect(xWingStep(name).beats).toHaveLength(count);
    });

    // The name comes once the removal is on the board, as in the lessons laid out before it; columns removes the same 4,
    // which the solver checks as an X-Wing too
    it.each(["remove", "columns"])("should name the X-Wing on %s, a step that removes the candidate", (name) => {
        expect(xWingStep(name).technique).toBe("xWing");
    });

    // Solid and dashed lines come to mean something only in X-Chain, so the rectangle's sides are drawn once, all alike
    it("should draw lines between cells only on X-Wing's twoRows third beat among its explanations, all of them dashed", () => {
        const drawn = LESSONS.xWing.steps.filter(step => step.kind === "show").flatMap((step) => {
            const count = Math.max(step.beats?.length ?? 0, 1);
            return Array.from({ length: count }, (_, index) => ({
                where: `${showStepName(step)} beat ${index + 1}`,
                links: marksWithBeats(step, index + 1).links ?? [],
            }));
        }).filter(({ links }) => links.length > 0);

        expect(drawn.map(({ where }) => where)).toEqual(["lessons.content.xWing.twoRows beat 3"]);
        expect(drawn[0].links.every(line => line.type === "weak")).toBe(true);
    });

    const fishStep = (name: string): ShowStep => {
        const step = LESSONS.fish.steps.find(candidate => showStepName(candidate) === `lessons.content.fish.${name}`);
        if (step?.kind !== "show") throw new Error(`No step ${name}`);
        return step;
    };
    // A dashed line for a digit between two cells, counted from 1, as linkKeys writes it
    const dashed = (digit: number, from: readonly [number, number], to: readonly [number, number]) =>
        `${from[0] - 1},${from[1] - 1}>${to[0] - 1},${to[1] - 1}:${digit}weak`;
    const SWORDFISH_CELLS = [...at(1, 1), ...at(1, 8), ...at(3, 4), ...at(3, 8), ...at(6, 1), ...at(6, 4)];
    const SWORDFISH_SIDES = [
        dashed(9, [1, 1], [1, 8]), dashed(9, [3, 4], [3, 8]), dashed(9, [6, 1], [6, 4]),
        dashed(9, [1, 1], [6, 1]), dashed(9, [3, 4], [6, 4]), dashed(9, [1, 8], [3, 8]),
    ];
    const SWORDFISH_COLUMNS = [...column(1), ...column(4), ...column(8)];
    const SWORDFISH_REMOVED = [{ cell: { row: 1, column: 7 }, digit: 9 }];
    const COLUMN_TWO = [...at(2, 2), ...at(4, 2), ...at(5, 2)];
    const COLUMN_FIVE = [...at(2, 5), ...at(4, 5), ...at(5, 5)];
    const COLUMN_SEVEN = [...at(4, 7), ...at(5, 7)];
    const COLUMN_PLACES = [...COLUMN_TWO, ...COLUMN_FIVE, ...COLUMN_SEVEN];
    const JELLYFISH_CELLS = [...row(2, [5, 9]), ...row(3, [1, 3]), ...row(6, [1, 5]), ...row(7, [3, 9])];
    const JELLYFISH_SIDES = [
        dashed(6, [2, 5], [2, 9]), dashed(6, [3, 1], [3, 3]), dashed(6, [6, 1], [6, 5]), dashed(6, [7, 3], [7, 9]),
        dashed(6, [3, 1], [6, 1]), dashed(6, [3, 3], [7, 3]), dashed(6, [2, 5], [6, 5]), dashed(6, [2, 9], [7, 9]),
    ];
    const JELLYFISH_COLUMNS = [...column(1), ...column(3), ...column(5), ...column(9)];
    const JELLYFISH_REMOVED_CELLS = [...at(1, 9), ...at(8, 3), ...at(8, 9)];
    const JELLYFISH_REMOVED = JELLYFISH_REMOVED_CELLS.map(cell => ({ cell, digit: 6 }));
    // Removals in board order, as a beat may remove several at once
    const sortedRemovals = (removals: readonly { cell: CellReference; digit: number }[]) => [...removals].sort((first, second) =>
        first.cell.row - second.cell.row || first.cell.column - second.cell.column || first.digit - second.digit);

    // The owner's design canvas, Fish.dc.html version 2 (2026-12-23); the first six steps look at 9, the last two at 6
    it.each([
        ["threeRows", 1, 9, row(1), [], [], [], [], row(1, [1, 8]), at(1, 1), "threeRowsBeat1"],
        ["threeRows", 2, 9, row(3), [], [], [], [], row(3, [4, 8]), at(3, 4), "threeRowsBeat2"],
        ["threeRows", 3, 9, row(6), [], [], [], [], row(6, [1, 4]), at(6, 1), "threeRowsBeat3"],
        ["threeRows", 4, 9, SWORDFISH_COLUMNS, SWORDFISH_CELLS, [], [], SWORDFISH_SIDES, SWORDFISH_CELLS, at(6, 1), "threeRowsBeat4"],
        ["caseOne", 1, 9, [], SWORDFISH_CELLS, at(1, 1), [], [], at(1, 1), at(1, 1), "caseOneBeat1"],
        ["caseOne", 2, 9, [], SWORDFISH_CELLS, [...at(1, 1), ...at(6, 4)], [], [], at(6, 4), at(6, 4), "caseOneBeat2"],
        ["caseOne", 3, 9, [], SWORDFISH_CELLS, [...at(1, 1), ...at(6, 4), ...at(3, 8)], [], [], at(3, 8), at(3, 8), "caseOneBeat3"],
        ["caseTwo", 1, 9, [], SWORDFISH_CELLS, at(1, 8), [], [], at(1, 8), at(1, 8), "caseTwoBeat1"],
        ["caseTwo", 2, 9, [], SWORDFISH_CELLS, [...at(1, 8), ...at(3, 4)], [], [], at(3, 4), at(3, 4), "caseTwoBeat2"],
        ["caseTwo", 3, 9, [], SWORDFISH_CELLS, [...at(1, 8), ...at(3, 4), ...at(6, 1)], [], [], at(6, 1), at(6, 1), "caseTwoBeat3"],
        ["remove", 1, 9, SWORDFISH_COLUMNS, SWORDFISH_CELLS, [], [], [], SWORDFISH_CELLS, at(6, 4), "removeBeat1"],
        ["remove", 2, 9, SWORDFISH_COLUMNS, SWORDFISH_CELLS, [], SWORDFISH_REMOVED, [], at(2, 8), at(2, 8), "removeBeat2"],
        ["remove", 3, 9, SWORDFISH_COLUMNS, SWORDFISH_CELLS, [], SWORDFISH_REMOVED, [], SWORDFISH_CELLS, at(6, 1), "removeBeat3"],
        ["findIt", 1, 9, [...row(1), ...row(3), ...row(6)], [], [], [], [], SWORDFISH_CELLS, at(6, 1), "findItBeat1"],
        ["findIt", 2, 9, [...row(1), ...row(2), ...row(3)], [], [], [], [], [...row(1, [1, 8]), ...row(2, [2, 5, 8]), ...row(3, [4, 8])], at(3, 4), "findItBeat2"],
        ["columns", 1, 9, column(2), COLUMN_TWO, [], [], [], COLUMN_TWO, at(5, 2), "columnsBeat1"],
        ["columns", 2, 9, [...column(2), ...column(5)], [...COLUMN_TWO, ...COLUMN_FIVE], [], [], [], [...COLUMN_TWO, ...COLUMN_FIVE], at(5, 5), "columnsBeat2"],
        ["columns", 3, 9, [...column(2), ...column(5), ...column(7)], COLUMN_PLACES, [], [], [], COLUMN_PLACES, at(5, 7), "columnsBeat3"],
        ["columns", 4, 9, [...row(2), ...row(4), ...row(5)], COLUMN_PLACES, [], SWORDFISH_REMOVED, [], at(2, 8), at(2, 8), "columnsBeat4"],
        ["fourRows", 1, 6, [...row(2), ...row(3)], [], [], [], [], [...row(2, [5, 9]), ...row(3, [1, 3])], at(3, 3), "fourRowsBeat1"],
        ["fourRows", 2, 6, [...row(6), ...row(7)], [], [], [], [], [...row(6, [1, 5]), ...row(7, [3, 9])], at(7, 3), "fourRowsBeat2"],
        ["fourRows", 3, 6, JELLYFISH_COLUMNS, JELLYFISH_CELLS, [], [], JELLYFISH_SIDES, JELLYFISH_CELLS, at(7, 3), "fourRowsBeat3"],
        ["jellyfishRemove", 1, 6, JELLYFISH_COLUMNS, JELLYFISH_CELLS, [], [], [], JELLYFISH_CELLS, at(7, 3), "jellyfishRemoveBeat1"],
        ["jellyfishRemove", 2, 6, JELLYFISH_COLUMNS, JELLYFISH_CELLS, [], JELLYFISH_REMOVED, [], JELLYFISH_REMOVED_CELLS, at(8, 3), "jellyfishRemoveBeat2"],
        ["jellyfishRemove", 3, 6, JELLYFISH_COLUMNS, JELLYFISH_CELLS, [], JELLYFISH_REMOVED, [], [], at(7, 3), "jellyfishRemoveBeat3"],
    ] as const)("should tell, colour, mark and frame Swordfish and Jellyfish's %s beat %i, about %i, as the canvas has it, the bubble at its cell", (name, beat, digit, range, pattern, lit, removed, lines, framed, points, textKey) => {
        const step = fishStep(name);
        const marks = marksWithBeats(step, beat);

        expect(sorted(marks.range), "range").toEqual(sorted(range));
        expect(sorted(marks.pattern), "pattern").toEqual(sorted(pattern));
        expect(sorted(marks.lit), "lit").toEqual(sorted(lit));
        expect(marks.crossed ?? [], "crossed").toEqual([]);
        expect(sortedRemovals(marks.eliminated ?? []), "removed").toEqual(sortedRemovals(removed));
        expect(linkKeys(marks.links), "lines").toEqual([...lines].sort());
        expect(sorted(marks.framed), "frame").toEqual(sorted(framed));
        expect(marks.noteDigit, "undimmed digit").toBe(digit);
        expect(marks.emphasized, "emphasized").toEqual([digit]);
        expect(marks.dimOthers, "dimmed").toBe(true);
        expect(boardBeats(step)[beat - 1]?.points, "bubble").toEqual(points[0]);
        // The beats' order, so a name cannot come before its removal; the sentences themselves are not pinned
        expect(step.beats?.[beat - 1]?.textKey, "words").toBe(`lessons.content.fish.${textKey}`);
    });

    it.each([
        ["threeRows", 4], ["caseOne", 3], ["caseTwo", 3], ["remove", 3],
        ["findIt", 2], ["columns", 4], ["fourRows", 3], ["jellyfishRemove", 3],
    ] as const)("should tell Swordfish and Jellyfish's %s in %i beats", (name, count) => {
        expect(fishStep(name).beats).toHaveLength(count);
    });

    // columns removes the same 9 as remove, which the solver checks as a Swordfish too
    it.each([
        ["remove", "swordfish"],
        ["columns", "swordfish"],
        ["jellyfishRemove", "jellyfish"],
    ] as const)("should name the technique on %s, a step that removes a candidate: %s", (name, technique) => {
        expect(fishStep(name).technique).toBe(technique);
    });

    // Its last beat tells the rule for any number of lines, so it clears the frame and points into the pattern instead
    it("should frame a place on jellyfishRemove's first two beats, then none, the bubble pointing into the pattern", () => {
        const step = fishStep("jellyfishRemove");
        const beats = boardBeats(step);
        const lookedAt = beats.map((_, index) => {
            const marks = marksWithBeats(step, index + 1);
            return index < 2 ? marks.framed ?? [] : marks.pattern ?? [];
        });

        expect(beats).toHaveLength(3);
        expect(marksWithBeats(step, 3).framed).toEqual([]);
        for (const [index, beat] of beats.entries()) {
            expect(lookedAt[index], `beat ${index + 1}`).toContainEqual(beat.points);
            expect(typeof stringAt(en, beat.textKey), `beat ${index + 1} in English`).toBe("string");
            expect(typeof stringAt(zhHant, beat.textKey), `beat ${index + 1} in Chinese`).toBe("string");
        }
    });

    // As in X-Wing, the pattern's sides are drawn once it is seen, all alike, and nowhere else
    it("should draw lines between cells only on threeRows' fourth beat and fourRows' third among the lesson's explanations, all of them dashed", () => {
        const drawn = LESSONS.fish.steps.filter(step => step.kind === "show").flatMap((step) => {
            const count = Math.max(step.beats?.length ?? 0, 1);
            return Array.from({ length: count }, (_, index) => ({
                where: `${showStepName(step)} beat ${index + 1}`,
                links: marksWithBeats(step, index + 1).links ?? [],
            }));
        }).filter(({ links }) => links.length > 0);

        expect(drawn.map(({ where, links }) => [where, links.length])).toEqual([
            ["lessons.content.fish.threeRows beat 4", 6],
            ["lessons.content.fish.fourRows beat 3", 8],
        ]);
        expect(drawn.every(({ links }) => links.every(line => line.type === "weak"))).toBe(true);
    });

    const xyWingStep = (name: string): ShowStep => {
        const step = LESSONS.xyWing.steps.find(candidate => showStepName(candidate) === `lessons.content.xyWing.${name}`);
        if (step?.kind !== "show") throw new Error(`No step ${name}`);
        return step;
    };
    const XY_WING_ENDS = [...at(8, 1), ...at(4, 4)];
    const XY_WING_CELLS = [...at(8, 4), ...XY_WING_ENDS];
    const XY_WING_LINES = [dashed(5, [8, 4], [8, 1]), dashed(7, [8, 4], [4, 4])];
    const XY_WING_REMOVED = [{ cell: { row: 3, column: 0 }, digit: 3 }];
    const ROW_FOUR_COLUMN_ONE = [...row(4), ...column(1)];
    const TWO_CANDIDATE_CELLS = [...row(3, [4, 5]), ...row(4, [1, 4]), ...row(5, [2, 5]), ...row(7, [1, 2, 5]), ...row(8, [1, 2, 4])];
    const PIVOT_HOUSES = [...row(8), ...column(4), ...box(8)];
    const OTHER_XY_WING_CELLS = [...at(8, 4), ...at(3, 4), ...at(8, 2)];
    const ROW_THREE_COLUMN_TWO = [...row(3), ...column(2)];

    // The owner's design canvas, XYWing.dc.html version 2 (2026-12-24)
    it.each([
        ["threeCells", 1, [], XY_WING_CELLS, [], [], [], [], XY_WING_CELLS, at(8, 4), "threeCellsBeat1"],
        ["threeCells", 2, [], XY_WING_CELLS, [], [], [], [], at(8, 4), at(8, 4), "threeCellsBeat2"],
        ["threeCells", 3, row(8), XY_WING_CELLS, [], [], [], [5], at(8, 1), at(8, 1), "threeCellsBeat3"],
        ["threeCells", 4, column(4), XY_WING_CELLS, [], [], [], [7], at(4, 4), at(4, 4), "threeCellsBeat4"],
        ["threeCells", 5, [], XY_WING_CELLS, [], [], [], [3], XY_WING_ENDS, at(4, 4), "threeCellsBeat5"],
        ["threeCells", 6, [], XY_WING_CELLS, [], [], XY_WING_LINES, [5, 7], XY_WING_CELLS, at(4, 4), "threeCellsBeat6"],
        ["caseOne", 1, [], row(8, [1, 4]), at(8, 4), [], [], [5], at(8, 4), at(8, 4), "caseOneBeat1"],
        ["caseOne", 2, [], row(8, [1, 4]), row(8, [1, 4]), [], [], [3], at(8, 1), at(8, 1), "caseOneBeat2"],
        ["caseTwo", 1, [], [...at(4, 4), ...at(8, 4)], at(8, 4), [], [], [7], at(8, 4), at(8, 4), "caseTwoBeat1"],
        ["caseTwo", 2, [], [...at(4, 4), ...at(8, 4)], [...at(4, 4), ...at(8, 4)], [], [], [3], at(4, 4), at(4, 4), "caseTwoBeat2"],
        ["remove", 1, [], XY_WING_CELLS, [], [], [], [3], XY_WING_ENDS, at(8, 1), "removeBeat1"],
        ["remove", 2, ROW_FOUR_COLUMN_ONE, XY_WING_CELLS, [], [], [], [3], at(4, 1), at(4, 1), "removeBeat2"],
        ["remove", 3, ROW_FOUR_COLUMN_ONE, XY_WING_CELLS, [], [], [], [3], [...at(4, 1), ...XY_WING_ENDS], at(4, 1), "removeBeat3"],
        ["remove", 4, ROW_FOUR_COLUMN_ONE, XY_WING_CELLS, [], XY_WING_REMOVED, [], [3], at(4, 1), at(4, 1), "removeBeat4"],
        ["remove", 5, ROW_FOUR_COLUMN_ONE, XY_WING_CELLS, [], XY_WING_REMOVED, [], [3], XY_WING_CELLS, at(8, 4), "removeBeat5"],
        ["findIt", 1, [], TWO_CANDIDATE_CELLS, [], [], [], [], [], at(3, 4), "findItBeat1"],
        ["findIt", 2, PIVOT_HOUSES, TWO_CANDIDATE_CELLS, [], [], [], [], at(8, 4), at(8, 4), "findItBeat2"],
        ["findIt", 3, PIVOT_HOUSES, TWO_CANDIDATE_CELLS, [], [], [], [], XY_WING_ENDS, at(8, 1), "findItBeat3"],
        ["nothingToRemove", 1, [], OTHER_XY_WING_CELLS, [], [], [], [5], [...at(3, 4), ...at(8, 4)], at(3, 4), "nothingToRemoveBeat1"],
        ["nothingToRemove", 2, [], OTHER_XY_WING_CELLS, [], [], [], [7], row(8, [2, 4]), at(8, 2), "nothingToRemoveBeat2"],
        ["nothingToRemove", 3, ROW_THREE_COLUMN_TWO, OTHER_XY_WING_CELLS, [], [], [], [3], at(3, 2), at(3, 2), "nothingToRemoveBeat3"],
        ["nothingToRemove", 4, ROW_THREE_COLUMN_TWO, OTHER_XY_WING_CELLS, [], [], [], [3], [...at(3, 2), ...at(8, 4)], at(3, 2), "nothingToRemoveBeat4"],
    ] as const)("should tell, colour, mark and frame XY-Wing's %s beat %i as the canvas has it, the bubble at its cell", (name, beat, range, pattern, lit, removed, lines, stressed, framed, points, textKey) => {
        const step = xyWingStep(name);
        const marks = marksWithBeats(step, beat);

        expect(sorted(marks.range), "range").toEqual(sorted(range));
        expect(sorted(marks.pattern), "pattern").toEqual(sorted(pattern));
        expect(sorted(marks.lit), "lit").toEqual(sorted(lit));
        expect(marks.crossed ?? [], "crossed").toEqual([]);
        expect(marks.eliminated ?? [], "removed").toEqual(removed);
        expect(linkKeys(marks.links), "lines").toEqual([...lines].sort());
        expect(sortedDigits(marks.emphasized ?? []), "stressed").toEqual(stressed);
        expect(sorted(marks.framed), "frame").toEqual(sorted(framed));
        expect(marks.noteDigit, "undimmed digit").toBeUndefined();
        expect(marks.dimOthers, "dimmed").toBe(true);
        expect(boardBeats(step)[beat - 1]?.points, "bubble").toEqual(points[0]);
        // The beats' order, so a word cannot be used before it is explained; the sentences themselves are not pinned
        expect(step.beats?.[beat - 1]?.textKey, "words").toBe(`lessons.content.xyWing.${textKey}`);
    });

    it.each([
        ["threeCells", 6], ["caseOne", 2], ["caseTwo", 2], ["remove", 5], ["findIt", 3], ["nothingToRemove", 4],
    ] as const)("should tell XY-Wing's %s in %i beats", (name, count) => {
        expect(xyWingStep(name).beats).toHaveLength(count);
    });

    it("should name the XY-Wing on remove, the step that removes the candidate", () => {
        expect(xyWingStep("remove").technique).toBe("xyWing");
    });

    // As in X-Wing, the lines come once the shape is seen, all alike, and nowhere else
    it("should draw lines between cells only on XY-Wing's threeCells sixth beat among its explanations, two of them, both dashed", () => {
        const drawn = LESSONS.xyWing.steps.filter(step => step.kind === "show").flatMap((step) => {
            const count = Math.max(step.beats?.length ?? 0, 1);
            return Array.from({ length: count }, (_, index) => ({
                where: `${showStepName(step)} beat ${index + 1}`,
                links: marksWithBeats(step, index + 1).links ?? [],
            }));
        }).filter(({ links }) => links.length > 0);

        expect(drawn.map(({ where, links }) => [where, links.length])).toEqual([["lessons.content.xyWing.threeCells beat 6", 2]]);
        expect(drawn[0].links.every(line => line.type === "weak")).toBe(true);
    });

    // Row 3, columns 4 and 5 and row 4, column 4 make an L of neighbours, and a frame is a box: round them it would take
    // in row 4, column 5, which has more candidates. So the first beat only tints the twelve cells
    it("should frame nothing on XY-Wing's first findIt beat, the bubble pointing into the pattern, then point into the frame", () => {
        const step = xyWingStep("findIt");
        const beats = boardBeats(step);

        expect(beats).toHaveLength(3);
        expect(marksWithBeats(step, 1).framed ?? []).toEqual([]);
        for (const [index, beat] of beats.entries()) {
            const marks = marksWithBeats(step, index + 1);
            expect(index === 0 ? marks.pattern : marks.framed, `beat ${index + 1}`).toContainEqual(beat.points);
            expect(typeof stringAt(en, beat.textKey), `beat ${index + 1} in English`).toBe("string");
            expect(typeof stringAt(zhHant, beat.textKey), `beat ${index + 1} in Chinese`).toBe("string");
        }
    });

    // The bubble points into the frame its beat draws
    it.each(framedSteps)("should frame a place on every beat of %s, the bubble pointing into it", (_, step) => {
        if (step === undefined) throw new Error("No such step");
        const beats = boardBeats(step);
        for (const [index, beat] of beats.entries()) {
            const framed = marksWithBeats(step, index + 1).framed ?? [];
            expect(framed.length, `beat ${index + 1}`).toBeGreaterThan(0);
            expect(framed.some(cell => cell.row === beat.points.row && cell.column === beat.points.column), `beat ${index + 1}`).toBe(true);
        }
    });
});

// The owner's design canvas, NakedSingle.dc.html version 3 (2026-11-19)
describe("Naked Single's practices", () => {
    const practices = LESSONS.nakedSingle.steps.filter(isPractice);
    const follow = practices.find(step => step.stage === "follow");
    const alone = practices.find(step => step.stage === "alone");
    const rowEight = Array.from({ length: BOARD_SIZE }, (_, column) => ({ row: 7, column }));

    it.each([
        ["follow", follow, { row: 2, column: 3 }],
        ["alone", alone, { row: 7, column: 0 }],
    ] as const)("should give the %s practice three hints, the last selecting the answer's cell", (_, step, answer) => {
        expect(step?.hints).toHaveLength(3);
        const last = step?.hints[2];
        expect(last?.selects).toEqual(answer);
        expect(last?.marks?.lit).toEqual([answer]);
    });

    const distinctCells = (cells: readonly CellReference[]): CellReference[] =>
        sortedCells(cells.filter((cell, index) => cells.findIndex(other => other.row === cell.row && other.column === cell.column) === index));
    const housesOf = (row: number, column: number, box: number): CellReference[] =>
        distinctCells([
            ...cellsOfHouse({ house: "row", number: row }),
            ...cellsOfHouse({ house: "column", number: column }),
            ...cellsOfHouse({ house: "box", number: box }),
        ]);

    it.each([
        ["follow", follow, housesOf(3, 4, 2), 0],
        ["alone", alone, housesOf(8, 1, 7), 1],
    ] as const)("should colour the answer's row, column and box in the %s practice's hint", (_, step, houses, hint) => {
        expect(distinctCells(step?.hints[hint]?.marks?.range ?? [])).toEqual(houses);
    });

    it("should light the eight digits other than 8 round row 3, column 4 in the follow practice's second hint", () => {
        if (follow === undefined) throw new Error("No follow practice");
        const second = follow.hints[1]?.marks;
        const grid = boardGrid(follow.board);
        const digits = (second?.targets ?? []).map(cell => grid[cell.row][cell.column]);

        expect(distinctCells(second?.range ?? [])).toEqual(housesOf(3, 4, 2));
        expect(sortedDigits(digits)).toEqual([1, 2, 3, 4, 5, 6, 7, 9]);
    });

    // The cell is worked out from the digits round it, so nothing invites a tap before that
    it("should frame row 3, column 4 when following, without showing where to tap", () => {
        expect(follow?.marks.framed).toEqual([{ row: 2, column: 3 }]);
        expect(follow?.marks.tapHere).toBeUndefined();
    });

    it("should frame row 8, the row the prompt names, on their own", () => {
        expect(alone?.marks.framed).toEqual(rowEight);
    });
});

// The owner's design canvas, Pointing.dc.html version 1 (2026-12-04): each practice frames what its prompt names, and
// where to tap is found by reasoning first, so nothing invites a tap
describe("Pointing's practices", () => {
    const practices = LESSONS.pointing.steps.filter(isPractice);

    it.each([
        ["follow", "pick", { house: "box", number: 9 }],
        ["follow", "remove", { house: "column", number: 9 }],
        ["alone", "pick", { house: "box", number: 8 }],
        ["alone", "remove", { house: "column", number: 4 }],
    ] as const)("should frame the house the %s %s practice names, without showing where to tap", (stage, kind, house) => {
        const step = practices.find(candidate => candidate.stage === stage && candidate.kind === kind);

        expect(sortedCells(step?.marks.framed ?? [])).toEqual(sortedCells(cellsOfHouse(house)));
        expect(step?.marks.tapHere).toBeUndefined();
    });

    // Its two cells are what the player is asked to find, so no mark gives them away
    it("should mark neither cell the first practice asks for", () => {
        const pick = practices.find(step => step.stage === "follow" && step.kind === "pick");

        expect(pick?.marks.pattern ?? []).toEqual([]);
        expect(pick?.marks.targets ?? []).toEqual([]);
        expect(pick?.marks.lit ?? []).toEqual([]);
    });

    it("should have 8 steps in the order the owner laid out, opening on its example", () => {
        const outline = LESSONS.pointing.steps.map(step => (step.kind === "show"
            ? showStepName(step)?.replace("lessons.content.pointing.", "")
            : step.kind === "done" ? "done" : `${step.kind} ${step.stage}`));

        expect(outline).toEqual([
            "lookAtBox", "lineTaken", "notOneLine",
            "pick follow", "remove follow", "pick alone", "remove alone", "done",
        ]);
    });
});

// The owner's design canvas, Claiming.dc.html version 1 (2026-12-04): each practice frames what its prompt names, and
// where to tap is found by reasoning first, so nothing invites a tap
describe("Claiming's practices", () => {
    const practices = LESSONS.claiming.steps.filter(isPractice);

    it.each([
        ["follow", "pick", { house: "row", number: 7 }],
        ["follow", "remove", { house: "box", number: 9 }],
        ["alone", "pick", { house: "column", number: 9 }],
        ["alone", "remove", { house: "box", number: 6 }],
    ] as const)("should frame the house the %s %s practice names, without showing where to tap", (stage, kind, house) => {
        const step = practices.find(candidate => candidate.stage === stage && candidate.kind === kind);

        expect(sortedCells(step?.marks.framed ?? [])).toEqual(sortedCells(cellsOfHouse(house)));
        expect(step?.marks.tapHere).toBeUndefined();
    });

    // Its two cells are what the player is asked to find, so no mark gives them away
    it("should mark neither cell the first practice asks for", () => {
        const pick = practices.find(step => step.stage === "follow" && step.kind === "pick");

        expect(pick).toBeDefined();
        expect(pick?.marks.pattern ?? []).toEqual([]);
        expect(pick?.marks.targets ?? []).toEqual([]);
        expect(pick?.marks.lit ?? []).toEqual([]);
    });

    it("should have 8 steps in the order the owner laid out", () => {
        const outline = LESSONS.claiming.steps.map(step => (step.kind === "show"
            ? showStepName(step)?.replace("lessons.content.claiming.", "")
            : step.kind === "done" ? "done" : `${step.kind} ${step.stage}`));

        expect(outline).toEqual([
            "lookAtLine", "boxTaken", "notOneBox",
            "pick follow", "remove follow", "pick alone", "remove alone", "done",
        ]);
    });
});

// The owner's design canvas, NakedPair.dc.html version 2 (2026-12-22): each practice frames what its prompt names, and
// where to tap is found by reasoning first, so nothing invites a tap
describe("Naked Pair's practices", () => {
    const practices = LESSONS.nakedPair.steps.filter(isPractice);

    it.each([
        ["follow", "pick", { house: "column", number: 8 }],
        ["follow", "remove", { house: "column", number: 8 }],
        ["alone", "pick", { house: "box", number: 2 }],
        ["alone", "remove", { house: "box", number: 2 }],
    ] as const)("should frame the house the %s %s practice names, without showing where to tap", (stage, kind, house) => {
        const step = practices.find(candidate => candidate.stage === stage && candidate.kind === kind);

        expect(step).toBeDefined();
        expect(sortedCells(step?.marks.framed ?? [])).toEqual(sortedCells(cellsOfHouse(house)));
        expect(step?.marks.tapHere).toBeUndefined();
    });

    // Its two cells are what the player is asked to find, so no mark gives them away
    it("should mark neither cell the first practice asks for", () => {
        const pick = practices.find(step => step.stage === "follow" && step.kind === "pick");

        expect(pick).toBeDefined();
        expect(pick?.marks.pattern ?? []).toEqual([]);
        expect(pick?.marks.targets ?? []).toEqual([]);
        expect(pick?.marks.lit ?? []).toEqual([]);
    });

    it("should have 9 steps in the order the owner laid out", () => {
        const outline = LESSONS.nakedPair.steps.map(step => (step.kind === "show"
            ? showStepName(step)?.replace("lessons.content.nakedPair.", "")
            : step.kind === "done" ? "done" : `${step.kind} ${step.stage}`));

        expect(outline).toEqual([
            "lookAtRow", "taken", "notSame", "anyHouse",
            "pick follow", "remove follow", "pick alone", "remove alone", "done",
        ]);
    });
});

// The owner's design canvas, HiddenPair.dc.html version 2 (2026-12-23): the practices that find the pair frame the house
// their prompt names, and those that remove from it frame what the bubble must not cover; nothing invites a tap
describe("Hidden Pair's practices", () => {
    const practices = LESSONS.hiddenPair.steps.filter(isPractice);
    const pairCells = [{ row: 1, column: 6 }, { row: 6, column: 6 }];

    it.each([
        ["follow", "pick", cellsOfHouse({ house: "column", number: 7 })],
        ["follow", "remove", pairCells],
        ["alone", "pick", cellsOfHouse({ house: "box", number: 3 })],
        ["alone", "remove", cellsOfHouse({ house: "box", number: 3 })],
    ] as const)("should frame what the %s %s practice is about, without showing where to tap", (stage, kind, framed) => {
        const step = practices.find(candidate => candidate.stage === stage && candidate.kind === kind);

        expect(step).toBeDefined();
        expect(sortedCells(step?.marks.framed ?? [])).toEqual(sortedCells(framed));
        expect(step?.marks.tapHere).toBeUndefined();
    });

    // Their two cells are what the player is asked to find, so no mark gives them away
    it.each(["follow", "alone"] as const)("should mark neither cell the %s practice asks for", (stage) => {
        const pick = practices.find(step => step.stage === stage && step.kind === "pick");

        expect(pick).toBeDefined();
        expect(pick?.marks.pattern ?? []).toEqual([]);
        expect(pick?.marks.targets ?? []).toEqual([]);
        expect(pick?.marks.lit ?? []).toEqual([]);
    });

    it("should have 8 steps in the order the owner laid out", () => {
        const outline = LESSONS.hiddenPair.steps.map(step => (step.kind === "show"
            ? showStepName(step)?.replace("lessons.content.hiddenPair.", "")
            : step.kind === "done" ? "done" : `${step.kind} ${step.stage}`));

        expect(outline).toEqual([
            "lookAtDigit", "taken", "notSame",
            "pick follow", "remove follow", "pick alone", "remove alone", "done",
        ]);
    });
});

// The owner's design canvas, NakedSubset.dc.html version 2 (2026-12-23): each practice frames the whole house its prompt
// names, as the cell to remove from lies outside the triple; where to tap is found by reasoning first, so nothing invites a tap
describe("Naked Subset's practices", () => {
    const practices = LESSONS.nakedSubset.steps.filter(isPractice);

    it.each([
        ["follow", "pick", { house: "column", number: 1 }],
        ["follow", "remove", { house: "column", number: 1 }],
        ["alone", "pick", { house: "box", number: 9 }],
        ["alone", "remove", { house: "box", number: 9 }],
    ] as const)("should frame the house the %s %s practice names, without showing where to tap", (stage, kind, house) => {
        const step = practices.find(candidate => candidate.stage === stage && candidate.kind === kind);

        expect(step).toBeDefined();
        expect(sortedCells(step?.marks.framed ?? [])).toEqual(sortedCells(cellsOfHouse(house)));
        expect(step?.marks.tapHere).toBeUndefined();
    });

    // Their three cells are what the player is asked to find, so no mark gives them away
    it.each(["follow", "alone"] as const)("should mark none of the cells the %s practice asks for", (stage) => {
        const pick = practices.find(step => step.stage === stage && step.kind === "pick");

        expect(pick).toBeDefined();
        expect(pick?.marks.pattern ?? []).toEqual([]);
        expect(pick?.marks.targets ?? []).toEqual([]);
        expect(pick?.marks.lit ?? []).toEqual([]);
    });

    it("should have 9 steps in the order the owner laid out", () => {
        const outline = LESSONS.nakedSubset.steps.map(step => (step.kind === "show"
            ? showStepName(step)?.replace("lessons.content.nakedSubset.", "")
            : step.kind === "done" ? "done" : `${step.kind} ${step.stage}`));

        expect(outline).toEqual([
            "threeCells", "taken", "notThree", "quad",
            "pick follow", "remove follow", "pick alone", "remove alone", "done",
        ]);
    });
});

// The owner's design canvas, HiddenSubset.dc.html version 2 (2026-12-23): the practices that find the triple frame the
// house their prompt names, and the ones that remove from it frame only its three cells, which hold every candidate to remove;
// where to tap is found by reasoning first, so nothing invites a tap
describe("Hidden Subset's practices", () => {
    const practices = LESSONS.hiddenSubset.steps.filter(isPractice);
    const followTriple = [{ row: 3, column: 7 }, { row: 3, column: 8 }, { row: 5, column: 7 }];
    const aloneTriple = [{ row: 0, column: 7 }, { row: 1, column: 7 }, { row: 8, column: 7 }];

    it.each([
        ["follow", "pick", cellsOfHouse({ house: "box", number: 6 })],
        ["follow", "remove", followTriple],
        ["alone", "pick", cellsOfHouse({ house: "column", number: 8 })],
        ["alone", "remove", aloneTriple],
    ] as const)("should frame what the %s %s practice is about, without showing where to tap", (stage, kind, framed) => {
        const step = practices.find(candidate => candidate.stage === stage && candidate.kind === kind);

        expect(step).toBeDefined();
        expect(sortedCells(step?.marks.framed ?? [])).toEqual(sortedCells(framed));
        expect(step?.marks.tapHere).toBeUndefined();
    });

    // Their three cells are what the player is asked to find, so no mark gives them away
    it.each(["follow", "alone"] as const)("should mark none of the cells the %s practice asks for", (stage) => {
        const pick = practices.find(step => step.stage === stage && step.kind === "pick");

        expect(pick).toBeDefined();
        expect(pick?.marks.pattern ?? []).toEqual([]);
        expect(pick?.marks.targets ?? []).toEqual([]);
        expect(pick?.marks.lit ?? []).toEqual([]);
    });

    it("should have 11 steps in the order the owner laid out", () => {
        const outline = LESSONS.hiddenSubset.steps.map(step => (step.kind === "show"
            ? showStepName(step)?.replace("lessons.content.hiddenSubset.", "")
            : step.kind === "done" ? "done" : `${step.kind} ${step.stage}`));

        expect(outline).toEqual([
            "lookAtDigit", "taken", "complement", "newBoard", "notThree", "quad",
            "pick follow", "remove follow", "pick alone", "remove alone", "done",
        ]);
    });
});

// The owner's design canvas, XWing.dc.html version 2 (2026-12-23): each practice frames the rows or columns its prompt
// names, and the one on their own that names no columns frames nothing; no lines give the shape away, and where to tap is
// found by reasoning first, so nothing invites a tap
describe("X-Wing's practices", () => {
    const practices = LESSONS.xWing.steps.filter(isPractice);
    const lines = (...houses: NamedHouse[]) => houses.flatMap(cellsOfHouse);

    it.each([
        ["follow", "pick", lines({ house: "row", number: 3 }, { house: "row", number: 6 })],
        ["follow", "remove", lines({ house: "column", number: 2 }, { house: "column", number: 7 })],
        ["alone", "pick", []],
        ["alone", "remove", lines({ house: "row", number: 5 }, { house: "row", number: 7 })],
    ] as const)("should frame what the %s %s practice names, with no lines and without showing where to tap", (stage, kind, framed) => {
        const step = practices.find(candidate => candidate.stage === stage && candidate.kind === kind);

        expect(step).toBeDefined();
        expect(sortedCells(step?.marks.framed ?? [])).toEqual(sortedCells(framed));
        expect(step?.marks.tapHere).toBeUndefined();
        expect(step?.marks.links ?? []).toEqual([]);
    });

    // The four corners are what the player is asked to find, so no mark gives them away
    it.each(["follow", "alone"] as const)("should mark none of the corners the %s practice asks for", (stage) => {
        const pick = practices.find(step => step.stage === stage && step.kind === "pick");

        expect(pick).toBeDefined();
        expect(pick?.marks.pattern ?? []).toEqual([]);
        expect(pick?.marks.targets ?? []).toEqual([]);
        expect(pick?.marks.lit ?? []).toEqual([]);
    });

    it("should have 11 steps in the order the owner laid out", () => {
        const outline = LESSONS.xWing.steps.map(step => (step.kind === "show"
            ? showStepName(step)?.replace("lessons.content.xWing.", "")
            : step.kind === "done" ? "done" : `${step.kind} ${step.stage}`));

        expect(outline).toEqual([
            "twoRows", "caseOne", "caseTwo", "remove", "findIt", "columns",
            "pick follow", "remove follow", "pick alone", "remove alone", "done",
        ]);
    });
});

// The owner's design canvas, Fish.dc.html version 2 (2026-12-23), with the prompt of the pick on their own reworded: each
// practice frames the lines its prompt names, and the pick on their own, which names none, frames nothing
describe("Swordfish and Jellyfish's practices", () => {
    const practices = LESSONS.fish.steps.filter(isPractice);
    const lines = (house: "row" | "column", ...numbers: number[]) => numbers.flatMap(number => cellsOfHouse({ house, number }));
    const practiceOf = (stage: "follow" | "alone", kind: "pick" | "remove") => {
        const step = practices.find(candidate => candidate.stage === stage && candidate.kind === kind);
        if (step === undefined) throw new Error(`No ${kind} practice in ${stage}`);
        return step;
    };

    it.each([
        ["follow", "pick", lines("row", 3, 6, 9)],
        ["follow", "remove", lines("column", 2, 3, 6)],
        ["alone", "pick", []],
        ["alone", "remove", lines("row", 4, 6, 9)],
    ] as const)("should frame what the %s %s practice names, with no lines and without showing where to tap", (stage, kind, framed) => {
        const { marks } = practiceOf(stage, kind);

        expect(sortedCells(marks.framed ?? [])).toEqual(sortedCells(framed));
        expect(marks.tapHere).toBeUndefined();
        expect(marks.links ?? []).toEqual([]);
    });

    // The six cells are what the player is asked to find, so no mark gives them away
    it.each(["follow", "alone"] as const)("should mark none of the six cells the %s practice asks for", (stage) => {
        const { marks } = practiceOf(stage, "pick");

        expect(marks.pattern ?? []).toEqual([]);
        expect(marks.targets ?? []).toEqual([]);
        expect(marks.lit ?? []).toEqual([]);
    });

    // Found from columns, so the hints name the columns before the rows; the removal's last hint gives the answer
    it("should name the columns before the rows in the hints on their own, the answer last", () => {
        const hintsOf = (kind: "pick" | "remove") => practiceOf("alone", kind).hints.map(hint => hint.textKey.replace("lessons.content.fish.", ""));

        expect(hintsOf("pick")).toEqual(["aloneHintColumns", "aloneHintRows"]);
        expect(hintsOf("remove")).toEqual(["aloneHintRows", "aloneHintAnswer"]);
    });

    // The places of the practice's digit on the board on their own, read from its candidates; a line without any holds it already
    const placesOnTheirOwn = () => {
        const { board, marks } = practiceOf("alone", "pick");
        const state = boardState(board);
        const everyCell = Array.from({ length: BOARD_SIZE * BOARD_SIZE }, (_, index) => ({ row: Math.floor(index / BOARD_SIZE), column: index % BOARD_SIZE }));
        const places = everyCell.filter(cell => marks.noteDigit !== undefined && state.candidatesOf(cell.row, cell.column).includes(marks.noteDigit));
        const lineNumbers = Array.from({ length: BOARD_SIZE }, (_, index) => index + 1);
        const openRows = lineNumbers.filter(number => places.some(cell => cell.row === number - 1));
        const openColumns = lineNumbers.filter(number => places.some(cell => cell.column === number - 1));
        const columnsOfRows = (rows: readonly number[]) => new Set(places.filter(cell => rows.includes(cell.row + 1)).map(cell => cell.column)).size;
        const rowsOfColumns = (columns: readonly number[]) => new Set(places.filter(cell => columns.includes(cell.column + 1)).map(cell => cell.row)).size;
        return { places, openRows, openColumns, columnsOfRows, rowsOfColumns };
    };
    const threesOf = (numbers: readonly number[]) => numbers.flatMap((first, firstIndex) => numbers.slice(firstIndex + 1)
        .flatMap((second, secondIndex) => numbers.slice(firstIndex + secondIndex + 2).map(third => [first, second, third])));

    it("should ask on their own for every place of 2 in columns 1, 4 and 9, on three rows together", () => {
        const step = practiceOf("alone", "pick");
        const { places, rowsOfColumns } = placesOnTheirOwn();

        expect(step.marks.noteDigit).toBe(2);
        expect(rowsOfColumns([1, 4, 9])).toBe(3);
        expect(step.kind === "pick" && sortedCells(step.targets)).toEqual(sortedCells(places.filter(cell => [1, 4, 9].includes(cell.column + 1))));
    });

    // A player who looks from rows must not find a true Swordfish and be told it is wrong, so columns 1, 4 and 9 are the only one
    it("should hold one Swordfish of 2 on the board on their own, columns 1, 4 and 9, and none from rows", () => {
        const { openRows, openColumns, columnsOfRows, rowsOfColumns } = placesOnTheirOwn();

        expect(openRows.length).toBeGreaterThan(3);
        expect(threesOf(openRows).filter(rows => columnsOfRows(rows) <= 3)).toEqual([]);
        expect(threesOf(openColumns).filter(columns => rowsOfColumns(columns) <= 3)).toEqual([[1, 4, 9]]);
    });

    it("should have 13 steps in the order the owner laid out", () => {
        const outline = LESSONS.fish.steps.map(step => (step.kind === "show"
            ? showStepName(step)?.replace("lessons.content.fish.", "")
            : step.kind === "done" ? "done" : `${step.kind} ${step.stage}`));

        expect(outline).toEqual([
            "threeRows", "caseOne", "caseTwo", "remove", "findIt", "columns", "fourRows", "jellyfishRemove",
            "pick follow", "remove follow", "pick alone", "remove alone", "done",
        ]);
    });
});

// The owner's design canvas, XYWing.dc.html version 2 (2026-12-24): the pick with the lesson frames the pivot its prompt
// names, the removals frame both ends, and the pick on their own, which names no place, frames nothing
describe("XY-Wing's practices", () => {
    const practices = LESSONS.xyWing.steps.filter(isPractice);
    const practiceOf = (stage: "follow" | "alone", kind: "pick" | "remove") => {
        const step = practices.find(candidate => candidate.stage === stage && candidate.kind === kind);
        if (step === undefined) throw new Error(`No ${kind} practice in ${stage}`);
        return step;
    };
    // A cell counted from 1, as the spec names it
    const cellAt = (row: number, column: number): CellReference => ({ row: row - 1, column: column - 1 });
    const isSameCell = (first: CellReference, second: CellReference) => first.row === second.row && first.column === second.column;

    it.each([
        ["follow", "pick", [cellAt(4, 2)]],
        ["follow", "remove", [cellAt(4, 9), cellAt(6, 3)]],
        ["alone", "pick", []],
        ["alone", "remove", [cellAt(4, 3), cellAt(8, 2)]],
    ] as const)("should frame the cells the %s %s practice starts from, with no lines, even in a hint, and without showing where to tap", (stage, kind, framed) => {
        const { marks, hints } = practiceOf(stage, kind);

        expect(sortedCells(marks.framed ?? [])).toEqual(sortedCells(framed));
        expect(marks.tapHere).toBeUndefined();
        expect(marks.links ?? []).toEqual([]);
        expect(hints.flatMap(hint => hint.marks?.links ?? [])).toEqual([]);
    });

    // Row 4 and box 4 overlap, so they are coloured rather than framed
    it("should colour row 4 and box 4 on the pick with the lesson, which its prompt names", () => {
        const inEither = [...cellsOfHouse({ house: "row", number: 4 }), ...cellsOfHouse({ house: "box", number: 4 })];
        const coloured = practiceOf("follow", "pick").marks.range ?? [];

        expect(coloured.length).toBeGreaterThan(0);
        expect(coloured.every(cell => inEither.some(other => isSameCell(cell, other)))).toBe(true);
        expect(inEither.every(cell => coloured.some(other => isSameCell(cell, other)))).toBe(true);
    });

    // The houses of the two ends cross at the answer, so only a hint colours them
    it.each(["follow", "alone"] as const)("should colour no house on the %s removal until its first hint does", (stage) => {
        const { marks, hints } = practiceOf(stage, "remove");

        expect(marks.range ?? []).toEqual([]);
        expect(hints).toHaveLength(2);
        expect(hints[0].marks?.range?.length ?? 0).toBeGreaterThan(0);
        expect(hints[0].marks?.lit ?? []).toEqual([]);
    });

    // The pick would give its answer away; the removal is about three cells already found
    it("should mark none of the wing's cells on the pick with the lesson, and all three on its removal", () => {
        expect(practiceOf("follow", "pick").marks.pattern ?? []).toEqual([]);
        expect(sortedCells(practiceOf("follow", "remove").marks.pattern ?? []))
            .toEqual(sortedCells([cellAt(4, 2), cellAt(4, 9), cellAt(6, 3)]));
    });

    it("should mark none of the three cells the pick on their own asks for, and name the pivot before the ends in its hints", () => {
        const { marks, hints } = practiceOf("alone", "pick");

        expect(marks.pattern ?? []).toEqual([]);
        expect(marks.targets ?? []).toEqual([]);
        expect(marks.lit ?? []).toEqual([]);
        expect(marks.range ?? []).toEqual([]);
        expect(hints.map(hint => hint.textKey)).toEqual(["lessons.content.xyWing.aloneHintPivot", "lessons.content.xyWing.aloneHintEnds"]);
    });

    // A player who finds another true XY-Wing, even one that removes nothing, must not be told it is wrong
    it("should hold one XY-Wing on the board on their own, the three cells to tap", () => {
        const step = practiceOf("alone", "pick");
        const state = boardState(step.board);
        const pairs = Array.from({ length: BOARD_SIZE * BOARD_SIZE }, (_, index) => ({ row: Math.floor(index / BOARD_SIZE), column: index % BOARD_SIZE }))
            .map(cell => ({ cell, digits: state.candidatesOf(cell.row, cell.column) }))
            .filter(({ digits }) => digits.length === 2);
        const found = pairs.flatMap((pivot) => {
            const [firstDigit, secondDigit] = pivot.digits;
            // An end shares just the one digit with the pivot, and keeps the other for the two ends to share
            const endsOn = (shared: number, notShared: number) => pairs
                .filter(({ cell, digits }) => arePeers(cell, pivot.cell) && digits.includes(shared) && !digits.includes(notShared))
                .map(({ cell, digits }) => ({ cell, other: digits.find(digit => digit !== shared) }));
            return endsOn(firstDigit, secondDigit).flatMap(first => endsOn(secondDigit, firstDigit)
                .filter(second => second.other === first.other)
                .map(second => ({ pivot: pivot.cell, ends: sortedCells([first.cell, second.cell]), shared: first.other })));
        });
        const [pivot, ...ends] = step.kind === "pick" ? step.targets : [];

        expect(found).toEqual([{ pivot, ends: sortedCells(ends), shared: step.marks.emphasized?.[0] }]);
    });

    it("should have 11 steps in the order the owner laid out", () => {
        const outline = LESSONS.xyWing.steps.map(step => (step.kind === "show"
            ? showStepName(step)?.replace("lessons.content.xyWing.", "")
            : step.kind === "done" ? "done" : `${step.kind} ${step.stage}`));

        expect(outline).toEqual([
            "threeCells", "caseOne", "caseTwo", "remove", "findIt", "nothingToRemove",
            "pick follow", "remove follow", "pick alone", "remove alone", "done",
        ]);
    });
});

describe("the Filling in lesson's practices", () => {
    const practices = LESSONS.fillingIn.steps.filter(isPractice);

    it("should all offer no hint, as their prompts already name what to press", () => {
        expect(practices).toHaveLength(4);
        practices.forEach(step => { expect(step.noHint, step.promptKey).toBe(true); });
    });

    it("should fail the check when a practice that offers no hint carries hints", () => {
        const [fill] = practices;

        expect(verifyLessonStep({ ...fill, hints: [{ textKey: "lessons.common.nudge" }] })).not.toEqual([]);
    });
});

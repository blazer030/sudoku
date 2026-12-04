import { at, beat, boxOf, cells, columnOf, key, rowOf } from "@/domain/lessons/content/helpers";
import type { Lesson, LessonBoard } from "@/domain/lessons/Lesson";

/*
 . . .  2 6 .  7 . 1
 6 8 .  . 7 .  . 9 .
 1 9 .  . . 4  5 . .
 8 2 .  1 . .  . 4 .
 . . 4  6 . 2  9 . .
 . 5 .  . . 3  . 2 8
 . . 9  3 . .  . 7 4
 . 4 .  . 5 .  . 3 6
 7 . 3  . 1 8  . . .
*/
const EASY_BOARD: LessonBoard = {
    values: "000260701680070090190004500820100040004602900050003028009300074040050036703018000",
    showsCandidates: false,
};

// The same board with 2 and 7 written as notes in row 3, column 3, whatever order the notes practice wrote them in
const NOTED_BOARD: LessonBoard = { ...EASY_BOARD, notes: [{ cell: at(3, 3), digits: [2, 7] }] };

// The same board once Undo has taken the 7 away
const UNDONE_BOARD: LessonBoard = { ...EASY_BOARD, notes: [{ cell: at(3, 3), digits: [2] }] };

// Every 7 the board starts with
const SEVENS_ON_THE_BOARD = cells([1, 7], [2, 5], [7, 8], [9, 1]);

// The same puzzle's answer, three cells short
const RULES_BOARD: LessonBoard = {
    values: "035269781682571493197834562826195347374602915951743628519326874248957136763418250",
    showsCandidates: false,
};

export const RULES: Lesson = {
    id: "rules",
    steps: [
        { kind: "show", stage: "explain", board: RULES_BOARD, marks: { range: rowOf(5), dimOthers: true }, textKey: key("rules", "row") },
        { kind: "show", stage: "explain", board: RULES_BOARD, marks: { range: columnOf(5), dimOthers: true }, textKey: key("rules", "column") },
        { kind: "show", stage: "explain", board: RULES_BOARD, marks: { range: boxOf(5), dimOthers: true }, textKey: key("rules", "box") },
        {
            kind: "fill",
            stage: "follow",
            board: RULES_BOARD,
            marks: {},
            rule: "nakedSingle",
            required: 3,
            promptKey: key("rules", "fillPrompt"),
            successKey: key("rules", "fillSuccess"),
            hints: [],
        },
        { kind: "done", stage: "done", board: RULES_BOARD, marks: {}, takeawayKey: key("rules", "takeaway") },
    ],
};

export const FILLING_IN: Lesson = {
    id: "fillingIn",
    steps: [
        { kind: "show", stage: "explain", board: EASY_BOARD, marks: { targets: [at(3, 4)], framed: [at(3, 4)] }, textKey: key("fillingIn", "fill") },
        {
            kind: "fill",
            stage: "follow",
            board: EASY_BOARD,
            marks: { range: [at(3, 4)], framed: [at(3, 4)], tapHere: [at(3, 4)] },
            rule: "answer",
            required: 1,
            area: [at(3, 4)],
            areaKey: key("fillingIn", "fillArea"),
            promptKey: key("fillingIn", "fillPrompt"),
            successKey: key("fillingIn", "fillSuccess"),
            hints: [{ textKey: key("fillingIn", "fillHint"), marks: { lit: [at(3, 4)] }, selects: at(3, 4) }],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: { targets: SEVENS_ON_THE_BOARD, framed: SEVENS_ON_THE_BOARD },
            textKey: key("fillingIn", "tapToLight"),
        },
        {
            kind: "light",
            stage: "follow",
            board: EASY_BOARD,
            marks: { tapHere: [at(7, 4)] },
            digit: 3,
            answer: at(7, 4),
            wrongKey: key("fillingIn", "lightWrong"),
            promptKey: key("fillingIn", "lightPrompt"),
            successKey: key("fillingIn", "lightSuccess"),
            hints: [],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: {},
            controls: true,
            // The cell first, then the Notes control under the board, with nothing left on the board
            beats: [
                beat(key("fillingIn", "notesBeat1"), [3, 3], { targets: [at(3, 3)], framed: [at(3, 3)] }),
                { textKey: key("fillingIn", "notesBeat2"), control: "notes" },
            ],
        },
        {
            kind: "note",
            stage: "follow",
            board: EASY_BOARD,
            marks: { range: [at(3, 3)], framed: [at(3, 3)], tapHere: [at(3, 3)] },
            controls: true,
            cell: at(3, 3),
            digits: [2, 7],
            promptKey: key("fillingIn", "notePrompt"),
            successKey: key("fillingIn", "noteSuccess"),
            hints: [
                { textKey: key("fillingIn", "noteHintToggle") },
                { textKey: key("fillingIn", "noteHintCell"), marks: { lit: [at(3, 3)] } },
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: NOTED_BOARD,
            marks: {},
            controls: true,
            beats: [{ textKey: key("fillingIn", "undoBeat1"), control: "undo" }],
        },
        {
            kind: "undo",
            stage: "follow",
            board: NOTED_BOARD,
            marks: {},
            controls: true,
            cell: at(3, 3),
            promptKey: key("fillingIn", "undoPrompt"),
            successKey: key("fillingIn", "undoSuccess"),
            hints: [{ textKey: key("fillingIn", "undoHint") }],
        },
        {
            kind: "show",
            stage: "explain",
            board: UNDONE_BOARD,
            marks: {},
            controls: true,
            hintMenu: true,
            beats: [{ textKey: key("fillingIn", "hintBeat1"), control: "hint" }],
        },
        // Told on the Settings screen's input group, in the board's place: the notes a game can write by itself
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: {},
            settings: "input",
            beats: [
                { textKey: key("fillingIn", "autoNotesBeat1"), framed: ["autoNotesAtStart"] },
                { textKey: key("fillingIn", "autoNotesBeat2"), framed: ["autoRemoveNotes"] },
                { textKey: key("fillingIn", "autoNotesBeat3"), framed: ["autoNotesAtStart", "autoRemoveNotes"] },
            ],
        },
        { kind: "done", stage: "done", board: EASY_BOARD, marks: {}, controls: true, takeawayKey: key("fillingIn", "takeaway") },
    ],
};

const SEVENS_OF_BOX_ONE = { keepDigit: 7, dimOthers: true };
const BOX_ONE_ROW_ONE = cells([1, 1], [1, 2], [1, 3]);
const BOX_ONE_CROSSED = cells([1, 1], [1, 2], [1, 3], [2, 3]);

// Row 9's 6: column 4 and box 9 leave it row 9, column 2
const SIXES_OF_ROW_NINE = { keepDigit: 6, dimOthers: true };
const ROW_NINE_IN_BOX_NINE = cells([9, 7], [9, 8], [9, 9]);

// A 7 fits row 8, column 4 (its answer is 9); it leaves row 6's 7 row 6, column 3, which takes box 1's only place
const SUPPOSED_SEVEN = { cell: at(8, 4), digit: 7 };
const FOLLOWING_SEVEN = { cell: at(6, 3), digit: 7 };
const SEVENS = { keepDigit: 7, dimOthers: true };

// Each beat frames the place it is about: the house itself when it asks to look at one, or else the cell in it
// that the sentence names, the house only coloured. Laid out step by step, beat by beat, on the owner's design
// canvas (「課程逐步分解」, 2026-11-15).
export const HIDDEN_SINGLE: Lesson = {
    id: "hiddenSingle",
    steps: [
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: { ...SEVENS_OF_BOX_ONE, range: boxOf(1) },
            beats: [beat(key("hiddenSingle", "lookAtBoxBeat1"), [3, 2], { framed: boxOf(1) })],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: { ...SEVENS_OF_BOX_ONE, range: rowOf(1) },
            beats: [
                beat(key("hiddenSingle", "firstRowBeat1"), [1, 7], { targets: [at(1, 7)], framed: [at(1, 7)] }),
                beat(key("hiddenSingle", "firstRowBeat2"), [1, 2], { crossed: BOX_ONE_ROW_ONE, framed: BOX_ONE_ROW_ONE }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: { ...SEVENS_OF_BOX_ONE, range: rowOf(2), crossed: BOX_ONE_ROW_ONE },
            beats: [
                beat(key("hiddenSingle", "secondRowBeat1"), [2, 5], { targets: [at(2, 5)], framed: [at(2, 5)] }),
                beat(key("hiddenSingle", "secondRowBeat2"), [2, 3], { crossed: [at(2, 3)], framed: [at(2, 3)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: { ...SEVENS_OF_BOX_ONE, range: boxOf(1), crossed: BOX_ONE_CROSSED },
            beats: [
                beat(key("hiddenSingle", "onlyCellBeat1"), [3, 3], { answers: [{ cell: at(3, 3), digit: 7 }], framed: [at(3, 3)] }),
                beat(key("hiddenSingle", "onlyCellBeat2"), [3, 3], {}),
                beat(key("hiddenSingle", "onlyCellBeat3"), [3, 3], {}),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: { ...SIXES_OF_ROW_NINE, range: rowOf(9) },
            beats: [beat(key("hiddenSingle", "lookAtRowBeat1"), [9, 5], { framed: rowOf(9) })],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: { ...SIXES_OF_ROW_NINE, range: columnOf(4) },
            beats: [
                beat(key("hiddenSingle", "rowColumnBeat1"), [5, 4], { targets: [at(5, 4)], framed: [at(5, 4)] }),
                beat(key("hiddenSingle", "rowColumnBeat2"), [9, 4], { crossed: [at(9, 4)], framed: [at(9, 4)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: { ...SIXES_OF_ROW_NINE, range: boxOf(9), crossed: [at(9, 4)] },
            beats: [
                beat(key("hiddenSingle", "rowBoxBeat1"), [8, 9], { targets: [at(8, 9)], framed: [at(8, 9)] }),
                beat(key("hiddenSingle", "rowBoxBeat2"), [9, 8], { crossed: ROW_NINE_IN_BOX_NINE, framed: ROW_NINE_IN_BOX_NINE }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: { ...SIXES_OF_ROW_NINE, range: rowOf(9), crossed: [at(9, 4), ...ROW_NINE_IN_BOX_NINE] },
            beats: [beat(key("hiddenSingle", "rowOnlyBeat1"), [9, 2], { answers: [{ cell: at(9, 2), digit: 6 }], framed: [at(9, 2)] })],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: SEVENS,
            beats: [
                {
                    ...beat(key("hiddenSingle", "supposeFitsBeat1"), [8, 4], { supposed: [SUPPOSED_SEVEN], framed: [SUPPOSED_SEVEN.cell] }),
                    range: [...rowOf(8), ...columnOf(4), ...boxOf(8)],
                },
                { ...beat(key("hiddenSingle", "supposeFitsBeat2"), [8, 4], {}), range: [] },
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: { ...SEVENS, crossed: cells([6, 1], [6, 5], [6, 7]), supposed: [SUPPOSED_SEVEN] },
            beats: [
                { ...beat(key("hiddenSingle", "supposeFollowsBeat1"), [6, 4], { crossed: [at(6, 4)], framed: [at(6, 4)] }), range: columnOf(4) },
                { ...beat(key("hiddenSingle", "supposeFollowsBeat2"), [6, 3], { supposed: [FOLLOWING_SEVEN], framed: [FOLLOWING_SEVEN.cell] }), range: rowOf(6) },
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: { ...SEVENS, crossed: BOX_ONE_CROSSED, supposed: [SUPPOSED_SEVEN, FOLLOWING_SEVEN] },
            contradiction: { digit: 7, range: boxOf(1) },
            beats: [
                { ...beat(key("hiddenSingle", "supposeFailsBeat1"), [3, 3], { crossed: [at(3, 3)], framed: [at(3, 3)] }), range: columnOf(3) },
                { ...beat(key("hiddenSingle", "supposeFailsBeat2"), [8, 4], { refuted: [SUPPOSED_SEVEN.cell], framed: [SUPPOSED_SEVEN.cell] }), range: boxOf(1) },
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: { ...SEVENS, lit: [SUPPOSED_SEVEN.cell], framed: [SUPPOSED_SEVEN.cell] },
            textKey: key("hiddenSingle", "onlyCertain"),
        },
        {
            kind: "light",
            stage: "follow",
            board: EASY_BOARD,
            marks: { tapHere: [at(7, 4)] },
            digit: 3,
            answer: at(7, 4),
            wrongKey: key("hiddenSingle", "lightWrong"),
            promptKey: key("hiddenSingle", "lightAnyPrompt"),
            successKey: key("hiddenSingle", "lightAnySuccess"),
            hints: [],
        },
        {
            kind: "place",
            stage: "follow",
            board: EASY_BOARD,
            marks: {
                range: boxOf(2),
                framed: boxOf(2),
                targets: cells([6, 6], [7, 4], [8, 8], [9, 3]),
                keepDigit: 3,
                dimOthers: true,
            },
            digit: 3,
            answer: at(3, 5),
            range: boxOf(2),
            holdsDigit: true,
            promptKey: key("hiddenSingle", "followPrompt"),
            successKey: key("hiddenSingle", "followSuccess"),
            hints: [
                { textKey: key("hiddenSingle", "followHintColumns"), marks: { range: [...columnOf(4), ...columnOf(6)] } },
                { textKey: key("hiddenSingle", "followHintCrossed"), marks: { crossed: cells([1, 6], [2, 4], [2, 6], [3, 4]) } },
                { textKey: key("hiddenSingle", "followHintAnswer"), marks: { lit: [at(3, 5)] } },
            ],
        },
        {
            kind: "place",
            stage: "follow",
            board: EASY_BOARD,
            marks: {
                range: rowOf(7),
                framed: rowOf(7),
                targets: cells([2, 2], [4, 1], [9, 6]),
                keepDigit: 8,
                dimOthers: true,
            },
            digit: 8,
            answer: at(7, 7),
            range: rowOf(7),
            holdsDigit: true,
            promptKey: key("hiddenSingle", "followRowPrompt"),
            successKey: key("hiddenSingle", "followRowSuccess"),
            hints: [
                { textKey: key("hiddenSingle", "followRowHintDigits"), marks: { range: [...columnOf(1), ...columnOf(2), ...boxOf(8)] } },
                { textKey: key("hiddenSingle", "followRowHintCrossed"), marks: { crossed: cells([7, 1], [7, 2], [7, 5], [7, 6]) } },
                { textKey: key("hiddenSingle", "followRowHintAnswer"), marks: { lit: [at(7, 7)] } },
            ],
        },
        {
            kind: "place",
            stage: "alone",
            board: EASY_BOARD,
            marks: {},
            digit: 5,
            answer: at(7, 1),
            acceptsAnyHiddenSingle: true,
            notYetKey: key("hiddenSingle", "aloneNotYet"),
            promptKey: key("hiddenSingle", "alonePrompt"),
            successKey: key("hiddenSingle", "aloneSuccess"),
            hints: [
                { textKey: key("hiddenSingle", "aloneHintBox"), marks: { range: boxOf(7) } },
                { textKey: key("hiddenSingle", "aloneHintDigit"), marks: { range: boxOf(7), keepDigit: 5, dimOthers: true } },
                { textKey: key("hiddenSingle", "aloneHintAnswer"), marks: { lit: [at(7, 1)] } },
            ],
        },
        { kind: "done", stage: "done", board: EASY_BOARD, marks: {}, takeawayKey: key("hiddenSingle", "takeaway") },
    ],
};

// Row 4, column 5 is the cell worked out: its row has 1, 2, 4 and 8, its column adds 5, 6 and 7, its box adds 3
const NAKED_SINGLE_CELL = at(4, 5);
const ROW_FOUR_DIGITS = cells([4, 1], [4, 2], [4, 4], [4, 8]);
const COLUMN_FIVE_DIGITS = cells([1, 5], [2, 5], [8, 5]);
const BOX_FIVE_DIGIT = at(6, 6);
const HOUSES_OF_THE_CELL = [...rowOf(4), ...columnOf(5), ...boxOf(5)];
const WORKING_OUT = { lit: [NAKED_SINGLE_CELL], dimOthers: true };

// Row 3, column 4: its row, column and box hold every digit but 8, one cell for each
const FOLLOW_HOUSES = [...rowOf(3), ...columnOf(4), ...boxOf(2)];
const FOLLOW_DIGITS = cells([3, 1], [3, 2], [3, 6], [3, 7], [1, 4], [5, 4], [7, 4], [2, 5]);

// Laid out beat by beat on the owner's design canvas (「課程逐步分解」, NakedSingle.dc.html version 3, 2026-11-19): each beat
// colours only the house it talks about and lights only that house's digits, framing the whole row or column when it
// names several of them, or the one cell when it names one.
export const NAKED_SINGLE: Lesson = {
    id: "nakedSingle",
    steps: [
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: WORKING_OUT,
            beats: [beat(key("nakedSingle", "lookAtCellBeat1"), [4, 5], { framed: [NAKED_SINGLE_CELL] })],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: WORKING_OUT,
            beats: [
                { ...beat(key("nakedSingle", "housesBeat1"), [4, 5], { framed: rowOf(4) }), range: rowOf(4), targets: ROW_FOUR_DIGITS },
                { ...beat(key("nakedSingle", "housesBeat2"), [4, 5], { framed: columnOf(5) }), range: columnOf(5), targets: COLUMN_FIVE_DIGITS },
                { ...beat(key("nakedSingle", "housesBeat3"), [6, 6], { framed: [BOX_FIVE_DIGIT] }), range: boxOf(5), targets: [BOX_FIVE_DIGIT] },
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: EASY_BOARD,
            marks: WORKING_OUT,
            beats: [
                {
                    ...beat(key("nakedSingle", "onlyDigitBeat1"), [4, 5], { answers: [{ cell: NAKED_SINGLE_CELL, digit: 9 }], framed: [NAKED_SINGLE_CELL] }),
                    range: HOUSES_OF_THE_CELL,
                    targets: [...ROW_FOUR_DIGITS, ...COLUMN_FIVE_DIGITS, BOX_FIVE_DIGIT],
                },
                { ...beat(key("nakedSingle", "onlyDigitBeat2"), [4, 5], {}), targets: [] },
            ],
        },
        {
            kind: "fill",
            stage: "follow",
            board: EASY_BOARD,
            marks: { range: [at(3, 4)], framed: [at(3, 4)] },
            rule: "nakedSingle",
            required: 1,
            area: [at(3, 4)],
            areaKey: key("nakedSingle", "followArea"),
            promptKey: key("nakedSingle", "followPrompt"),
            successKey: key("nakedSingle", "followSuccess"),
            hints: [
                { textKey: key("nakedSingle", "followHintHouses"), marks: { range: FOLLOW_HOUSES } },
                { textKey: key("nakedSingle", "followHintDigits"), marks: { range: FOLLOW_HOUSES, targets: FOLLOW_DIGITS } },
                { textKey: key("nakedSingle", "followHintAnswer"), marks: { lit: [at(3, 4)] }, selects: at(3, 4) },
            ],
        },
        {
            kind: "fill",
            stage: "alone",
            board: EASY_BOARD,
            marks: { range: rowOf(8), framed: rowOf(8) },
            rule: "nakedSingle",
            required: 1,
            area: rowOf(8),
            areaKey: key("nakedSingle", "aloneArea"),
            notYetKey: key("nakedSingle", "aloneNotYet"),
            promptKey: key("nakedSingle", "alonePrompt"),
            successKey: key("nakedSingle", "aloneSuccess"),
            hints: [
                { textKey: key("nakedSingle", "aloneHintCells") },
                { textKey: key("nakedSingle", "aloneHintCell"), marks: { range: [...rowOf(8), ...columnOf(1), ...boxOf(7)] } },
                { textKey: key("nakedSingle", "aloneHintAnswer"), marks: { lit: [at(8, 1)] }, selects: at(8, 1) },
            ],
        },
        { kind: "done", stage: "done", board: EASY_BOARD, marks: {}, takeawayKey: key("nakedSingle", "takeaway") },
    ],
};

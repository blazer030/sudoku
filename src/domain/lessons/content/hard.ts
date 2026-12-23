import { at, beat, boxOf, candidateBoard, cells, columnOf, key, link, removal, rowOf } from "@/domain/lessons/content/helpers";
import type { Lesson } from "@/domain/lessons/Lesson";

// X-Wing: rows 1 and 7 hold the 4s in columns 3 and 7
const X_WING_SHOW_BOARD = candidateBoard("280165039061938520359472861138594276672381945945627183890716052500040600006050000");
const X_WING_SHOW_CORNERS = cells([1, 3], [1, 7], [7, 3], [7, 7]);
// The rectangle's four sides, all drawn alike: X-Chain is where solid and dashed lines come to mean something
const X_WING_SHOW_LINKS = [
    link([1, 3], [1, 7], 4, "weak"),
    link([7, 3], [7, 7], 4, "weak"),
    link([1, 3], [7, 3], 4, "weak"),
    link([1, 7], [7, 7], 4, "weak"),
];
const X_WING_SHOW_MARKS = { noteDigit: 4, emphasized: [4], dimOthers: true };
const X_WING_SHOW_ROWS = [...rowOf(1), ...rowOf(7)];
// The rows where 4 has two places, and those places: rows 1, 2 and 7
const X_WING_SHOW_ROW_PLACES = cells([1, 3], [1, 7], [2, 1], [2, 9], [7, 3], [7, 7]);
// Columns 1 and 9 hold the 4s in rows 2 and 9, an X-Wing of their own removing the same 4
const X_WING_SHOW_COLUMN_CORNERS = cells([2, 1], [2, 9], [9, 1], [9, 9]);

// Rows 3 and 6 hold the 6s in columns 2 and 7
const X_WING_FOLLOW_BOARD = candidateBoard("804269105290175480105348092058794201419632857702851049927480510080517924541920008");
const X_WING_FOLLOW_CORNERS = cells([3, 2], [3, 7], [6, 2], [6, 7]);

// This time columns 3 and 4 hold the 1s, in rows 5 and 7
const X_WING_ALONE_BOARD = candidateBoard("954317286312468579867952134073094821420080097089270045230049768048726903796830402");
const X_WING_ALONE_CORNERS = cells([5, 3], [7, 3], [5, 4], [7, 4]);

export const X_WING: Lesson = {
    id: "xWing",
    steps: [
        // Each beat colours the rows it is about, in place of those before
        {
            kind: "show",
            stage: "explain",
            board: X_WING_SHOW_BOARD,
            marks: X_WING_SHOW_MARKS,
            beats: [
                { ...beat(key("xWing", "twoRowsBeat1"), [1, 3], { framed: cells([1, 3], [1, 7]) }), range: rowOf(1) },
                { ...beat(key("xWing", "twoRowsBeat2"), [7, 3], { framed: cells([7, 3], [7, 7]) }), range: rowOf(7) },
                {
                    ...beat(key("xWing", "twoRowsBeat3"), [7, 3], { pattern: X_WING_SHOW_CORNERS, framed: X_WING_SHOW_CORNERS, links: X_WING_SHOW_LINKS }),
                    range: X_WING_SHOW_ROWS,
                },
            ],
        },
        // One supposition a step, each beat framing the corner it is about; no cross, as the sentence says why
        {
            kind: "show",
            stage: "explain",
            board: X_WING_SHOW_BOARD,
            marks: { ...X_WING_SHOW_MARKS, pattern: X_WING_SHOW_CORNERS },
            beats: [
                beat(key("xWing", "caseOneBeat1"), [1, 3], { lit: [at(1, 3)], framed: [at(1, 3)] }),
                beat(key("xWing", "caseOneBeat2"), [7, 7], { lit: [at(7, 7)], framed: [at(7, 7)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: X_WING_SHOW_BOARD,
            marks: { ...X_WING_SHOW_MARKS, pattern: X_WING_SHOW_CORNERS },
            beats: [
                beat(key("xWing", "caseTwoBeat1"), [1, 7], { lit: [at(1, 7)], framed: [at(1, 7)] }),
                beat(key("xWing", "caseTwoBeat2"), [7, 3], { lit: [at(7, 3)], framed: [at(7, 3)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: X_WING_SHOW_BOARD,
            marks: { ...X_WING_SHOW_MARKS, range: [...columnOf(3), ...columnOf(7)], pattern: X_WING_SHOW_CORNERS },
            beats: [
                beat(key("xWing", "removeBeat1"), [1, 3], { framed: X_WING_SHOW_CORNERS }),
                beat(key("xWing", "removeBeat2"), [9, 7], { eliminated: [removal(9, 7, 4)], framed: [at(9, 7)] }),
                beat(key("xWing", "removeBeat3"), [1, 7], { framed: X_WING_SHOW_CORNERS }),
            ],
            technique: "xWing",
        },
        // How to look for one: the rows with two places, two that do not line up, then the two that do
        {
            kind: "show",
            stage: "explain",
            board: X_WING_SHOW_BOARD,
            marks: X_WING_SHOW_MARKS,
            beats: [
                { ...beat(key("xWing", "findItBeat1"), [2, 1], { framed: X_WING_SHOW_ROW_PLACES }), range: [...rowOf(1), ...rowOf(2), ...rowOf(7)] },
                { ...beat(key("xWing", "findItBeat2"), [2, 1], { framed: cells([1, 3], [1, 7], [2, 1], [2, 9]) }), range: [...rowOf(1), ...rowOf(2)] },
                { ...beat(key("xWing", "findItBeat3"), [7, 3], { framed: X_WING_SHOW_CORNERS }), range: X_WING_SHOW_ROWS },
            ],
        },
        // From columns, row 2 fits after all, and the same 4 goes
        {
            kind: "show",
            stage: "explain",
            board: X_WING_SHOW_BOARD,
            marks: X_WING_SHOW_MARKS,
            beats: [
                { ...beat(key("xWing", "columnsBeat1"), [2, 1], { framed: cells([2, 1], [9, 1]) }), range: columnOf(1) },
                { ...beat(key("xWing", "columnsBeat2"), [2, 9], { framed: X_WING_SHOW_COLUMN_CORNERS }), range: [...columnOf(1), ...columnOf(9)] },
                {
                    ...beat(key("xWing", "columnsBeat3"), [9, 7], { eliminated: [removal(9, 7, 4)], framed: [at(9, 7)] }),
                    range: [...rowOf(2), ...rowOf(9)],
                },
            ],
            technique: "xWing",
        },
        {
            kind: "pick",
            stage: "follow",
            board: X_WING_FOLLOW_BOARD,
            marks: { range: [...rowOf(3), ...rowOf(6)], noteDigit: 6, emphasized: [6], dimOthers: true, framed: [...rowOf(3), ...rowOf(6)] },
            targets: X_WING_FOLLOW_CORNERS,
            promptKey: key("xWing", "pickPrompt"),
            successKey: key("xWing", "pickSuccess"),
            wrongKey: key("xWing", "pickWrong"),
            hints: [
                { textKey: key("xWing", "pickHintFirstRow"), marks: { lit: cells([3, 2], [3, 7]) } },
                { textKey: key("xWing", "pickHintSecondRow"), marks: { lit: X_WING_FOLLOW_CORNERS } },
            ],
        },
        {
            kind: "remove",
            stage: "follow",
            board: X_WING_FOLLOW_BOARD,
            marks: {
                range: [...columnOf(2), ...columnOf(7)],
                pattern: X_WING_FOLLOW_CORNERS,
                noteDigit: 6,
                emphasized: [6],
                dimOthers: true,
                // No lines: they would draw the answer's shape before the player finds it
                framed: [...columnOf(2), ...columnOf(7)],
            },
            removals: [removal(9, 7, 6)],
            pattern: X_WING_FOLLOW_CORNERS,
            digits: [6],
            technique: "xWing",
            promptKey: key("xWing", "removePrompt"),
            successKey: key("xWing", "removeSuccess"),
            keepKey: key("xWing", "corner"),
            wrongKey: key("xWing", "removeWrong"),
            hints: [
                { textKey: key("xWing", "removeHintLook") },
                { textKey: key("xWing", "removeHintAnswer"), marks: { lit: [at(9, 7)] } },
            ],
        },
        {
            kind: "pick",
            stage: "alone",
            board: X_WING_ALONE_BOARD,
            // Its prompt names no columns, so nothing is framed
            marks: { noteDigit: 1, emphasized: [1] },
            targets: X_WING_ALONE_CORNERS,
            promptKey: key("xWing", "alonePickPrompt"),
            wrongKey: key("xWing", "alonePickWrong"),
            successKey: key("xWing", "alonePickSuccess"),
            hints: [
                { textKey: key("xWing", "aloneHintColumns"), marks: { range: [...columnOf(3), ...columnOf(4)] } },
                { textKey: key("xWing", "aloneHintCorners"), marks: { pattern: X_WING_ALONE_CORNERS, emphasized: [1] } },
            ],
        },
        {
            kind: "remove",
            stage: "alone",
            board: X_WING_ALONE_BOARD,
            marks: { range: [...rowOf(5), ...rowOf(7)], pattern: X_WING_ALONE_CORNERS, noteDigit: 1, emphasized: [1], framed: [...rowOf(5), ...rowOf(7)] },
            removals: [removal(5, 6, 1)],
            pattern: X_WING_ALONE_CORNERS,
            digits: [1],
            technique: "xWing",
            promptKey: key("xWing", "alonePrompt"),
            successKey: key("xWing", "aloneSuccess"),
            keepKey: key("xWing", "corner"),
            wrongKey: key("xWing", "aloneWrong"),
            hints: [
                { textKey: key("xWing", "aloneHintCorners"), marks: { pattern: X_WING_ALONE_CORNERS, emphasized: [1] } },
                { textKey: key("xWing", "aloneHintAnswer"), marks: { pattern: X_WING_ALONE_CORNERS, emphasized: [1], lit: [at(5, 6)] } },
            ],
        },
        { kind: "done", stage: "done", board: X_WING_SHOW_BOARD, marks: {}, takeawayKey: key("xWing", "takeaway") },
    ],
};

// Swordfish: rows 1, 3 and 6 hold the 9s in columns 1, 4 and 8
const SWORDFISH_SHOW_BOARD = candidateBoard("032570801105308702874012503703800015501703084048051237387465129256139478419287356");
const SWORDFISH_SHOW_CELLS = cells([1, 1], [1, 8], [3, 4], [3, 8], [6, 1], [6, 4]);
const SWORDFISH_SHOW_COLUMNS = [...columnOf(1), ...columnOf(4), ...columnOf(8)];
// The pattern's six sides, all drawn alike, as X-Wing's are
const SWORDFISH_SHOW_LINKS = [
    link([1, 1], [1, 8], 9, "weak"),
    link([3, 4], [3, 8], 9, "weak"),
    link([6, 1], [6, 4], 9, "weak"),
    link([1, 1], [6, 1], 9, "weak"),
    link([3, 4], [6, 4], 9, "weak"),
    link([1, 8], [3, 8], 9, "weak"),
];
const SWORDFISH_SHOW_MARKS = { noteDigit: 9, emphasized: [9], dimOthers: true };
// Columns 2, 5 and 7 hold the 9s in rows 2, 4 and 5 (column 7 in two of them), a Swordfish of their own removing the same 9
const SWORDFISH_SHOW_COLUMN_TWO = cells([2, 2], [4, 2], [5, 2]);
const SWORDFISH_SHOW_COLUMN_FIVE = cells([2, 5], [4, 5], [5, 5]);
const SWORDFISH_SHOW_COLUMN_SEVEN = cells([4, 7], [5, 7]);

// Jellyfish: rows 2, 3, 6 and 7 hold the 6s in columns 1, 3, 5 and 9
const JELLYFISH_SHOW_BOARD = candidateBoard(
    "438510000591007340070934158805391004719450803043008591950103280300005010187629435",
    removal(1, 8, 2),
    removal(1, 9, 7),
    removal(8, 7, 7),
);
const JELLYFISH_SHOW_CELLS = cells([2, 5], [2, 9], [3, 1], [3, 3], [6, 1], [6, 5], [7, 3], [7, 9]);
const JELLYFISH_SHOW_COLUMNS = [...columnOf(1), ...columnOf(3), ...columnOf(5), ...columnOf(9)];
const JELLYFISH_SHOW_LINKS = [
    link([2, 5], [2, 9], 6, "weak"),
    link([3, 1], [3, 3], 6, "weak"),
    link([6, 1], [6, 5], 6, "weak"),
    link([7, 3], [7, 9], 6, "weak"),
    link([3, 1], [6, 1], 6, "weak"),
    link([3, 3], [7, 3], 6, "weak"),
    link([2, 5], [6, 5], 6, "weak"),
    link([2, 9], [7, 9], 6, "weak"),
];
const JELLYFISH_SHOW_MARKS = { noteDigit: 6, emphasized: [6], dimOthers: true };

// Rows 3, 6 and 9 hold the 5s in columns 2, 3 and 6
const SWORDFISH_FOLLOW_BOARD = candidateBoard("001036479379814256460970183196008347200067590700049620900601735017403962603790814", removal(6, 4, 5));
const SWORDFISH_FOLLOW_CELLS = cells([3, 3], [3, 6], [6, 2], [6, 3], [9, 2], [9, 6]);

// This time columns 1, 4 and 9 hold the 2s, in rows 4, 6 and 9. Seven lines still need a 2, so no three rows make a
// Swordfish of their own, which would leave the player a second right answer
const SWORDFISH_ALONE_BOARD = candidateBoard("940130056013506049652479831070943160436710905091065473024301600180607304360004510");
const SWORDFISH_ALONE_CELLS = cells([4, 1], [4, 9], [6, 1], [6, 4], [9, 4], [9, 9]);
const SWORDFISH_ALONE_ROWS = [...rowOf(4), ...rowOf(6), ...rowOf(9)];

export const FISH: Lesson = {
    id: "fish",
    steps: [
        // Each beat colours the lines it is about, in place of those before
        {
            kind: "show",
            stage: "explain",
            board: SWORDFISH_SHOW_BOARD,
            marks: SWORDFISH_SHOW_MARKS,
            beats: [
                { ...beat(key("fish", "threeRowsBeat1"), [1, 1], { framed: cells([1, 1], [1, 8]) }), range: rowOf(1) },
                { ...beat(key("fish", "threeRowsBeat2"), [3, 4], { framed: cells([3, 4], [3, 8]) }), range: rowOf(3) },
                { ...beat(key("fish", "threeRowsBeat3"), [6, 1], { framed: cells([6, 1], [6, 4]) }), range: rowOf(6) },
                {
                    ...beat(key("fish", "threeRowsBeat4"), [6, 1], { pattern: SWORDFISH_SHOW_CELLS, framed: SWORDFISH_SHOW_CELLS, links: SWORDFISH_SHOW_LINKS }),
                    range: SWORDFISH_SHOW_COLUMNS,
                },
            ],
        },
        // One supposition a step, each beat framing the cell it is about; no cross, as the sentence says why
        {
            kind: "show",
            stage: "explain",
            board: SWORDFISH_SHOW_BOARD,
            marks: { ...SWORDFISH_SHOW_MARKS, pattern: SWORDFISH_SHOW_CELLS },
            beats: [
                beat(key("fish", "caseOneBeat1"), [1, 1], { lit: [at(1, 1)], framed: [at(1, 1)] }),
                beat(key("fish", "caseOneBeat2"), [6, 4], { lit: [at(6, 4)], framed: [at(6, 4)] }),
                beat(key("fish", "caseOneBeat3"), [3, 8], { lit: [at(3, 8)], framed: [at(3, 8)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: SWORDFISH_SHOW_BOARD,
            marks: { ...SWORDFISH_SHOW_MARKS, pattern: SWORDFISH_SHOW_CELLS },
            beats: [
                beat(key("fish", "caseTwoBeat1"), [1, 8], { lit: [at(1, 8)], framed: [at(1, 8)] }),
                beat(key("fish", "caseTwoBeat2"), [3, 4], { lit: [at(3, 4)], framed: [at(3, 4)] }),
                beat(key("fish", "caseTwoBeat3"), [6, 1], { lit: [at(6, 1)], framed: [at(6, 1)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: SWORDFISH_SHOW_BOARD,
            marks: { ...SWORDFISH_SHOW_MARKS, range: SWORDFISH_SHOW_COLUMNS, pattern: SWORDFISH_SHOW_CELLS },
            beats: [
                beat(key("fish", "removeBeat1"), [6, 4], { framed: SWORDFISH_SHOW_CELLS }),
                beat(key("fish", "removeBeat2"), [2, 8], { eliminated: [removal(2, 8, 9)], framed: [at(2, 8)] }),
                beat(key("fish", "removeBeat3"), [6, 1], { framed: SWORDFISH_SHOW_CELLS }),
            ],
            technique: "swordfish",
        },
        // How to look for one, then three rows that spread over five columns
        {
            kind: "show",
            stage: "explain",
            board: SWORDFISH_SHOW_BOARD,
            marks: SWORDFISH_SHOW_MARKS,
            beats: [
                { ...beat(key("fish", "findItBeat1"), [6, 1], { framed: SWORDFISH_SHOW_CELLS }), range: [...rowOf(1), ...rowOf(3), ...rowOf(6)] },
                {
                    ...beat(key("fish", "findItBeat2"), [3, 4], { framed: cells([1, 1], [1, 8], [2, 2], [2, 5], [2, 8], [3, 4], [3, 8]) }),
                    range: [...rowOf(1), ...rowOf(2), ...rowOf(3)],
                },
            ],
        },
        // From columns, row 2 fits after all, and the same 9 goes; each beat marks its places too, so the bubble stands clear of them
        {
            kind: "show",
            stage: "explain",
            board: SWORDFISH_SHOW_BOARD,
            marks: SWORDFISH_SHOW_MARKS,
            beats: [
                {
                    ...beat(key("fish", "columnsBeat1"), [5, 2], { pattern: SWORDFISH_SHOW_COLUMN_TWO, framed: SWORDFISH_SHOW_COLUMN_TWO }),
                    range: columnOf(2),
                },
                {
                    ...beat(key("fish", "columnsBeat2"), [5, 5], {
                        pattern: SWORDFISH_SHOW_COLUMN_FIVE,
                        framed: [...SWORDFISH_SHOW_COLUMN_TWO, ...SWORDFISH_SHOW_COLUMN_FIVE],
                    }),
                    range: [...columnOf(2), ...columnOf(5)],
                },
                {
                    ...beat(key("fish", "columnsBeat3"), [5, 7], {
                        pattern: SWORDFISH_SHOW_COLUMN_SEVEN,
                        framed: [...SWORDFISH_SHOW_COLUMN_TWO, ...SWORDFISH_SHOW_COLUMN_FIVE, ...SWORDFISH_SHOW_COLUMN_SEVEN],
                    }),
                    range: [...columnOf(2), ...columnOf(5), ...columnOf(7)],
                },
                {
                    ...beat(key("fish", "columnsBeat4"), [2, 8], { eliminated: [removal(2, 8, 9)], framed: [at(2, 8)] }),
                    range: [...rowOf(2), ...rowOf(4), ...rowOf(5)],
                },
            ],
            technique: "swordfish",
        },
        // Four lines: the shape first, then what it removes in a step of its own
        {
            kind: "show",
            stage: "explain",
            board: JELLYFISH_SHOW_BOARD,
            marks: JELLYFISH_SHOW_MARKS,
            beats: [
                { ...beat(key("fish", "fourRowsBeat1"), [3, 3], { framed: cells([2, 5], [2, 9], [3, 1], [3, 3]) }), range: [...rowOf(2), ...rowOf(3)] },
                { ...beat(key("fish", "fourRowsBeat2"), [7, 3], { framed: cells([6, 1], [6, 5], [7, 3], [7, 9]) }), range: [...rowOf(6), ...rowOf(7)] },
                {
                    ...beat(key("fish", "fourRowsBeat3"), [7, 3], { pattern: JELLYFISH_SHOW_CELLS, framed: JELLYFISH_SHOW_CELLS, links: JELLYFISH_SHOW_LINKS }),
                    range: JELLYFISH_SHOW_COLUMNS,
                },
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: JELLYFISH_SHOW_BOARD,
            marks: { ...JELLYFISH_SHOW_MARKS, range: JELLYFISH_SHOW_COLUMNS, pattern: JELLYFISH_SHOW_CELLS },
            beats: [
                beat(key("fish", "jellyfishRemoveBeat1"), [7, 3], { framed: JELLYFISH_SHOW_CELLS }),
                beat(key("fish", "jellyfishRemoveBeat2"), [8, 3], {
                    eliminated: [removal(1, 9, 6), removal(8, 3, 6), removal(8, 9, 6)],
                    framed: cells([1, 9], [8, 3], [8, 9]),
                }),
                // The rule for any number of lines, about no cell in particular: the frame of the beat before is cleared
                beat(key("fish", "jellyfishRemoveBeat3"), [7, 3], { framed: [] }),
            ],
            technique: "jellyfish",
        },
        {
            kind: "pick",
            stage: "follow",
            board: SWORDFISH_FOLLOW_BOARD,
            marks: {
                range: [...rowOf(3), ...rowOf(6), ...rowOf(9)],
                noteDigit: 5,
                emphasized: [5],
                dimOthers: true,
                framed: [...rowOf(3), ...rowOf(6), ...rowOf(9)],
            },
            targets: SWORDFISH_FOLLOW_CELLS,
            promptKey: key("fish", "pickPrompt"),
            successKey: key("fish", "pickSuccess"),
            wrongKey: key("fish", "pickWrong"),
            hints: [
                { textKey: key("fish", "pickHintFirstRow"), marks: { lit: cells([3, 3], [3, 6]) } },
                { textKey: key("fish", "pickHintOtherRows"), marks: { lit: SWORDFISH_FOLLOW_CELLS } },
            ],
        },
        {
            kind: "remove",
            stage: "follow",
            board: SWORDFISH_FOLLOW_BOARD,
            marks: {
                range: [...columnOf(2), ...columnOf(3), ...columnOf(6)],
                pattern: SWORDFISH_FOLLOW_CELLS,
                noteDigit: 5,
                emphasized: [5],
                dimOthers: true,
                // No lines: they would draw the answer's shape before the player finds it
                framed: [...columnOf(2), ...columnOf(3), ...columnOf(6)],
            },
            removals: [removal(1, 2, 5)],
            pattern: SWORDFISH_FOLLOW_CELLS,
            digits: [5],
            technique: "swordfish",
            promptKey: key("fish", "removePrompt"),
            successKey: key("fish", "removeSuccess"),
            keepKey: key("fish", "keep"),
            wrongKey: key("fish", "removeWrong"),
            hints: [
                { textKey: key("fish", "removeHintLook") },
                { textKey: key("fish", "removeHintAnswer"), marks: { lit: [at(1, 2)] } },
            ],
        },
        {
            kind: "pick",
            stage: "alone",
            board: SWORDFISH_ALONE_BOARD,
            // Its prompt doesn't say which columns, so nothing is framed
            marks: { noteDigit: 2, emphasized: [2] },
            targets: SWORDFISH_ALONE_CELLS,
            promptKey: key("fish", "alonePickPrompt"),
            wrongKey: key("fish", "alonePickWrong"),
            successKey: key("fish", "alonePickSuccess"),
            hints: [
                { textKey: key("fish", "aloneHintColumns"), marks: { range: [...columnOf(1), ...columnOf(4), ...columnOf(9)] } },
                { textKey: key("fish", "aloneHintRows"), marks: { pattern: SWORDFISH_ALONE_CELLS, emphasized: [2] } },
            ],
        },
        {
            kind: "remove",
            stage: "alone",
            board: SWORDFISH_ALONE_BOARD,
            marks: { range: SWORDFISH_ALONE_ROWS, pattern: SWORDFISH_ALONE_CELLS, noteDigit: 2, emphasized: [2], framed: SWORDFISH_ALONE_ROWS },
            removals: [removal(9, 5, 2)],
            pattern: SWORDFISH_ALONE_CELLS,
            digits: [2],
            technique: "swordfish",
            promptKey: key("fish", "alonePrompt"),
            successKey: key("fish", "aloneSuccess"),
            keepKey: key("fish", "keep"),
            wrongKey: key("fish", "aloneWrong"),
            hints: [
                { textKey: key("fish", "aloneHintRows"), marks: { pattern: SWORDFISH_ALONE_CELLS, emphasized: [2] } },
                { textKey: key("fish", "aloneHintAnswer"), marks: { pattern: SWORDFISH_ALONE_CELLS, emphasized: [2], lit: [at(9, 5)] } },
            ],
        },
        { kind: "done", stage: "done", board: SWORDFISH_SHOW_BOARD, marks: {}, takeawayKey: key("fish", "takeaway") },
    ],
};

// XY-Wing: the pivot at row 8, column 4 (5, 7) hands 3 to row 8, column 1 or to row 4, column 4
const XY_WING_SHOW_BOARD = candidateBoard("259861437163247958748009621021005846405608712687412593006103284002084169814926375");
const XY_WING_SHOW_CELLS = cells([8, 4], [8, 1], [4, 4]);
const XY_WING_SHOW_ENDS = cells([8, 1], [4, 4]);
// From the pivot to each end, on the digit the two share
const XY_WING_SHOW_LINKS = [link([8, 4], [8, 1], 5, "weak"), link([8, 4], [4, 4], 7, "weak")];
const XY_WING_TWO_CANDIDATE_CELLS = cells([3, 4], [3, 5], [4, 1], [4, 4], [5, 2], [5, 5], [7, 1], [7, 2], [7, 5], [8, 1], [8, 2], [8, 4]);
const XY_WING_PIVOT_HOUSES = [...rowOf(8), ...columnOf(4), ...boxOf(8)];
// The same pivot with row 3, column 4 and row 8, column 2: the one other cell that sees both ends, row 3, column 2, is filled
const XY_WING_NOTHING_CELLS = cells([8, 4], [3, 4], [8, 2]);

// The pivot at row 4, column 2 (5, 7) hands 4 to row 4, column 9 or to row 6, column 3
const XY_WING_FOLLOW_BOARD = candidateBoard("863002419792431586541896723906108230200603971310029860429367158600915342135284697");
const XY_WING_FOLLOW_CELLS = cells([4, 2], [4, 9], [6, 3]);

// The pivot at row 7, column 3 (1, 2) hands 3 to row 4, column 3 or to row 8, column 2: the board's only XY-Wing, as a
// second one would leave the player a second right answer
const XY_WING_ALONE_BOARD = candidateBoard("675039084800060907009870365080050700597040806106987500760493058008020470054718600");
const XY_WING_ALONE_CELLS = cells([7, 3], [4, 3], [8, 2]);

export const XY_WING: Lesson = {
    id: "xyWing",
    steps: [
        // The three cells together, then one a beat, each stressing the digit it shares with the pivot; the ends' other
        // digit and their name follow, and the lines come last, with the digits they join
        {
            kind: "show",
            stage: "explain",
            board: XY_WING_SHOW_BOARD,
            marks: { pattern: XY_WING_SHOW_CELLS, dimOthers: true },
            beats: [
                beat(key("xyWing", "threeCellsBeat1"), [8, 4], { framed: XY_WING_SHOW_CELLS }),
                beat(key("xyWing", "threeCellsBeat2"), [8, 4], { framed: [at(8, 4)] }),
                { ...beat(key("xyWing", "threeCellsBeat3"), [8, 1], { emphasized: [5], framed: [at(8, 1)] }), range: rowOf(8) },
                { ...beat(key("xyWing", "threeCellsBeat4"), [4, 4], { emphasized: [7], framed: [at(4, 4)] }), range: columnOf(4) },
                { ...beat(key("xyWing", "threeCellsBeat5"), [4, 4], { emphasized: [3], framed: XY_WING_SHOW_ENDS }), range: [] },
                beat(key("xyWing", "threeCellsBeat6"), [4, 4], { emphasized: [5, 7], links: XY_WING_SHOW_LINKS, framed: XY_WING_SHOW_CELLS }),
            ],
        },
        // One supposition a step, marking only the pivot and the end it decides; no cross, as the sentence says why
        {
            kind: "show",
            stage: "explain",
            board: XY_WING_SHOW_BOARD,
            marks: { pattern: cells([8, 4], [8, 1]), dimOthers: true },
            beats: [
                beat(key("xyWing", "caseOneBeat1"), [8, 4], { lit: [at(8, 4)], emphasized: [5], framed: [at(8, 4)] }),
                beat(key("xyWing", "caseOneBeat2"), [8, 1], { lit: [at(8, 1)], emphasized: [3], framed: [at(8, 1)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: XY_WING_SHOW_BOARD,
            marks: { pattern: cells([8, 4], [4, 4]), dimOthers: true },
            beats: [
                beat(key("xyWing", "caseTwoBeat1"), [8, 4], { lit: [at(8, 4)], emphasized: [7], framed: [at(8, 4)] }),
                beat(key("xyWing", "caseTwoBeat2"), [4, 4], { lit: [at(4, 4)], emphasized: [3], framed: [at(4, 4)] }),
            ],
        },
        // Seeing is explained before the removal uses it, and the name comes last
        {
            kind: "show",
            stage: "explain",
            board: XY_WING_SHOW_BOARD,
            marks: { pattern: XY_WING_SHOW_CELLS, emphasized: [3], dimOthers: true },
            beats: [
                beat(key("xyWing", "removeBeat1"), [8, 1], { framed: XY_WING_SHOW_ENDS }),
                { ...beat(key("xyWing", "removeBeat2"), [4, 1], { framed: [at(4, 1)] }), range: [...rowOf(4), ...columnOf(1)] },
                beat(key("xyWing", "removeBeat3"), [4, 1], { framed: cells([4, 1], [8, 1], [4, 4]) }),
                beat(key("xyWing", "removeBeat4"), [4, 1], { eliminated: [removal(4, 1, 3)], framed: [at(4, 1)] }),
                beat(key("xyWing", "removeBeat5"), [8, 4], { framed: XY_WING_SHOW_CELLS }),
            ],
            technique: "xyWing",
        },
        // How to look for one: the cells with two candidates, a pivot, then its two ends. The twelve are tinted, not framed:
        // a frame round an L of neighbours would take in a cell with more candidates
        {
            kind: "show",
            stage: "explain",
            board: XY_WING_SHOW_BOARD,
            marks: { pattern: XY_WING_TWO_CANDIDATE_CELLS, dimOthers: true },
            beats: [
                beat(key("xyWing", "findItBeat1"), [3, 4], {}),
                { ...beat(key("xyWing", "findItBeat2"), [8, 4], { framed: [at(8, 4)] }), range: XY_WING_PIVOT_HOUSES },
                beat(key("xyWing", "findItBeat3"), [8, 1], { framed: XY_WING_SHOW_ENDS }),
            ],
        },
        // An XY-Wing with nothing to remove
        {
            kind: "show",
            stage: "explain",
            board: XY_WING_SHOW_BOARD,
            marks: { pattern: XY_WING_NOTHING_CELLS, dimOthers: true },
            beats: [
                beat(key("xyWing", "nothingToRemoveBeat1"), [3, 4], { emphasized: [5], framed: cells([8, 4], [3, 4]) }),
                beat(key("xyWing", "nothingToRemoveBeat2"), [8, 2], { emphasized: [7], framed: cells([8, 4], [8, 2]) }),
                {
                    ...beat(key("xyWing", "nothingToRemoveBeat3"), [3, 2], { emphasized: [3], framed: [at(3, 2)] }),
                    range: [...rowOf(3), ...columnOf(2)],
                },
                beat(key("xyWing", "nothingToRemoveBeat4"), [3, 2], { framed: cells([8, 4], [3, 2]) }),
            ],
        },
        {
            kind: "pick",
            stage: "follow",
            board: XY_WING_FOLLOW_BOARD,
            // Row 4 and box 4 are coloured, not framed: they overlap, and one frame round both would take in rows 5 and 6
            marks: { range: [...rowOf(4), ...boxOf(4)], dimOthers: true, framed: [at(4, 2)] },
            targets: XY_WING_FOLLOW_CELLS,
            order: { rule: "pivotFirst", key: key("xyWing", "pickOrder") },
            promptKey: key("xyWing", "pickPrompt"),
            successKey: key("xyWing", "pickSuccess"),
            wrongKey: key("xyWing", "pickWrong"),
            hints: [
                { textKey: key("xyWing", "pickHintRow"), marks: { range: rowOf(4) } },
                { textKey: key("xyWing", "pickHintBox"), marks: { range: boxOf(4) } },
                { textKey: key("xyWing", "pickHintAnswer"), marks: { lit: XY_WING_FOLLOW_CELLS } },
            ],
        },
        {
            kind: "remove",
            stage: "follow",
            board: XY_WING_FOLLOW_BOARD,
            // No lines, and no row or column coloured before the first hint: either would lead to the answer
            marks: { pattern: XY_WING_FOLLOW_CELLS, emphasized: [4], dimOthers: true, framed: cells([4, 9], [6, 3]) },
            removals: [removal(6, 9, 4)],
            pattern: XY_WING_FOLLOW_CELLS,
            digits: [4],
            technique: "xyWing",
            promptKey: key("xyWing", "removePrompt"),
            successKey: key("xyWing", "removeSuccess"),
            keepKey: key("xyWing", "keep"),
            wrongKey: key("xyWing", "removeWrong"),
            hints: [
                { textKey: key("xyWing", "removeHintLines"), marks: { range: [...rowOf(6), ...columnOf(9)] } },
                { textKey: key("xyWing", "removeHintAnswer"), marks: { range: [...rowOf(6), ...columnOf(9)], lit: [at(6, 9)] } },
            ],
        },
        {
            kind: "pick",
            stage: "alone",
            board: XY_WING_ALONE_BOARD,
            // Its prompt names no place, so nothing is framed
            marks: { emphasized: [3] },
            targets: XY_WING_ALONE_CELLS,
            order: { rule: "pivotFirst", key: key("xyWing", "pickOrder") },
            promptKey: key("xyWing", "alonePickPrompt"),
            wrongKey: key("xyWing", "alonePickWrong"),
            successKey: key("xyWing", "alonePickSuccess"),
            hints: [
                { textKey: key("xyWing", "aloneHintPivot"), marks: { pattern: [at(7, 3)] } },
                { textKey: key("xyWing", "aloneHintEnds"), marks: { pattern: XY_WING_ALONE_CELLS, emphasized: [3] } },
            ],
        },
        {
            kind: "remove",
            stage: "alone",
            board: XY_WING_ALONE_BOARD,
            marks: { pattern: XY_WING_ALONE_CELLS, emphasized: [3], framed: cells([4, 3], [8, 2]) },
            removals: [removal(6, 2, 3)],
            pattern: XY_WING_ALONE_CELLS,
            digits: [3],
            technique: "xyWing",
            promptKey: key("xyWing", "alonePrompt"),
            successKey: key("xyWing", "aloneSuccess"),
            keepKey: key("xyWing", "keep"),
            wrongKey: key("xyWing", "aloneWrong"),
            hints: [
                { textKey: key("xyWing", "aloneHintHouses"), marks: { range: [...boxOf(4), ...columnOf(2)] } },
                { textKey: key("xyWing", "aloneHintAnswer"), marks: { range: [...boxOf(4), ...columnOf(2)], lit: [at(6, 2)] } },
            ],
        },
        { kind: "done", stage: "done", board: XY_WING_SHOW_BOARD, marks: {}, takeawayKey: key("xyWing", "takeaway") },
    ],
};

// W-Wing: the 8s of row 9 join two 5-8 cells
const W_WING_SHOW_BOARD = candidateBoard("648215379325479618917368254456792183091034062032601490584127936273906041169043020");
const W_WING_SHOW_ENDS = cells([5, 4], [8, 7]);
const W_WING_SHOW_LINK_CELLS = cells([9, 4], [9, 7]);
const W_WING_SHOW_ROW_LINK = link([9, 4], [9, 7], 8);
const W_WING_SHOW_LINKS = [link([5, 4], [9, 4], 8, "weak"), W_WING_SHOW_ROW_LINK, link([9, 7], [8, 7], 8, "weak")];
const W_WING_SHOW_MARKS = { pattern: W_WING_SHOW_ENDS, targets: W_WING_SHOW_LINK_CELLS, emphasized: [5], dimOthers: true };

// The 2s of row 5 join two 2-5 cells
const W_WING_FOLLOW_BOARD = candidateBoard("569738124814962573237415869740309018180047390392186457478601930603094781901873040");
const W_WING_FOLLOW_ENDS = cells([4, 5], [7, 9]);
const W_WING_FOLLOW_LINK_CELLS = cells([5, 4], [5, 9]);

// The 3s of column 8 join two 3-6 cells
const W_WING_ALONE_BOARD = candidateBoard("953860240127354986008029153875693421219400000034015090781040369540937812392006074");
const W_WING_ALONE_ENDS = cells([5, 5], [6, 9]);
const W_WING_ALONE_LINK_CELLS = cells([5, 7], [6, 7]);
const W_WING_ALONE_LINKS = [link([5, 5], [5, 7], 7, "weak"), link([5, 7], [6, 7], 7), link([6, 7], [6, 9], 7, "weak")];

export const W_WING: Lesson = {
    id: "wWing",
    steps: [
        {
            kind: "show",
            stage: "explain",
            board: W_WING_SHOW_BOARD,
            marks: { emphasized: [5], dimOthers: true },
            beats: [
                beat(key("wWing", "pairBeat1"), [5, 4], { pattern: [at(5, 4)] }),
                beat(key("wWing", "pairBeat2"), [8, 7], { pattern: [at(8, 7)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: W_WING_SHOW_BOARD,
            marks: { pattern: W_WING_SHOW_ENDS, emphasized: [5], dimOthers: true, range: rowOf(9) },
            beats: [
                beat(key("wWing", "linkRowBeat1"), [9, 4], { targets: [at(9, 4)] }),
                beat(key("wWing", "linkRowBeat2"), [9, 7], { targets: [at(9, 7)], links: [W_WING_SHOW_ROW_LINK] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: W_WING_SHOW_BOARD,
            marks: { ...W_WING_SHOW_MARKS, links: W_WING_SHOW_LINKS },
            beats: [
                beat(key("wWing", "caseOneBeat1"), [9, 4], { lit: [at(9, 4)] }),
                beat(key("wWing", "caseOneBeat2"), [5, 4], { lit: [at(5, 4)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: W_WING_SHOW_BOARD,
            marks: { ...W_WING_SHOW_MARKS, links: W_WING_SHOW_LINKS },
            beats: [
                beat(key("wWing", "caseTwoBeat1"), [9, 7], { lit: [at(9, 7)] }),
                beat(key("wWing", "caseTwoBeat2"), [8, 7], { lit: [at(8, 7)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: W_WING_SHOW_BOARD,
            marks: { ...W_WING_SHOW_MARKS, range: [...rowOf(5), ...columnOf(7)], links: W_WING_SHOW_LINKS },
            beats: [beat(key("wWing", "removeBeat1"), [5, 7], { eliminated: [removal(5, 7, 5)] })],
            technique: "wWing",
        },
        {
            kind: "pick",
            stage: "follow",
            board: W_WING_FOLLOW_BOARD,
            marks: { range: W_WING_FOLLOW_ENDS, dimOthers: true },
            targets: W_WING_FOLLOW_ENDS,
            promptKey: key("wWing", "pairPrompt"),
            successKey: key("wWing", "pairSuccess"),
            wrongKey: key("wWing", "pairWrong"),
            hints: [
                { textKey: key("wWing", "pairHintFirst"), marks: { lit: [at(4, 5)] } },
                { textKey: key("wWing", "pairHintSecond"), marks: { lit: W_WING_FOLLOW_ENDS } },
            ],
        },
        {
            kind: "pick",
            stage: "follow",
            board: W_WING_FOLLOW_BOARD,
            marks: { range: rowOf(5), pattern: W_WING_FOLLOW_ENDS, emphasized: [2], dimOthers: true },
            targets: W_WING_FOLLOW_LINK_CELLS,
            promptKey: key("wWing", "pickPrompt"),
            successKey: key("wWing", "pickSuccess"),
            wrongKey: key("wWing", "pickWrong"),
            hints: [
                { textKey: key("wWing", "pickHintLook"), marks: { noteDigit: 2 } },
                { textKey: key("wWing", "pickHintRow"), marks: { lit: W_WING_FOLLOW_LINK_CELLS } },
            ],
        },
        {
            kind: "remove",
            stage: "follow",
            board: W_WING_FOLLOW_BOARD,
            marks: {
                range: [...columnOf(5), ...rowOf(7)],
                pattern: W_WING_FOLLOW_ENDS,
                targets: W_WING_FOLLOW_LINK_CELLS,
                links: [link([4, 5], [5, 4], 2, "weak"), link([5, 4], [5, 9], 2), link([5, 9], [7, 9], 2, "weak")],
                emphasized: [5],
                dimOthers: true,
            },
            removals: [removal(7, 5, 5)],
            pattern: W_WING_FOLLOW_ENDS,
            digits: [5],
            technique: "wWing",
            promptKey: key("wWing", "removePrompt"),
            successKey: key("wWing", "removeSuccess"),
            keepKey: key("wWing", "keep"),
            wrongKey: key("wWing", "removeWrong"),
            hints: [
                { textKey: key("wWing", "removeHintLines") },
                { textKey: key("wWing", "removeHintAnswer"), marks: { lit: [at(7, 5)] } },
            ],
        },
        {
            kind: "pick",
            stage: "alone",
            board: W_WING_ALONE_BOARD,
            marks: { emphasized: [8] },
            targets: W_WING_ALONE_ENDS,
            promptKey: key("wWing", "alonePickPrompt"),
            wrongKey: key("wWing", "alonePickWrong"),
            successKey: key("wWing", "alonePickSuccess"),
            hints: [
                { textKey: key("wWing", "aloneHintPair") },
                { textKey: key("wWing", "aloneHintEnds"), marks: { pattern: W_WING_ALONE_ENDS, emphasized: [8] } },
            ],
        },
        {
            kind: "pick",
            stage: "alone",
            board: W_WING_ALONE_BOARD,
            marks: { pattern: W_WING_ALONE_ENDS, emphasized: [7] },
            targets: W_WING_ALONE_LINK_CELLS,
            promptKey: key("wWing", "aloneLinkPrompt"),
            wrongKey: key("wWing", "aloneLinkWrong"),
            successKey: key("wWing", "aloneLinkSuccess"),
            hints: [
                { textKey: key("wWing", "aloneHintLook"), marks: { range: columnOf(7), noteDigit: 7 } },
                { textKey: key("wWing", "aloneHintColumn"), marks: { range: columnOf(7), pattern: W_WING_ALONE_ENDS, targets: W_WING_ALONE_LINK_CELLS, links: W_WING_ALONE_LINKS, emphasized: [7] } },
            ],
        },
        {
            kind: "remove",
            stage: "alone",
            board: W_WING_ALONE_BOARD,
            marks: { pattern: W_WING_ALONE_ENDS, targets: W_WING_ALONE_LINK_CELLS, links: W_WING_ALONE_LINKS, emphasized: [8] },
            removals: [removal(5, 9, 8)],
            pattern: W_WING_ALONE_ENDS,
            digits: [8],
            technique: "wWing",
            promptKey: key("wWing", "alonePrompt"),
            successKey: key("wWing", "aloneSuccess"),
            keepKey: key("wWing", "keep"),
            wrongKey: key("wWing", "aloneWrong"),
            hints: [
                { textKey: key("wWing", "aloneHintLines"), marks: { range: [...rowOf(5), ...columnOf(9)] } },
                { textKey: key("wWing", "aloneHintAnswer"), marks: { lit: [at(5, 9)] } },
            ],
        },
        { kind: "done", stage: "done", board: W_WING_SHOW_BOARD, marks: {}, takeawayKey: key("wWing", "takeaway") },
    ],
};

// XYZ-Wing: the pivot at row 7, column 1 (3, 5, 9), with 3 shared by all three cells
const XYZ_WING_SHOW_BOARD = candidateBoard("798324516123856749645791382259138467007642951400579238000487600000963100000215800");
const XYZ_WING_SHOW_CELLS = cells([7, 1], [7, 9], [9, 1]);
const XYZ_WING_SHOW_LINKS = [link([7, 1], [7, 9], 5), link([7, 1], [9, 1], 9)];
const XYZ_WING_SHOW_MARKS = { pattern: XYZ_WING_SHOW_CELLS, links: XYZ_WING_SHOW_LINKS, emphasized: [3], dimOthers: true };

// WXYZ-Wing: the pivot at row 3, column 1 (6, 7, 8, 9), with 6 shared by all four cells
const WXYZ_WING_SHOW_BOARD = candidateBoard("010403709340789001000510340053107490420950137179340000001805924080204613204601875");

// The pivot at row 4, column 4 (4, 6, 7), with 6 shared
const XYZ_WING_FOLLOW_BOARD = candidateBoard("618943257395827614742000398200000130903001420150002870421569783839274561567008942");
const XYZ_WING_FOLLOW_CELLS = cells([4, 4], [4, 3], [5, 4]);

// The pivot at row 8, column 6 (2, 4, 5), with 2 shared
const XYZ_WING_ALONE_BOARD = candidateBoard("489001756615987234732060981940108507250749010178650490894016370367090100521070009");
const XYZ_WING_ALONE_CELLS = cells([8, 6], [7, 4], [8, 8]);
const XYZ_WING_ALONE_LINKS = [link([8, 6], [7, 4], 5), link([8, 6], [8, 8], 4)];

export const XYZ_WING: Lesson = {
    id: "xyzWing",
    steps: [
        {
            kind: "show",
            stage: "explain",
            board: XYZ_WING_SHOW_BOARD,
            marks: { dimOthers: true },
            beats: [
                beat(key("xyzWing", "pivotBeat1"), [7, 1], { pattern: [at(7, 1)] }),
                beat(key("xyzWing", "pivotBeat2"), [7, 1], {}),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: XYZ_WING_SHOW_BOARD,
            marks: { ...XYZ_WING_SHOW_MARKS, pattern: [at(7, 1)], links: [] },
            beats: [
                beat(key("xyzWing", "endsBeat1"), [7, 9], { pattern: [at(7, 9)], links: [link([7, 1], [7, 9], 5)] }),
                beat(key("xyzWing", "endsBeat2"), [9, 1], { pattern: [at(9, 1)], links: [link([7, 1], [9, 1], 9)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: XYZ_WING_SHOW_BOARD,
            marks: XYZ_WING_SHOW_MARKS,
            beats: [
                beat(key("xyzWing", "caseFiveBeat1"), [7, 1], { lit: [at(7, 1)] }),
                beat(key("xyzWing", "caseFiveBeat2"), [7, 9], { lit: [at(7, 9)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: XYZ_WING_SHOW_BOARD,
            marks: XYZ_WING_SHOW_MARKS,
            beats: [
                beat(key("xyzWing", "caseNineBeat1"), [7, 1], { lit: [at(7, 1)] }),
                beat(key("xyzWing", "caseNineBeat2"), [9, 1], { lit: [at(9, 1)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: XYZ_WING_SHOW_BOARD,
            marks: XYZ_WING_SHOW_MARKS,
            beats: [
                beat(key("xyzWing", "casePivotBeat1"), [7, 1], { lit: [at(7, 1)] }),
                beat(key("xyzWing", "casePivotBeat2"), [7, 1], {}),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: XYZ_WING_SHOW_BOARD,
            marks: { ...XYZ_WING_SHOW_MARKS, range: [...rowOf(7), ...boxOf(7)] },
            beats: [beat(key("xyzWing", "removeBeat1"), [7, 2], { eliminated: [removal(7, 2, 3)] })],
            technique: "xyzWing",
        },
        {
            kind: "show",
            stage: "explain",
            board: WXYZ_WING_SHOW_BOARD,
            marks: { range: [...boxOf(1), ...columnOf(1)], emphasized: [6], dimOthers: true },
            beats: [
                beat(key("xyzWing", "wxyzBeat1"), [3, 1], { pattern: [at(3, 1)] }),
                beat(key("xyzWing", "wxyzBeat2"), [4, 1], {
                    pattern: cells([3, 2], [4, 1], [7, 1]),
                    links: [link([3, 1], [3, 2], 9), link([3, 1], [4, 1], 8), link([3, 1], [7, 1], 7)],
                }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: WXYZ_WING_SHOW_BOARD,
            marks: {
                range: [...boxOf(1), ...columnOf(1)],
                pattern: cells([3, 1], [3, 2], [4, 1], [7, 1]),
                links: [link([3, 1], [3, 2], 9), link([3, 1], [4, 1], 8), link([3, 1], [7, 1], 7)],
                emphasized: [6],
                dimOthers: true,
            },
            beats: [beat(key("xyzWing", "wxyzRemoveBeat1"), [1, 1], { eliminated: [removal(1, 1, 6)] })],
            technique: "wxyzWing",
        },
        {
            kind: "pick",
            stage: "follow",
            board: XYZ_WING_FOLLOW_BOARD,
            marks: { range: [...rowOf(4), ...boxOf(5)], dimOthers: true },
            targets: XYZ_WING_FOLLOW_CELLS,
            order: { rule: "pivotFirst", key: key("xyzWing", "pickOrder") },
            promptKey: key("xyzWing", "pickPrompt"),
            successKey: key("xyzWing", "pickSuccess"),
            wrongKey: key("xyzWing", "pickWrong"),
            hints: [
                { textKey: key("xyzWing", "pickHintRow"), marks: { range: rowOf(4) } },
                { textKey: key("xyzWing", "pickHintBox"), marks: { range: boxOf(5) } },
                { textKey: key("xyzWing", "pickHintAnswer"), marks: { lit: XYZ_WING_FOLLOW_CELLS } },
            ],
        },
        {
            kind: "remove",
            stage: "follow",
            board: XYZ_WING_FOLLOW_BOARD,
            marks: {
                range: [...rowOf(4), ...boxOf(5)],
                pattern: XYZ_WING_FOLLOW_CELLS,
                links: [link([4, 4], [4, 3], 4), link([4, 4], [5, 4], 7)],
                emphasized: [6],
                dimOthers: true,
            },
            removals: [removal(4, 6, 6)],
            pattern: XYZ_WING_FOLLOW_CELLS,
            digits: [6],
            technique: "xyzWing",
            promptKey: key("xyzWing", "removePrompt"),
            successKey: key("xyzWing", "removeSuccess"),
            keepKey: key("xyzWing", "keep"),
            wrongKey: key("xyzWing", "removeWrong"),
            hints: [
                { textKey: key("xyzWing", "removeHintLines") },
                { textKey: key("xyzWing", "removeHintAnswer"), marks: { lit: [at(4, 6)] } },
            ],
        },
        {
            kind: "pick",
            stage: "alone",
            board: XYZ_WING_ALONE_BOARD,
            marks: { emphasized: [2] },
            targets: XYZ_WING_ALONE_CELLS,
            order: { rule: "pivotFirst", key: key("xyzWing", "pickOrder") },
            promptKey: key("xyzWing", "alonePickPrompt"),
            wrongKey: key("xyzWing", "alonePickWrong"),
            successKey: key("xyzWing", "alonePickSuccess"),
            hints: [
                { textKey: key("xyzWing", "aloneHintPivot"), marks: { pattern: [at(8, 6)] } },
                { textKey: key("xyzWing", "aloneHintEnds"), marks: { pattern: XYZ_WING_ALONE_CELLS, links: XYZ_WING_ALONE_LINKS, emphasized: [2] } },
            ],
        },
        {
            kind: "remove",
            stage: "alone",
            board: XYZ_WING_ALONE_BOARD,
            marks: { pattern: XYZ_WING_ALONE_CELLS, links: XYZ_WING_ALONE_LINKS, emphasized: [2] },
            removals: [removal(8, 4, 2)],
            pattern: XYZ_WING_ALONE_CELLS,
            digits: [2],
            technique: "xyzWing",
            promptKey: key("xyzWing", "alonePrompt"),
            successKey: key("xyzWing", "aloneSuccess"),
            keepKey: key("xyzWing", "keep"),
            wrongKey: key("xyzWing", "aloneWrong"),
            hints: [
                { textKey: key("xyzWing", "aloneHintEnds"), marks: { pattern: XYZ_WING_ALONE_CELLS, links: XYZ_WING_ALONE_LINKS, emphasized: [2] } },
                { textKey: key("xyzWing", "aloneHintAnswer"), marks: { pattern: XYZ_WING_ALONE_CELLS, links: XYZ_WING_ALONE_LINKS, emphasized: [2], lit: [at(8, 4)] } },
            ],
        },
        { kind: "done", stage: "done", board: XYZ_WING_SHOW_BOARD, marks: {}, takeawayKey: key("xyzWing", "takeaway") },
    ],
};

// X-Chain: the 7s of row 1 and of column 8, joined in box 3
const X_CHAIN_SHOW_BOARD = candidateBoard("541390060620541300930026541179652834264030105853014026495283617316475080782169453");
const X_CHAIN_SHOW_CELLS = cells([1, 6], [1, 7], [2, 8], [5, 8]);
const X_CHAIN_SHOW_LINKS = [link([1, 6], [1, 7], 7), link([1, 7], [2, 8], 7, "weak"), link([2, 8], [5, 8], 7)];
const X_CHAIN_SHOW_MARKS = { noteDigit: 7, emphasized: [7], dimOthers: true };

// The 2s of row 1 and of column 2, joined in box 1
const X_CHAIN_FOLLOW_BOARD = candidateBoard("780140653401035978300070241173564829096017435004390167038401796910706384647983512");
const X_CHAIN_FOLLOW_CELLS = cells([1, 6], [1, 3], [2, 2], [6, 2]);

// The 3s of row 1 and of column 7, joined in box 3. Other short chains remove other 3s here, so the prompt names row 4.
const X_CHAIN_ALONE_BOARD = candidateBoard("409506870705040096638719542941600050287051960563097200352964000894173625176285439");
const X_CHAIN_ALONE_CELLS = cells([1, 5], [1, 9], [2, 7], [4, 7]);
const X_CHAIN_ALONE_LINKS = [link([1, 5], [1, 9], 3), link([1, 9], [2, 7], 3, "weak"), link([2, 7], [4, 7], 3)];

export const X_CHAIN: Lesson = {
    id: "xChain",
    steps: [
        {
            kind: "show",
            stage: "explain",
            board: X_CHAIN_SHOW_BOARD,
            marks: { ...X_CHAIN_SHOW_MARKS, range: rowOf(1) },
            beats: [
                beat(key("xChain", "strongRowBeat1"), [1, 6], { pattern: [at(1, 6)] }),
                beat(key("xChain", "strongRowBeat2"), [1, 7], { pattern: [at(1, 7)], links: [X_CHAIN_SHOW_LINKS[0]] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: X_CHAIN_SHOW_BOARD,
            marks: { ...X_CHAIN_SHOW_MARKS, range: rowOf(1), pattern: cells([1, 6], [1, 7]), links: [X_CHAIN_SHOW_LINKS[0]] },
            beats: [
                beat(key("xChain", "strongColumnBeat1"), [2, 8], { range: columnOf(8), pattern: [at(2, 8)] }),
                beat(key("xChain", "strongColumnBeat2"), [5, 8], { pattern: [at(5, 8)], links: [X_CHAIN_SHOW_LINKS[2]] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: X_CHAIN_SHOW_BOARD,
            marks: { ...X_CHAIN_SHOW_MARKS, range: boxOf(3), pattern: X_CHAIN_SHOW_CELLS, links: X_CHAIN_SHOW_LINKS },
            textKey: key("xChain", "weak"),
        },
        {
            kind: "show",
            stage: "explain",
            board: X_CHAIN_SHOW_BOARD,
            marks: { ...X_CHAIN_SHOW_MARKS, pattern: X_CHAIN_SHOW_CELLS, links: X_CHAIN_SHOW_LINKS },
            beats: [
                beat(key("xChain", "followBeat1"), [1, 7], { lit: [at(1, 7)] }),
                beat(key("xChain", "followBeat2"), [5, 8], { lit: [at(5, 8)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: X_CHAIN_SHOW_BOARD,
            marks: { ...X_CHAIN_SHOW_MARKS, pattern: X_CHAIN_SHOW_CELLS, links: X_CHAIN_SHOW_LINKS },
            beats: [
                beat(key("xChain", "endsBeat1"), [1, 6], { lit: [at(1, 6)] }),
                beat(key("xChain", "endsBeat2"), [5, 8], { lit: [at(5, 8)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: X_CHAIN_SHOW_BOARD,
            marks: { ...X_CHAIN_SHOW_MARKS, range: [...rowOf(5), ...columnOf(6)], pattern: X_CHAIN_SHOW_CELLS, links: X_CHAIN_SHOW_LINKS },
            beats: [beat(key("xChain", "removeBeat1"), [5, 6], { eliminated: [removal(5, 6, 7)] })],
            technique: "xChain",
        },
        {
            kind: "pick",
            stage: "follow",
            board: X_CHAIN_FOLLOW_BOARD,
            marks: { range: [...rowOf(1), ...columnOf(2)], noteDigit: 2, emphasized: [2], dimOthers: true },
            targets: X_CHAIN_FOLLOW_CELLS,
            order: { rule: "chain", key: key("xChain", "pickOrder") },
            promptKey: key("xChain", "pickPrompt"),
            successKey: key("xChain", "pickSuccess"),
            wrongKey: key("xChain", "pickWrong"),
            hints: [
                { textKey: key("xChain", "pickHintRow"), marks: { lit: cells([1, 3], [1, 6]) } },
                { textKey: key("xChain", "pickHintColumn"), marks: { lit: X_CHAIN_FOLLOW_CELLS } },
            ],
        },
        {
            kind: "remove",
            stage: "follow",
            board: X_CHAIN_FOLLOW_BOARD,
            marks: {
                range: [...columnOf(6), ...rowOf(6)],
                pattern: X_CHAIN_FOLLOW_CELLS,
                noteDigit: 2,
                emphasized: [2],
                links: [link([1, 6], [1, 3], 2), link([1, 3], [2, 2], 2, "weak"), link([2, 2], [6, 2], 2)],
                dimOthers: true,
            },
            removals: [removal(6, 6, 2)],
            pattern: X_CHAIN_FOLLOW_CELLS,
            digits: [2],
            technique: "xChain",
            promptKey: key("xChain", "removePrompt"),
            successKey: key("xChain", "removeSuccess"),
            keepKey: key("xChain", "keep"),
            wrongKey: key("xChain", "removeWrong"),
            hints: [
                { textKey: key("xChain", "removeHintLines") },
                { textKey: key("xChain", "removeHintAnswer"), marks: { lit: [at(6, 6)] } },
            ],
        },
        {
            kind: "pick",
            stage: "alone",
            board: X_CHAIN_ALONE_BOARD,
            marks: { noteDigit: 3, emphasized: [3] },
            targets: X_CHAIN_ALONE_CELLS,
            order: { rule: "chain", key: key("xChain", "pickOrder") },
            promptKey: key("xChain", "alonePickPrompt"),
            wrongKey: key("xChain", "alonePickWrong"),
            successKey: key("xChain", "alonePickSuccess"),
            hints: [
                { textKey: key("xChain", "aloneHintLines"), marks: { range: [...rowOf(1), ...columnOf(7)] } },
                { textKey: key("xChain", "aloneHintBox"), marks: { pattern: X_CHAIN_ALONE_CELLS, links: X_CHAIN_ALONE_LINKS, emphasized: [3] } },
            ],
        },
        {
            kind: "remove",
            stage: "alone",
            board: X_CHAIN_ALONE_BOARD,
            marks: { range: rowOf(4), pattern: X_CHAIN_ALONE_CELLS, links: X_CHAIN_ALONE_LINKS, noteDigit: 3, emphasized: [3] },
            removals: [removal(4, 5, 3)],
            pattern: X_CHAIN_ALONE_CELLS,
            digits: [3],
            technique: "xChain",
            promptKey: key("xChain", "alonePrompt"),
            successKey: key("xChain", "aloneSuccess"),
            keepKey: key("xChain", "keep"),
            wrongKey: key("xChain", "aloneWrong"),
            hints: [
                { textKey: key("xChain", "aloneHintBox"), marks: { pattern: X_CHAIN_ALONE_CELLS, links: X_CHAIN_ALONE_LINKS, emphasized: [3] } },
                { textKey: key("xChain", "aloneHintAnswer"), marks: { pattern: X_CHAIN_ALONE_CELLS, links: X_CHAIN_ALONE_LINKS, emphasized: [3], lit: [at(4, 5)] } },
            ],
        },
        { kind: "done", stage: "done", board: X_CHAIN_SHOW_BOARD, marks: {}, takeawayKey: key("xChain", "takeaway") },
    ],
};

// XY-Chain: six two-candidate cells, from row 2, column 5 to row 7, column 1, with 9 at both ends
const XY_CHAIN_SHOW_BOARD = candidateBoard("469182753731504028825370140174635080392748010586921437018407360657213894043800071");
const XY_CHAIN_SHOW_CELLS = cells([2, 5], [2, 7], [3, 9], [5, 9], [7, 9], [7, 1]);
const XY_CHAIN_SHOW_LINKS = [
    link([2, 5], [2, 7], 6),
    link([2, 7], [3, 9], 9),
    link([3, 9], [5, 9], 6),
    link([5, 9], [7, 9], 5),
    link([7, 9], [7, 1], 2),
];
const XY_CHAIN_SHOW_MARKS = { pattern: XY_CHAIN_SHOW_CELLS, dimOthers: true };

// Four cells, from row 4, column 1 to row 5, column 8, with 7 at both ends
const XY_CHAIN_FOLLOW_BOARD = candidateBoard("278100634435826719916437285092301400301600900004902351147268593009713840803500107", removal(4, 1, 6));
const XY_CHAIN_FOLLOW_CELLS = cells([4, 1], [5, 2], [5, 9], [5, 8]);

// Five cells, from row 4, column 1 to row 5, column 8, with 1 at both ends: the only chain that removes a 1 here
const XY_CHAIN_ALONE_BOARD = candidateBoard("246080937985376124731492568050769002670000009090000756429853671813627495567914283");
const XY_CHAIN_ALONE_CELLS = cells([4, 1], [4, 7], [5, 7], [5, 5], [5, 8]);
const XY_CHAIN_ALONE_LINKS = [link([4, 1], [4, 7], 3), link([4, 7], [5, 7], 8), link([5, 7], [5, 5], 3), link([5, 5], [5, 8], 4)];

export const XY_CHAIN: Lesson = {
    id: "xyChain",
    steps: [
        {
            kind: "show",
            stage: "explain",
            board: XY_CHAIN_SHOW_BOARD,
            marks: { dimOthers: true },
            // Each cell joins with the link that reaches it
            beats: XY_CHAIN_SHOW_CELLS.map((cell, index) => ({
                textKey: key("xyChain", `cellsBeat${index + 1}`),
                points: cell,
                marks: { pattern: [cell], links: XY_CHAIN_SHOW_LINKS.slice(index - 1, index) },
            })),
        },
        {
            kind: "show",
            stage: "explain",
            board: XY_CHAIN_SHOW_BOARD,
            marks: XY_CHAIN_SHOW_MARKS,
            beats: [
                beat(key("xyChain", "startBeat1"), [2, 5], { lit: [at(2, 5)] }),
                beat(key("xyChain", "startBeat2"), [2, 7], { lit: [at(2, 7)], links: XY_CHAIN_SHOW_LINKS.slice(0, 1) }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: XY_CHAIN_SHOW_BOARD,
            marks: { ...XY_CHAIN_SHOW_MARKS, links: XY_CHAIN_SHOW_LINKS.slice(0, 1) },
            beats: [
                beat(key("xyChain", "middleBeat1"), [3, 9], { lit: [at(3, 9)], links: XY_CHAIN_SHOW_LINKS.slice(1, 2) }),
                beat(key("xyChain", "middleBeat2"), [5, 9], { lit: [at(5, 9)], links: XY_CHAIN_SHOW_LINKS.slice(2, 3) }),
                beat(key("xyChain", "middleBeat3"), [7, 9], { lit: [at(7, 9)], links: XY_CHAIN_SHOW_LINKS.slice(3, 4) }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: XY_CHAIN_SHOW_BOARD,
            marks: { ...XY_CHAIN_SHOW_MARKS, links: XY_CHAIN_SHOW_LINKS.slice(0, 4) },
            beats: [beat(key("xyChain", "lastBeat1"), [7, 1], { lit: [at(7, 1)], links: XY_CHAIN_SHOW_LINKS.slice(4) })],
        },
        {
            kind: "show",
            stage: "explain",
            board: XY_CHAIN_SHOW_BOARD,
            marks: { ...XY_CHAIN_SHOW_MARKS, links: XY_CHAIN_SHOW_LINKS, emphasized: [9] },
            beats: [
                beat(key("xyChain", "endsBeat1"), [2, 5], { lit: [at(2, 5)] }),
                beat(key("xyChain", "endsBeat2"), [7, 1], { lit: [at(7, 1)] }),
            ],
        },
        {
            kind: "show",
            stage: "explain",
            board: XY_CHAIN_SHOW_BOARD,
            marks: { ...XY_CHAIN_SHOW_MARKS, range: [...columnOf(5), ...rowOf(7)], links: XY_CHAIN_SHOW_LINKS, emphasized: [9] },
            beats: [beat(key("xyChain", "removeBeat1"), [7, 5], { eliminated: [removal(7, 5, 9)] })],
            technique: "xyChain",
        },
        {
            kind: "pick",
            stage: "follow",
            board: XY_CHAIN_FOLLOW_BOARD,
            marks: { range: [...rowOf(5), at(4, 1)], dimOthers: true },
            targets: XY_CHAIN_FOLLOW_CELLS,
            order: { rule: "chain", key: key("xyChain", "pickOrder") },
            promptKey: key("xyChain", "pickPrompt"),
            successKey: key("xyChain", "pickSuccess"),
            wrongKey: key("xyChain", "pickWrong"),
            hints: [
                { textKey: key("xyChain", "pickHintStart"), marks: { lit: cells([4, 1], [5, 2]) } },
                { textKey: key("xyChain", "pickHintRest"), marks: { lit: XY_CHAIN_FOLLOW_CELLS } },
            ],
        },
        {
            kind: "remove",
            stage: "follow",
            board: XY_CHAIN_FOLLOW_BOARD,
            marks: {
                range: [...rowOf(4), ...columnOf(8)],
                pattern: XY_CHAIN_FOLLOW_CELLS,
                links: [link([4, 1], [5, 2], 5), link([5, 2], [5, 9], 8), link([5, 9], [5, 8], 2)],
                emphasized: [7],
                dimOthers: true,
            },
            removals: [removal(4, 8, 7)],
            pattern: XY_CHAIN_FOLLOW_CELLS,
            digits: [7],
            technique: "xyChain",
            promptKey: key("xyChain", "removePrompt"),
            successKey: key("xyChain", "removeSuccess"),
            keepKey: key("xyChain", "keep"),
            wrongKey: key("xyChain", "removeWrong"),
            hints: [
                { textKey: key("xyChain", "removeHintLines") },
                { textKey: key("xyChain", "removeHintAnswer"), marks: { lit: [at(4, 8)] } },
            ],
        },
        {
            kind: "pick",
            stage: "alone",
            board: XY_CHAIN_ALONE_BOARD,
            marks: { emphasized: [1] },
            targets: XY_CHAIN_ALONE_CELLS,
            order: { rule: "chain", key: key("xyChain", "pickOrder") },
            promptKey: key("xyChain", "alonePickPrompt"),
            wrongKey: key("xyChain", "alonePickWrong"),
            successKey: key("xyChain", "alonePickSuccess"),
            hints: [
                { textKey: key("xyChain", "aloneHintStart"), marks: { pattern: [at(4, 1)], emphasized: [1] } },
                { textKey: key("xyChain", "aloneHintPath"), marks: { pattern: XY_CHAIN_ALONE_CELLS, links: XY_CHAIN_ALONE_LINKS, emphasized: [1] } },
            ],
        },
        {
            kind: "remove",
            stage: "alone",
            board: XY_CHAIN_ALONE_BOARD,
            marks: { pattern: XY_CHAIN_ALONE_CELLS, links: XY_CHAIN_ALONE_LINKS, emphasized: [1] },
            removals: [removal(4, 8, 1)],
            pattern: XY_CHAIN_ALONE_CELLS,
            digits: [1],
            technique: "xyChain",
            promptKey: key("xyChain", "alonePrompt"),
            successKey: key("xyChain", "aloneSuccess"),
            keepKey: key("xyChain", "keep"),
            wrongKey: key("xyChain", "aloneWrong"),
            hints: [
                { textKey: key("xyChain", "aloneHintPath"), marks: { pattern: XY_CHAIN_ALONE_CELLS, links: XY_CHAIN_ALONE_LINKS, emphasized: [1] } },
                { textKey: key("xyChain", "aloneHintAnswer"), marks: { pattern: XY_CHAIN_ALONE_CELLS, links: XY_CHAIN_ALONE_LINKS, emphasized: [1], lit: [at(4, 8)] } },
            ],
        },
        { kind: "done", stage: "done", board: XY_CHAIN_SHOW_BOARD, marks: {}, takeawayKey: key("xyChain", "takeaway") },
    ],
};

export const HARD_LESSONS: Record<"xWing" | "fish" | "xyWing" | "wWing" | "xyzWing" | "xChain" | "xyChain", Lesson> = {
    xWing: X_WING,
    fish: FISH,
    xyWing: XY_WING,
    wWing: W_WING,
    xyzWing: XYZ_WING,
    xChain: X_CHAIN,
    xyChain: XY_CHAIN,
};

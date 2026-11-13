import { cells, link, removal } from "@/domain/lessons/content/helpers";
import type { StepMarks } from "@/domain/lessons/Lesson";

/**
 * The marks of the steps that light up in beats, as each step showed them before it had beats (2026-11-13),
 * keyed `<lesson>.<step>`. A step's base marks with every beat added must show the same board.
 */
export const MARKS_BEFORE_BEATS: Readonly<Record<string, StepMarks>> = {
    "nakedSubset.threeCells": {
        pattern: cells([1, 3], [1, 4], [1, 9]),
        emphasized: [1, 7, 8],
        dimOthers: true,
    },
    "hiddenSubset.remove": {
        range: cells([8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 6], [8, 7], [8, 8], [8, 9]),
        pattern: cells([8, 2], [8, 8], [8, 9]),
        emphasized: [5, 7, 8],
        eliminated: [removal(8, 8, 1), removal(8, 9, 1)],
        dimOthers: true,
    },
    "xWing.caseOne": {
        noteDigit: 4,
        emphasized: [4],
        dimOthers: true,
        pattern: cells([1, 3], [1, 7], [7, 3], [7, 7]),
        lit: cells([1, 3], [7, 7]),
        links: [link([1, 3], [1, 7], 4), link([7, 3], [7, 7], 4), link([1, 3], [7, 3], 4, "weak"), link([1, 7], [7, 7], 4, "weak")],
    },
    "xWing.caseTwo": {
        noteDigit: 4,
        emphasized: [4],
        dimOthers: true,
        pattern: cells([1, 3], [1, 7], [7, 3], [7, 7]),
        lit: cells([1, 7], [7, 3]),
        links: [link([1, 3], [1, 7], 4), link([7, 3], [7, 7], 4), link([1, 3], [7, 3], 4, "weak"), link([1, 7], [7, 7], 4, "weak")],
    },
    "fish.caseOne": {
        pattern: cells([1, 1], [1, 8], [3, 4], [3, 8], [6, 1], [6, 4]),
        noteDigit: 9,
        emphasized: [9],
        dimOthers: true,
        lit: cells([1, 1], [3, 8], [6, 4]),
        links: [link([1, 1], [1, 8], 9), link([3, 4], [3, 8], 9), link([6, 1], [6, 4], 9), link([1, 1], [6, 1], 9, "weak"), link([3, 4], [6, 4], 9, "weak"), link([1, 8], [3, 8], 9, "weak")],
    },
    "fish.caseTwo": {
        pattern: cells([1, 1], [1, 8], [3, 4], [3, 8], [6, 1], [6, 4]),
        noteDigit: 9,
        emphasized: [9],
        dimOthers: true,
        lit: cells([1, 8], [3, 4], [6, 1]),
        links: [link([1, 1], [1, 8], 9), link([3, 4], [3, 8], 9), link([6, 1], [6, 4], 9), link([1, 1], [6, 1], 9, "weak"), link([3, 4], [6, 4], 9, "weak"), link([1, 8], [3, 8], 9, "weak")],
    },
    "xyWing.ends": {
        pattern: cells([8, 4], [8, 1], [4, 4]),
        links: [link([8, 4], [8, 1], 5), link([8, 4], [4, 4], 7)],
        emphasized: [3],
        dimOthers: true,
    },
    "xyWing.caseOne": {
        pattern: cells([8, 4], [8, 1], [4, 4]),
        links: [link([8, 4], [8, 1], 5), link([8, 4], [4, 4], 7)],
        emphasized: [3],
        dimOthers: true,
        lit: cells([8, 4], [8, 1]),
    },
    "xyWing.caseTwo": {
        pattern: cells([8, 4], [8, 1], [4, 4]),
        links: [link([8, 4], [8, 1], 5), link([8, 4], [4, 4], 7)],
        emphasized: [3],
        dimOthers: true,
        lit: cells([8, 4], [4, 4]),
    },
    "wWing.caseOne": {
        pattern: cells([5, 4], [8, 7]),
        targets: cells([9, 4], [9, 7]),
        emphasized: [5],
        dimOthers: true,
        lit: cells([9, 4], [5, 4]),
        links: [link([5, 4], [9, 4], 8, "weak"), link([9, 4], [9, 7], 8), link([9, 7], [8, 7], 8, "weak")],
    },
    "wWing.caseTwo": {
        pattern: cells([5, 4], [8, 7]),
        targets: cells([9, 4], [9, 7]),
        emphasized: [5],
        dimOthers: true,
        lit: cells([9, 7], [8, 7]),
        links: [link([5, 4], [9, 4], 8, "weak"), link([9, 4], [9, 7], 8), link([9, 7], [8, 7], 8, "weak")],
    },
    "xyzWing.ends": {
        pattern: cells([7, 1], [7, 9], [9, 1]),
        links: [link([7, 1], [7, 9], 5), link([7, 1], [9, 1], 9)],
        emphasized: [3],
        dimOthers: true,
    },
    "xChain.ends": {
        noteDigit: 7,
        emphasized: [7],
        dimOthers: true,
        pattern: cells([1, 6], [1, 7], [2, 8], [5, 8]),
        lit: cells([1, 6], [5, 8]),
        links: [link([1, 6], [1, 7], 7), link([1, 7], [2, 8], 7, "weak"), link([2, 8], [5, 8], 7)],
    },
    "xyChain.cells": {
        pattern: cells([2, 5], [2, 7], [3, 9], [5, 9], [7, 9], [7, 1]),
        dimOthers: true,
        links: [link([2, 5], [2, 7], 6), link([2, 7], [3, 9], 9), link([3, 9], [5, 9], 6), link([5, 9], [7, 9], 5), link([7, 9], [7, 1], 2)],
    },
    "xyChain.start": {
        pattern: cells([2, 5], [2, 7], [3, 9], [5, 9], [7, 9], [7, 1]),
        dimOthers: true,
        lit: cells([2, 5], [2, 7]),
        links: [link([2, 5], [2, 7], 6)],
    },
    "xyChain.middle": {
        pattern: cells([2, 5], [2, 7], [3, 9], [5, 9], [7, 9], [7, 1]),
        dimOthers: true,
        lit: cells([3, 9], [5, 9], [7, 9]),
        links: [link([2, 5], [2, 7], 6), link([2, 7], [3, 9], 9), link([3, 9], [5, 9], 6), link([5, 9], [7, 9], 5)],
    },
    "xyChain.ends": {
        pattern: cells([2, 5], [2, 7], [3, 9], [5, 9], [7, 9], [7, 1]),
        dimOthers: true,
        lit: cells([2, 5], [7, 1]),
        links: [link([2, 5], [2, 7], 6), link([2, 7], [3, 9], 9), link([3, 9], [5, 9], 6), link([5, 9], [7, 9], 5), link([7, 9], [7, 1], 2)],
        emphasized: [9],
    },
};

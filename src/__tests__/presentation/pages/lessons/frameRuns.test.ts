import { frameRuns } from "@/presentation/pages/lessons/frameRuns";

const cell = (row: number, column: number) => ({ row, column });

describe("frameRuns", () => {
    it("should go round a box in one frame", () => {
        const box = Array.from({ length: 9 }, (_, index) => cell(Math.floor(index / 3), index % 3));

        expect(frameRuns(box)).toEqual([{ top: 0, left: 0, bottom: 2, right: 2 }]);
    });

    it("should go round cells side by side in a line in one frame", () => {
        expect(frameRuns([cell(8, 8), cell(8, 6), cell(8, 7)])).toEqual([{ top: 8, left: 6, bottom: 8, right: 8 }]);
    });

    it("should frame cells apart, or only corner to corner, one by one, row by row", () => {
        expect(frameRuns([cell(6, 7), cell(0, 6), cell(1, 7)])).toEqual([
            { top: 0, left: 6, bottom: 0, right: 6 },
            { top: 1, left: 7, bottom: 1, right: 7 },
            { top: 6, left: 7, bottom: 6, right: 7 },
        ]);
    });

    it("should frame a cell named twice once", () => {
        expect(frameRuns([cell(3, 3), cell(3, 3)])).toEqual([{ top: 3, left: 3, bottom: 3, right: 3 }]);
    });

    it("should frame nothing without cells", () => {
        expect(frameRuns([])).toEqual([]);
    });
});

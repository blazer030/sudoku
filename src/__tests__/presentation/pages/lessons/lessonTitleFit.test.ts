import { fitLessonTitle, lessonTitleRoom, LESSON_TITLE_FLOOR_PX } from "@/presentation/pages/lessons/lessonTitleFit";

describe("the lesson header's title fit", () => {
    describe("its room", () => {
        it("should keep the centred title 8px from the wider of the two actions on both sides", () => {
            // 350 across, Back 70 and Skip to end 80: the title stays centred, so the wider action sets both sides
            expect(lessonTitleRoom({ header: 350, back: 70, skip: 80 })).toBe(350 - 2 * (80 + 8));
        });

        it("should measure from Back alone once Skip to end is gone", () => {
            expect(lessonTitleRoom({ header: 350, back: 70, skip: 0 })).toBe(350 - 2 * (70 + 8));
        });
    });

    describe("its size", () => {
        it("should keep the style's size when the title fits", () => {
            expect(fitLessonTitle({ natural: 150, base: 18, room: 174 })).toEqual({ size: 18, truncated: false });
        });

        it("should shrink the size by the room it lacks, rounded down to half a pixel", () => {
            // 18px × 174 / 200 = 15.66, down to 15.5
            expect(fitLessonTitle({ natural: 200, base: 18, room: 174 })).toEqual({ size: 15.5, truncated: false });
        });

        it("should stop at the floor and cut the rest with an ellipsis", () => {
            expect(fitLessonTitle({ natural: 400, base: 18, room: 174 })).toEqual({ size: LESSON_TITLE_FLOOR_PX, truncated: true });
        });

        it("should not cut a title that fits right at the floor", () => {
            expect(fitLessonTitle({ natural: 18 * 10, base: 18, room: LESSON_TITLE_FLOOR_PX * 10 })).toEqual({ size: LESSON_TITLE_FLOOR_PX, truncated: false });
        });

        it("should keep a base already under the floor, only cutting when it must", () => {
            expect(fitLessonTitle({ natural: 100, base: 12, room: 174 })).toEqual({ size: 12, truncated: false });
        });
    });

    it("should set the floor at 13px", () => {
        expect(LESSON_TITLE_FLOOR_PX).toBe(13);
    });
});

import { frameAround, SETTINGS_FRAME_GAP, settingsSceneScale } from "@/presentation/pages/lessons/settingsSceneLayout";

describe("settingsSceneScale", () => {
    it("should leave a scene that fits the board's place at its size", () => {
        expect(settingsSceneScale(296, 374)).toBe(1);
        expect(settingsSceneScale(374, 374)).toBe(1);
    });

    it("should scale a scene taller than the board's place down to its height", () => {
        expect(settingsSceneScale(400, 300)).toBe(0.75);
    });

    it("should leave the scene at its size until the board's place is measured", () => {
        expect(settingsSceneScale(400, null)).toBe(1);
    });
});

describe("frameAround", () => {
    it("should frame nothing with no toggle framed", () => {
        expect(frameAround([])).toBeNull();
    });

    it("should go round one toggle, a gap out from it", () => {
        expect(frameAround([{ left: 10, top: 20, width: 100, height: 50 }])).toEqual({
            left: 10 - SETTINGS_FRAME_GAP,
            top: 20 - SETTINGS_FRAME_GAP,
            width: 100 + SETTINGS_FRAME_GAP * 2,
            height: 50 + SETTINGS_FRAME_GAP * 2,
        });
    });

    it("should go round toggles side by side as one box", () => {
        expect(frameAround([{ left: 0, top: 100, width: 140, height: 120 }, { left: 148, top: 100, width: 140, height: 120 }])).toEqual({
            left: -SETTINGS_FRAME_GAP,
            top: 100 - SETTINGS_FRAME_GAP,
            width: 288 + SETTINGS_FRAME_GAP * 2,
            height: 120 + SETTINGS_FRAME_GAP * 2,
        });
    });
});

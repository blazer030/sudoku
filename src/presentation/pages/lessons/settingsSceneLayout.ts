import type { Box } from "@/presentation/pages/lessons/coachPlacement";

/** How far the frame stands out from the toggles it goes round, in px. */
export const SETTINGS_FRAME_GAP = 6;

/** The scale that fits the scene's natural height into the board's place: 1 when it fits, never cut off when it doesn't. */
export const settingsSceneScale = (naturalHeight: number, placeHeight: number | null): number =>
    placeHeight === null || naturalHeight <= placeHeight ? 1 : placeHeight / naturalHeight;

/** The box round the framed toggles, `SETTINGS_FRAME_GAP` out from them on every side; null with none framed. */
export const frameAround = (tiles: readonly Box[]): Box | null => {
    if (tiles.length === 0) return null;
    const left = Math.min(...tiles.map(tile => tile.left));
    const top = Math.min(...tiles.map(tile => tile.top));
    const right = Math.max(...tiles.map(tile => tile.left + tile.width));
    const bottom = Math.max(...tiles.map(tile => tile.top + tile.height));
    return {
        left: left - SETTINGS_FRAME_GAP,
        top: top - SETTINGS_FRAME_GAP,
        width: right - left + SETTINGS_FRAME_GAP * 2,
        height: bottom - top + SETTINGS_FRAME_GAP * 2,
    };
};

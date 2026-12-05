import type { ControlBeat, LessonBeat, SettingsBeat } from "@/domain/lessons/Lesson";
import type { CellReference } from "@/domain/solver/SolveStep";

/**
 * What a beat's bubble points at: a cell of the board, the frame round the toggles of a beat told on the Settings
 * screen, or the frame round a control under the board.
 */
export type CoachTarget = { kind: "cell"; cell: CellReference } | { kind: "settingsFrame" } | { kind: "control" };

export interface CoachTargetInput {
    /** The beat shown, or null on a step not told in beats. */
    beat: LessonBeat | ControlBeat | SettingsBeat | null;
}

/** What the bubble points at, worked out from the step alone, without the screen. Null for no bubble. */
export const resolveCoachTarget = ({ beat }: CoachTargetInput): CoachTarget | null => {
    if (beat === null) return null;
    if ("points" in beat) return { kind: "cell", cell: beat.points };
    return "control" in beat ? { kind: "control" } : { kind: "settingsFrame" };
};

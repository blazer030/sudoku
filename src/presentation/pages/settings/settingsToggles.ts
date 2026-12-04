import type { Component } from "vue";
import { Crosshair, Eraser, Eye, Gamepad2, Hash, Highlighter, LayoutGrid, PencilLine, Sparkles, StickyNote } from "@/presentation/components/icon";

export type SettingsToggleKey =
    | "floatingDigitPad"
    | "doubleTapFill"
    | "autoNotesAtStart"
    | "autoRemoveNotes"
    | "highlightSameDigit"
    | "highlightScope"
    | "showRemainingCount"
    | "motionEffects";

export type SettingsToggleGroupId = "input" | "display";

export interface SettingsToggle {
    key: SettingsToggleKey;
    icon: Component;
}

export interface SettingsToggleGroup {
    id: SettingsToggleGroupId;
    icon: Component;
    toggles: readonly SettingsToggle[];
}

/**
 * The Settings screen's groups of toggles, in their order: a group's heading is `settings.groups.<id>`, a toggle's
 * words `settings.toggles.<key>`. The lessons draw a group from here too, so it looks as it does in Settings.
 */
export const SETTINGS_TOGGLE_GROUPS: readonly SettingsToggleGroup[] = [
    {
        id: "input",
        icon: Gamepad2,
        toggles: [
            { key: "floatingDigitPad", icon: LayoutGrid },
            { key: "doubleTapFill", icon: PencilLine },
            { key: "autoNotesAtStart", icon: StickyNote },
            { key: "autoRemoveNotes", icon: Eraser },
        ],
    },
    {
        id: "display",
        icon: Eye,
        toggles: [
            { key: "highlightSameDigit", icon: Highlighter },
            { key: "highlightScope", icon: Crosshair },
            { key: "showRemainingCount", icon: Hash },
            { key: "motionEffects", icon: Sparkles },
        ],
    },
];

export const settingsToggleGroup = (id: SettingsToggleGroupId): SettingsToggleGroup => {
    const group = SETTINGS_TOGGLE_GROUPS.find(candidate => candidate.id === id);
    if (group === undefined) throw new Error(`No settings group ${id}`);
    return group;
};

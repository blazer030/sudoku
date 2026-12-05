import { createDialog } from "@/presentation/composables/createDialog";

/** Asks before skipping to the end of a lesson not finished yet; Back, like a tap outside, keeps going. */
export const { provideDialog: provideLessonSkipDialog, useDialog: useLessonSkipDialog } =
    createDialog<undefined, "skip" | "keepGoing">({ dismissResult: "keepGoing" });

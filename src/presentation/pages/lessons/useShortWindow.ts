import { onScopeDispose, ref, type Ref } from "vue";

// The page's short-window line: below it the lesson's title shrinks, and its panel has room for a line or two
const SHORT_WINDOW = "(max-height: 719.98px)";

/** Whether the window is too short for a lesson's panel to hold more than a line or two; follows the window. */
export const useShortWindow = (): Readonly<Ref<boolean>> => {
    if (typeof window.matchMedia !== "function") return ref(false);
    const query = window.matchMedia(SHORT_WINDOW);
    const short = ref(query.matches);
    const update = (event: MediaQueryListEvent) => { short.value = event.matches; };
    query.addEventListener("change", update);
    onScopeDispose(() => { query.removeEventListener("change", update); });
    return short;
};

import { onBeforeUnmount, onMounted, watch, type Ref, type WatchSource } from "vue";

/** The smallest size a lesson's title shrinks to before the rest is cut with an ellipsis. */
export const LESSON_TITLE_FLOOR_PX = 13;

/** How far the title keeps from Back and from Skip to end. */
const ACTION_CLEARANCE_PX = 8;

/**
 * The width the title may take: it stays centred on the screen, so the wider action sets the room on both sides.
 * Skip to end is 0 wide on the closing step, which has none.
 */
export const lessonTitleRoom = ({ header, back, skip }: { header: number; back: number; skip: number }): number =>
    header - 2 * (Math.max(back, skip) + ACTION_CLEARANCE_PX);

/**
 * The size that fits a title `natural` wide at the style's `base` size into `room`: the base where it fits, else
 * smaller by the room it lacks (text widens with its size), down to the floor, where the rest is cut.
 */
export const fitLessonTitle = ({ natural, base, room }: { natural: number; base: number; room: number }): { size: number; truncated: boolean } => {
    if (natural <= room) return { size: base, truncated: false };
    const shrunk = Math.floor(base * room / natural * 2) / 2;
    const floor = Math.min(base, LESSON_TITLE_FLOOR_PX);
    if (shrunk >= floor) return { size: shrunk, truncated: false };
    return { size: floor, truncated: natural * floor / base > room };
};

/**
 * Keeps a lesson's title clear of the header's two actions, following the window, the style's faces as they load, and
 * `changes` (the title's words, Skip to end coming and going). The style's own size is its stylesheet's; only a shrunk
 * size is set on the element, on the style's own line height, and a cut one also clips its end with an ellipsis.
 */
export const useLessonTitleFit = (
    header: Ref<HTMLElement | null>,
    title: Ref<HTMLElement | null>,
    changes: WatchSource,
) => {
    const fit = () => {
        const headerElement = header.value;
        const titleElement = title.value;
        if (headerElement === null || titleElement === null) return;
        const width = (testId: string) => headerElement.querySelector(`[data-testid='${testId}']`)?.getBoundingClientRect().width ?? 0;
        for (const property of ["font-size", "line-height", "max-width", "overflow", "text-overflow"]) titleElement.style.removeProperty(property);
        delete titleElement.dataset.fit;
        // A window not laid out yet (or a test's) measures nothing
        if (headerElement.clientWidth === 0) return;
        const room = lessonTitleRoom({ header: headerElement.clientWidth, back: width("back-button"), skip: width("lesson-skip") });
        const style = getComputedStyle(titleElement);
        const base = Number.parseFloat(style.fontSize);
        const { size, truncated } = fitLessonTitle({ natural: titleElement.scrollWidth, base, room });
        if (size === base && !truncated) return;
        // The style's line is a share of its size; it is held at its own height, so the header (and the board under it)
        // stays where it is while the words shrink
        const line = style.lineHeight.endsWith("px") ? style.lineHeight : `${titleElement.getBoundingClientRect().height}px`;
        titleElement.style.fontSize = `${size}px`;
        titleElement.style.lineHeight = line;
        titleElement.dataset.fit = truncated ? "truncated" : "shrunk";
        if (!truncated) return;
        titleElement.style.maxWidth = `${room}px`;
        titleElement.style.overflow = "hidden";
        titleElement.style.textOverflow = "ellipsis";
    };

    // The header follows the window's width, and Back and Skip to end widen with the title when a style's faces load, so
    // watching them is enough. The title itself is not watched: fit resizes it, and an observer that resizes what it
    // watches makes the browser report a ResizeObserver loop. Its size can follow the window's height: hence `resize`
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(fit);
    // jsdom has no font faces
    const fontFaces = (document as { fonts?: FontFaceSet }).fonts;

    watch(changes, fit, { flush: "post" });

    onMounted(() => {
        fit();
        if (header.value !== null) {
            observer?.observe(header.value);
            for (const action of header.value.querySelectorAll("button")) observer?.observe(action);
        }
        window.addEventListener("resize", fit);
        fontFaces?.addEventListener("loadingdone", fit);
    });

    onBeforeUnmount(() => {
        observer?.disconnect();
        window.removeEventListener("resize", fit);
        fontFaces?.removeEventListener("loadingdone", fit);
    });
};

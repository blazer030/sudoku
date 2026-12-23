import { mount } from "@vue/test-utils";
import { defineComponent, h, ref } from "vue";
import { fitLessonTitle, lessonTitleRoom, LESSON_TITLE_FLOOR_PX, useLessonTitleFit } from "@/presentation/pages/lessons/lessonTitleFit";

// A header as the lesson screen lays it out: 350 across, Back 70 and Skip to end 80, a title `natural` wide at the style's
// 18px on a 28px line. jsdom lays nothing out, so the sizes are given
const mountHeader = (natural = 200) => {
    const Header = defineComponent({
        setup() {
            const header = ref<HTMLElement | null>(null);
            const title = ref<HTMLElement | null>(null);
            useLessonTitleFit(header, title, () => "");
            return () => h("div", { ref: header }, [
                h("button", { "data-testid": "back-button" }),
                h("span", { ref: title, "data-testid": "lesson-title" }),
                h("button", { "data-testid": "lesson-skip" }),
            ]);
        },
    });
    const widths: Record<string, number> = { "back-button": 70, "lesson-skip": 80 };
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(350);
    vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(natural);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
        return { width: widths[this.dataset.testid ?? ""] ?? 0 } as DOMRect;
    });
    // The stylesheet's size and line, the only two read; a size set on the element wins, and its line follows it unless held
    vi.spyOn(window, "getComputedStyle").mockImplementation((element) => {
        const inline = (element as HTMLElement).style;
        const lineHeight = inline.lineHeight || (inline.fontSize ? `${parseFloat(inline.fontSize) * 28 / 18}px` : "28px");
        return { fontSize: inline.fontSize || "18px", lineHeight } as unknown as CSSStyleDeclaration;
    });
    return mount(Header);
};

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

    describe("on the screen", () => {
        afterEach(() => {
            vi.restoreAllMocks();
            vi.unstubAllGlobals();
        });

        // The title's line sets the header's height, and the header's the board's place: shrinking the words must not
        // shorten the line
        it("should hold the style's line height while the title shrinks, so the header keeps its height", () => {
            const wrapper = mountHeader();
            const title = wrapper.get("[data-testid='lesson-title']").element as HTMLElement;

            expect(title.dataset.fit).toBe("shrunk");
            expect(parseFloat(title.style.fontSize)).toBeLessThan(18);
            expect(title.style.lineHeight).toBe("28px");
        });

        // An observer whose callback resizes what it watches makes the browser report an undelivered ResizeObserver loop
        it("should shrink the title once a style's wider faces load, resizing nothing it watches", () => {
            const watched = new Set<Element>();
            let resized: () => void = () => undefined;
            vi.stubGlobal("ResizeObserver", class {
                constructor(callback: () => void) { resized = callback; }
                observe(element: Element) { watched.add(element); }
                disconnect() { watched.clear(); }
            });
            const wrapper = mountHeader(150);
            const title = wrapper.get("[data-testid='lesson-title']").element as HTMLElement;
            expect(title.dataset.fit).toBeUndefined();

            vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(200);
            const stylesOf = (elements: Element[]) => elements.map(element => element.getAttribute("style"));
            const before = stylesOf([...watched]);
            resized();

            expect(title.dataset.fit).toBe("shrunk");
            expect(stylesOf([...watched])).toEqual(before);
        });

        // The style's size of the title can follow the window's height, which changes neither the header's width nor the actions'
        it("should fit the title again when the window changes size, until the screen is left", () => {
            const wrapper = mountHeader(150);
            const title = wrapper.get("[data-testid='lesson-title']").element as HTMLElement;
            const natural = vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(200);

            window.dispatchEvent(new Event("resize"));
            expect(title.dataset.fit).toBe("shrunk");

            wrapper.unmount();
            natural.mockClear();
            window.dispatchEvent(new Event("resize"));
            expect(natural).not.toHaveBeenCalled();
        });
    });

    it("should set the floor at 13px", () => {
        expect(LESSON_TITLE_FLOOR_PX).toBe(13);
    });
});

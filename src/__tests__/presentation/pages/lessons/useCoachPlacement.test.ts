import { visibleAcross } from "@/presentation/pages/lessons/useCoachPlacement";

const box = (left: number, width: number) =>
    ({ left, top: 0, width, height: 100, right: left + width, bottom: 100, x: left, y: 0, toJSON: () => ({}) }) as DOMRect;

// A page column inside a wider window, the lesson screen in it
const mountColumn = ({ window, column, screen, clips }: { window: number; column: { left: number; width: number }; screen: { left: number; width: number }; clips: boolean }) => {
    const page = document.createElement("div");
    const lessonScreen = document.createElement("div");
    page.append(lessonScreen);
    document.body.append(page);
    page.style.overflowX = clips ? "auto" : "visible";
    vi.spyOn(Element.prototype, "clientWidth", "get").mockImplementation(function (this: Element) {
        return this === document.documentElement ? window : 0;
    });
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
        if (this === page) return box(column.left, column.width);
        if (this === lessonScreen) return box(screen.left, screen.width);
        return box(0, 0);
    });
    return lessonScreen;
};

describe("visibleAcross", () => {
    afterEach(() => {
        vi.restoreAllMocks();
        document.body.innerHTML = "";
    });

    it("should give the whole screen on a phone, where the lesson screen is the screen", () => {
        const screen = mountColumn({ window: 390, column: { left: 0, width: 390 }, screen: { left: 0, width: 390 }, clips: true });

        expect(visibleAcross(screen)).toEqual({ left: 0, right: 390 });
    });

    // The lesson screen clips the bubble's layer: on a window wider than the page, the bubble shows only within it
    it("should give the lesson screen's own width on a window wider than the page", () => {
        const screen = mountColumn({ window: 768, column: { left: 64, width: 640 }, screen: { left: 64, width: 640 }, clips: false });

        expect(visibleAcross(screen)).toEqual({ left: 0, right: 640 });
    });

    it("should cut it to an ancestor that clips, and to the window", () => {
        const narrower = mountColumn({ window: 768, column: { left: 100, width: 500 }, screen: { left: 64, width: 640 }, clips: true });

        expect(visibleAcross(narrower)).toEqual({ left: 36, right: 536 });

        document.body.innerHTML = "";
        vi.restoreAllMocks();
        const pastTheWindow = mountColumn({ window: 600, column: { left: 0, width: 800 }, screen: { left: -50, width: 800 }, clips: false });

        expect(visibleAcross(pastTheWindow)).toEqual({ left: 50, right: 650 });
    });
});

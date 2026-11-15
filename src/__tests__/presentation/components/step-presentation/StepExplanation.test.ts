import { mount } from "@vue/test-utils";
import StepExplanation from "@/presentation/components/step-presentation/StepExplanation.vue";

// jsdom lays nothing out, so the measures are set by hand: a box of `box`px holding text laid out `text`px tall, its
// scroll height `scrolled`px (more than the text while a moving paragraph's transform reaches past it)
const measure = (element: HTMLElement, { box, text, scrolled = text, scrollTop = 0 }: { box: number; text: number; scrolled?: number; scrollTop?: number }) => {
    Object.defineProperty(element, "scrollHeight", { configurable: true, value: scrolled });
    Object.defineProperty(element, "clientHeight", { configurable: true, value: box });
    for (const paragraph of element.children) Object.defineProperty(paragraph, "offsetHeight", { configurable: true, value: text });
    element.scrollTop = scrollTop;
};
const overflowing = (element: HTMLElement, scrollTop: number) => {
    measure(element, { box: 40, text: 100, scrollTop });
};

describe("StepExplanation", () => {
    it("should fade the bottom edge while more of a long explanation lies below", async () => {
        const wrapper = mount(StepExplanation, { props: { stepKey: 1, testIdPrefix: "test" }, slots: { default: "words" } });
        const box = wrapper.get("[data-testid='test-explanation-region']");

        overflowing(box.element as HTMLElement, 0);
        await box.trigger("scroll");

        expect(box.classes()).toContain("step-explanation-fade");
        expect(box.classes()).not.toContain("step-explanation-fade-top");
    });

    // Kept to its end, an explanation that grows upward hides its start above, where its fade then goes
    it("should fade the top edge while the start of an explanation kept to its end lies above", async () => {
        const wrapper = mount(StepExplanation, { props: { stepKey: 1, testIdPrefix: "test", anchorEnd: true }, slots: { default: "words" } });
        const box = wrapper.get("[data-testid='test-explanation-region']");

        // A reversed column scrolls from 0 at its end to minus the overflow at its start
        overflowing(box.element as HTMLElement, 0);
        await box.trigger("scroll");
        expect(box.classes()).toContain("step-explanation-fade-top");
        expect(box.classes()).not.toContain("step-explanation-fade");

        overflowing(box.element as HTMLElement, -60);
        await box.trigger("scroll");
        expect(box.classes()).not.toContain("step-explanation-fade-top");
    });

    // A lesson beat adds a sentence to the slot without the explanation drawing itself again
    it("should look again when its words grow", async () => {
        const wrapper = mount(StepExplanation, { props: { stepKey: 1, testIdPrefix: "test", anchorEnd: true }, slots: { default: "<span>words</span>" } });
        const box = wrapper.get("[data-testid='test-explanation-region']");
        expect(box.classes()).not.toContain("step-explanation-fade-top");

        overflowing(box.element as HTMLElement, 0);
        box.element.querySelector("span")?.append(" and more words");
        await new Promise(resolve => setTimeout(resolve, 0));

        expect(box.classes()).toContain("step-explanation-fade-top");
    });

    // A new explanation slides in 4px from below; WebKit can still hold a sliver of that shift when the slide has ended,
    // so a fade judged by the scroll height stayed on a text that fits, with nothing to scroll (the owner's catch)
    it("should not fade an explanation that fits while its paragraph is still shifted", async () => {
        const wrapper = mount(StepExplanation, { props: { stepKey: 1, testIdPrefix: "test" }, slots: { default: "words" } });
        const box = wrapper.get("[data-testid='test-explanation-region']");

        measure(box.element as HTMLElement, { box: 26, text: 26, scrolled: 30 });
        await box.trigger("scroll");

        expect(box.classes()).not.toContain("step-explanation-fade");
    });

    // The panel can give the box more room, or a face can load and rewrap the words, with no words changing
    it("should look again when the box or its words change size", async () => {
        const observed = new Set<Element>();
        const callbacks: (() => void)[] = [];
        vi.stubGlobal("ResizeObserver", class {
            constructor(callback: () => void) { callbacks.push(callback); }
            observe(element: Element) { observed.add(element); }
            unobserve(element: Element) { observed.delete(element); }
            disconnect() { observed.clear(); }
        });
        try {
            const wrapper = mount(StepExplanation, { props: { stepKey: 1, testIdPrefix: "test" }, slots: { default: "words" } });
            const box = wrapper.get("[data-testid='test-explanation-region']");
            overflowing(box.element as HTMLElement, 0);
            await box.trigger("scroll");
            expect(box.classes()).toContain("step-explanation-fade");
            expect(observed.has(box.element)).toBe(true);
            expect(box.element.firstElementChild !== null && observed.has(box.element.firstElementChild)).toBe(true);

            measure(box.element as HTMLElement, { box: 100, text: 100 });
            for (const callback of callbacks) callback();
            await wrapper.vm.$nextTick();

            expect(box.classes()).not.toContain("step-explanation-fade");
        } finally {
            vi.unstubAllGlobals();
        }
    });
});

import { mount } from "@vue/test-utils";
import StepExplanation from "@/presentation/components/step-presentation/StepExplanation.vue";

// jsdom lays nothing out, so the box's measures are set by hand: 100px of text in a 40px box
const overflowing = (element: HTMLElement, scrollTop: number) => {
    Object.defineProperty(element, "scrollHeight", { configurable: true, value: 100 });
    Object.defineProperty(element, "clientHeight", { configurable: true, value: 40 });
    element.scrollTop = scrollTop;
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
});


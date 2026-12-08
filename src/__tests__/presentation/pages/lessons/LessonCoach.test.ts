import { mount } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import LessonCoach from "@/presentation/pages/lessons/LessonCoach.vue";

// The layer the bubble lies on lets taps through to the board; only an explanation's bubble, a button, takes them
describe("LessonCoach", () => {
    beforeEach(() => {
        setActivePinia(createPinia());
    });

    const mountCoach = (interactive: boolean) => mount(LessonCoach, {
        props: { width: 200, placement: { align: "left", left: 10, top: 20, side: "below", tail: 40 }, dock: null, interactive, animated: false, hidden: false },
        slots: { default: "words" },
    });
    const pointerEventsOf = (interactive: boolean) =>
        mountCoach(interactive).get<HTMLElement>("[data-testid='lesson-coach']").element.style.pointerEvents;

    it("should let taps through a practice's bubble to the cells under it", () => {
        expect(pointerEventsOf(false)).toBe("none");
    });

    it("should take taps on an explanation's bubble", () => {
        expect(pointerEventsOf(true)).toBe("auto");
    });
});

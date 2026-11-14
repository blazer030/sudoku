import { mount } from "@vue/test-utils";
import StepNavigator from "@/presentation/components/step-presentation/StepNavigator.vue";

const mountNavigator = (props: { stepIndex: number; nextDisabled?: boolean; beatBefore?: boolean; beatAfter?: boolean }) =>
    mount(StepNavigator, { props: { totalSteps: 5, testIdPrefix: "steps", ...props } });
const disabled = (wrapper: ReturnType<typeof mountNavigator>, arrow: "previous" | "next") =>
    wrapper.get(`[data-testid='steps-${arrow}']`).attributes("disabled") !== undefined;

describe("StepNavigator", () => {
    it("should close the way back on the first step and the way on at the last", () => {
        expect(disabled(mountNavigator({ stepIndex: 0 }), "previous")).toBe(true);
        expect(disabled(mountNavigator({ stepIndex: 4 }), "next")).toBe(true);
        expect(disabled(mountNavigator({ stepIndex: 2 }), "previous")).toBe(false);
        expect(disabled(mountNavigator({ stepIndex: 2 }), "next")).toBe(false);
    });

    // A lesson step's beats lie between the steps: the arrows go through them
    it("should keep the way back open on the first step while a beat lies before this one", () => {
        expect(disabled(mountNavigator({ stepIndex: 0, beatBefore: true }), "previous")).toBe(false);
    });

    it("should keep the way on open at the last step while a beat lies after this one", () => {
        expect(disabled(mountNavigator({ stepIndex: 4, beatAfter: true }), "next")).toBe(false);
    });

    it("should keep a closed way on closed, whatever beats lie after", () => {
        expect(disabled(mountNavigator({ stepIndex: 2, nextDisabled: true, beatAfter: false }), "next")).toBe(true);
    });
});

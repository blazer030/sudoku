<template>
    <!-- Hidden from assistive technology: the bubble and the panel say what it shows. A tap anywhere on it goes on a
         beat, as a tap on the board does; the toggles under it are inert, so a tap passes them by -->
    <div
        :class="{ invisible: place === null }"
        :style="placeStyle"
        aria-hidden="true"
        class="absolute z-10 cursor-pointer"
        data-testid="lesson-settings-scene"
        @click="emit('advance')"
    >
        <div
            ref="content"
            :style="contentStyle"
            class="relative origin-top"
        >
            <div inert>
                <SettingsGroup
                    :id="group.id"
                    :icon="group.icon"
                    :title="t(`settings.groups.${group.id}`)"
                >
                    <div class="grid grid-cols-2 gap-2">
                        <OptionTile
                            v-for="toggle in group.toggles"
                            :key="toggle.key"
                            :data-framed="isFramed(toggle.key) ? '' : undefined"
                            :data-toggle="toggle.key"
                            :description="t(`settings.toggles.${toggle.key}.description`)"
                            :icon="toggle.icon"
                            :label="t(`settings.toggles.${toggle.key}.label`)"
                            :pressed="true"
                        />
                    </div>
                </SettingsGroup>
            </div>
            <div
                v-if="framed.length > 0"
                :key="frameKey"
                :data-frame-joining="joining ? '' : undefined"
                :style="frameStyle"
                class="absolute pointer-events-none"
                data-shape="run"
                data-skin="step-frame"
                data-testid="lesson-settings-frame"
            />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";
import { useI18n } from "vue-i18n";
import type { LessonSettingsGroup, LessonToggleId } from "@/domain/lessons/Lesson";
import OptionTile from "@/presentation/components/option-tile/OptionTile.vue";
import SettingsGroup from "@/presentation/pages/settings/components/SettingsGroup.vue";
import { settingsToggleGroup } from "@/presentation/pages/settings/settingsToggles";
import type { Box } from "@/presentation/pages/lessons/coachPlacement";

/**
 * A group of the Settings screen, drawn in the board's place for a beat told on it: the same heading, card and toggles
 * as Settings, every toggle on and none of them live. The beat's toggles get the style's lesson frame, a little out
 * from them. Taller than the board's place, the whole group is scaled down to fit, never cut off.
 */
const props = defineProps<{
    group: LessonSettingsGroup;
    framed: readonly LessonToggleId[];
    /** Changes with each new frame, so its light-up starts again. */
    frameKey: string;
    joining: boolean;
    /** The board's place on the lesson screen; null until it is measured. */
    place: Box | null;
}>();

const emit = defineEmits<{
    advance: [];
    /** Its size or its frame has changed, so the bubble beside the frame is placed again. */
    laidOut: [];
}>();

const { t, locale } = useI18n();

const FRAME_GAP = 6;

const group = computed(() => settingsToggleGroup(props.group));
const isFramed = (key: string) => (props.framed as readonly string[]).includes(key);

const content = useTemplateRef<HTMLElement>("content");
const scale = ref(1);
const frameBox = ref<Box | null>(null);

const placeStyle = computed(() => (props.place === null ? {} : {
    left: `${props.place.left}px`,
    top: `${props.place.top}px`,
    width: `${props.place.width}px`,
    height: `${props.place.height}px`,
}));
const contentStyle = computed(() => (scale.value < 1 ? { transform: `scale(${scale.value})` } : {}));
const frameStyle = computed(() => (frameBox.value === null ? {} : {
    left: `${frameBox.value.left}px`,
    top: `${frameBox.value.top}px`,
    width: `${frameBox.value.width}px`,
    height: `${frameBox.value.height}px`,
}));

// Layout sizes, which a scale leaves as they are: the frame goes round the framed toggles in the group's own units
const layOut = async () => {
    await nextTick();
    const element = content.value;
    if (element === null) return;
    const naturalHeight = element.offsetHeight;
    scale.value = props.place === null || naturalHeight <= props.place.height ? 1 : props.place.height / naturalHeight;
    const tiles = [...element.querySelectorAll<HTMLElement>("[data-framed]")];
    frameBox.value = tiles.length === 0 ? null : {
        left: Math.min(...tiles.map(tile => tile.offsetLeft)) - FRAME_GAP,
        top: Math.min(...tiles.map(tile => tile.offsetTop)) - FRAME_GAP,
        width: Math.max(...tiles.map(tile => tile.offsetLeft + tile.offsetWidth)) - Math.min(...tiles.map(tile => tile.offsetLeft)) + FRAME_GAP * 2,
        height: Math.max(...tiles.map(tile => tile.offsetTop + tile.offsetHeight)) - Math.min(...tiles.map(tile => tile.offsetTop)) + FRAME_GAP * 2,
    };
    emit("laidOut");
};

watch(() => [props.place, props.framed, locale.value], () => { void layOut(); }, { deep: true });

const resizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => { void layOut(); });
onMounted(() => {
    if (content.value !== null) resizes?.observe(content.value);
    void layOut();
});
onBeforeUnmount(() => { resizes?.disconnect(); });
</script>

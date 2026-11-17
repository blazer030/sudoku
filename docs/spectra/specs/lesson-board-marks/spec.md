# lesson-board-marks Specification

## Purpose

The marks only lessons need on a board, drawn so each visual style stays recognisable, and clearer range marks for the 8-bit style, whose handheld palette gets a notice before lessons.

## Requirements

### Requirement: Dimmed digits

A dimmed digit SHALL use its style's dim colour token rather than opacity, in every style, and SHALL stay at least 1.5:1 against its cell.

#### Scenario: Every style defines the colour

- **WHEN** the palette tests run
- **THEN** every style and mode has a dim colour that meets the minimum against its cell


<!-- @trace
source: technique-lessons
updated: 2026-11-08
code:
  - src/assets/fonts/yuji-boku-characters.txt
  - src/presentation/components/page-header/PageHeader.vue
  - src/style/styles/cyber/skin.css
  - src/application/analytics/AnalyticsService.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/en.ts
  - src/presentation/pages/game/GameScreen.vue
  - README.md
  - src/presentation/pages/home/HomeHero.vue
  - deploy/nas/nginx.conf
  - deploy/nas/compose.yaml
  - src/domain/lessons/content/hard.ts
  - src/presentation/components/new-game-dialog/useNewGameDialog.ts
  - src/presentation/components/step-presentation/StepTag.vue
  - src/presentation/composables/useNewGameFlow.ts
  - src/presentation/pages/game/useGameSession.ts
  - src/presentation/pages/lessons/useLessonNotice.ts
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/styles/pixel/skin.css
  - scripts/deploy-nas.sh
  - src/main.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/style/styles/blueprint/skin.css
  - src/infrastructure/lessons/LocalStorageLessonProgressRepository.ts
  - src/presentation/i18n/messages/zh-Hant.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/themes.generated.css
  - src/presentation/components/segmented-control/SegmentedControl.vue
  - src/style/iconSet.ts
  - src/assets/fonts/noto-sans-tc.woff2
  - src/style/styles/aurora/skin.css
  - src/presentation/pages/lessons/LessonPage.vue
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/assets/fonts/cubic-11-characters.txt
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/home/Home.vue
  - src/domain/lessons/curriculum.ts
  - src/presentation/analytics/screenTracking.ts
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/blueprint/icons.ts
  - src/style/styles/ink/brushTitles.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/style/styles/chalkboard/skin.css
  - src/stores/settingsStore.ts
  - src/application/lessons/LessonProgressRepository.ts
  - src/presentation/pages/lessons/LessonCompleteDialog.vue
  - src/style/styles/chalkboard/icons.ts
  - src/style/styles/pixel/palette.ts
  - deploy/nas/README.md
  - src/presentation/components/icon/index.ts
  - src/application/settings/SettingsStorage.ts
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/domain/lessons/content/helpers.ts
  - src/style/index.css
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/solver-walkthrough/SolverWalkthrough.vue
  - src/presentation/pages/settings/changelogData.ts
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/style/styles/tactile/icons.ts
  - src/assets/fonts/yuji-boku.woff2
  - src/style/styles/paper/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/domain/lessons/Lesson.ts
  - CLAUDE.md
  - src/presentation/components/new-game-dialog/NewGameDialog.vue
  - src/presentation/components/step-presentation/StepNavigator.vue
  - src/router.ts
  - package.json
  - src/presentation/pages/lessons/LessonList.vue
  - src/style/styles/ink/icons.ts
  - src/domain/lessons/practice.ts
  - src/style/styles/aurora/icons.ts
  - src/stores/lessonStore.ts
  - src/presentation/components/board-cell/BoardCell.vue
  - src/presentation/pages/lessons/LessonNoticeDialog.vue
  - src/domain/lessons/content/index.ts
  - src/assets/fonts/cubic-11.woff2
  - src/style/styles/paper/icons.ts
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/presentation/pages/lessons/lessonCellView.ts
  - src/style/styles/cyber/icons.ts
  - src/style/styles/ink/skin.css
tests:
  - src/__tests__/application/settings/SettingsStorage.test.ts
  - src/__tests__/router/lessonRoute.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
  - src/__tests__/presentation/pages/home/Home.test.ts
  - src/__tests__/presentation/pages/game/GameCompleteActions.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/presentation/pages/solver-walkthrough/SolverWalkthrough.test.ts
  - src/__tests__/domain/lessons/practiceReducer.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/fixtures/multiStepPuzzle.ts
  - src/__tests__/infrastructure/lessons/LocalStorageLessonProgressRepository.test.ts
  - src/__tests__/presentation/pages/lessons/LessonPage.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/analytics/screenTracking.test.ts
  - src/__tests__/domain/lessons/curriculum.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/stores/lessonStore.test.ts
  - src/__tests__/presentation/pages/game/hint-mode/HintPanel.test.ts
  - src/__tests__/presentation/components/segmented-control/SegmentedControl.test.ts
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/theme/palettes.test.ts
  - src/__tests__/presentation/pages/game/Game.test.ts
-->

---
### Requirement: Crossed-out cells

A cell ruled out by an explanation SHALL show a cross drawn with the current style's own icon, not a text character.

#### Scenario: The cross follows the style

- **WHEN** an explanation rules out an empty cell
- **THEN** the cell shows the current style's `X` icon


<!-- @trace
source: technique-lessons
updated: 2026-11-08
code:
  - src/assets/fonts/yuji-boku-characters.txt
  - src/presentation/components/page-header/PageHeader.vue
  - src/style/styles/cyber/skin.css
  - src/application/analytics/AnalyticsService.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/en.ts
  - src/presentation/pages/game/GameScreen.vue
  - README.md
  - src/presentation/pages/home/HomeHero.vue
  - deploy/nas/nginx.conf
  - deploy/nas/compose.yaml
  - src/domain/lessons/content/hard.ts
  - src/presentation/components/new-game-dialog/useNewGameDialog.ts
  - src/presentation/components/step-presentation/StepTag.vue
  - src/presentation/composables/useNewGameFlow.ts
  - src/presentation/pages/game/useGameSession.ts
  - src/presentation/pages/lessons/useLessonNotice.ts
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/styles/pixel/skin.css
  - scripts/deploy-nas.sh
  - src/main.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/style/styles/blueprint/skin.css
  - src/infrastructure/lessons/LocalStorageLessonProgressRepository.ts
  - src/presentation/i18n/messages/zh-Hant.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/themes.generated.css
  - src/presentation/components/segmented-control/SegmentedControl.vue
  - src/style/iconSet.ts
  - src/assets/fonts/noto-sans-tc.woff2
  - src/style/styles/aurora/skin.css
  - src/presentation/pages/lessons/LessonPage.vue
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/assets/fonts/cubic-11-characters.txt
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/home/Home.vue
  - src/domain/lessons/curriculum.ts
  - src/presentation/analytics/screenTracking.ts
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/blueprint/icons.ts
  - src/style/styles/ink/brushTitles.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/style/styles/chalkboard/skin.css
  - src/stores/settingsStore.ts
  - src/application/lessons/LessonProgressRepository.ts
  - src/presentation/pages/lessons/LessonCompleteDialog.vue
  - src/style/styles/chalkboard/icons.ts
  - src/style/styles/pixel/palette.ts
  - deploy/nas/README.md
  - src/presentation/components/icon/index.ts
  - src/application/settings/SettingsStorage.ts
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/domain/lessons/content/helpers.ts
  - src/style/index.css
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/solver-walkthrough/SolverWalkthrough.vue
  - src/presentation/pages/settings/changelogData.ts
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/style/styles/tactile/icons.ts
  - src/assets/fonts/yuji-boku.woff2
  - src/style/styles/paper/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/domain/lessons/Lesson.ts
  - CLAUDE.md
  - src/presentation/components/new-game-dialog/NewGameDialog.vue
  - src/presentation/components/step-presentation/StepNavigator.vue
  - src/router.ts
  - package.json
  - src/presentation/pages/lessons/LessonList.vue
  - src/style/styles/ink/icons.ts
  - src/domain/lessons/practice.ts
  - src/style/styles/aurora/icons.ts
  - src/stores/lessonStore.ts
  - src/presentation/components/board-cell/BoardCell.vue
  - src/presentation/pages/lessons/LessonNoticeDialog.vue
  - src/domain/lessons/content/index.ts
  - src/assets/fonts/cubic-11.woff2
  - src/style/styles/paper/icons.ts
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/presentation/pages/lessons/lessonCellView.ts
  - src/style/styles/cyber/icons.ts
  - src/style/styles/ink/skin.css
tests:
  - src/__tests__/application/settings/SettingsStorage.test.ts
  - src/__tests__/router/lessonRoute.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
  - src/__tests__/presentation/pages/home/Home.test.ts
  - src/__tests__/presentation/pages/game/GameCompleteActions.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/presentation/pages/solver-walkthrough/SolverWalkthrough.test.ts
  - src/__tests__/domain/lessons/practiceReducer.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/fixtures/multiStepPuzzle.ts
  - src/__tests__/infrastructure/lessons/LocalStorageLessonProgressRepository.test.ts
  - src/__tests__/presentation/pages/lessons/LessonPage.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/analytics/screenTracking.test.ts
  - src/__tests__/domain/lessons/curriculum.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/stores/lessonStore.test.ts
  - src/__tests__/presentation/pages/game/hint-mode/HintPanel.test.ts
  - src/__tests__/presentation/components/segmented-control/SegmentedControl.test.ts
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/theme/palettes.test.ts
  - src/__tests__/presentation/pages/game/Game.test.ts
-->

---
### Requirement: Lesson state marks

Each lesson row SHALL show a mark for finished, next or not started, each distinguishable from the others in every style. The shared look SHALL already tell the three apart; a style MAY override any of them in its own shape language, through skin hooks of the lesson row's own.

#### Scenario: The three states differ

- **WHEN** the lesson list shows finished, next and unstarted lessons
- **THEN** each row's mark carries its state in a `data-skin` token, and the three look different in every style, whether from the shared look or the style's own rules


<!-- @trace
source: technique-lessons
updated: 2026-11-08
code:
  - src/assets/fonts/yuji-boku-characters.txt
  - src/presentation/components/page-header/PageHeader.vue
  - src/style/styles/cyber/skin.css
  - src/application/analytics/AnalyticsService.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/en.ts
  - src/presentation/pages/game/GameScreen.vue
  - README.md
  - src/presentation/pages/home/HomeHero.vue
  - deploy/nas/nginx.conf
  - deploy/nas/compose.yaml
  - src/domain/lessons/content/hard.ts
  - src/presentation/components/new-game-dialog/useNewGameDialog.ts
  - src/presentation/components/step-presentation/StepTag.vue
  - src/presentation/composables/useNewGameFlow.ts
  - src/presentation/pages/game/useGameSession.ts
  - src/presentation/pages/lessons/useLessonNotice.ts
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/styles/pixel/skin.css
  - scripts/deploy-nas.sh
  - src/main.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/style/styles/blueprint/skin.css
  - src/infrastructure/lessons/LocalStorageLessonProgressRepository.ts
  - src/presentation/i18n/messages/zh-Hant.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/themes.generated.css
  - src/presentation/components/segmented-control/SegmentedControl.vue
  - src/style/iconSet.ts
  - src/assets/fonts/noto-sans-tc.woff2
  - src/style/styles/aurora/skin.css
  - src/presentation/pages/lessons/LessonPage.vue
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/assets/fonts/cubic-11-characters.txt
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/home/Home.vue
  - src/domain/lessons/curriculum.ts
  - src/presentation/analytics/screenTracking.ts
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/blueprint/icons.ts
  - src/style/styles/ink/brushTitles.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/style/styles/chalkboard/skin.css
  - src/stores/settingsStore.ts
  - src/application/lessons/LessonProgressRepository.ts
  - src/presentation/pages/lessons/LessonCompleteDialog.vue
  - src/style/styles/chalkboard/icons.ts
  - src/style/styles/pixel/palette.ts
  - deploy/nas/README.md
  - src/presentation/components/icon/index.ts
  - src/application/settings/SettingsStorage.ts
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/domain/lessons/content/helpers.ts
  - src/style/index.css
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/solver-walkthrough/SolverWalkthrough.vue
  - src/presentation/pages/settings/changelogData.ts
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/style/styles/tactile/icons.ts
  - src/assets/fonts/yuji-boku.woff2
  - src/style/styles/paper/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/domain/lessons/Lesson.ts
  - CLAUDE.md
  - src/presentation/components/new-game-dialog/NewGameDialog.vue
  - src/presentation/components/step-presentation/StepNavigator.vue
  - src/router.ts
  - package.json
  - src/presentation/pages/lessons/LessonList.vue
  - src/style/styles/ink/icons.ts
  - src/domain/lessons/practice.ts
  - src/style/styles/aurora/icons.ts
  - src/stores/lessonStore.ts
  - src/presentation/components/board-cell/BoardCell.vue
  - src/presentation/pages/lessons/LessonNoticeDialog.vue
  - src/domain/lessons/content/index.ts
  - src/assets/fonts/cubic-11.woff2
  - src/style/styles/paper/icons.ts
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/presentation/pages/lessons/lessonCellView.ts
  - src/style/styles/cyber/icons.ts
  - src/style/styles/ink/skin.css
tests:
  - src/__tests__/application/settings/SettingsStorage.test.ts
  - src/__tests__/router/lessonRoute.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
  - src/__tests__/presentation/pages/home/Home.test.ts
  - src/__tests__/presentation/pages/game/GameCompleteActions.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/presentation/pages/solver-walkthrough/SolverWalkthrough.test.ts
  - src/__tests__/domain/lessons/practiceReducer.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/fixtures/multiStepPuzzle.ts
  - src/__tests__/infrastructure/lessons/LocalStorageLessonProgressRepository.test.ts
  - src/__tests__/presentation/pages/lessons/LessonPage.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/analytics/screenTracking.test.ts
  - src/__tests__/domain/lessons/curriculum.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/stores/lessonStore.test.ts
  - src/__tests__/presentation/pages/game/hint-mode/HintPanel.test.ts
  - src/__tests__/presentation/components/segmented-control/SegmentedControl.test.ts
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/theme/palettes.test.ts
  - src/__tests__/presentation/pages/game/Game.test.ts
-->

---
### Requirement: Target digits

A digit an explanation points at SHALL use a target cell variant, separate from the same-digit highlight of the game.

#### Scenario: The game's highlight is unchanged

- **WHEN** a player selects a digit during a game in the 8-bit style
- **THEN** matching digits keep today's same-digit look


<!-- @trace
source: technique-lessons
updated: 2026-11-08
code:
  - src/assets/fonts/yuji-boku-characters.txt
  - src/presentation/components/page-header/PageHeader.vue
  - src/style/styles/cyber/skin.css
  - src/application/analytics/AnalyticsService.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/en.ts
  - src/presentation/pages/game/GameScreen.vue
  - README.md
  - src/presentation/pages/home/HomeHero.vue
  - deploy/nas/nginx.conf
  - deploy/nas/compose.yaml
  - src/domain/lessons/content/hard.ts
  - src/presentation/components/new-game-dialog/useNewGameDialog.ts
  - src/presentation/components/step-presentation/StepTag.vue
  - src/presentation/composables/useNewGameFlow.ts
  - src/presentation/pages/game/useGameSession.ts
  - src/presentation/pages/lessons/useLessonNotice.ts
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/styles/pixel/skin.css
  - scripts/deploy-nas.sh
  - src/main.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/style/styles/blueprint/skin.css
  - src/infrastructure/lessons/LocalStorageLessonProgressRepository.ts
  - src/presentation/i18n/messages/zh-Hant.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/themes.generated.css
  - src/presentation/components/segmented-control/SegmentedControl.vue
  - src/style/iconSet.ts
  - src/assets/fonts/noto-sans-tc.woff2
  - src/style/styles/aurora/skin.css
  - src/presentation/pages/lessons/LessonPage.vue
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/assets/fonts/cubic-11-characters.txt
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/home/Home.vue
  - src/domain/lessons/curriculum.ts
  - src/presentation/analytics/screenTracking.ts
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/blueprint/icons.ts
  - src/style/styles/ink/brushTitles.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/style/styles/chalkboard/skin.css
  - src/stores/settingsStore.ts
  - src/application/lessons/LessonProgressRepository.ts
  - src/presentation/pages/lessons/LessonCompleteDialog.vue
  - src/style/styles/chalkboard/icons.ts
  - src/style/styles/pixel/palette.ts
  - deploy/nas/README.md
  - src/presentation/components/icon/index.ts
  - src/application/settings/SettingsStorage.ts
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/domain/lessons/content/helpers.ts
  - src/style/index.css
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/solver-walkthrough/SolverWalkthrough.vue
  - src/presentation/pages/settings/changelogData.ts
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/style/styles/tactile/icons.ts
  - src/assets/fonts/yuji-boku.woff2
  - src/style/styles/paper/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/domain/lessons/Lesson.ts
  - CLAUDE.md
  - src/presentation/components/new-game-dialog/NewGameDialog.vue
  - src/presentation/components/step-presentation/StepNavigator.vue
  - src/router.ts
  - package.json
  - src/presentation/pages/lessons/LessonList.vue
  - src/style/styles/ink/icons.ts
  - src/domain/lessons/practice.ts
  - src/style/styles/aurora/icons.ts
  - src/stores/lessonStore.ts
  - src/presentation/components/board-cell/BoardCell.vue
  - src/presentation/pages/lessons/LessonNoticeDialog.vue
  - src/domain/lessons/content/index.ts
  - src/assets/fonts/cubic-11.woff2
  - src/style/styles/paper/icons.ts
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/presentation/pages/lessons/lessonCellView.ts
  - src/style/styles/cyber/icons.ts
  - src/style/styles/ink/skin.css
tests:
  - src/__tests__/application/settings/SettingsStorage.test.ts
  - src/__tests__/router/lessonRoute.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
  - src/__tests__/presentation/pages/home/Home.test.ts
  - src/__tests__/presentation/pages/game/GameCompleteActions.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/presentation/pages/solver-walkthrough/SolverWalkthrough.test.ts
  - src/__tests__/domain/lessons/practiceReducer.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/fixtures/multiStepPuzzle.ts
  - src/__tests__/infrastructure/lessons/LocalStorageLessonProgressRepository.test.ts
  - src/__tests__/presentation/pages/lessons/LessonPage.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/analytics/screenTracking.test.ts
  - src/__tests__/domain/lessons/curriculum.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/stores/lessonStore.test.ts
  - src/__tests__/presentation/pages/game/hint-mode/HintPanel.test.ts
  - src/__tests__/presentation/components/segmented-control/SegmentedControl.test.ts
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/theme/palettes.test.ts
  - src/__tests__/presentation/pages/game/Game.test.ts
-->

---
### Requirement: 8-bit range and pattern marks

In the 8-bit style, a highlighted range SHALL be drawn as dots in a dark ink, target digits SHALL be inverted, pattern cells SHALL keep a light fill so lines drawn across them stay visible, and an eliminated candidate SHALL have a thicker strike than today. These marks SHALL apply wherever steps are shown: lessons, hint mode, the Walkthrough and Game Review.

#### Scenario: Marks by mode

- **WHEN** a step with a range, a target and a pattern is shown in the 8-bit style
- **THEN** the marks follow the example

##### Example: colours

| Mark | 掌機 (light) | 紅白機 (dark) |
| ---- | ------------ | ------------- |
| Range dots | #306230 on #9BBC0F | #6C6C6C on #000000 |
| Target digit | #9BBC0F on #0F380F | #FCFCFC on #0058F8 |
| Pattern cell | #8BAC0F | #1E1E3C |

#### Scenario: Lines pass under the digits

- **WHEN** a step with lines is shown in a lesson, the Walkthrough or game hint mode, in any style but 8-bit
- **THEN** the lines are drawn under the digits they cross; 8-bit keeps its lines above the cells on all three

#### Scenario: Lines stay visible

- **WHEN** an X-Wing's rectangle is drawn over its corners in the 8-bit style
- **THEN** the corners are not filled with the line's colour


<!-- @trace
source: technique-lessons
updated: 2026-11-08
code:
  - src/assets/fonts/yuji-boku-characters.txt
  - src/presentation/components/page-header/PageHeader.vue
  - src/style/styles/cyber/skin.css
  - src/application/analytics/AnalyticsService.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/en.ts
  - src/presentation/pages/game/GameScreen.vue
  - README.md
  - src/presentation/pages/home/HomeHero.vue
  - deploy/nas/nginx.conf
  - deploy/nas/compose.yaml
  - src/domain/lessons/content/hard.ts
  - src/presentation/components/new-game-dialog/useNewGameDialog.ts
  - src/presentation/components/step-presentation/StepTag.vue
  - src/presentation/composables/useNewGameFlow.ts
  - src/presentation/pages/game/useGameSession.ts
  - src/presentation/pages/lessons/useLessonNotice.ts
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/styles/pixel/skin.css
  - scripts/deploy-nas.sh
  - src/main.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/style/styles/blueprint/skin.css
  - src/infrastructure/lessons/LocalStorageLessonProgressRepository.ts
  - src/presentation/i18n/messages/zh-Hant.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/themes.generated.css
  - src/presentation/components/segmented-control/SegmentedControl.vue
  - src/style/iconSet.ts
  - src/assets/fonts/noto-sans-tc.woff2
  - src/style/styles/aurora/skin.css
  - src/presentation/pages/lessons/LessonPage.vue
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/assets/fonts/cubic-11-characters.txt
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/home/Home.vue
  - src/domain/lessons/curriculum.ts
  - src/presentation/analytics/screenTracking.ts
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/blueprint/icons.ts
  - src/style/styles/ink/brushTitles.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/style/styles/chalkboard/skin.css
  - src/stores/settingsStore.ts
  - src/application/lessons/LessonProgressRepository.ts
  - src/presentation/pages/lessons/LessonCompleteDialog.vue
  - src/style/styles/chalkboard/icons.ts
  - src/style/styles/pixel/palette.ts
  - deploy/nas/README.md
  - src/presentation/components/icon/index.ts
  - src/application/settings/SettingsStorage.ts
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/domain/lessons/content/helpers.ts
  - src/style/index.css
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/solver-walkthrough/SolverWalkthrough.vue
  - src/presentation/pages/settings/changelogData.ts
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/style/styles/tactile/icons.ts
  - src/assets/fonts/yuji-boku.woff2
  - src/style/styles/paper/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/domain/lessons/Lesson.ts
  - CLAUDE.md
  - src/presentation/components/new-game-dialog/NewGameDialog.vue
  - src/presentation/components/step-presentation/StepNavigator.vue
  - src/router.ts
  - package.json
  - src/presentation/pages/lessons/LessonList.vue
  - src/style/styles/ink/icons.ts
  - src/domain/lessons/practice.ts
  - src/style/styles/aurora/icons.ts
  - src/stores/lessonStore.ts
  - src/presentation/components/board-cell/BoardCell.vue
  - src/presentation/pages/lessons/LessonNoticeDialog.vue
  - src/domain/lessons/content/index.ts
  - src/assets/fonts/cubic-11.woff2
  - src/style/styles/paper/icons.ts
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/presentation/pages/lessons/lessonCellView.ts
  - src/style/styles/cyber/icons.ts
  - src/style/styles/ink/skin.css
tests:
  - src/__tests__/application/settings/SettingsStorage.test.ts
  - src/__tests__/router/lessonRoute.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
  - src/__tests__/presentation/pages/home/Home.test.ts
  - src/__tests__/presentation/pages/game/GameCompleteActions.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/presentation/pages/solver-walkthrough/SolverWalkthrough.test.ts
  - src/__tests__/domain/lessons/practiceReducer.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/fixtures/multiStepPuzzle.ts
  - src/__tests__/infrastructure/lessons/LocalStorageLessonProgressRepository.test.ts
  - src/__tests__/presentation/pages/lessons/LessonPage.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/analytics/screenTracking.test.ts
  - src/__tests__/domain/lessons/curriculum.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/stores/lessonStore.test.ts
  - src/__tests__/presentation/pages/game/hint-mode/HintPanel.test.ts
  - src/__tests__/presentation/components/segmented-control/SegmentedControl.test.ts
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/theme/palettes.test.ts
  - src/__tests__/presentation/pages/game/Game.test.ts
-->

---
### Requirement: Handheld notice

Entering lessons in the 8-bit style's 掌機 mode SHALL first show a notice that its marks can be hard to see, offering to switch to 紅白機, to look at other styles, or to carry on. Choosing to carry on SHALL be remembered, and the notice SHALL NOT show again. No other style or mode SHALL show it.

#### Scenario: Entering from Home

- **WHEN** the player in 掌機 opens the lessons for the first time
- **THEN** the notice shows before the lesson list can be used

#### Scenario: Opening a lesson by its address

- **WHEN** the player in 掌機 opens a lesson by its address and has not chosen to carry on before
- **THEN** the notice shows before the lesson, and backing out of it leaves the lessons, to the page before or to Home, as backing out on the lesson list does; going to the list would only show the notice again

#### Scenario: Switching to the dark mode

- **WHEN** the player chooses to switch to 紅白機
- **THEN** the style's mode becomes 紅白機 and the lessons open

#### Scenario: Looking at other styles

- **WHEN** the player chooses to look at other styles
- **THEN** the Appearance page opens

#### Scenario: Carrying on is remembered

- **WHEN** the player chooses to carry on and later opens the lessons again in 掌機
- **THEN** no notice shows

#### Scenario: Other looks show no notice

- **WHEN** the player opens the lessons in 紅白機 or any other style
- **THEN** no notice shows


<!-- @trace
source: technique-lessons
updated: 2026-11-08
code:
  - src/assets/fonts/yuji-boku-characters.txt
  - src/presentation/components/page-header/PageHeader.vue
  - src/style/styles/cyber/skin.css
  - src/application/analytics/AnalyticsService.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/en.ts
  - src/presentation/pages/game/GameScreen.vue
  - README.md
  - src/presentation/pages/home/HomeHero.vue
  - deploy/nas/nginx.conf
  - deploy/nas/compose.yaml
  - src/domain/lessons/content/hard.ts
  - src/presentation/components/new-game-dialog/useNewGameDialog.ts
  - src/presentation/components/step-presentation/StepTag.vue
  - src/presentation/composables/useNewGameFlow.ts
  - src/presentation/pages/game/useGameSession.ts
  - src/presentation/pages/lessons/useLessonNotice.ts
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/styles/pixel/skin.css
  - scripts/deploy-nas.sh
  - src/main.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/style/styles/blueprint/skin.css
  - src/infrastructure/lessons/LocalStorageLessonProgressRepository.ts
  - src/presentation/i18n/messages/zh-Hant.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/themes.generated.css
  - src/presentation/components/segmented-control/SegmentedControl.vue
  - src/style/iconSet.ts
  - src/assets/fonts/noto-sans-tc.woff2
  - src/style/styles/aurora/skin.css
  - src/presentation/pages/lessons/LessonPage.vue
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/assets/fonts/cubic-11-characters.txt
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/home/Home.vue
  - src/domain/lessons/curriculum.ts
  - src/presentation/analytics/screenTracking.ts
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/blueprint/icons.ts
  - src/style/styles/ink/brushTitles.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/style/styles/chalkboard/skin.css
  - src/stores/settingsStore.ts
  - src/application/lessons/LessonProgressRepository.ts
  - src/presentation/pages/lessons/LessonCompleteDialog.vue
  - src/style/styles/chalkboard/icons.ts
  - src/style/styles/pixel/palette.ts
  - deploy/nas/README.md
  - src/presentation/components/icon/index.ts
  - src/application/settings/SettingsStorage.ts
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/domain/lessons/content/helpers.ts
  - src/style/index.css
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/solver-walkthrough/SolverWalkthrough.vue
  - src/presentation/pages/settings/changelogData.ts
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/style/styles/tactile/icons.ts
  - src/assets/fonts/yuji-boku.woff2
  - src/style/styles/paper/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/domain/lessons/Lesson.ts
  - CLAUDE.md
  - src/presentation/components/new-game-dialog/NewGameDialog.vue
  - src/presentation/components/step-presentation/StepNavigator.vue
  - src/router.ts
  - package.json
  - src/presentation/pages/lessons/LessonList.vue
  - src/style/styles/ink/icons.ts
  - src/domain/lessons/practice.ts
  - src/style/styles/aurora/icons.ts
  - src/stores/lessonStore.ts
  - src/presentation/components/board-cell/BoardCell.vue
  - src/presentation/pages/lessons/LessonNoticeDialog.vue
  - src/domain/lessons/content/index.ts
  - src/assets/fonts/cubic-11.woff2
  - src/style/styles/paper/icons.ts
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/presentation/pages/lessons/lessonCellView.ts
  - src/style/styles/cyber/icons.ts
  - src/style/styles/ink/skin.css
tests:
  - src/__tests__/application/settings/SettingsStorage.test.ts
  - src/__tests__/router/lessonRoute.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
  - src/__tests__/presentation/pages/home/Home.test.ts
  - src/__tests__/presentation/pages/game/GameCompleteActions.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/presentation/pages/solver-walkthrough/SolverWalkthrough.test.ts
  - src/__tests__/domain/lessons/practiceReducer.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/fixtures/multiStepPuzzle.ts
  - src/__tests__/infrastructure/lessons/LocalStorageLessonProgressRepository.test.ts
  - src/__tests__/presentation/pages/lessons/LessonPage.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/analytics/screenTracking.test.ts
  - src/__tests__/domain/lessons/curriculum.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/stores/lessonStore.test.ts
  - src/__tests__/presentation/pages/game/hint-mode/HintPanel.test.ts
  - src/__tests__/presentation/components/segmented-control/SegmentedControl.test.ts
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/theme/palettes.test.ts
  - src/__tests__/presentation/pages/game/Game.test.ts
-->

---
### Requirement: Lessons in every style

The lesson list and lesson page SHALL be styled in all nine styles, and new skin hooks SHALL be covered by the style coverage test.

#### Scenario: A style without a rule fails

- **WHEN** a style has no rule for a new lesson hook that needs one
- **THEN** the style coverage test fails

#### Scenario: Motion off

- **WHEN** motion effects are off
- **THEN** lessons show every state directly, with no animation needed to read them

<!-- @trace
source: technique-lessons
updated: 2026-11-08
code:
  - src/assets/fonts/yuji-boku-characters.txt
  - src/presentation/components/page-header/PageHeader.vue
  - src/style/styles/cyber/skin.css
  - src/application/analytics/AnalyticsService.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/en.ts
  - src/presentation/pages/game/GameScreen.vue
  - README.md
  - src/presentation/pages/home/HomeHero.vue
  - deploy/nas/nginx.conf
  - deploy/nas/compose.yaml
  - src/domain/lessons/content/hard.ts
  - src/presentation/components/new-game-dialog/useNewGameDialog.ts
  - src/presentation/components/step-presentation/StepTag.vue
  - src/presentation/composables/useNewGameFlow.ts
  - src/presentation/pages/game/useGameSession.ts
  - src/presentation/pages/lessons/useLessonNotice.ts
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/styles/pixel/skin.css
  - scripts/deploy-nas.sh
  - src/main.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/style/styles/blueprint/skin.css
  - src/infrastructure/lessons/LocalStorageLessonProgressRepository.ts
  - src/presentation/i18n/messages/zh-Hant.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/themes.generated.css
  - src/presentation/components/segmented-control/SegmentedControl.vue
  - src/style/iconSet.ts
  - src/assets/fonts/noto-sans-tc.woff2
  - src/style/styles/aurora/skin.css
  - src/presentation/pages/lessons/LessonPage.vue
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/assets/fonts/cubic-11-characters.txt
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/home/Home.vue
  - src/domain/lessons/curriculum.ts
  - src/presentation/analytics/screenTracking.ts
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/blueprint/icons.ts
  - src/style/styles/ink/brushTitles.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/style/styles/chalkboard/skin.css
  - src/stores/settingsStore.ts
  - src/application/lessons/LessonProgressRepository.ts
  - src/presentation/pages/lessons/LessonCompleteDialog.vue
  - src/style/styles/chalkboard/icons.ts
  - src/style/styles/pixel/palette.ts
  - deploy/nas/README.md
  - src/presentation/components/icon/index.ts
  - src/application/settings/SettingsStorage.ts
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/domain/lessons/content/helpers.ts
  - src/style/index.css
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/solver-walkthrough/SolverWalkthrough.vue
  - src/presentation/pages/settings/changelogData.ts
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/style/styles/tactile/icons.ts
  - src/assets/fonts/yuji-boku.woff2
  - src/style/styles/paper/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/domain/lessons/Lesson.ts
  - CLAUDE.md
  - src/presentation/components/new-game-dialog/NewGameDialog.vue
  - src/presentation/components/step-presentation/StepNavigator.vue
  - src/router.ts
  - package.json
  - src/presentation/pages/lessons/LessonList.vue
  - src/style/styles/ink/icons.ts
  - src/domain/lessons/practice.ts
  - src/style/styles/aurora/icons.ts
  - src/stores/lessonStore.ts
  - src/presentation/components/board-cell/BoardCell.vue
  - src/presentation/pages/lessons/LessonNoticeDialog.vue
  - src/domain/lessons/content/index.ts
  - src/assets/fonts/cubic-11.woff2
  - src/style/styles/paper/icons.ts
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/presentation/pages/lessons/lessonCellView.ts
  - src/style/styles/cyber/icons.ts
  - src/style/styles/ink/skin.css
tests:
  - src/__tests__/application/settings/SettingsStorage.test.ts
  - src/__tests__/router/lessonRoute.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
  - src/__tests__/presentation/pages/home/Home.test.ts
  - src/__tests__/presentation/pages/game/GameCompleteActions.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/presentation/pages/solver-walkthrough/SolverWalkthrough.test.ts
  - src/__tests__/domain/lessons/practiceReducer.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/fixtures/multiStepPuzzle.ts
  - src/__tests__/infrastructure/lessons/LocalStorageLessonProgressRepository.test.ts
  - src/__tests__/presentation/pages/lessons/LessonPage.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/analytics/screenTracking.test.ts
  - src/__tests__/domain/lessons/curriculum.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/stores/lessonStore.test.ts
  - src/__tests__/presentation/pages/game/hint-mode/HintPanel.test.ts
  - src/__tests__/presentation/components/segmented-control/SegmentedControl.test.ts
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/theme/palettes.test.ts
  - src/__tests__/presentation/pages/game/Game.test.ts
-->

---
### Requirement: Supposed digits
A lesson board SHALL be able to show supposed digits, placed only for the length of an argument and never part of the board. A supposed digit SHALL use the look of a digit the player has filled in, and a refuted one SHALL use the look of a wrong digit in practice, so every style already draws both and no style needs a hook of its own. Supposed and refuted digits SHALL NOT be dimmed. Only lesson boards show them; hint mode, the Walkthrough and Game Review are unchanged.

#### Scenario: A supposed digit
- **WHEN** an explanation step supposes a 2 in an empty cell
- **THEN** the cell shows 2 with the filled-in look, and is not dimmed even when the step dims other digits

#### Scenario: A refuted digit
- **WHEN** a later step refutes that 2
- **THEN** the cell shows 2 with the wrong-digit look

#### Scenario: Every style draws them
- **WHEN** the demonstration is shown in each of the nine styles, with motion on and off
- **THEN** the supposed and refuted digits are readable and look different from each other, with nothing to wait for

<!-- @trace
source: lesson-refinement
updated: 2026-11-12
code:
  - src/assets/fonts/noto-serif-tc.woff2
  - src/assets/fonts/noto-sans-tc.woff2
  - src/domain/lessons/practice.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/domain/lessons/verifyLesson.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/style/index.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/pages/settings/changelogData.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/assets/fonts/cubic-11-characters.txt
  - src/presentation/pages/lessons/lessonCellView.ts
  - src/domain/lessons/content/hard.ts
  - src/presentation/pages/lessons/useStuckNudge.ts
  - src/domain/lessons/Lesson.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
tests:
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/domain/lessons/practiceReducer.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/style/reducedMotion.test.ts
-->

---
### Requirement: Each style lights the joining cells its own way
On a lesson board, the cells whose marks change with a beat SHALL carry `data-step-joining` until the next beat or a replay, and only while motion is allowed. Each of the nine styles SHALL draw the light-up effect the owner picked from the design drafts on those cells: minimal a closing ring, tactile a key press, paper a highlighter stroke, pixel the cursor jumping in, cyber a scan line, ink the 圓相 drawn by its stroke, chalkboard the chalk circle drawn by its stroke, blueprint closing crosshairs and aurora a blooming glow. Each effect SHALL animate only the cell and its pseudo-elements, SHALL last no longer than one beat, and SHALL be named `<style>-step-join-…`. A light-up animation ending SHALL NOT settle a digit's arrival. With motion not allowed, no cell carries `data-step-joining` and the reduced-motion rules cover it. The full picture after the last beat SHALL look the same as before this change, apart from the paper and chalkboard frames this change adds to answer cells.

#### Scenario: Joining cells carry the hook
- **WHEN** a beat lights row 7, column 7 on X-Wing's `caseOne` with motion allowed
- **THEN** that cell carries `data-step-joining`, and no other cell does

#### Scenario: Motion not allowed
- **WHEN** the same beat is added with motion effects off
- **THEN** no cell carries `data-step-joining`

#### Scenario: Every style draws it
- **WHEN** the style coverage test runs
- **THEN** it fails if any of the nine styles has no rule for `[data-step-joining]`

#### Scenario: The effect does not settle a digit
- **WHEN** a `<style>-step-join-…` animation ends on a cell's pseudo-element
- **THEN** the cell's digit arrival is not settled by it


<!-- @trace
source: lesson-sequential-highlight
updated: 2026-11-17
code:
  - docs/style-research/project/PickerA.dc.html
  - docs/style-research/generator/glyphs.py
  - docs/style-research/project/MomentsChalk.dc.html
  - src/presentation/components/step-presentation/StepNavigator.vue
  - docs/style-research/project/IconsAll.dc.html
  - docs/style-research/generator/round1/Pixel.dc.html
  - docs/style-research/generator/stepcoach/board-xWing.json
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/style/styles/pixel/skin.css
  - docs/style-research/project/PadMinimal.dc.html
  - docs/style-research/project/StrokeWriting.dc.html
  - docs/style-research/project/Blueprint.dc.html
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/index.css
  - docs/style-research/project/PadChalk.dc.html
  - docs/style-research/project/PadTactile.dc.html
  - src/presentation/pages/lessons/LessonPanel.vue
  - docs/style-research/generator/pixelicon.py
  - docs/style-research/generator/round1/canvas.json
  - src/domain/lessons/verifyLesson.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/theme/paletteBuilder.ts
  - src/style/styles/cyber/skin.css
  - docs/style-research/project/GroupMinimal.dc.html
  - docs/style-research/project/MomentsMinimal.dc.html
  - docs/style-research/project/PadPaper.dc.html
  - docs/style-research/generator/markup.py
  - src/assets/fonts/noto-serif-tc.woff2
  - docs/style-research/generator/lucide_icons.json
  - docs/style-research/project/GroupChalk.dc.html
  - docs/style-research/generator/stepjoin.py
  - docs/style-research/generator/stepcoach/board-blueprint-xWing.json
  - docs/style-research/project/canvas.json
  - src/presentation/pages/lessons/coachPlacement.ts
  - docs/style-research/project/PickerB.dc.html
  - docs/style-research/project/MomentsInk.dc.html
  - docs/style-research/generator/padboards.py
  - docs/style-research/generator/appcss.py
  - docs/style-research/generator/stepcoach/grid-boxes.json
  - src/domain/lessons/stepMarks.ts
  - docs/style-research/generator/stepcoach/board-hiddenSubset.json
  - docs/style-research/project/GroupPixel.dc.html
  - docs/style-research/project/StepCoach320.dc.html
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/lessons/LessonTaps.vue
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/presentation/pages/lessons/frameRuns.ts
  - src/domain/lessons/content/hard.ts
  - docs/style-research/generator/stepcoach/stage-boxes.json
  - docs/style-research/project/StepJoin.dc.html
  - docs/style-research/generator/stepjoin/board-blueprint.html
  - docs/style-research/generator/stepcoach_capture.py
  - src/style/styles/aurora/skin.css
  - src/presentation/components/board-cell/Cell.vue
  - docs/style-research/generator/picker.py
  - docs/style-research/project/PadPixel.dc.html
  - docs/style-research/generator/iconstyles.py
  - docs/style-research/project/IconsDirection.dc.html
  - src/presentation/pages/lessons/LessonFrames.vue
  - src/style/styles/blueprint/skin.css
  - docs/style-research/project/GroupInk.dc.html
  - docs/style-research/generator/solve.py
  - docs/style-research/generator/iconset.py
  - docs/style-research/generator/stepjoin/roots.json
  - docs/style-research/generator/extract.py
  - docs/style-research/generator/logic.js
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - docs/style-research/project/GroupPaper.dc.html
  - docs/style-research/project/Chalk.dc.html
  - docs/style-research/project/IconsMinimal.dc.html
  - docs/style-research/project/Main.dc.html
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/style/styles/tactile/skin.css
  - docs/style-research/project/Cyber.dc.html
  - docs/style-research/project/PadInk.dc.html
  - src/presentation/pages/lessons/lessonCellView.ts
  - docs/style-research/generator/stepcoach/board-blueprint-xyChain.json
  - docs/style-research/project/GroupBlueprint.dc.html
  - docs/style-research/generator/gen.py
  - docs/style-research/generator/round1/Cyber.dc.html
  - docs/style-research/project/GroupAurora.dc.html
  - docs/style-research/project/Ink.dc.html
  - docs/style-research/generator/stepjoin/board-default.html
  - docs/style-research/project/MomentsPixel.dc.html
  - docs/style-research/project/GroupCyber.dc.html
  - docs/style-research/project/PadAurora.dc.html
  - docs/style-research/project/PadCyber.dc.html
  - src/assets/fonts/noto-sans-tc.woff2
  - docs/style-research/generator/iconinventory.py
  - docs/style-research/generator/icons.py
  - src/style/styles/paper/skin.css
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/pages/lessons/useLessonBeats.ts
  - docs/style-research/project/MomentsAurora.dc.html
  - docs/style-research/project/Pixel.dc.html
  - src/presentation/pages/lessons/LessonCoach.vue
  - docs/style-research/generator/round1/Ink.dc.html
  - docs/style-research/project/MomentsTactile.dc.html
  - docs/style-research/generator/stepcoach/board-blueprint-hiddenSubset.json
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/chalkboard/skin.css
  - docs/style-research/generator/round1/Main.dc.html
  - src/style/styles/ink/skin.css
  - docs/style-research/project/StepCoach390.dc.html
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - docs/style-research/project/Aurora.dc.html
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/content/helpers.ts
  - docs/style-research/generator/export_icons.py
  - docs/style-research/generator/round1/Aurora.dc.html
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/presentation/pages/lessons/coachTails.ts
  - docs/style-research/project/PickerC.dc.html
  - src/presentation/components/step-presentation/StepExplanation.vue
  - docs/style-research/project/PickerFlow.dc.html
  - docs/style-research/generator/stepcoach.py
  - docs/style-research/generator/round1/Blueprint.dc.html
  - docs/style-research/generator/flow.py
  - docs/style-research/project/MomentsCyber.dc.html
  - docs/style-research/generator/main.py
  - docs/style-research/generator/skins.py
  - docs/style-research/generator/stepcoach/bubble-heights.json
  - docs/style-research/project/MomentsPaper.dc.html
  - src/assets/fonts/cubic-11-characters.txt
  - docs/style-research/generator/stepcoach/board-xyChain.json
  - src/style/themes.generated.css
  - docs/style-research/project/MomentsBlueprint.dc.html
  - docs/style-research/generator/round1/Chalk.dc.html
  - docs/style-research/generator/sharedcss.py
  - docs/style-research/generator/stepjoin/assets.json
  - docs/style-research/generator/stepcoach/screens.json
  - docs/style-research/project/PadBlueprint.dc.html
  - src/style/styles/minimal/skin.css
  - docs/style-research/project/GroupTactile.dc.html
  - src/presentation/components/board-cell/BoardCell.vue
  - docs/style-research/generator/solveorder.json
  - docs/style-research/generator/parts.json
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/components/step-presentation/stepCellView.ts
tests:
  - src/__tests__/presentation/components/board-cell/BoardCell.test.ts
  - src/__tests__/presentation/pages/lessons/frameRuns.test.ts
  - src/__tests__/fixtures/lessonSteps.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
  - src/__tests__/style/styles/ink/inkSkin.test.ts
  - src/__tests__/presentation/components/board-cell/Cell.test.ts
  - src/__tests__/style/styles/chalkboard/chalkboardSkin.test.ts
  - src/__tests__/style/styles/paper/board.test.ts
  - src/__tests__/domain/lessons/stepMarks.test.ts
  - src/__tests__/presentation/components/step-presentation/StepNavigator.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/presentation/components/step-presentation/StepExplanation.test.ts
-->

---
### Requirement: A joining cell's frame lands with its effect
On a cell carrying `data-step-joining`, the answer cell's frame SHALL follow its style's effect. Where the effect draws the frame itself (minimal's ring, pixel's cursor, ink's 圓相, chalkboard's chalk circle), the effect SHALL end as the frame, with no gap, blink or fade between the effect and the frame. In the other styles (tactile, paper, cyber, blueprint, aurora) the frame SHALL stay hidden while the effect plays and SHALL appear whole when it ends. The cell's background SHALL start changing as the cell joins, not when the effect ends. A cell without `data-step-joining`, on any board, SHALL show its frame at once.

#### Scenario: A frame waits for an effect that is not a frame
- **WHEN** a beat lights a cell in the aurora style with motion allowed
- **THEN** the cell's light frame is not shown while the glow plays, and is shown once the glow has ended

##### Example: when each style's frame appears
| Style | Frame shown |
| ----- | ----------- |
| minimal | as the ring reaches the cell's edge, 450 ms |
| tactile | 450 ms |
| paper | 650 ms |
| pixel | as the cursor lands, 300 ms |
| cyber | 420 ms |
| ink | as the 圓相 is drawn |
| chalkboard | as the chalk circle is drawn |
| blueprint | 450 ms |
| aurora | 600 ms |

#### Scenario: An effect that is the frame stays as the frame
- **WHEN** a beat lights a cell in the minimal style with motion allowed
- **THEN** the closing ring ends at the cell's edge as the cell's frame, and no moment passes with neither the ring nor the frame shown

#### Scenario: Other boards show the frame at once
- **WHEN** the game's hint mode, the Walkthrough or Game Review marks an answer cell
- **THEN** its frame is shown at once, with no light-up effect


<!-- @trace
source: lesson-sequential-highlight
updated: 2026-11-17
code:
  - docs/style-research/project/PickerA.dc.html
  - docs/style-research/generator/glyphs.py
  - docs/style-research/project/MomentsChalk.dc.html
  - src/presentation/components/step-presentation/StepNavigator.vue
  - docs/style-research/project/IconsAll.dc.html
  - docs/style-research/generator/round1/Pixel.dc.html
  - docs/style-research/generator/stepcoach/board-xWing.json
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/style/styles/pixel/skin.css
  - docs/style-research/project/PadMinimal.dc.html
  - docs/style-research/project/StrokeWriting.dc.html
  - docs/style-research/project/Blueprint.dc.html
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/index.css
  - docs/style-research/project/PadChalk.dc.html
  - docs/style-research/project/PadTactile.dc.html
  - src/presentation/pages/lessons/LessonPanel.vue
  - docs/style-research/generator/pixelicon.py
  - docs/style-research/generator/round1/canvas.json
  - src/domain/lessons/verifyLesson.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/theme/paletteBuilder.ts
  - src/style/styles/cyber/skin.css
  - docs/style-research/project/GroupMinimal.dc.html
  - docs/style-research/project/MomentsMinimal.dc.html
  - docs/style-research/project/PadPaper.dc.html
  - docs/style-research/generator/markup.py
  - src/assets/fonts/noto-serif-tc.woff2
  - docs/style-research/generator/lucide_icons.json
  - docs/style-research/project/GroupChalk.dc.html
  - docs/style-research/generator/stepjoin.py
  - docs/style-research/generator/stepcoach/board-blueprint-xWing.json
  - docs/style-research/project/canvas.json
  - src/presentation/pages/lessons/coachPlacement.ts
  - docs/style-research/project/PickerB.dc.html
  - docs/style-research/project/MomentsInk.dc.html
  - docs/style-research/generator/padboards.py
  - docs/style-research/generator/appcss.py
  - docs/style-research/generator/stepcoach/grid-boxes.json
  - src/domain/lessons/stepMarks.ts
  - docs/style-research/generator/stepcoach/board-hiddenSubset.json
  - docs/style-research/project/GroupPixel.dc.html
  - docs/style-research/project/StepCoach320.dc.html
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/lessons/LessonTaps.vue
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/presentation/pages/lessons/frameRuns.ts
  - src/domain/lessons/content/hard.ts
  - docs/style-research/generator/stepcoach/stage-boxes.json
  - docs/style-research/project/StepJoin.dc.html
  - docs/style-research/generator/stepjoin/board-blueprint.html
  - docs/style-research/generator/stepcoach_capture.py
  - src/style/styles/aurora/skin.css
  - src/presentation/components/board-cell/Cell.vue
  - docs/style-research/generator/picker.py
  - docs/style-research/project/PadPixel.dc.html
  - docs/style-research/generator/iconstyles.py
  - docs/style-research/project/IconsDirection.dc.html
  - src/presentation/pages/lessons/LessonFrames.vue
  - src/style/styles/blueprint/skin.css
  - docs/style-research/project/GroupInk.dc.html
  - docs/style-research/generator/solve.py
  - docs/style-research/generator/iconset.py
  - docs/style-research/generator/stepjoin/roots.json
  - docs/style-research/generator/extract.py
  - docs/style-research/generator/logic.js
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - docs/style-research/project/GroupPaper.dc.html
  - docs/style-research/project/Chalk.dc.html
  - docs/style-research/project/IconsMinimal.dc.html
  - docs/style-research/project/Main.dc.html
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/style/styles/tactile/skin.css
  - docs/style-research/project/Cyber.dc.html
  - docs/style-research/project/PadInk.dc.html
  - src/presentation/pages/lessons/lessonCellView.ts
  - docs/style-research/generator/stepcoach/board-blueprint-xyChain.json
  - docs/style-research/project/GroupBlueprint.dc.html
  - docs/style-research/generator/gen.py
  - docs/style-research/generator/round1/Cyber.dc.html
  - docs/style-research/project/GroupAurora.dc.html
  - docs/style-research/project/Ink.dc.html
  - docs/style-research/generator/stepjoin/board-default.html
  - docs/style-research/project/MomentsPixel.dc.html
  - docs/style-research/project/GroupCyber.dc.html
  - docs/style-research/project/PadAurora.dc.html
  - docs/style-research/project/PadCyber.dc.html
  - src/assets/fonts/noto-sans-tc.woff2
  - docs/style-research/generator/iconinventory.py
  - docs/style-research/generator/icons.py
  - src/style/styles/paper/skin.css
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/pages/lessons/useLessonBeats.ts
  - docs/style-research/project/MomentsAurora.dc.html
  - docs/style-research/project/Pixel.dc.html
  - src/presentation/pages/lessons/LessonCoach.vue
  - docs/style-research/generator/round1/Ink.dc.html
  - docs/style-research/project/MomentsTactile.dc.html
  - docs/style-research/generator/stepcoach/board-blueprint-hiddenSubset.json
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/chalkboard/skin.css
  - docs/style-research/generator/round1/Main.dc.html
  - src/style/styles/ink/skin.css
  - docs/style-research/project/StepCoach390.dc.html
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - docs/style-research/project/Aurora.dc.html
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/content/helpers.ts
  - docs/style-research/generator/export_icons.py
  - docs/style-research/generator/round1/Aurora.dc.html
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/presentation/pages/lessons/coachTails.ts
  - docs/style-research/project/PickerC.dc.html
  - src/presentation/components/step-presentation/StepExplanation.vue
  - docs/style-research/project/PickerFlow.dc.html
  - docs/style-research/generator/stepcoach.py
  - docs/style-research/generator/round1/Blueprint.dc.html
  - docs/style-research/generator/flow.py
  - docs/style-research/project/MomentsCyber.dc.html
  - docs/style-research/generator/main.py
  - docs/style-research/generator/skins.py
  - docs/style-research/generator/stepcoach/bubble-heights.json
  - docs/style-research/project/MomentsPaper.dc.html
  - src/assets/fonts/cubic-11-characters.txt
  - docs/style-research/generator/stepcoach/board-xyChain.json
  - src/style/themes.generated.css
  - docs/style-research/project/MomentsBlueprint.dc.html
  - docs/style-research/generator/round1/Chalk.dc.html
  - docs/style-research/generator/sharedcss.py
  - docs/style-research/generator/stepjoin/assets.json
  - docs/style-research/generator/stepcoach/screens.json
  - docs/style-research/project/PadBlueprint.dc.html
  - src/style/styles/minimal/skin.css
  - docs/style-research/project/GroupTactile.dc.html
  - src/presentation/components/board-cell/BoardCell.vue
  - docs/style-research/generator/solveorder.json
  - docs/style-research/generator/parts.json
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/components/step-presentation/stepCellView.ts
tests:
  - src/__tests__/presentation/components/board-cell/BoardCell.test.ts
  - src/__tests__/presentation/pages/lessons/frameRuns.test.ts
  - src/__tests__/fixtures/lessonSteps.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
  - src/__tests__/style/styles/ink/inkSkin.test.ts
  - src/__tests__/presentation/components/board-cell/Cell.test.ts
  - src/__tests__/style/styles/chalkboard/chalkboardSkin.test.ts
  - src/__tests__/style/styles/paper/board.test.ts
  - src/__tests__/domain/lessons/stepMarks.test.ts
  - src/__tests__/presentation/components/step-presentation/StepNavigator.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/presentation/components/step-presentation/StepExplanation.test.ts
-->

---
### Requirement: Paper and chalkboard frame the answer cell
In the paper style, an answer cell that shows a marked candidate SHALL carry a hand-drawn pencil square frame along its edge, in the theme's ink, appearing whole; an answer cell with no candidates SHALL keep its pencil circle. In the chalkboard style, an answer cell SHALL carry a lopsided oval chalk circle in the theme's chalk colour, in both the chalkboard and the whiteboard modes, above the cell's answer wash. Both SHALL lie under the cell's candidates and their circles, never covering them, and SHALL show on every board that marks an answer cell: lesson steps and practice, the game's hint mode, the Walkthrough and Game Review.

#### Scenario: The lit corners tell apart
- **WHEN** X-Wing's `caseOne` has played to its full picture in the paper style
- **THEN** row 1, column 3 and row 7, column 7 carry the pencil square frame, and the other two corners do not

#### Scenario: Both chalkboard modes
- **WHEN** a hint marks an answer cell in the chalkboard style, once on the chalkboard and once on the whiteboard
- **THEN** the cell carries the chalk circle in both, and its candidates are drawn over it

#### Scenario: Shared mark
- **WHEN** the Walkthrough shows a step's answer cell in the paper style and the cell shows candidates
- **THEN** the cell carries the pencil square frame


<!-- @trace
source: lesson-sequential-highlight
updated: 2026-11-17
code:
  - docs/style-research/project/PickerA.dc.html
  - docs/style-research/generator/glyphs.py
  - docs/style-research/project/MomentsChalk.dc.html
  - src/presentation/components/step-presentation/StepNavigator.vue
  - docs/style-research/project/IconsAll.dc.html
  - docs/style-research/generator/round1/Pixel.dc.html
  - docs/style-research/generator/stepcoach/board-xWing.json
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/style/styles/pixel/skin.css
  - docs/style-research/project/PadMinimal.dc.html
  - docs/style-research/project/StrokeWriting.dc.html
  - docs/style-research/project/Blueprint.dc.html
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/index.css
  - docs/style-research/project/PadChalk.dc.html
  - docs/style-research/project/PadTactile.dc.html
  - src/presentation/pages/lessons/LessonPanel.vue
  - docs/style-research/generator/pixelicon.py
  - docs/style-research/generator/round1/canvas.json
  - src/domain/lessons/verifyLesson.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/theme/paletteBuilder.ts
  - src/style/styles/cyber/skin.css
  - docs/style-research/project/GroupMinimal.dc.html
  - docs/style-research/project/MomentsMinimal.dc.html
  - docs/style-research/project/PadPaper.dc.html
  - docs/style-research/generator/markup.py
  - src/assets/fonts/noto-serif-tc.woff2
  - docs/style-research/generator/lucide_icons.json
  - docs/style-research/project/GroupChalk.dc.html
  - docs/style-research/generator/stepjoin.py
  - docs/style-research/generator/stepcoach/board-blueprint-xWing.json
  - docs/style-research/project/canvas.json
  - src/presentation/pages/lessons/coachPlacement.ts
  - docs/style-research/project/PickerB.dc.html
  - docs/style-research/project/MomentsInk.dc.html
  - docs/style-research/generator/padboards.py
  - docs/style-research/generator/appcss.py
  - docs/style-research/generator/stepcoach/grid-boxes.json
  - src/domain/lessons/stepMarks.ts
  - docs/style-research/generator/stepcoach/board-hiddenSubset.json
  - docs/style-research/project/GroupPixel.dc.html
  - docs/style-research/project/StepCoach320.dc.html
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/lessons/LessonTaps.vue
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/presentation/pages/lessons/frameRuns.ts
  - src/domain/lessons/content/hard.ts
  - docs/style-research/generator/stepcoach/stage-boxes.json
  - docs/style-research/project/StepJoin.dc.html
  - docs/style-research/generator/stepjoin/board-blueprint.html
  - docs/style-research/generator/stepcoach_capture.py
  - src/style/styles/aurora/skin.css
  - src/presentation/components/board-cell/Cell.vue
  - docs/style-research/generator/picker.py
  - docs/style-research/project/PadPixel.dc.html
  - docs/style-research/generator/iconstyles.py
  - docs/style-research/project/IconsDirection.dc.html
  - src/presentation/pages/lessons/LessonFrames.vue
  - src/style/styles/blueprint/skin.css
  - docs/style-research/project/GroupInk.dc.html
  - docs/style-research/generator/solve.py
  - docs/style-research/generator/iconset.py
  - docs/style-research/generator/stepjoin/roots.json
  - docs/style-research/generator/extract.py
  - docs/style-research/generator/logic.js
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - docs/style-research/project/GroupPaper.dc.html
  - docs/style-research/project/Chalk.dc.html
  - docs/style-research/project/IconsMinimal.dc.html
  - docs/style-research/project/Main.dc.html
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/style/styles/tactile/skin.css
  - docs/style-research/project/Cyber.dc.html
  - docs/style-research/project/PadInk.dc.html
  - src/presentation/pages/lessons/lessonCellView.ts
  - docs/style-research/generator/stepcoach/board-blueprint-xyChain.json
  - docs/style-research/project/GroupBlueprint.dc.html
  - docs/style-research/generator/gen.py
  - docs/style-research/generator/round1/Cyber.dc.html
  - docs/style-research/project/GroupAurora.dc.html
  - docs/style-research/project/Ink.dc.html
  - docs/style-research/generator/stepjoin/board-default.html
  - docs/style-research/project/MomentsPixel.dc.html
  - docs/style-research/project/GroupCyber.dc.html
  - docs/style-research/project/PadAurora.dc.html
  - docs/style-research/project/PadCyber.dc.html
  - src/assets/fonts/noto-sans-tc.woff2
  - docs/style-research/generator/iconinventory.py
  - docs/style-research/generator/icons.py
  - src/style/styles/paper/skin.css
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/pages/lessons/useLessonBeats.ts
  - docs/style-research/project/MomentsAurora.dc.html
  - docs/style-research/project/Pixel.dc.html
  - src/presentation/pages/lessons/LessonCoach.vue
  - docs/style-research/generator/round1/Ink.dc.html
  - docs/style-research/project/MomentsTactile.dc.html
  - docs/style-research/generator/stepcoach/board-blueprint-hiddenSubset.json
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/chalkboard/skin.css
  - docs/style-research/generator/round1/Main.dc.html
  - src/style/styles/ink/skin.css
  - docs/style-research/project/StepCoach390.dc.html
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - docs/style-research/project/Aurora.dc.html
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/content/helpers.ts
  - docs/style-research/generator/export_icons.py
  - docs/style-research/generator/round1/Aurora.dc.html
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/presentation/pages/lessons/coachTails.ts
  - docs/style-research/project/PickerC.dc.html
  - src/presentation/components/step-presentation/StepExplanation.vue
  - docs/style-research/project/PickerFlow.dc.html
  - docs/style-research/generator/stepcoach.py
  - docs/style-research/generator/round1/Blueprint.dc.html
  - docs/style-research/generator/flow.py
  - docs/style-research/project/MomentsCyber.dc.html
  - docs/style-research/generator/main.py
  - docs/style-research/generator/skins.py
  - docs/style-research/generator/stepcoach/bubble-heights.json
  - docs/style-research/project/MomentsPaper.dc.html
  - src/assets/fonts/cubic-11-characters.txt
  - docs/style-research/generator/stepcoach/board-xyChain.json
  - src/style/themes.generated.css
  - docs/style-research/project/MomentsBlueprint.dc.html
  - docs/style-research/generator/round1/Chalk.dc.html
  - docs/style-research/generator/sharedcss.py
  - docs/style-research/generator/stepjoin/assets.json
  - docs/style-research/generator/stepcoach/screens.json
  - docs/style-research/project/PadBlueprint.dc.html
  - src/style/styles/minimal/skin.css
  - docs/style-research/project/GroupTactile.dc.html
  - src/presentation/components/board-cell/BoardCell.vue
  - docs/style-research/generator/solveorder.json
  - docs/style-research/generator/parts.json
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/components/step-presentation/stepCellView.ts
tests:
  - src/__tests__/presentation/components/board-cell/BoardCell.test.ts
  - src/__tests__/presentation/pages/lessons/frameRuns.test.ts
  - src/__tests__/fixtures/lessonSteps.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
  - src/__tests__/style/styles/ink/inkSkin.test.ts
  - src/__tests__/presentation/components/board-cell/Cell.test.ts
  - src/__tests__/style/styles/chalkboard/chalkboardSkin.test.ts
  - src/__tests__/style/styles/paper/board.test.ts
  - src/__tests__/domain/lessons/stepMarks.test.ts
  - src/__tests__/presentation/components/step-presentation/StepNavigator.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/presentation/components/step-presentation/StepExplanation.test.ts
-->

---
### Requirement: Step cells change colour at once with motion off
With motion effects off in Settings, or the system asking for reduced motion, a cell that shows a step on any board (lessons, the game's hint mode, the Walkthrough, Game Review) SHALL change to its new colours at once, without the 300 ms colour transition. With motion allowed the transition SHALL stay.

#### Scenario: Motion off
- **WHEN** motion effects are off and a step marks a cell
- **THEN** the cell carries no colour transition

#### Scenario: Motion allowed
- **WHEN** motion effects are on and a step marks a cell
- **THEN** the cell's colours change over 300 ms


<!-- @trace
source: lesson-sequential-highlight
updated: 2026-11-17
code:
  - docs/style-research/project/PickerA.dc.html
  - docs/style-research/generator/glyphs.py
  - docs/style-research/project/MomentsChalk.dc.html
  - src/presentation/components/step-presentation/StepNavigator.vue
  - docs/style-research/project/IconsAll.dc.html
  - docs/style-research/generator/round1/Pixel.dc.html
  - docs/style-research/generator/stepcoach/board-xWing.json
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/style/styles/pixel/skin.css
  - docs/style-research/project/PadMinimal.dc.html
  - docs/style-research/project/StrokeWriting.dc.html
  - docs/style-research/project/Blueprint.dc.html
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/index.css
  - docs/style-research/project/PadChalk.dc.html
  - docs/style-research/project/PadTactile.dc.html
  - src/presentation/pages/lessons/LessonPanel.vue
  - docs/style-research/generator/pixelicon.py
  - docs/style-research/generator/round1/canvas.json
  - src/domain/lessons/verifyLesson.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/theme/paletteBuilder.ts
  - src/style/styles/cyber/skin.css
  - docs/style-research/project/GroupMinimal.dc.html
  - docs/style-research/project/MomentsMinimal.dc.html
  - docs/style-research/project/PadPaper.dc.html
  - docs/style-research/generator/markup.py
  - src/assets/fonts/noto-serif-tc.woff2
  - docs/style-research/generator/lucide_icons.json
  - docs/style-research/project/GroupChalk.dc.html
  - docs/style-research/generator/stepjoin.py
  - docs/style-research/generator/stepcoach/board-blueprint-xWing.json
  - docs/style-research/project/canvas.json
  - src/presentation/pages/lessons/coachPlacement.ts
  - docs/style-research/project/PickerB.dc.html
  - docs/style-research/project/MomentsInk.dc.html
  - docs/style-research/generator/padboards.py
  - docs/style-research/generator/appcss.py
  - docs/style-research/generator/stepcoach/grid-boxes.json
  - src/domain/lessons/stepMarks.ts
  - docs/style-research/generator/stepcoach/board-hiddenSubset.json
  - docs/style-research/project/GroupPixel.dc.html
  - docs/style-research/project/StepCoach320.dc.html
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/lessons/LessonTaps.vue
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/presentation/pages/lessons/frameRuns.ts
  - src/domain/lessons/content/hard.ts
  - docs/style-research/generator/stepcoach/stage-boxes.json
  - docs/style-research/project/StepJoin.dc.html
  - docs/style-research/generator/stepjoin/board-blueprint.html
  - docs/style-research/generator/stepcoach_capture.py
  - src/style/styles/aurora/skin.css
  - src/presentation/components/board-cell/Cell.vue
  - docs/style-research/generator/picker.py
  - docs/style-research/project/PadPixel.dc.html
  - docs/style-research/generator/iconstyles.py
  - docs/style-research/project/IconsDirection.dc.html
  - src/presentation/pages/lessons/LessonFrames.vue
  - src/style/styles/blueprint/skin.css
  - docs/style-research/project/GroupInk.dc.html
  - docs/style-research/generator/solve.py
  - docs/style-research/generator/iconset.py
  - docs/style-research/generator/stepjoin/roots.json
  - docs/style-research/generator/extract.py
  - docs/style-research/generator/logic.js
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - docs/style-research/project/GroupPaper.dc.html
  - docs/style-research/project/Chalk.dc.html
  - docs/style-research/project/IconsMinimal.dc.html
  - docs/style-research/project/Main.dc.html
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/style/styles/tactile/skin.css
  - docs/style-research/project/Cyber.dc.html
  - docs/style-research/project/PadInk.dc.html
  - src/presentation/pages/lessons/lessonCellView.ts
  - docs/style-research/generator/stepcoach/board-blueprint-xyChain.json
  - docs/style-research/project/GroupBlueprint.dc.html
  - docs/style-research/generator/gen.py
  - docs/style-research/generator/round1/Cyber.dc.html
  - docs/style-research/project/GroupAurora.dc.html
  - docs/style-research/project/Ink.dc.html
  - docs/style-research/generator/stepjoin/board-default.html
  - docs/style-research/project/MomentsPixel.dc.html
  - docs/style-research/project/GroupCyber.dc.html
  - docs/style-research/project/PadAurora.dc.html
  - docs/style-research/project/PadCyber.dc.html
  - src/assets/fonts/noto-sans-tc.woff2
  - docs/style-research/generator/iconinventory.py
  - docs/style-research/generator/icons.py
  - src/style/styles/paper/skin.css
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/pages/lessons/useLessonBeats.ts
  - docs/style-research/project/MomentsAurora.dc.html
  - docs/style-research/project/Pixel.dc.html
  - src/presentation/pages/lessons/LessonCoach.vue
  - docs/style-research/generator/round1/Ink.dc.html
  - docs/style-research/project/MomentsTactile.dc.html
  - docs/style-research/generator/stepcoach/board-blueprint-hiddenSubset.json
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/chalkboard/skin.css
  - docs/style-research/generator/round1/Main.dc.html
  - src/style/styles/ink/skin.css
  - docs/style-research/project/StepCoach390.dc.html
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - docs/style-research/project/Aurora.dc.html
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/content/helpers.ts
  - docs/style-research/generator/export_icons.py
  - docs/style-research/generator/round1/Aurora.dc.html
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/presentation/pages/lessons/coachTails.ts
  - docs/style-research/project/PickerC.dc.html
  - src/presentation/components/step-presentation/StepExplanation.vue
  - docs/style-research/project/PickerFlow.dc.html
  - docs/style-research/generator/stepcoach.py
  - docs/style-research/generator/round1/Blueprint.dc.html
  - docs/style-research/generator/flow.py
  - docs/style-research/project/MomentsCyber.dc.html
  - docs/style-research/generator/main.py
  - docs/style-research/generator/skins.py
  - docs/style-research/generator/stepcoach/bubble-heights.json
  - docs/style-research/project/MomentsPaper.dc.html
  - src/assets/fonts/cubic-11-characters.txt
  - docs/style-research/generator/stepcoach/board-xyChain.json
  - src/style/themes.generated.css
  - docs/style-research/project/MomentsBlueprint.dc.html
  - docs/style-research/generator/round1/Chalk.dc.html
  - docs/style-research/generator/sharedcss.py
  - docs/style-research/generator/stepjoin/assets.json
  - docs/style-research/generator/stepcoach/screens.json
  - docs/style-research/project/PadBlueprint.dc.html
  - src/style/styles/minimal/skin.css
  - docs/style-research/project/GroupTactile.dc.html
  - src/presentation/components/board-cell/BoardCell.vue
  - docs/style-research/generator/solveorder.json
  - docs/style-research/generator/parts.json
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/components/step-presentation/stepCellView.ts
tests:
  - src/__tests__/presentation/components/board-cell/BoardCell.test.ts
  - src/__tests__/presentation/pages/lessons/frameRuns.test.ts
  - src/__tests__/fixtures/lessonSteps.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
  - src/__tests__/style/styles/ink/inkSkin.test.ts
  - src/__tests__/presentation/components/board-cell/Cell.test.ts
  - src/__tests__/style/styles/chalkboard/chalkboardSkin.test.ts
  - src/__tests__/style/styles/paper/board.test.ts
  - src/__tests__/domain/lessons/stepMarks.test.ts
  - src/__tests__/presentation/components/step-presentation/StepNavigator.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/presentation/components/step-presentation/StepExplanation.test.ts
-->

---
### Requirement: The lesson bubble stands beside its cell in each style's own hand
The bubble of a lesson beat SHALL be drawn in each of the nine styles with that style's card language: a solid fill, a real border and the style's own card corners, never shrunk. Its tail SHALL join the border as one continuous outline, with no gap and not laid over it; pixel's tail SHALL be a staircase of its 4px squares and blueprint's SHALL join both lines of its double frame; chalkboard's bubble SHALL have its chalk border in both of its modes. The bubble SHALL take one of six places: left, centre or right as its cell lies in columns 1–3, 4–6 or 7–9, and above or below the cell, on a side where the whole bubble fits within the board's outer box, choosing the side that covers less of what the step marks. A left or right tail SHALL stand a fifth of the bubble's width in from that end, or as far in as a 12px margin from the screen's edge allows; its tip SHALL stand over the cell's middle. The bubble SHALL never cover its own cell and SHALL keep 12px from the screen's left and right edges. It SHALL lie on a layer over the board, outside the board's clipping, so cyber's board keeps its cut corners and its clip while the bubble and its glow show whole.

#### Scenario: A cell in the first columns
- **WHEN** a beat points at a cell in column 2 of a 390 × 844 window
- **THEN** the bubble lies to the right of the cell, its tail a fifth of its width in from its left end, the tip over the cell's middle

##### Example: where the bubble goes by column
| Cell's column | Bubble | Tail |
| ------------- | ------ | ---- |
| 1 | left, 12px from the screen's edge | as far in as that margin allows |
| 2–3 | left | a fifth of the width from the left end |
| 4–6 | centre | the middle |
| 7–8 | right | a fifth of the width from the right end |
| 9 | right, 12px from the screen's edge | as far in as that margin allows |

#### Scenario: The side that covers less
- **WHEN** the bubble fits both above and below its cell, and below it would cover a marked cell that above it would not
- **THEN** the bubble goes above the cell

#### Scenario: Cyber keeps its corners
- **WHEN** a beat points at a cell in column 9 in the cyber style
- **THEN** the board keeps its cut corners and its clip, and the bubble's border and glow show whole

#### Scenario: One outline in every style
- **WHEN** the bubble is shown in each of the nine styles, with its tail up and down
- **THEN** the tail and the border make one continuous outline and the style's corners are whole


<!-- @trace
source: lesson-sequential-highlight
updated: 2026-11-17
code:
  - docs/style-research/project/PickerA.dc.html
  - docs/style-research/generator/glyphs.py
  - docs/style-research/project/MomentsChalk.dc.html
  - src/presentation/components/step-presentation/StepNavigator.vue
  - docs/style-research/project/IconsAll.dc.html
  - docs/style-research/generator/round1/Pixel.dc.html
  - docs/style-research/generator/stepcoach/board-xWing.json
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/style/styles/pixel/skin.css
  - docs/style-research/project/PadMinimal.dc.html
  - docs/style-research/project/StrokeWriting.dc.html
  - docs/style-research/project/Blueprint.dc.html
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/index.css
  - docs/style-research/project/PadChalk.dc.html
  - docs/style-research/project/PadTactile.dc.html
  - src/presentation/pages/lessons/LessonPanel.vue
  - docs/style-research/generator/pixelicon.py
  - docs/style-research/generator/round1/canvas.json
  - src/domain/lessons/verifyLesson.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/theme/paletteBuilder.ts
  - src/style/styles/cyber/skin.css
  - docs/style-research/project/GroupMinimal.dc.html
  - docs/style-research/project/MomentsMinimal.dc.html
  - docs/style-research/project/PadPaper.dc.html
  - docs/style-research/generator/markup.py
  - src/assets/fonts/noto-serif-tc.woff2
  - docs/style-research/generator/lucide_icons.json
  - docs/style-research/project/GroupChalk.dc.html
  - docs/style-research/generator/stepjoin.py
  - docs/style-research/generator/stepcoach/board-blueprint-xWing.json
  - docs/style-research/project/canvas.json
  - src/presentation/pages/lessons/coachPlacement.ts
  - docs/style-research/project/PickerB.dc.html
  - docs/style-research/project/MomentsInk.dc.html
  - docs/style-research/generator/padboards.py
  - docs/style-research/generator/appcss.py
  - docs/style-research/generator/stepcoach/grid-boxes.json
  - src/domain/lessons/stepMarks.ts
  - docs/style-research/generator/stepcoach/board-hiddenSubset.json
  - docs/style-research/project/GroupPixel.dc.html
  - docs/style-research/project/StepCoach320.dc.html
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/lessons/LessonTaps.vue
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/presentation/pages/lessons/frameRuns.ts
  - src/domain/lessons/content/hard.ts
  - docs/style-research/generator/stepcoach/stage-boxes.json
  - docs/style-research/project/StepJoin.dc.html
  - docs/style-research/generator/stepjoin/board-blueprint.html
  - docs/style-research/generator/stepcoach_capture.py
  - src/style/styles/aurora/skin.css
  - src/presentation/components/board-cell/Cell.vue
  - docs/style-research/generator/picker.py
  - docs/style-research/project/PadPixel.dc.html
  - docs/style-research/generator/iconstyles.py
  - docs/style-research/project/IconsDirection.dc.html
  - src/presentation/pages/lessons/LessonFrames.vue
  - src/style/styles/blueprint/skin.css
  - docs/style-research/project/GroupInk.dc.html
  - docs/style-research/generator/solve.py
  - docs/style-research/generator/iconset.py
  - docs/style-research/generator/stepjoin/roots.json
  - docs/style-research/generator/extract.py
  - docs/style-research/generator/logic.js
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - docs/style-research/project/GroupPaper.dc.html
  - docs/style-research/project/Chalk.dc.html
  - docs/style-research/project/IconsMinimal.dc.html
  - docs/style-research/project/Main.dc.html
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/style/styles/tactile/skin.css
  - docs/style-research/project/Cyber.dc.html
  - docs/style-research/project/PadInk.dc.html
  - src/presentation/pages/lessons/lessonCellView.ts
  - docs/style-research/generator/stepcoach/board-blueprint-xyChain.json
  - docs/style-research/project/GroupBlueprint.dc.html
  - docs/style-research/generator/gen.py
  - docs/style-research/generator/round1/Cyber.dc.html
  - docs/style-research/project/GroupAurora.dc.html
  - docs/style-research/project/Ink.dc.html
  - docs/style-research/generator/stepjoin/board-default.html
  - docs/style-research/project/MomentsPixel.dc.html
  - docs/style-research/project/GroupCyber.dc.html
  - docs/style-research/project/PadAurora.dc.html
  - docs/style-research/project/PadCyber.dc.html
  - src/assets/fonts/noto-sans-tc.woff2
  - docs/style-research/generator/iconinventory.py
  - docs/style-research/generator/icons.py
  - src/style/styles/paper/skin.css
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/pages/lessons/useLessonBeats.ts
  - docs/style-research/project/MomentsAurora.dc.html
  - docs/style-research/project/Pixel.dc.html
  - src/presentation/pages/lessons/LessonCoach.vue
  - docs/style-research/generator/round1/Ink.dc.html
  - docs/style-research/project/MomentsTactile.dc.html
  - docs/style-research/generator/stepcoach/board-blueprint-hiddenSubset.json
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/chalkboard/skin.css
  - docs/style-research/generator/round1/Main.dc.html
  - src/style/styles/ink/skin.css
  - docs/style-research/project/StepCoach390.dc.html
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - docs/style-research/project/Aurora.dc.html
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/content/helpers.ts
  - docs/style-research/generator/export_icons.py
  - docs/style-research/generator/round1/Aurora.dc.html
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/presentation/pages/lessons/coachTails.ts
  - docs/style-research/project/PickerC.dc.html
  - src/presentation/components/step-presentation/StepExplanation.vue
  - docs/style-research/project/PickerFlow.dc.html
  - docs/style-research/generator/stepcoach.py
  - docs/style-research/generator/round1/Blueprint.dc.html
  - docs/style-research/generator/flow.py
  - docs/style-research/project/MomentsCyber.dc.html
  - docs/style-research/generator/main.py
  - docs/style-research/generator/skins.py
  - docs/style-research/generator/stepcoach/bubble-heights.json
  - docs/style-research/project/MomentsPaper.dc.html
  - src/assets/fonts/cubic-11-characters.txt
  - docs/style-research/generator/stepcoach/board-xyChain.json
  - src/style/themes.generated.css
  - docs/style-research/project/MomentsBlueprint.dc.html
  - docs/style-research/generator/round1/Chalk.dc.html
  - docs/style-research/generator/sharedcss.py
  - docs/style-research/generator/stepjoin/assets.json
  - docs/style-research/generator/stepcoach/screens.json
  - docs/style-research/project/PadBlueprint.dc.html
  - src/style/styles/minimal/skin.css
  - docs/style-research/project/GroupTactile.dc.html
  - src/presentation/components/board-cell/BoardCell.vue
  - docs/style-research/generator/solveorder.json
  - docs/style-research/generator/parts.json
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/components/step-presentation/stepCellView.ts
tests:
  - src/__tests__/presentation/components/board-cell/BoardCell.test.ts
  - src/__tests__/presentation/pages/lessons/frameRuns.test.ts
  - src/__tests__/fixtures/lessonSteps.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
  - src/__tests__/style/styles/ink/inkSkin.test.ts
  - src/__tests__/presentation/components/board-cell/Cell.test.ts
  - src/__tests__/style/styles/chalkboard/chalkboardSkin.test.ts
  - src/__tests__/style/styles/paper/board.test.ts
  - src/__tests__/domain/lessons/stepMarks.test.ts
  - src/__tests__/presentation/components/step-presentation/StepNavigator.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/presentation/components/step-presentation/StepExplanation.test.ts
-->

---
### Requirement: A lesson beat's frame in each style's own hand
On a lesson board, the cells a beat (or a step without beats) frames SHALL be drawn as one frame round each run of adjacent cells, laid over the grid as an element carrying `data-skin~="step-frame"` and `data-shape` (`cell` for one cell, `run` for more), never as one frame per cell. A frame SHALL carry `data-frame-joining` only on the beat that brings it, reached going forward, and only while motion is allowed; a beat that keeps the frame before it, a beat gone back to, a practice step and motion off SHALL show the frame at once. Each of the nine styles SHALL draw the frame in its answer cell's language and play the light-up the owner picked on the whole frame: minimal a ring closing in to the frame, tactile a key press, paper a highlighter stroke before its pencil circle or frame, pixel the cursor jumping in and blinking, cyber a scan line before its yellow frame, ink the vermilion 圓相 drawn round it, chalkboard the chalk circle drawn round it, blueprint closing crosshairs before its solid frame, and aurora a blooming glow before its light frame. The light-ups SHALL be named `<style>-step-frame-…`, last no longer than a beat, and stop under reduced motion. A cell inside a frame SHALL NOT carry `data-step-joining`, except one that frames itself: an answer or a wrong cell framed alone, with no framed cell beside it, already draws its own frame, so the beat SHALL draw no `step-frame` round it and the cell SHALL carry `data-step-joining` on the beat it changes in, as a cell outside the frames does (the owner's catch, 2026-11-15: two frames on one cell). This holds in a practice too: once the player chooses a cell framed alone, its frame SHALL give way to the chosen cell's own.

#### Scenario: One frame round a run
- **WHEN** Hidden Single's `firstRow` reaches its second beat
- **THEN** one frame with `data-shape="run"` goes round row 1, columns 1–3, and no cell carries `data-step-joining`

#### Scenario: A cell that frames itself is framed once
- **WHEN** Hidden Single's onlyCell step shows its first beat, which frames row 3, column 3 alone as the 7's answer
- **THEN** no `step-frame` is drawn, and the cell shows its own answer frame and carries `data-step-joining` while motion is allowed

#### Scenario: A beat that keeps its frame
- **WHEN** the player moves, with motion allowed, to a beat that frames the same cells as the beat before, cells that draw no frame of their own
- **THEN** the frame stays and does not carry `data-frame-joining`

#### Scenario: Every style draws it
- **WHEN** the style coverage test runs
- **THEN** it fails if any of the nine styles has no rule for `[data-skin~="step-frame"][data-frame-joining]`


<!-- @trace
source: lesson-sequential-highlight
updated: 2026-11-17
code:
  - docs/style-research/project/PickerA.dc.html
  - docs/style-research/generator/glyphs.py
  - docs/style-research/project/MomentsChalk.dc.html
  - src/presentation/components/step-presentation/StepNavigator.vue
  - docs/style-research/project/IconsAll.dc.html
  - docs/style-research/generator/round1/Pixel.dc.html
  - docs/style-research/generator/stepcoach/board-xWing.json
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/style/styles/pixel/skin.css
  - docs/style-research/project/PadMinimal.dc.html
  - docs/style-research/project/StrokeWriting.dc.html
  - docs/style-research/project/Blueprint.dc.html
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/index.css
  - docs/style-research/project/PadChalk.dc.html
  - docs/style-research/project/PadTactile.dc.html
  - src/presentation/pages/lessons/LessonPanel.vue
  - docs/style-research/generator/pixelicon.py
  - docs/style-research/generator/round1/canvas.json
  - src/domain/lessons/verifyLesson.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/theme/paletteBuilder.ts
  - src/style/styles/cyber/skin.css
  - docs/style-research/project/GroupMinimal.dc.html
  - docs/style-research/project/MomentsMinimal.dc.html
  - docs/style-research/project/PadPaper.dc.html
  - docs/style-research/generator/markup.py
  - src/assets/fonts/noto-serif-tc.woff2
  - docs/style-research/generator/lucide_icons.json
  - docs/style-research/project/GroupChalk.dc.html
  - docs/style-research/generator/stepjoin.py
  - docs/style-research/generator/stepcoach/board-blueprint-xWing.json
  - docs/style-research/project/canvas.json
  - src/presentation/pages/lessons/coachPlacement.ts
  - docs/style-research/project/PickerB.dc.html
  - docs/style-research/project/MomentsInk.dc.html
  - docs/style-research/generator/padboards.py
  - docs/style-research/generator/appcss.py
  - docs/style-research/generator/stepcoach/grid-boxes.json
  - src/domain/lessons/stepMarks.ts
  - docs/style-research/generator/stepcoach/board-hiddenSubset.json
  - docs/style-research/project/GroupPixel.dc.html
  - docs/style-research/project/StepCoach320.dc.html
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/lessons/LessonTaps.vue
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/presentation/pages/lessons/frameRuns.ts
  - src/domain/lessons/content/hard.ts
  - docs/style-research/generator/stepcoach/stage-boxes.json
  - docs/style-research/project/StepJoin.dc.html
  - docs/style-research/generator/stepjoin/board-blueprint.html
  - docs/style-research/generator/stepcoach_capture.py
  - src/style/styles/aurora/skin.css
  - src/presentation/components/board-cell/Cell.vue
  - docs/style-research/generator/picker.py
  - docs/style-research/project/PadPixel.dc.html
  - docs/style-research/generator/iconstyles.py
  - docs/style-research/project/IconsDirection.dc.html
  - src/presentation/pages/lessons/LessonFrames.vue
  - src/style/styles/blueprint/skin.css
  - docs/style-research/project/GroupInk.dc.html
  - docs/style-research/generator/solve.py
  - docs/style-research/generator/iconset.py
  - docs/style-research/generator/stepjoin/roots.json
  - docs/style-research/generator/extract.py
  - docs/style-research/generator/logic.js
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - docs/style-research/project/GroupPaper.dc.html
  - docs/style-research/project/Chalk.dc.html
  - docs/style-research/project/IconsMinimal.dc.html
  - docs/style-research/project/Main.dc.html
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/style/styles/tactile/skin.css
  - docs/style-research/project/Cyber.dc.html
  - docs/style-research/project/PadInk.dc.html
  - src/presentation/pages/lessons/lessonCellView.ts
  - docs/style-research/generator/stepcoach/board-blueprint-xyChain.json
  - docs/style-research/project/GroupBlueprint.dc.html
  - docs/style-research/generator/gen.py
  - docs/style-research/generator/round1/Cyber.dc.html
  - docs/style-research/project/GroupAurora.dc.html
  - docs/style-research/project/Ink.dc.html
  - docs/style-research/generator/stepjoin/board-default.html
  - docs/style-research/project/MomentsPixel.dc.html
  - docs/style-research/project/GroupCyber.dc.html
  - docs/style-research/project/PadAurora.dc.html
  - docs/style-research/project/PadCyber.dc.html
  - src/assets/fonts/noto-sans-tc.woff2
  - docs/style-research/generator/iconinventory.py
  - docs/style-research/generator/icons.py
  - src/style/styles/paper/skin.css
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/pages/lessons/useLessonBeats.ts
  - docs/style-research/project/MomentsAurora.dc.html
  - docs/style-research/project/Pixel.dc.html
  - src/presentation/pages/lessons/LessonCoach.vue
  - docs/style-research/generator/round1/Ink.dc.html
  - docs/style-research/project/MomentsTactile.dc.html
  - docs/style-research/generator/stepcoach/board-blueprint-hiddenSubset.json
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/chalkboard/skin.css
  - docs/style-research/generator/round1/Main.dc.html
  - src/style/styles/ink/skin.css
  - docs/style-research/project/StepCoach390.dc.html
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - docs/style-research/project/Aurora.dc.html
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/content/helpers.ts
  - docs/style-research/generator/export_icons.py
  - docs/style-research/generator/round1/Aurora.dc.html
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/presentation/pages/lessons/coachTails.ts
  - docs/style-research/project/PickerC.dc.html
  - src/presentation/components/step-presentation/StepExplanation.vue
  - docs/style-research/project/PickerFlow.dc.html
  - docs/style-research/generator/stepcoach.py
  - docs/style-research/generator/round1/Blueprint.dc.html
  - docs/style-research/generator/flow.py
  - docs/style-research/project/MomentsCyber.dc.html
  - docs/style-research/generator/main.py
  - docs/style-research/generator/skins.py
  - docs/style-research/generator/stepcoach/bubble-heights.json
  - docs/style-research/project/MomentsPaper.dc.html
  - src/assets/fonts/cubic-11-characters.txt
  - docs/style-research/generator/stepcoach/board-xyChain.json
  - src/style/themes.generated.css
  - docs/style-research/project/MomentsBlueprint.dc.html
  - docs/style-research/generator/round1/Chalk.dc.html
  - docs/style-research/generator/sharedcss.py
  - docs/style-research/generator/stepjoin/assets.json
  - docs/style-research/generator/stepcoach/screens.json
  - docs/style-research/project/PadBlueprint.dc.html
  - src/style/styles/minimal/skin.css
  - docs/style-research/project/GroupTactile.dc.html
  - src/presentation/components/board-cell/BoardCell.vue
  - docs/style-research/generator/solveorder.json
  - docs/style-research/generator/parts.json
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/components/step-presentation/stepCellView.ts
tests:
  - src/__tests__/presentation/components/board-cell/BoardCell.test.ts
  - src/__tests__/presentation/pages/lessons/frameRuns.test.ts
  - src/__tests__/fixtures/lessonSteps.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
  - src/__tests__/style/styles/ink/inkSkin.test.ts
  - src/__tests__/presentation/components/board-cell/Cell.test.ts
  - src/__tests__/style/styles/chalkboard/chalkboardSkin.test.ts
  - src/__tests__/style/styles/paper/board.test.ts
  - src/__tests__/domain/lessons/stepMarks.test.ts
  - src/__tests__/presentation/components/step-presentation/StepNavigator.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/presentation/components/step-presentation/StepExplanation.test.ts
-->

---
### Requirement: A practice shows where to tap
A practice step MAY name cells to tap (`tapHere`); each SHALL show light blue rings spreading from the cell over a still disc, again and again, the same in every style (the `tap-ripple` colour), until the cell is chosen or the practice is solved. The rings SHALL keep moving with motion effects off or reduced motion, as the player needs them to know what to do.

#### Scenario: Gone once tapped
- **WHEN** the player taps the 3 the ripple shows on Hidden Single's lighting practice
- **THEN** the practice is solved and the ripple is gone

#### Scenario: Motion off
- **WHEN** motion effects are off and a practice names a cell to tap
- **THEN** the rings still spread from it

<!-- @trace
source: lesson-sequential-highlight
updated: 2026-11-17
code:
  - docs/style-research/project/PickerA.dc.html
  - docs/style-research/generator/glyphs.py
  - docs/style-research/project/MomentsChalk.dc.html
  - src/presentation/components/step-presentation/StepNavigator.vue
  - docs/style-research/project/IconsAll.dc.html
  - docs/style-research/generator/round1/Pixel.dc.html
  - docs/style-research/generator/stepcoach/board-xWing.json
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/style/styles/pixel/skin.css
  - docs/style-research/project/PadMinimal.dc.html
  - docs/style-research/project/StrokeWriting.dc.html
  - docs/style-research/project/Blueprint.dc.html
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/index.css
  - docs/style-research/project/PadChalk.dc.html
  - docs/style-research/project/PadTactile.dc.html
  - src/presentation/pages/lessons/LessonPanel.vue
  - docs/style-research/generator/pixelicon.py
  - docs/style-research/generator/round1/canvas.json
  - src/domain/lessons/verifyLesson.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/theme/paletteBuilder.ts
  - src/style/styles/cyber/skin.css
  - docs/style-research/project/GroupMinimal.dc.html
  - docs/style-research/project/MomentsMinimal.dc.html
  - docs/style-research/project/PadPaper.dc.html
  - docs/style-research/generator/markup.py
  - src/assets/fonts/noto-serif-tc.woff2
  - docs/style-research/generator/lucide_icons.json
  - docs/style-research/project/GroupChalk.dc.html
  - docs/style-research/generator/stepjoin.py
  - docs/style-research/generator/stepcoach/board-blueprint-xWing.json
  - docs/style-research/project/canvas.json
  - src/presentation/pages/lessons/coachPlacement.ts
  - docs/style-research/project/PickerB.dc.html
  - docs/style-research/project/MomentsInk.dc.html
  - docs/style-research/generator/padboards.py
  - docs/style-research/generator/appcss.py
  - docs/style-research/generator/stepcoach/grid-boxes.json
  - src/domain/lessons/stepMarks.ts
  - docs/style-research/generator/stepcoach/board-hiddenSubset.json
  - docs/style-research/project/GroupPixel.dc.html
  - docs/style-research/project/StepCoach320.dc.html
  - src/presentation/i18n/messages/lessons/en.ts
  - src/presentation/pages/lessons/LessonTaps.vue
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/presentation/pages/lessons/frameRuns.ts
  - src/domain/lessons/content/hard.ts
  - docs/style-research/generator/stepcoach/stage-boxes.json
  - docs/style-research/project/StepJoin.dc.html
  - docs/style-research/generator/stepjoin/board-blueprint.html
  - docs/style-research/generator/stepcoach_capture.py
  - src/style/styles/aurora/skin.css
  - src/presentation/components/board-cell/Cell.vue
  - docs/style-research/generator/picker.py
  - docs/style-research/project/PadPixel.dc.html
  - docs/style-research/generator/iconstyles.py
  - docs/style-research/project/IconsDirection.dc.html
  - src/presentation/pages/lessons/LessonFrames.vue
  - src/style/styles/blueprint/skin.css
  - docs/style-research/project/GroupInk.dc.html
  - docs/style-research/generator/solve.py
  - docs/style-research/generator/iconset.py
  - docs/style-research/generator/stepjoin/roots.json
  - docs/style-research/generator/extract.py
  - docs/style-research/generator/logic.js
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - docs/style-research/project/GroupPaper.dc.html
  - docs/style-research/project/Chalk.dc.html
  - docs/style-research/project/IconsMinimal.dc.html
  - docs/style-research/project/Main.dc.html
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/style/styles/tactile/skin.css
  - docs/style-research/project/Cyber.dc.html
  - docs/style-research/project/PadInk.dc.html
  - src/presentation/pages/lessons/lessonCellView.ts
  - docs/style-research/generator/stepcoach/board-blueprint-xyChain.json
  - docs/style-research/project/GroupBlueprint.dc.html
  - docs/style-research/generator/gen.py
  - docs/style-research/generator/round1/Cyber.dc.html
  - docs/style-research/project/GroupAurora.dc.html
  - docs/style-research/project/Ink.dc.html
  - docs/style-research/generator/stepjoin/board-default.html
  - docs/style-research/project/MomentsPixel.dc.html
  - docs/style-research/project/GroupCyber.dc.html
  - docs/style-research/project/PadAurora.dc.html
  - docs/style-research/project/PadCyber.dc.html
  - src/assets/fonts/noto-sans-tc.woff2
  - docs/style-research/generator/iconinventory.py
  - docs/style-research/generator/icons.py
  - src/style/styles/paper/skin.css
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/pages/lessons/useLessonBeats.ts
  - docs/style-research/project/MomentsAurora.dc.html
  - docs/style-research/project/Pixel.dc.html
  - src/presentation/pages/lessons/LessonCoach.vue
  - docs/style-research/generator/round1/Ink.dc.html
  - docs/style-research/project/MomentsTactile.dc.html
  - docs/style-research/generator/stepcoach/board-blueprint-hiddenSubset.json
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/chalkboard/skin.css
  - docs/style-research/generator/round1/Main.dc.html
  - src/style/styles/ink/skin.css
  - docs/style-research/project/StepCoach390.dc.html
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - docs/style-research/project/Aurora.dc.html
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/content/helpers.ts
  - docs/style-research/generator/export_icons.py
  - docs/style-research/generator/round1/Aurora.dc.html
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/presentation/pages/lessons/coachTails.ts
  - docs/style-research/project/PickerC.dc.html
  - src/presentation/components/step-presentation/StepExplanation.vue
  - docs/style-research/project/PickerFlow.dc.html
  - docs/style-research/generator/stepcoach.py
  - docs/style-research/generator/round1/Blueprint.dc.html
  - docs/style-research/generator/flow.py
  - docs/style-research/project/MomentsCyber.dc.html
  - docs/style-research/generator/main.py
  - docs/style-research/generator/skins.py
  - docs/style-research/generator/stepcoach/bubble-heights.json
  - docs/style-research/project/MomentsPaper.dc.html
  - src/assets/fonts/cubic-11-characters.txt
  - docs/style-research/generator/stepcoach/board-xyChain.json
  - src/style/themes.generated.css
  - docs/style-research/project/MomentsBlueprint.dc.html
  - docs/style-research/generator/round1/Chalk.dc.html
  - docs/style-research/generator/sharedcss.py
  - docs/style-research/generator/stepjoin/assets.json
  - docs/style-research/generator/stepcoach/screens.json
  - docs/style-research/project/PadBlueprint.dc.html
  - src/style/styles/minimal/skin.css
  - docs/style-research/project/GroupTactile.dc.html
  - src/presentation/components/board-cell/BoardCell.vue
  - docs/style-research/generator/solveorder.json
  - docs/style-research/generator/parts.json
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/components/step-presentation/stepCellView.ts
tests:
  - src/__tests__/presentation/components/board-cell/BoardCell.test.ts
  - src/__tests__/presentation/pages/lessons/frameRuns.test.ts
  - src/__tests__/fixtures/lessonSteps.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/lessonCellView.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
  - src/__tests__/style/styles/ink/inkSkin.test.ts
  - src/__tests__/presentation/components/board-cell/Cell.test.ts
  - src/__tests__/style/styles/chalkboard/chalkboardSkin.test.ts
  - src/__tests__/style/styles/paper/board.test.ts
  - src/__tests__/domain/lessons/stepMarks.test.ts
  - src/__tests__/presentation/components/step-presentation/StepNavigator.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/presentation/components/step-presentation/StepExplanation.test.ts
-->
# technique-lessons Specification

## Purpose

A series of lessons that teach every technique the solver uses, from the rules to chains, so a player can learn each one in order and practise it on a real board.

## Requirements

### Requirement: Curriculum

The app SHALL offer 17 lessons in four groups, in a fixed order, that together cover all 19 techniques the solver uses.

#### Scenario: Lessons appear in their teaching order

- **WHEN** the player opens the lesson list
- **THEN** the lessons appear grouped and ordered as in the example

##### Example: the curriculum

| Group | Lessons in order |
| ----- | ---------------- |
| Basics | Filling in and notes; Rules |
| Easy | Hidden Single; Naked Single |
| Medium | Pointing; Claiming; Naked Pair; Hidden Pair; Naked Triple and Quad; Hidden Triple and Quad |
| Hard | X-Wing; Swordfish and Jellyfish; XY-Wing; W-Wing; XYZ-Wing and WXYZ-Wing; X-Chain; XY-Chain |

#### Scenario: Input comes before the rules

- **WHEN** a player starts with the first lesson
- **THEN** it teaches filling in and notes, pointing at the marked cell rather than naming its row and column, as the next lesson, Rules, is the first to use a digit pad on its own and to name rows and columns

#### Scenario: Every technique has a lesson

- **WHEN** any of the 19 technique ids is looked up
- **THEN** it resolves to exactly one lesson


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
### Requirement: Lesson list

The lesson list SHALL show each lesson's name, a one-line summary and its state, SHALL mark the first unfinished lesson as next, and SHALL NOT lock any lesson.

#### Scenario: A player opens any lesson

- **WHEN** a player who has finished no lesson taps the last lesson in the list
- **THEN** that lesson opens

#### Scenario: The next lesson is offered

- **WHEN** the player has finished the first six lessons
- **THEN** the list offers Naked Pair as the next lesson and shows 6 of 17 finished

#### Scenario: A finished group offers a game

- **WHEN** every lesson in the Easy, Medium or Hard group is finished
- **THEN** that group offers to start a new game at its difficulty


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
### Requirement: Lesson stages
Each lesson SHALL run through explanation, guided practice, independent practice and completion, in that order. The Rules and Filling in lessons SHALL have no independent stage. The Filling in lesson MAY alternate explanation and guided practice, as it teaches one skill after another.

#### Scenario: The practice is the next step
- **WHEN** the next step after an explanation is a practice step, and the explanation's beats are all told
- **THEN** the main action offers the practice

#### Scenario: Practice must be solved to move on
- **WHEN** the current practice step is unsolved
- **THEN** the main action is disabled

#### Scenario: Going back
- **WHEN** the player presses the previous button on a later step
- **THEN** the previous step shows again with what the player did there kept


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: Explanation steps
An explanation SHALL show one idea per step on a board, with the digits and candidates unrelated to that step dimmed. The Filling in lesson is the exception: it teaches the controls, not a pattern on the board, and its explanations SHALL dim nothing, because working out what a cell can hold takes the digits around it.

#### Scenario: Unrelated digits are dimmed
- **WHEN** an explanation step about digit 7 in box 1 is shown
- **THEN** digits outside the step's range other than 7 carry the dimmed state, and the 7s stay undimmed

#### Scenario: The Filling in lesson dims nothing
- **WHEN** an explanation step of the Filling in lesson is shown
- **THEN** no digit or candidate carries the dimmed state


<!-- @trace
source: lesson-filling-in-controls
updated: 2026-12-05
code:
  - src/style/styles/blueprint/skin.css
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/styles/chalkboard/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/components/game-controls/GameControls.vue
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/presentation/pages/game/components/HintMenuPopup.vue
  - src/presentation/pages/game/GameScreen.vue
  - src/domain/lessons/content/medium.ts
  - src/domain/lessons/Lesson.ts
  - CLAUDE.md
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/components/game-controls/ControlButton.vue
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/presentation/pages/game/components/GameControls.vue
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/domain/lessons/verifyLesson.ts
  - src/domain/lessons/stepMarks.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/components/hint-menu/HintMenuCard.vue
  - src/style/styles/ink/skin.css
  - src/domain/lessons/practice.ts
  - src/presentation/pages/lessons/LessonControls.vue
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/presentation/pages/game/components/ControlButton.vue
tests:
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/style/skinHooks.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/fixtures/lessonSteps.ts
-->

---
### Requirement: Practising by tapping

Practice SHALL be done by tapping cells, whatever the player's input settings. A step SHALL open the floating digit pad only when the player has to decide a digit, and SHALL open it regardless of the floating pad setting. Lessons SHALL NOT show a permanent digit pad.

A pattern whose explanation follows an order SHALL be picked in that order: a chain's cells from either end, each joined to the last one picked, and a wing's pivot before its other cells. Cells that hold together, such as an X-Wing's corners, MAY be picked in any order. A cell of the pattern picked before its turn SHALL say why and keep the cells picked so far.

#### Scenario: Placing a known digit

- **WHEN** a step names digit 3 for box 2 and the player taps the one cell where it can go
- **THEN** the digit is placed and the step is solved, with no digit pad shown

#### Scenario: Removing a candidate

- **WHEN** a step asks which cell can lose a candidate and the player taps that cell
- **THEN** the candidate is shown struck out, with no need to tap the note itself

#### Scenario: A chain is picked in order

- **WHEN** X-Chain's practice asks for the chain's four cells, and the player taps one end, then the other end
- **THEN** the first end stays picked, the other is not, and the message says to go along the chain one cell at a time from an end; tapping the cells in order from either end solves the step

#### Scenario: A wing's pivot comes first

- **WHEN** XY-Wing's practice asks for the pivot and its two ends, and the player taps an end first
- **THEN** nothing is picked and the message says to tap the pivot first; after the pivot, the ends may come in either order

#### Scenario: Deciding a digit

- **WHEN** a step asks for a digit and the player taps an empty cell allowed by the step, with the floating pad setting off
- **THEN** the floating digit pad opens at that cell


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
### Requirement: Notes in lessons

Practice boards in the Basics and Easy groups SHALL show no notes, except where the Filling in lesson teaches them. Practice boards in the Medium and Hard groups SHALL show every candidate. Players SHALL NOT write notes during practice outside the Filling in lesson, where they are written with the Notes control of the game's controls row; the lesson panel SHALL have no notes button of its own.

#### Scenario: Medium boards come with candidates

- **WHEN** a Naked Pair practice step opens
- **THEN** every empty cell shows its candidates without the player doing anything

#### Scenario: The Notes control shows it is on

- **WHEN** the player turns on Notes in the controls row of the Filling in lesson, in any style, theme or mode
- **THEN** the control looks as the game's Notes control does when it is on: different from when it is off in more than its words, in that style's own look for a chosen control


<!-- @trace
source: lesson-filling-in-controls
updated: 2026-12-05
code:
  - src/style/styles/blueprint/skin.css
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/styles/chalkboard/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/components/game-controls/GameControls.vue
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/presentation/pages/game/components/HintMenuPopup.vue
  - src/presentation/pages/game/GameScreen.vue
  - src/domain/lessons/content/medium.ts
  - src/domain/lessons/Lesson.ts
  - CLAUDE.md
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/components/game-controls/ControlButton.vue
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/presentation/pages/game/components/GameControls.vue
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/domain/lessons/verifyLesson.ts
  - src/domain/lessons/stepMarks.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/components/hint-menu/HintMenuCard.vue
  - src/style/styles/ink/skin.css
  - src/domain/lessons/practice.ts
  - src/presentation/pages/lessons/LessonControls.vue
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/presentation/pages/game/components/ControlButton.vue
tests:
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/style/skinHooks.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/fixtures/lessonSteps.ts
-->

---
### Requirement: Independent practice has one target

Independent practice SHALL show a whole board and SHALL name one target to look for: a digit, a row, a column or a box. A row, column or box its prompt names SHALL be framed on the board, so the player need not count to find it, and nothing else SHALL be marked. A prompt that names no particular row, column or box frames nothing. A lesson that removes candidates SHALL split its independent practice into the same two steps as its guided practice: first tapping the pattern's cells, then, with the pattern marked, tapping what can lose a candidate.

#### Scenario: The named house is framed

- **WHEN** independent practice for Pointing says to look in box 8
- **THEN** box 8 is framed on the board, and nothing marks the cells to find

#### Scenario: Nothing is named

- **WHEN** independent practice for X-Wing asks for the corners of an X-Wing on two columns, without saying which
- **THEN** no range is framed

#### Scenario: Finding the pattern, then removing

- **WHEN** the player reaches independent practice for X-Wing
- **THEN** the first step asks for the rectangle's four corners, and a cell that is not a corner says why; the next step shows the corners marked and asks which 1 can go

#### Scenario: W-Wing follows its explanation's order

- **WHEN** the player reaches W-Wing's guided or independent practice
- **THEN** one step asks for the two cells with the same pair, the next for the two cells that join them, and the last for what can lose a candidate; on the independent board no other cell holds that pair, so there is one answer to find

#### Scenario: Any valid answer counts

- **WHEN** independent practice for Hidden Single names digit 5 and the board has two cells where 5 is a hidden single
- **THEN** tapping either cell solves the step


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
### Requirement: Wrong answers explain themselves
A wrong tap SHALL leave the player on the same step, SHALL NOT change the board, and SHALL say why it was wrong, under the prompt in the bubble. A wrong digit stays in its cell, marked as wrong, until the player's next action; it is not part of the board. Tapping a cell that already holds a digit is not a wrong tap, unless the step asks for that very cell: it SHALL give no reason and only clears a reason shown before it. On a fill or place step it also lights that digit across the board, as in a game, and a place step keeps it lit through a wrong tap, as the player is still looking for it. A lit digit is not dimmed. A place step that holds its digit lights no other: tapping a filled cell changes nothing.

#### Scenario: The reasons given
- **WHEN** the player taps a wrong cell
- **THEN** the reason under the prompt matches the situation, as in the example

##### Example: reasons by situation
| Situation | Message says |
| --------- | ------------ |
| Digit 3 asked; the column already has a 3 | That column already has a 3 |
| Digit 5 asked; no conflict, but not certain yet | The step's own words on why it is not certain yet |
| Cell outside the step's range | Look in the step's range first |
| A cell of the pattern tapped during removal | This cell is part of the pattern and stays |
| A cell without the candidates in question | This cell does not have those candidates |
| A cell of an ordered pattern tapped before its turn | Start at an end and go one cell at a time, or tap the pivot first |

#### Scenario: A cell that already holds a digit
- **WHEN** a step asks the player to pick a pattern or write notes, and the player taps a cell holding a 7 it does not ask for
- **THEN** the step and the board stay as they were, and no reason is shown

#### Scenario: A filled cell during a fill or place step
- **WHEN** a step asks the player to work out a digit or place digit 5, and the player taps a cell holding a 7
- **THEN** no reason is shown, and the 7s light up across the board

#### Scenario: Hidden Single teaches lighting a digit
- **WHEN** the player reaches the end of Hidden Single's explanation, before its first practice
- **THEN** a step says a digit on the board can be tapped to light every matching digit, and shows every 7 lit

#### Scenario: Hidden Single has the player light the digit first
- **WHEN** the player starts Hidden Single's guided practice
- **THEN** the first step asks them to tap any 3 on the board; another digit lights without being called wrong and does not finish the step, an empty cell says why, and a 3 lights every 3 and finishes it

#### Scenario: The digit is held while looking for its place
- **WHEN** the player is on the next step, looking for the only cell in box 2 for the 3, and taps a cell holding an 8
- **THEN** the 3s stay lit, the 8s do not light, and no reason is shown


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: Layered hints
Each practice step SHALL offer a hint that gives more with each use, and SHALL give the answer only at its last level, except the Filling in lesson's practices, which SHALL offer no hint: they teach the controls, and their prompts already name what to press. A practice that offers no hint SHALL show no hint action and SHALL never nudge the player toward one. The check of the lesson content SHALL fail when a practice marked as offering no hint carries hints. Hints SHALL be shown under the prompt in the bubble. Hints SHALL NOT count towards game statistics.

#### Scenario: Hints narrow step by step
- **WHEN** the player uses the hint repeatedly on a Hidden Single step
- **THEN** it shows the box first, then the digit's only place in that box, and lastly the cell itself

#### Scenario: The Rules lesson teaches step by step
- **WHEN** the player uses the hint repeatedly on the Rules lesson's fill step
- **THEN** it names a cell first, then says its row, column and box hold eight digits between them, and lastly gives the digit, and begins again on the next cell once that one is filled

#### Scenario: The last hint leaves the hint action disabled
- **WHEN** the last hint level has been shown
- **THEN** the hint action is disabled

#### Scenario: Filling in has no hint action
- **WHEN** the player is on any of Filling in's four practices, for thirty seconds without an action
- **THEN** the bar shows no hint action, and nothing nudges the player toward one


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: One message at a time
A practice's bubble SHALL show, under its prompt, one message at a time, and a change of message SHALL NOT move the board or the bar.

#### Scenario: A wrong tap is added under the prompt
- **WHEN** the player taps a wrong cell
- **THEN** the reason shows under the prompt until the next tap, and the positions of the board and the bar are unchanged

#### Scenario: One line under the prompt
- **WHEN** the player taps a wrong cell and then asks for a hint
- **THEN** only the hint shows under the prompt

#### Scenario: Small phones
- **WHEN** a lesson is shown on a 375 by 667 window
- **THEN** the board, the bar and its actions all fit without scrolling the page, and the bubble shows its whole message without scrolling


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: Board placement on tall screens
The board's place SHALL depend only on the window, not on the step or the message shown, and SHALL be where it was before the panel gave way to the bar: on a window with room to spare, the bar SHALL stay at the bottom of the screen and the spare room SHALL go above and below the board in the same shares as before; a window without that spare room SHALL keep the board directly under the header.

#### Scenario: The board has not moved
- **WHEN** any step of Hidden Single, and of Filling in, is shown on a 390 by 844 window and on a 375 by 667 window
- **THEN** the board's rectangle is the one it had before this change

#### Scenario: Every step keeps the board in place
- **WHEN** the player moves through a lesson on any window
- **THEN** the board's position and the bar's are the same on every step

#### Scenario: A small phone has no room to spare
- **WHEN** a lesson is shown on a 375 by 667 window
- **THEN** the board sits directly under the header


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: Completion
Finishing a lesson SHALL open a dialog in the style's completion look, with the lesson's name, its one-sentence takeaway and how many lessons are finished, record the lesson as finished, and offer the next lesson. The last lesson of a group with a difficulty SHALL offer a new game at that difficulty instead; Basics has none, so its last lesson goes on to the next lesson. The dialog SHALL offer only that and going back to the list, which the system Back key also does, and neither the lesson bar, the bubble nor the action to skip to the end SHALL show behind it. Going on to the next lesson SHALL fade one lesson out and the next in.

#### Scenario: Finishing mid-group
- **WHEN** the player finishes Hidden Single
- **THEN** the lesson is recorded as finished, and a dialog names it, gives its takeaway and how many lessons are finished, and its main action offers Naked Single

#### Scenario: Going back from the dialog
- **WHEN** the player chooses to go back to the list in the dialog, or presses the system Back key
- **THEN** the lesson list shows, with the lesson recorded as finished

#### Scenario: Finishing a group
- **WHEN** the player finishes Naked Single
- **THEN** the dialog's main action starts a new easy game

#### Scenario: Going home after a game from the lessons
- **WHEN** the player finishes a game started from a lesson or the lesson list, and chooses Back to Home on its completion card
- **THEN** Home shows, not the lessons

#### Scenario: Starting a game with one unfinished
- **WHEN** the player starts a game from the lessons with an unfinished game saved
- **THEN** the dialog's action to stay names the lessons, and staying leaves the player where they were; from Home it names Home

#### Scenario: Lessons are not games
- **WHEN** a lesson is finished
- **THEN** game statistics and the saved game are unchanged


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: Lesson progress

Finished lessons SHALL persist across launches and SHALL NOT be affected by clearing game records. Leaving a lesson before its end SHALL NOT mark it finished.

#### Scenario: Progress survives a restart

- **WHEN** the player finishes a lesson and restarts the app
- **THEN** the lesson still shows as finished

#### Scenario: Unreadable progress

- **WHEN** stored progress cannot be read
- **THEN** every lesson shows as not finished and the list still opens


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
### Requirement: Lesson boards are verified
Every lesson board SHALL be a valid position, and each technique step's pattern and removals SHALL match what the solver's own technique finds on that board. Supposed digits SHALL be checked too: each supposed cell is empty on the board and conflicts with neither the board's digits nor the supposed digits before it, the first supposed digit is not its cell's answer, and every later one is a hidden or naked single once the ones before it are on the board. A claimed contradiction SHALL hold: with every supposed digit on the board, no empty cell of its range can hold its digit, and the range does not already hold it.

#### Scenario: A wrong board fails the tests
- **WHEN** a lesson's declared removal differs from the solver technique's result on that board
- **THEN** the lesson content test fails

#### Scenario: A supposed digit that is the answer fails the tests
- **WHEN** the first supposed digit of a demonstration is its cell's answer
- **THEN** the lesson content test fails

#### Scenario: A supposed digit that does not follow fails the tests
- **WHEN** a later supposed digit is neither a hidden nor a naked single given the ones before it
- **THEN** the lesson content test fails

#### Scenario: A contradiction that does not hold fails the tests
- **WHEN** a step claims a box has no place for a digit, yet one of its empty cells can still hold it with the supposed digits on the board
- **THEN** the lesson content test fails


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
### Requirement: Entry points

Lessons SHALL open from Home's lessons entry and by a lesson's address only. Neither the Walkthrough nor game hint mode SHALL link to lessons: a player in the middle of either is not sent away from it.

#### Scenario: The Walkthrough shows no link

- **WHEN** a Walkthrough step shows its technique tag
- **THEN** nothing beside the tag opens a lesson

#### Scenario: No link during a game

- **WHEN** hint mode shows a technique during a game
- **THEN** no link to a lesson is shown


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
### Requirement: Lesson language

All lesson copy SHALL exist in English and Traditional Chinese.

#### Scenario: Switching language

- **WHEN** the player switches language
- **THEN** the lesson list and the open lesson's text switch with it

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
### Requirement: Hidden Single in rows and columns
The Hidden Single lesson SHALL teach finding a hidden single in a row or column as well as in a box, without adding a lesson. Its explanation SHALL show a digit with one place left in a row, and SHALL say why boxes come first: a box meets a line in three cells, two lines meet in one. Its guided practice SHALL add a step that places a digit in a row, chosen so that the row has one place left for the digit while the digit's box still has more than one, so only the row gives the answer.

#### Scenario: A row's hidden single in the explanation
- **WHEN** the player moves through Hidden Single's explanation past the box example
- **THEN** a step frames a row, crosses out its cells that cannot hold the digit, and shows the one cell left, followed by a step on why boxes are looked at first

#### Scenario: Guided practice in a row
- **WHEN** the player reaches the row step of Hidden Single's guided practice
- **THEN** the prompt names the row and the digit, the row is framed, and tapping the one cell left places the digit

#### Scenario: The row is needed
- **WHEN** the lesson content tests run
- **THEN** the row step's answer is the only cell of its row that can hold the digit, and the digit has at least two cells left in the answer's box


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
### Requirement: Placing only what is certain
The Hidden Single lesson's explanation SHALL show that a digit which fits a cell can still be wrong. It SHALL place a supposed digit that conflicts with nothing yet is not the cell's answer, follow it through singles, and end on a house left with no place for that digit, with the first supposed digit then shown as refuted. It SHALL close by saying to fill a digit only when it must go there. The demonstration SHALL come after the row explanation and before the tip on lighting digits.

#### Scenario: Following a supposed digit to a dead end
- **WHEN** the player moves through the demonstration
- **THEN** the first step shows the supposed digit, the next steps add the digits that follow from it, and the last step frames a house whose empty cells are all crossed out, with the first supposed digit shown as wrong

##### Example: the steps of the demonstration
| Step | Board shows | Text says |
| ---- | ----------- | --------- |
| 1 | A supposed 7 in an empty cell | It fits: no 7 in its row, column or box |
| 2 to n−1 | Each following single added | This digit follows from the one before |
| n | A box framed, its empty cells crossed, the first 7 marked wrong | The box has no place left for a 7, so the first 7 was wrong |
| n+1 | The board without the supposed digits | Fill a digit only when it must go there |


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
### Requirement: Counter-examples and search tips
Explanations SHALL show where a pattern does not hold and how to look for it, as explanation steps only, leaving the practice steps unchanged:

- Pointing SHALL show a box whose candidates for a digit lie on more than one line, so nothing can be removed.
- Claiming SHALL show a line whose candidates for a digit lie in more than one box, so nothing can be removed.
- X-Wing SHALL show how to look for one: one digit at a time, the lines where it has exactly two places, then two such lines whose places share the same two crossing lines; it SHALL show two such lines whose places do not line up, so nothing can be removed, and SHALL show that the search works from columns as well as from rows.
- Swordfish SHALL show how to look for one: one digit at a time, then three lines whose places together fall on just three crossing lines; it SHALL show three lines whose places spread over more crossing lines than that, so nothing can be removed, and SHALL show that the search works from columns as well as from rows, and with two or three places in a line.
- XY-Wing SHALL show how to look for one: every cell with exactly two candidates marked, as the only ones it uses, then one of them as the pivot, then two ends in its row, column or box that each share one digit with it and have their other digit in common; and SHALL show an XY-Wing whose shared digit is in no cell that sees both ends, so nothing can be removed.

#### Scenario: A box that does not point
- **WHEN** the player reaches Pointing's counter-example
- **THEN** the box and the digit's candidates in it are marked, they lie on more than one row or column, and no candidate is shown removed

#### Scenario: Two rows that make no X-Wing
- **WHEN** the player reaches the second beat of X-Wing's `findIt`
- **THEN** rows 1 and 2 are coloured with the two places of 4 in each framed, the bubble says that they use different columns, and no candidate is shown removed

#### Scenario: Three rows that make no Swordfish
- **WHEN** the player reaches the second beat of Swordfish's `findIt`
- **THEN** rows 1, 2 and 3 are coloured with every place of 9 in them framed, the bubble says that they spread over five columns, and no candidate is shown removed

#### Scenario: An XY-Wing with nothing to remove
- **WHEN** the player moves through XY-Wing's `nothingToRemove`
- **THEN** the pivot and both ends stay marked on all four beats, the second says they make an XY-Wing, the last says that no cell that sees both ends holds the shared digit, and no candidate is shown removed

#### Scenario: The claims are checked
- **WHEN** the lesson content tests run
- **THEN** they fail if a counter-example's candidates do lie on one line or in one box, if a line X-Wing's tip marks has other than two places for its digit, if the two lines of its counter-example do share their crossing lines, if the lines Swordfish's tip marks fall on other than three crossing lines, if those of its counter-example fall on three or fewer, if a cell XY-Wing's tip marks has other than two candidates, or if any cell that sees both ends of the XY-Wing counter-example holds the shared digit


<!-- @trace
source: lesson-frames-xy-wing
updated: 2026-12-24
code:
  - src/domain/lessons/content/hard.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/presentation/pages/lessons/LessonScreen.vue
tests:
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
-->

---
### Requirement: Complementary subsets
The Hidden Triple and Quad lesson SHALL show, after its hidden triple, that the other empty cells of the same house form a naked group of their own, SHALL say that this always holds in a row, a column or a box and that both groups remove the same candidates, and SHALL say that finding either group is enough, that one of the two always has four cells or fewer, and that the smaller one is the one to look for. The complementary group shown SHALL have between two and four cells, and the candidates it removes from the house SHALL be the ones the hidden triple's step showed removed, still shown removed while the lesson tells of them.

#### Scenario: The other cells form a group
- **WHEN** the player reaches the second beat of the step after the hidden triple
- **THEN** the house's other empty cells are marked, together holding exactly as many candidates as there are cells

#### Scenario: Both groups remove the same candidates
- **WHEN** the player reaches the beat that says both groups remove the same candidates
- **THEN** the candidates the hidden triple removed are shown removed, and the cells they are in are framed

#### Scenario: The claim is checked
- **WHEN** the lesson content tests run
- **THEN** they fail if the marked cells' candidates, taken together, do not number exactly as many as the cells, if there are fewer than two or more than four cells, or if the group's digits would remove other candidates from the house than the ones shown removed


<!-- @trace
source: lesson-frames-hidden-subset
updated: 2026-12-23
code:
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/assets/fonts/noto-serif-tc.woff2
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/assets/fonts/cubic-11.woff2
  - src/assets/fonts/noto-sans-tc.woff2
  - src/domain/lessons/content/medium.ts
tests:
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
-->

---
### Requirement: Lesson copy that supports the learner
Lesson copy SHALL tell the player in the Basics group's note on the lesson list that lessons can be taken at their own pace and in any order; SHALL end each lesson's last independent step's success message with encouragement; and SHALL give a common other name for Hidden Single, Naked Single, Pointing and Claiming where the explanation first names the technique. Lesson names and the fixed terms of the app's copy rules SHALL stay unchanged.

#### Scenario: Other names in the explanation
- **WHEN** Hidden Single's explanation first names the technique, in Traditional Chinese
- **THEN** the same text also gives a name players meet elsewhere, while the lesson's name stays 隱藏唯一數

#### Scenario: The longer note fits
- **WHEN** the lesson list is shown 320 wide, in either language and any style
- **THEN** the Basics group's note wraps within its group and nothing in the list is cut off or overlaps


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
### Requirement: Explanation text matches the marked cells
An explanation step SHALL mark only the cells its text is about, besides the range that frames them, so the player never has to count rows and columns to tell which marked cell the text means. A step whose text makes two or more separate claims about different cells, such as two cases or a pattern followed by a removal, SHALL be split into one step per claim. A step whose text follows one argument from cell to cell, or treats the marked cells as one group, MAY stay one step.

#### Scenario: XYZ-Wing's cases
- **WHEN** the player moves through XYZ-Wing's explanation past its ends
- **THEN** the case of a pivot of 5 and the case of a pivot of 9 are separate steps, each lighting only the pivot and the end its text names

#### Scenario: A pattern before its removal
- **WHEN** the player reaches the Jellyfish or the WXYZ-Wing in an explanation
- **THEN** one step shows the pattern with no candidate removed, and the next step shows the removal

#### Scenario: The split is checked
- **WHEN** the lesson content tests run
- **THEN** they fail if either XYZ-Wing case step lights other than two cells, or if the Jellyfish or WXYZ-Wing pattern step removes a candidate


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
### Requirement: Nudge toward the hint when stuck
During a practice step that is not solved and still has a hint left, the lesson SHALL nudge the player toward the hint action after three wrong answers in a row or ten seconds with no action. A wrong answer is an action that brings a correcting message; an action that moves the step forward resets the count, and neutral actions such as selecting a cell leave it as it is. While nudging, the bubble SHALL add that the hint can help: after the reason when a reason is shown, and as the line under the prompt otherwise, unless it is showing a hint, whose words SHALL stay as they are; and the bar's hint action SHALL draw attention: flashing a few times in the style's primary colour when motion is allowed, and staying highlighted without flashing when it is not. Asking for a hint, solving the step or leaving it SHALL end the nudge and start the count again.

#### Scenario: Three wrong answers in a row
- **WHEN** the player taps three cells in a row that each bring a correcting message
- **THEN** the bubble says the hint can help and the bar's hint action draws attention

#### Scenario: Ten seconds without an action
- **WHEN** ten seconds pass on an unsolved practice step with no action
- **THEN** the nudge appears

#### Scenario: Motion off
- **WHEN** the nudge appears with motion effects off
- **THEN** the hint action stays highlighted without flashing

#### Scenario: A hint ends the nudge
- **WHEN** the player asks for a hint while nudged
- **THEN** the hint shows, the nudge ends, and the count starts again

#### Scenario: A hint on screen keeps its words
- **WHEN** ten seconds pass while a hint is shown
- **THEN** the hint action draws attention, and the hint's words stay without the added line


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead, and a beat about one of the game's controls carries that control); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and no count of beats. The step SHALL move forward one beat when the player taps the bubble, taps the board or presses the bar's main action; moving forward from the last beat SHALL go to the next step. An explanation step told at once SHALL go to the next step on the same three: a tap on the bubble, a tap on the board and the main action. The bar's previous button SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Filling in, Hidden Single, Naked Single, Pointing, Claiming, Naked Pair, Hidden Pair, Naked Subset, Hidden Subset, X-Wing, Fish and XY-Wing, which the owner laid out again step by step. The steps with beats SHALL be: Filling in `notes`, `undo`, `hint` and `autoNotes`; Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `lookAtLine`, `boxTaken` and `notOneBox`; Naked Pair `lookAtRow`, `taken`, `notSame` and `anyHouse`; Hidden Pair `lookAtDigit`, `taken` and `notSame`; Naked Subset `threeCells`, `taken`, `notThree` and `quad`; Hidden Subset `lookAtDigit`, `taken`, `complement`, `notThree` and `quad`; X-Wing `twoRows`, `caseOne`, `caseTwo`, `remove`, `findIt` and `columns`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove`, `findIt`, `columns`, `fourRows` and `jellyfishRemove`; XY-Wing `threeCells`, `caseOne`, `caseTwo`, `remove`, `findIt` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules, and Filling in's `fill` and `tapToLight`, SHALL keep whole sentences. Practice steps and explanation steps told at once SHALL have no beats and no replay button; their bubble is told of in "Every sentence is told in the bubble". The game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

#### Scenario: Entering a step shows its first beat
- **WHEN** the player moves to X-Wing's `caseOne`
- **THEN** row 1, column 3 is lit at once, and a bubble beside it reads the first beat's sentence, with no timer adding the next beat

##### Example: moving through X-Wing's caseOne
| Action | Beat shown | Bubble beside |
| ------ | ---------- | ------------- |
| enter the step | 1 of 2 | row 1, column 3 |
| tap the bubble | 2 of 2 | row 7, column 7 |
| tap the board | next step, `caseTwo`, beat 1 | row 1, column 7 |
| previous button | `caseOne`, beat 2 | row 7, column 7 |
| replay | `caseOne`, beat 1 | row 1, column 3 |

#### Scenario: The main action goes through the beats first
- **WHEN** the player presses the bar's main action on the first of a step's two beats, then again
- **THEN** the first press shows the second beat, and the second goes to the next step

#### Scenario: A tap on the board of a step told at once
- **WHEN** the player taps the board, outside the bubble, on the Rules lesson's first step, which has no beats
- **THEN** the lesson goes to its second step

#### Scenario: Going back shows the beat without its effect
- **WHEN** the player presses the previous button on the second beat with motion allowed
- **THEN** the first beat is shown and no cell carries `data-step-joining`

#### Scenario: A step of one beat
- **WHEN** the player moves to Hidden Single's `lookAtBox`
- **THEN** a bubble beside row 3, column 2 reads its sentence, there is no replay button, and tapping the bubble goes to the next step

#### Scenario: No replay without beats
- **WHEN** an explanation step has no beats, or the step is a practice step
- **THEN** no replay button is shown, and the board shows the full marks at once

#### Scenario: Motion off keeps the beats
- **WHEN** motion effects are off in Settings, or the system asks for reduced motion, and the player taps through a step with beats
- **THEN** each tap shows the next beat at once, without a light-up effect, a bubble animation or a colour transition, and replay still works

#### Scenario: The sentences follow the language
- **WHEN** the player switches the language on a step with beats
- **THEN** the bubble's sentence and the replay button's accessible name switch language


<!-- @trace
source: lesson-frames-xy-wing
updated: 2026-12-24
code:
  - src/domain/lessons/content/hard.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/presentation/pages/lessons/LessonScreen.vue
tests:
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
-->

---
### Requirement: Beats are verified against the full marks
The lesson content tests SHALL check every step with beats: its full marks, the base marks with every beat added, SHALL give the same board and links as the marks the step had before this change (except in Filling in, Hidden Single, Naked Single, Pointing, Claiming, Naked Pair, Hidden Pair, Naked Subset, Hidden Subset, X-Wing, Fish and XY-Wing, which the owner laid out again step by step); the solver SHALL still check any removal against the full marks; every beat SHALL have its sentence in both languages; and the cell each beat points at SHALL be one of the cells that beat changes, or, for a beat that adds no marks or links, the cell of the beat before it; on a step whose beats frame where they look, instead, the cell each beat points at SHALL lie in that beat's frame, or, for a beat that frames nothing because it is about the whole pattern, in the step's pattern.

#### Scenario: A beat that changes the full picture
- **WHEN** a step's beats, added together, mark a cell differently from the step's earlier marks
- **THEN** the lesson content tests fail and name the step

#### Scenario: Every listed step has beats
- **WHEN** the lesson content tests run
- **THEN** they fail if any of the listed steps has no beats

#### Scenario: A beat that clears the frame
- **WHEN** the lesson content tests reach the last beat of Fish's `jellyfishRemove`, which frames nothing
- **THEN** they fail unless the cell it points at is one of the Jellyfish's eight cells

#### Scenario: A beat that starts with no frame
- **WHEN** the lesson content tests reach the first beat of XY-Wing's `findIt`, which frames nothing
- **THEN** they fail unless the cell it points at is one of the cells it marks

#### Scenario: A beat points at a cell it does not change
- **WHEN** a beat that adds marks points at a cell it leaves as it was, or a beat that adds nothing points at a cell other than the last beat's
- **THEN** the lesson content tests fail and name the step and the beat


<!-- @trace
source: lesson-frames-xy-wing
updated: 2026-12-24
code:
  - src/domain/lessons/content/hard.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/presentation/pages/lessons/LessonScreen.vue
tests:
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
-->

---
### Requirement: Hidden Single is told as the owner laid it out
Hidden Single SHALL have 17 steps, in this order: `lookAtBox` (one beat, box 1 framed), `firstRow`, `secondRow`, `onlyCell`, `lookAtRow` (one beat, row 9 framed), `rowColumn`, `rowBox`, `rowOnly` (one beat), `supposeFits`, `supposeFollows`, `supposeFails`, `onlyCertain`, a practice lighting any 3, the practice placing box 2's 3, the practice placing row 7's 8, the practice on their own, and the closing step. Each beat SHALL frame the place its sentence is about: the house itself when the sentence asks to look at one, or otherwise the cell the sentence names, the house it lies in only coloured as the range. A beat SHALL light only what it talks about: digits lit by an earlier step are not lit again, and a beat MAY put its own range in place of the one before it, or clear it. The step on looking at boxes first (`boxesFirst`) and `rowOnly`'s second beat SHALL be gone, as they repeated what came before. The lighting practice SHALL show where to tap with the tap ripple and SHALL have no hints.

#### Scenario: The first row's 7
- **WHEN** the player reaches `firstRow`'s first beat
- **THEN** row 1 is coloured as the range, row 1, column 7 is lit and framed, box 1 is not coloured, and no other cell is framed

#### Scenario: A beat that moves the range
- **WHEN** the player moves from `supposeFollows`'s first beat to its second
- **THEN** column 4 stops being coloured, row 6 is coloured, and row 6, column 3 is framed

##### Example: Hidden Single's frames
| Step | Beat | Range | Framed |
| ---- | ---- | ----- | ------ |
| `lookAtBox` | 1 | box 1 | box 1 |
| `firstRow` | 2 | row 1 | row 1, columns 1–3 |
| `onlyCell` | 1–3 | box 1 | row 3, column 3 |
| `rowBox` | 2 | box 9 | row 9, columns 7–9 |
| `supposeFits` | 2 | none | row 8, column 4 |
| `supposeFails` | 1 | column 3 | row 3, column 3 |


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
### Requirement: Filling in teaches lighting a digit
Filling in SHALL open with four steps: filling a digit, its practice, the tip that tapping a digit on the board lights every matching digit (each 7 on the board lit and framed), and a practice lighting any 3; the steps after them are laid out in "Filling in teaches the game's controls". The closing step's takeaway SHALL name lighting a digit too. The tip SHALL NOT name Hidden Single, as the basics can be taken in any order. Every practice in Filling in SHALL show where to tap with the tap ripple; the lighting practice SHALL have no hints.

#### Scenario: Lighting before notes
- **WHEN** the player finishes Filling in's first practice
- **THEN** the next step is the tip on lighting digits, with each 7 on the board framed, followed by a practice lighting any 3


<!-- @trace
source: lesson-filling-in-controls
updated: 2026-12-05
code:
  - src/style/styles/blueprint/skin.css
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/styles/chalkboard/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/components/game-controls/GameControls.vue
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/presentation/pages/game/components/HintMenuPopup.vue
  - src/presentation/pages/game/GameScreen.vue
  - src/domain/lessons/content/medium.ts
  - src/domain/lessons/Lesson.ts
  - CLAUDE.md
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/components/game-controls/ControlButton.vue
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/presentation/pages/game/components/GameControls.vue
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/domain/lessons/verifyLesson.ts
  - src/domain/lessons/stepMarks.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/components/hint-menu/HintMenuCard.vue
  - src/style/styles/ink/skin.css
  - src/domain/lessons/practice.ts
  - src/presentation/pages/lessons/LessonControls.vue
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/presentation/pages/game/components/ControlButton.vue
tests:
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/style/skinHooks.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/fixtures/lessonSteps.ts
-->

---
### Requirement: Naked Single is told as the owner laid it out
Naked Single SHALL have 6 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`NakedSingle.dc.html`, version 3, 2026-11-19): `lookAtCell`, `houses`, `onlyDigit`, the practice filling row 3, column 4, the practice on their own in row 8, and the closing step. Row 4, column 5 SHALL stay lit through the three explanation steps, as the cell being worked out. `lookAtCell` SHALL be one beat about row 4, column 5, its own frame standing in for a step frame. `houses` SHALL be three beats, whose sentences gather in the panel: row 4's digits, column 5's new ones, then box 5's new one. On each beat the range SHALL be that house alone, and only the digits that beat names SHALL be lit; the house and digits of the beat before SHALL NOT stay coloured or lit. A beat about several digits in one row or column SHALL frame the whole row or column; a beat about one cell of a house SHALL frame that cell, the house only coloured. `onlyDigit` SHALL be two beats: the first colours row 4, column 5 and box 5, lights the eight digits the houses hold and places 9 in row 4, column 5; the second names the technique, the eight digits no longer lit. The practice filling row 3, column 4 SHALL frame that cell and SHALL NOT show the tap ripple, as the cell is worked out from the digits round it before it is tapped. Both practices SHALL have three hints, the last giving the answer: for row 3, column 4, its row, column and box, then the eight digits they hold, then the answer 8; for row 8, the advice to look at each empty cell's row, column and box, then that row 8, column 1's lack only one digit, then the answer 2 in row 8, column 1. The practice on their own SHALL frame row 8, the row its prompt names.

#### Scenario: Column 5 takes row 4's place
- **WHEN** the player moves from `houses`'s first beat to its second
- **THEN** row 4 stops being coloured and its 1, 2, 4 and 8 stop being lit, column 5 is coloured and framed whole, its 6, 7 and 5 are lit, its 1 in row 9 is not lit, row 4, column 5 stays lit, and the panel shows both beats' sentences

#### Scenario: Box 5 adds one digit
- **WHEN** the player reaches `houses`'s third beat
- **THEN** box 5 alone is coloured, only its 3 in row 6, column 6 is lit and framed, and its 1, 6 and 2 are not lit

#### Scenario: A hint gives the answer last
- **WHEN** the player asks for every hint on the practice filling row 3, column 4
- **THEN** the hints name its row, column and box, then the eight digits they hold, and the last one gives 8

##### Example: Naked Single's beats
| Step | Beat | Range | Lit digits | Framed |
| ---- | ---- | ----- | ---------- | ------ |
| `lookAtCell` | 1 | none | none | row 4, column 5 |
| `houses` | 1 | row 4 | row 4's 8, 2, 1, 4 | row 4 |
| `houses` | 2 | column 5 | column 5's 6, 7, 5 | column 5 |
| `houses` | 3 | box 5 | row 6, column 6's 3 | row 6, column 6 |
| `onlyDigit` | 1 | row 4, column 5, box 5 | all eight above | row 4, column 5 (holding 9) |
| `onlyDigit` | 2 | row 4, column 5, box 5 | none | row 4, column 5 (holding 9) |


<!-- @trace
source: lesson-frames
updated: 2026-11-23
code:
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/stepMarks.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
tests:
  - src/__tests__/domain/lessons/stepMarks.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
-->

---
### Requirement: A beat can put its own lit digits in place of those before it
A lesson beat SHALL be able to give its own lit digits (`targets`) in place of those the step and its earlier beats lit, as it can give its own range; an empty list SHALL clear them. A beat that gives none SHALL add its lit digits to those before it, as before. Going back a beat SHALL show that beat's lit digits again.

#### Scenario: A beat that takes over the lit digits
- **WHEN** a step's first beat lights two digits and its second beat gives one other digit as its own
- **THEN** the second beat shows only that one digit lit, and going back to the first beat shows its two again

#### Scenario: A beat that adds
- **WHEN** a beat gives lit digits through its marks only
- **THEN** they are lit along with the digits lit before it

<!-- @trace
source: lesson-frames
updated: 2026-11-23
code:
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/stepMarks.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
tests:
  - src/__tests__/domain/lessons/stepMarks.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
-->

---
### Requirement: Pointing is told as the owner laid it out
Pointing SHALL have 8 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`Pointing.dc.html`, version 3, 2026-12-05, which drops the two opening steps of versions 1 and 2): `lookAtBox`, `lineTaken`, `notOneLine`, the guided practice tapping box 9's two cells for 1, the guided practice removing 1 from column 9, the practice on their own tapping box 8's cells for 3, the practice on their own removing 3 from column 4, and the closing step. Pointing SHALL NOT open by explaining candidates or the Auto Notes settings: lessons can be taken in any order, and those settings are told in Filling in. `lookAtBox` SHALL be three beats, whose sentences gather in the panel, with box 3 coloured and only the candidate 2s undimmed: the first frames box 3, the second marks row 1, column 8 as the pattern and frames it, the third adds row 1, column 9 and frames both. `lineTaken` SHALL be three beats with row 1 coloured in place of box 3, the two pattern cells kept and only the candidate 2s undimmed: the first frames row 1, the second removes 2 from row 1, column 2 and frames that cell, the third names the technique and frames the two pattern cells; the name SHALL come after the removal. `notOneLine` SHALL be two beats about the candidate 3s in box 3: the first frames row 1, columns 8 and 9 together, the second frames row 3, column 9. Each of the four practices SHALL frame the box or column its prompt names and SHALL NOT show the tap ripple, as where to tap is found by reasoning first; their hints SHALL stay as they were, the last giving the answer.

#### Scenario: Pointing opens on its example
- **WHEN** the player opens Pointing
- **THEN** the first step is `lookAtBox`: box 3 is coloured and framed, only the candidate 2s are undimmed, and the step count reads 1 of 8

#### Scenario: Row 1 takes box 3's place
- **WHEN** the player moves from `lookAtBox`'s last beat to `lineTaken`'s first
- **THEN** box 3 stops being coloured, row 1 is coloured and framed whole, row 1, columns 8 and 9 stay marked as the pattern, and the panel starts again with `lineTaken`'s first sentence

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `lineTaken`'s second beat
- **THEN** the 2 in row 1, column 2 is shown removed and that cell alone is framed, and the technique is named only on the third beat

#### Scenario: The practice frames what its prompt names
- **WHEN** the player reaches the guided practice that asks for box 9's two cells
- **THEN** box 9 is framed, no tap ripple is shown, and nothing marks the two cells to find

##### Example: Pointing's beats
| Step | Beat | Range | Pattern | Removed | Framed |
| ---- | ---- | ----- | ------- | ------- | ------ |
| `lookAtBox` | 1 | box 3 | none | none | box 3 |
| `lookAtBox` | 2 | box 3 | row 1, column 8 | none | row 1, column 8 |
| `lookAtBox` | 3 | box 3 | row 1, columns 8 and 9 | none | row 1, columns 8 and 9 |
| `lineTaken` | 1 | row 1 | row 1, columns 8 and 9 | none | row 1 |
| `lineTaken` | 2 | row 1 | row 1, columns 8 and 9 | 2 in row 1, column 2 | row 1, column 2 |
| `lineTaken` | 3 | row 1 | row 1, columns 8 and 9 | 2 in row 1, column 2 | row 1, columns 8 and 9 |
| `notOneLine` | 1 | box 3 | row 1, columns 8 and 9 | none | row 1, columns 8 and 9 |
| `notOneLine` | 2 | box 3 | row 1, columns 8 and 9; row 3, column 9 | none | row 3, column 9 |

##### Example: Pointing's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap box 9's cells for 1 | box 9 | none |
| guided, remove 1 from column 9 | column 9 | none |
| on their own, tap box 8's cells | box 8 | none |
| on their own, remove 3 from column 4 | column 4 | none |


<!-- @trace
source: lesson-filling-in-controls
updated: 2026-12-05
code:
  - src/style/styles/blueprint/skin.css
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/styles/chalkboard/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/components/game-controls/GameControls.vue
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/presentation/pages/game/components/HintMenuPopup.vue
  - src/presentation/pages/game/GameScreen.vue
  - src/domain/lessons/content/medium.ts
  - src/domain/lessons/Lesson.ts
  - CLAUDE.md
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/components/game-controls/ControlButton.vue
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/presentation/pages/game/components/GameControls.vue
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/domain/lessons/verifyLesson.ts
  - src/domain/lessons/stepMarks.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/components/hint-menu/HintMenuCard.vue
  - src/style/styles/ink/skin.css
  - src/domain/lessons/practice.ts
  - src/presentation/pages/lessons/LessonControls.vue
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/presentation/pages/game/components/ControlButton.vue
tests:
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/style/skinHooks.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/fixtures/lessonSteps.ts
-->

---
### Requirement: An explanation can be told on the Settings screen
An explanation step told on a group of the Settings screen, in place of the board, SHALL show that group as the Settings screen shows it, its heading, icon, card and toggles drawn by the same components and read from the same list of toggles, every toggle shown on. The board SHALL be hidden in its place, so nothing else on the lesson screen moves when the step comes or goes; the group SHALL take the board's place and size, and SHALL be scaled down, never cut off, when it is taller than that place. Each beat SHALL frame the toggles it names with the style's lesson frame and play the frame's light-up as a board's frame does (only going forward, with motion allowed), and its bubble SHALL stand above or below the frame, its tail pointing at the frame's middle, on the side it fits on between the group's top and the bar, covering less of the framed toggles. The toggles SHALL NOT respond to taps or take keyboard focus, and SHALL NOT change the player's settings; tapping the group SHALL go on a beat, as tapping the board does. The group SHALL be hidden from assistive technology, the bubble telling what it shows.

#### Scenario: The toggles cannot be changed from the lesson
- **WHEN** the player taps Auto Notes at Start on Filling in's `autoNotes` step
- **THEN** the step moves on a beat, and the setting is unchanged

#### Scenario: The group follows the language
- **WHEN** the player switches the language on Filling in's `autoNotes` step
- **THEN** the group's heading, the toggles' names and descriptions and the bubble switch language

#### Scenario: A short window
- **WHEN** Filling in's `autoNotes` step is shown on a 375 by 667 window
- **THEN** the whole group is shown within the board's place, scaled down, and the bar is not covered


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: Claiming is told as the owner laid it out
Claiming SHALL have 8 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`Claiming.dc.html` version 1, 2026-12-04): `lookAtLine`, `boxTaken`, `notOneBox`, the guided practice tapping row 7's two cells for 5, the guided practice removing 5 from box 9, the practice on their own tapping column 9's cells for 3, the practice on their own removing 3 from box 6, and the closing step. Its explanation SHALL use a board whose pattern lies in row 6 and box 4, so that a bubble has room both above and below the cells it is told beside. `lookAtLine` SHALL be three beats, whose sentences gather in the panel, with row 6 coloured and only the candidate 5s undimmed: the first frames row 6, the second marks row 6, column 1 as the pattern and frames it, the third adds row 6, column 3 and frames the two cells, each in its own frame as a clue stands between them. `boxTaken` SHALL be three beats with box 4 coloured in place of row 6, the two pattern cells kept and only the candidate 5s undimmed: the first frames box 4, the second removes 5 from row 5, column 3 and frames that cell, the third names the technique and frames the two pattern cells; the name SHALL come after the removal. `notOneBox` SHALL be two beats about the candidate 2s in row 6: the first marks and frames row 6, column 3, the second adds row 6, column 7 and frames it. No beat's bubble SHALL cover a pattern cell or a cell whose candidate the beat shows removed. Each of the four practices SHALL frame the row, column or box its prompt names and SHALL NOT show the tap ripple, as where to tap is found by reasoning first; their boards, prompts and hints SHALL stay as they were, the last hint giving the answer.

#### Scenario: A line is looked at first
- **WHEN** the player opens Claiming
- **THEN** row 6 is coloured and framed whole, only the candidate 5s are undimmed, and the bubble says the row's 5 has two cells left

#### Scenario: Two cells apart get a frame each
- **WHEN** the player reaches `lookAtLine`'s third beat
- **THEN** row 6, column 1 and row 6, column 3 are each framed, the clue between them is not, and the panel holds the step's three sentences

#### Scenario: Box 4 takes row 6's place
- **WHEN** the player moves from `lookAtLine`'s last beat to `boxTaken`'s first
- **THEN** row 6 stops being coloured, box 4 is coloured and framed whole, row 6, columns 1 and 3 stay marked as the pattern, and the panel starts again with `boxTaken`'s first sentence

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `boxTaken`'s second beat
- **THEN** the 5 in row 5, column 3 is shown removed and that cell alone is framed, the bubble covers neither that cell nor the two pattern cells, and the technique is named only on the third beat

#### Scenario: The practice frames what its prompt names
- **WHEN** the player reaches the guided practice that asks for row 7's two cells
- **THEN** row 7 is framed, no tap ripple is shown, and nothing marks the two cells to find

##### Example: Claiming's beats
| Step | Beat | Range | Pattern | Removed | Framed |
| ---- | ---- | ----- | ------- | ------- | ------ |
| `lookAtLine` | 1 | row 6 | none | none | row 6 |
| `lookAtLine` | 2 | row 6 | row 6, column 1 | none | row 6, column 1 |
| `lookAtLine` | 3 | row 6 | row 6, columns 1 and 3 | none | row 6, columns 1 and 3 |
| `boxTaken` | 1 | box 4 | row 6, columns 1 and 3 | none | box 4 |
| `boxTaken` | 2 | box 4 | row 6, columns 1 and 3 | 5 in row 5, column 3 | row 5, column 3 |
| `boxTaken` | 3 | box 4 | row 6, columns 1 and 3 | 5 in row 5, column 3 | row 6, columns 1 and 3 |
| `notOneBox` | 1 | row 6 | row 6, column 3 | none | row 6, column 3 |
| `notOneBox` | 2 | row 6 | row 6, columns 3 and 7 | none | row 6, column 7 |

##### Example: Claiming's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap row 7's cells for 5 | row 7 | none |
| guided, remove 5 from box 9 | box 9 | none |
| on their own, tap column 9's cells | column 9 | none |
| on their own, remove 3 from box 6 | box 6 | none |

<!-- @trace
source: lesson-frames-claiming
updated: 2026-12-04
code:
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
tests:
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
-->

---
### Requirement: A lesson can show the game's controls
A step marked to show the game's controls SHALL show, between the board and the bar, the row of controls the game shows under its board (Undo, Notes and Hint), drawn by the same component as the game's, so that each style's look for them applies unchanged. A lesson with any such step SHALL keep the row's place, with the game's section gap above it, on every one of its steps, empty on a step that is not marked, so that the board stays in one place through the lesson. A lesson with no such step SHALL keep no place for the row. On an explanation step and on the closing step the row SHALL NOT respond to taps or take keyboard focus and SHALL be hidden from assistive technology, the bubble telling what it shows; a tap on it SHALL go on a beat, as a tap on the board does. On a practice step only the control the practice is done with SHALL respond; each other control SHALL change nothing, bring no message, not count as a wrong answer, and carry `aria-disabled="true"`. The Hint control SHALL NOT open the game's hint menu from a lesson.

#### Scenario: The row appears when it is first told
- **WHEN** the player moves from Filling in's fourth step to its fifth on a 390 by 844 window
- **THEN** Undo, Notes and Hint appear under the board, looking as they do in the game, and the board is where it was on the fourth step

#### Scenario: A lesson without controls keeps no place
- **WHEN** Hidden Single is opened
- **THEN** there is no controls row and no place kept for one, and the board is where it was before this change

#### Scenario: A control the practice is not done with
- **WHEN** the player taps Hint, then Undo, on Filling in's notes practice
- **THEN** nothing on the board or in the bubble changes, no message is shown, and the count of wrong answers in a row stays as it was

#### Scenario: A tap on the row goes on a beat
- **WHEN** the player taps the Notes control on the first beat of Filling in's `notes`
- **THEN** the second beat is shown, and notes are not turned on

#### Scenario: A short window fits the row and the bar
- **WHEN** Filling in's notes practice is shown on a 375 by 667 window
- **THEN** the board, the controls row and the bar are all shown whole, none covering another, and the bubble shows its whole message

#### Scenario: The row follows the language
- **WHEN** the player switches the language on a step that shows the row
- **THEN** the three controls' words switch language


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: A beat can frame one of the game's controls
A beat of an explanation step about one of the game's controls SHALL carry its sentence and that control, and no marks on the board: while it is shown, the board SHALL carry no frame and no digit lit by an earlier beat. The control SHALL be framed by the style's lesson frame, a little out from it, and the frame SHALL play its light-up as a board's frame does: only on the beat that brings it, reached going forward, with motion allowed. The beat's bubble SHALL stand above the control, never below it, its tail pointing down at the control's middle, and SHALL stay within the screen's width. On a step that shows the hint menu the frame SHALL go round the menu's card, not round the Hint control, and the bubble SHALL stand right above the card, its tail pointing down at the card's middle. One step SHALL be able to hold beats on the board and beats on a control.

#### Scenario: The frame moves from the cell to the control
- **WHEN** the player goes on from the first beat of Filling in's `notes`
- **THEN** row 3, column 3 is no longer framed or lit, the Notes control is framed, and the bubble stands above it holding the second beat's sentence

#### Scenario: Going back plays no light-up
- **WHEN** the player presses the previous button on the undo practice, with motion allowed
- **THEN** `undo`'s beat is shown with the Undo control framed, and the frame does not play its light-up

#### Scenario: Motion off
- **WHEN** motion effects are off and the player reaches `hint`
- **THEN** the frame round the hint menu's card is shown at once, without a light-up


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: A lesson can show the hint menu
An explanation step marked to show the hint menu SHALL show the game's hint menu as the game shows it: its card (its title, Check Conflicts with its description, and Reveal Cell), drawn by the same component as the game's, over the game's scrim, 24px above the bottom of the screen (above the safe area), centred, covering the lesson bar. Under the card a line SHALL say that a tap anywhere goes on. The menu SHALL be for show: the card SHALL NOT respond to taps or take keyboard focus and SHALL be hidden from assistive technology, and a tap anywhere on the screen (the scrim, the card or the bubble) SHALL go on a beat. While the menu is shown the header and the bar SHALL NOT take keyboard focus, and the bubble SHALL, so that a keyboard can go on. The game's own hint menu SHALL look and behave as it did before this change.

#### Scenario: The menu cannot be used from the lesson
- **WHEN** the player taps Reveal Cell on the card shown on Filling in's `hint`
- **THEN** the lesson moves on to the next step, and no cell is revealed

#### Scenario: A tap on the scrim goes on
- **WHEN** the player taps the scrim over the board on Filling in's `hint`
- **THEN** the lesson moves on to the next step

#### Scenario: The menu rises as in the game
- **WHEN** Filling in's `hint` is shown on a 390 by 844 window
- **THEN** the card stands over a scrim 24px above the bottom of the screen, the bar is covered, the bubble stands right above the card, and a line under the card says a tap anywhere goes on

#### Scenario: The card follows the language
- **WHEN** the player switches the language on Filling in's `hint`
- **THEN** the card's title, its two options and the line under it switch language

#### Scenario: The game's menu is unchanged
- **WHEN** the player taps Hint in a game
- **THEN** the hint menu rises over its scrim as before, and Check Conflicts and Reveal Cell work as before


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: A practice can ask for undo
An undo practice SHALL open with notes already written in its cell and SHALL be solved when the player presses the Undo control once, which removes the note written last. Tapping a cell SHALL change nothing and bring no message. Its hint SHALL have one level, as its prompt names the control. A lesson board SHALL be able to come with written notes in named cells, drawn as the game draws notes, apart from the candidates a board lists by itself. The check of the lesson content SHALL fail when such a note is not a candidate of its cell, and when an undo practice's cell comes with no note.

Where a note practice earlier in the lesson wrote the cell, the notes a later board comes with there SHALL follow the order the player wrote them in: a board that comes with n notes in that cell SHALL show the first n digits the player wrote, so the undo practice removes the digit the player wrote last, and every step after it shows what is left. The undo practice's prompt SHALL name the digit that will go. The check of the lesson content SHALL fail when the notes a later board comes with in that cell are not the note practice's digits, in its order, from the first.

#### Scenario: One press takes the last note away
- **WHEN** the player wrote 2 and then 7 on the notes practice and presses Undo on Filling in's undo practice
- **THEN** row 3, column 3 shows only the note 2, the practice is solved, and its success message is shown

##### Example: the undo practice
| Written on the notes practice | State | Prompt names | Notes in row 3, column 3 | Solved |
| ----------------------------- | ----- | ------------ | ------------------------ | ------ |
| 2, then 7 | on entering the step | 7 | 2 and 7 | no |
| 2, then 7 | after tapping any cell | 7 | 2 and 7 | no |
| 2, then 7 | after one press of Undo | — | 2 | yes |
| 2, then 7 | after another press of Undo | — | 2 | yes |
| 7, then 2 | on entering the step | 2 | 2 and 7 | no |
| 7, then 2 | after one press of Undo | — | 7 | yes |
| 7, then 2 | after another press of Undo | — | 7 | yes |

#### Scenario: A later board's notes out of the practice's order fail the check
- **WHEN** a note practice writes 2 and 7 in a cell and a later step's board comes with only the note 7 there
- **THEN** the check of that lesson step fails

#### Scenario: A note that is not a candidate fails the check
- **WHEN** a lesson board comes with the note 8 written in a cell whose row already holds an 8
- **THEN** the check of that lesson step fails


<!-- @trace
source: lesson-filling-in-controls
updated: 2026-12-05
code:
  - src/style/styles/blueprint/skin.css
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/style/styles/chalkboard/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/components/game-controls/GameControls.vue
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/presentation/pages/game/components/HintMenuPopup.vue
  - src/presentation/pages/game/GameScreen.vue
  - src/domain/lessons/content/medium.ts
  - src/domain/lessons/Lesson.ts
  - CLAUDE.md
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/components/game-controls/ControlButton.vue
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/presentation/pages/game/components/GameControls.vue
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/domain/lessons/verifyLesson.ts
  - src/domain/lessons/stepMarks.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/components/hint-menu/HintMenuCard.vue
  - src/style/styles/ink/skin.css
  - src/domain/lessons/practice.ts
  - src/presentation/pages/lessons/LessonControls.vue
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/presentation/pages/game/components/ControlButton.vue
tests:
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/domain/lessons/verifyLesson.test.ts
  - src/__tests__/style/skinHooks.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/fixtures/lessonSteps.ts
-->

---
### Requirement: Filling in teaches the game's controls
After its first four steps Filling in SHALL go on, as the owner laid it out on the design canvas 「課程逐步分解」 (`FillingInControls.dc.html`, version 1, settled 2026-12-05), with `notes`, the notes practice, `undo`, the undo practice, `hint`, `autoNotes` and the closing step, 11 steps in all. The controls row SHALL be shown on `notes`, the notes practice, `undo`, the undo practice, `hint` and the closing step, and SHALL NOT be shown on the first four steps or on `autoNotes`. `notes` SHALL be two beats: the first lights and frames row 3, column 3 and says it could be 2 or 7; the second frames the Notes control and says digits pressed with it on are written small. The notes practice SHALL be done with the row's Notes control: turning it on, choosing row 3, column 3, and writing 2 and 7; pressing a digit with Notes off SHALL say to turn Notes on first. `undo` SHALL be one beat framing the Undo control, on a board with 2 and 7 written in row 3, column 3, whatever the player did on the notes practice. The undo practice SHALL open on the same board, frame the Undo control, and leave the note 2. `hint` SHALL be one beat with the hint menu shown and framed, on a board with 2 written in row 3, column 3. `autoNotes` SHALL be told on the Settings screen's input group, in place of the board, in three beats: the first frames Auto Notes at Start, the second Auto-Clear Notes, the third both, saying both are on by default and can be turned off in Settings; the settings SHALL be named as the Settings screen names them. The takeaway SHALL name filling in, lighting a digit, notes, undo and the hint. Erasing SHALL NOT be taught. None of the lesson's four practices SHALL offer the lesson's own hint action.

#### Scenario: Notes are written with the game's control
- **WHEN** the player taps Notes, taps row 3, column 3, and presses 2 and 7 on the notes practice
- **THEN** Notes shows as on, 2 and 7 are written as notes in the cell, the practice is solved, and the bar never shows a notes button of its own

#### Scenario: A digit pressed with Notes off
- **WHEN** the player taps row 3, column 3 and presses 2 on the notes practice without turning Notes on
- **THEN** nothing is written, and the bubble says, under the prompt, to turn Notes on first

#### Scenario: Undo takes away what the player wrote last
- **WHEN** the player wrote 7 before 2 on the notes practice and moves on
- **THEN** `undo` shows 2 and 7 in row 3, column 3, the undo practice's prompt names the 2 and its press of Undo leaves the 7, and `hint` and the closing step show the 7

#### Scenario: The settings are shown where the board was
- **WHEN** the player moves on from `hint`
- **THEN** the board is hidden in its place, the Settings screen's input group is shown there with its four toggles on, Auto Notes at Start is framed, the controls row is not shown, and the bar stays where it was

##### Example: Filling in's steps
| Step | Kind | Controls row | Framed | Notes in row 3, column 3 |
| ---- | ---- | ------------ | ------ | ------------------------ |
| 1 `fill` | explanation | place kept, not shown | row 3, column 4 | none |
| 2 | guided, fill 8 | place kept, not shown | row 3, column 4 | none |
| 3 `tapToLight` | explanation | place kept, not shown | each 7 on the board | none |
| 4 | guided, light a 3 | place kept, not shown | none | none |
| 5 `notes`, beat 1 | explanation | shown | row 3, column 3 | none |
| 5 `notes`, beat 2 | explanation | shown | the Notes control | none |
| 6 | guided, write 2 and 7 | shown, Notes responds | row 3, column 3 | what the player writes |
| 7 `undo` | explanation | shown | the Undo control | 2 and 7 |
| 8 | guided, press Undo | shown, Undo responds | the Undo control | 2 and 7, then the one written first |
| 9 `hint` | explanation | shown, under the scrim | the hint menu's card | the one written first |
| 10 `autoNotes`, beats 1 to 3 | explanation on the Settings screen | place kept, not shown | Auto Notes at Start; Auto-Clear Notes; both | — |
| 11 | closing | shown | none | the one written first |


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: Every sentence is told in the bubble
On every step of a lesson but its closing step, the lesson screen SHALL show exactly one bubble, and the bubble SHALL hold everything the step says. There SHALL be no explanation panel. On an explanation step told in beats the bubble SHALL hold the current beat's sentence; on an explanation step told at once it SHALL hold the step's sentence. On a practice step the bubble SHALL hold the prompt for as long as the practice is unsolved, and under the prompt at most one more line: the reason a wrong answer was wrong, or else the hint asked for, or else the words that nudge a stuck player toward the hint. Once the practice is solved the bubble SHALL hold the practice's closing sentence alone. The bubble SHALL NOT show a count of beats. The bubble's sentences SHALL be announced to screen readers as they change, and the reason for a wrong answer SHALL be announced as an alert. On an explanation step the bubble SHALL be a button that goes on a beat; on a practice step it SHALL NOT respond to taps or take keyboard focus. A tap on a practice's bubble SHALL reach what lies under it, so a cell the bubble covers can still be tapped. The closing step SHALL show no bubble, as the completion dialog tells its takeaway.

#### Scenario: An explanation told at once
- **WHEN** the player opens the Rules lesson
- **THEN** one bubble holds the first step's sentence, and there is no panel holding it a second time

#### Scenario: A practice keeps its prompt
- **WHEN** the player taps a wrong cell on Pointing's first practice
- **THEN** the bubble still holds the prompt, and under it the reason the tap was wrong

#### Scenario: A hint takes the reason's place
- **WHEN** the player asks for a hint while a reason is shown under the prompt
- **THEN** the hint is shown under the prompt in place of the reason

#### Scenario: A solved practice
- **WHEN** the player solves a practice
- **THEN** the bubble holds the practice's closing sentence, without the prompt

#### Scenario: A cell under a practice's bubble
- **WHEN** a practice's bubble covers a cell and the player taps that cell through the bubble
- **THEN** the practice takes the tap as a tap on that cell

#### Scenario: No count of beats
- **WHEN** the player moves to X-Wing's `caseOne`, a step of two beats
- **THEN** the bubble holds the first beat's sentence and no count

#### Scenario: The bubble follows the language
- **WHEN** the player switches the language on a practice step with a hint shown
- **THEN** the prompt and the hint in the bubble switch language


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: The bubble points at the board or stands above the bar
Where what the bubble says has something to look at, the bubble SHALL point at it with its tail; where it has nothing to look at, the bubble SHALL stand in a fixed place right above the lesson bar, as wide as the bar, without a tail, growing upward with its words; where its words need more room than there is between the board and the bar, as the longest reasons do on a 375 by 667 window, it SHALL reach up over the board's lower edge rather than shrink, scroll or cut its words. What it points at SHALL be: a beat's own cell, control or Settings frame, as before this change; the hint menu on a step that shows it; on an explanation told at once, the lowest cell of the step's pattern, the rightmost of that row, or else the cell that stands for its framed cells, answers, lit cells, target digits or range, in that order: for answers, lit cells and target digits the lowest cell, the rightmost of that row, and for a frame or a range the middle cell of its lowest row (of an even number of cells, the one right of the middle), so that a bubble pointing at a whole box or row has its tail under the middle of it; on a practice done with one of the game's controls, that control throughout; on any other practice, the first cell the practice asks to be tapped, or else the middle cell of the lowest row of its frame or range; while a reason for a wrong answer is shown, the cell the player just tapped; while a hint with marks is shown, the lowest, rightmost cell the hint lights, or else the middle cell of the lowest row of the hint's range; once the practice is solved, the cell answered last. An explanation told at once that marks nothing, and a practice prompt with no cell to tap, no frame and no range, SHALL have nothing to look at.

A bubble that points at a cell on an explanation told at once or on a practice SHALL stand below everything the step asks the player to look at (its range, pattern, frame, answers and links on an explanation; the practice's frame, range and cells to tap, the cell or range it points at, the chosen cell and the floating digit pad while it is open on a practice), its tail pointing up at its cell, where it fits above the bar; otherwise above all of that, its tail pointing down, where it fits below the header; otherwise it SHALL stand in the fixed place, without a tail. It SHALL be centred on its cell where it can be, and keep 12px inside the left and right ends of what shows of the page (the screen's edges on a phone, and on a window wider than the page, the page's column, which cuts off what runs past it), its tail's tip still over its cell's middle. It SHALL NOT cover the floating digit pad or a cell the step asks the player to look at. The check of the lesson content SHALL fail when a step that shows the game's controls row has nothing to point at.

#### Scenario: A practice with nowhere to look
- **WHEN** the player reaches Hidden Single's independent practice, whose prompt asks for a 5 anywhere on the board
- **THEN** the bubble stands right above the bar, as wide as the bar, without a tail

#### Scenario: A wrong tap is pointed at
- **WHEN** the player taps a wrong cell on that practice
- **THEN** the bubble points at the cell just tapped, with the prompt and the reason in it

#### Scenario: The digit pad is never covered
- **WHEN** the player chooses the cell on Naked Single's guided fill practice on a 375 by 667 window, the floating digit pad opens, and the bubble fits neither below nor above the pad and the cell
- **THEN** the bubble stands in the fixed place above the bar, and covers neither the pad nor the cell

#### Scenario: An explanation with links
- **WHEN** the player reaches X-Chain's third step, told at once, on a 390 by 844 window
- **THEN** the bubble points at the lowest cell of the chain, stands below the box, the chain's cells and its links, and covers none of them

#### Scenario: A practice done with a control
- **WHEN** the player turns Notes on, chooses the cell and opens the floating digit pad on Filling in's notes practice
- **THEN** the bubble still stands above the Notes control, pointing at it

#### Scenario: A window wider than the page
- **WHEN** a practice's bubble points at a cell in column 1 on a 768 × 1024 window
- **THEN** it stands 12px inside the page's column, none of it cut off, its tail's tip over the cell's middle

##### Example: what the bubble points at
| Step | What is shown | The bubble |
| ---- | ------------- | ---------- |
| Rules, step 1 (told at once, row 5 lit) | the sentence | points at row 5, standing below it |
| Naked Single, guided fill | the prompt | points at the cell to tap |
| Naked Single, guided fill | a hint that lights the cell | points at that cell |
| Hidden Single, independent | the prompt | fixed above the bar |
| Hidden Single, independent | a reason, after a wrong tap | points at the tapped cell |
| Pointing, guided pick of two cells | the prompt | points at the framed box, its tail under the box's middle column |
| Hidden Single, a practice with box 2 framed | the prompt | points at row 3, column 5, the middle of the box's lowest row |
| Hidden Single, a practice with row 7 framed | the prompt | points at row 7, column 5 |
| Filling in, notes practice | the prompt, or "turn Notes on first" | points at the Notes control |
| any practice, solved | the closing sentence | points at the cell answered last |


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: The lesson bar
Every step of a lesson but its closing step SHALL show a bar at the bottom of the screen, in the style's card look, in place of the panel. The bar SHALL be one card of three parts, from the top: a title row, a progress strip and an action row. The title row SHALL hold, from the left, the stage tag with the step's progress where the step fills several cells and, on a step of more than one beat, the replay button; at its right end it SHALL hold the button that hides the bubble. The action row SHALL hold the previous button at its left, the main action at its right and, on a practice that offers hints, the hint action to the left of the main action; it SHALL hold nothing else. Between the two rows the progress strip SHALL show one segment per step of the lesson, those passed, the current one and those to come each told apart without relying on colour alone being announced: the strip SHALL be a progress bar to assistive technology, naming the step's number and the lesson's count of steps. The bar SHALL hold no step arrows beside the tag, no step dots and no action to skip to practice, and the progress strip SHALL NOT respond to taps. The previous button SHALL go back one beat, and from a step's first beat to the step before, at its last beat when it has beats; on the first beat of the first step it SHALL be disabled. The main action SHALL go on one beat and, from a step's last beat, to the next step; it SHALL be disabled on an unsolved practice, and SHALL offer the practice by name of a turn where the next step is a practice and the step's beats are all told. The bar SHALL be 118px tall, and 95px on a window less than 720px tall, and its place SHALL be the same on every step. The stage tag SHALL show its words whole at 375px wide in both languages and in each of the nine styles.

#### Scenario: The first step
- **WHEN** the player opens a lesson
- **THEN** the bar shows the stage tag in its title row, the previous button disabled and the main action in its action row, and between them a progress strip whose first segment is the current one

#### Scenario: Going back through beats
- **WHEN** the player presses the previous button on the first beat of a step that follows a step of three beats
- **THEN** the step before is shown at its third beat

#### Scenario: A practice
- **WHEN** the player reaches Hidden Single's first practice
- **THEN** the action row shows the hint action to the left of the main action, and the main action is disabled until the practice is solved

#### Scenario: The tag and replay stand above the strip
- **WHEN** the last beat of a step of several beats is shown
- **THEN** the stage tag and the replay button are in the title row above the progress strip, and the action row below the strip holds only the previous button and the main action

#### Scenario: A short window
- **WHEN** a lesson is shown on a 375 by 667 window
- **THEN** the bar is 95px tall, and on a 390 by 844 window it is 118px tall

#### Scenario: No way to jump by dots
- **WHEN** any step of any lesson is shown
- **THEN** the bar has no step dots and no step arrows beside the tag, and tapping the progress strip changes nothing

#### Scenario: The bar follows the language
- **WHEN** the player switches the language on a practice step
- **THEN** the stage tag, the hint action, the main action and the accessible names of the previous button, the progress strip and the button that hides the bubble switch language


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: The bubble can be hidden for a sentence
The title row of the lesson bar SHALL hold, at its right end, a button that hides the bubble, so the player can look at the whole board. Pressing it SHALL take the bubble and its tail off the screen and leave everything else as it is: the board's frames and marks, the floating digit pad, the controls row and the bar; pressing it again SHALL show the bubble where it stood. The button SHALL stay in the same place whatever else the title row holds. While the bubble is hidden the button SHALL show as switched on, with an icon different from the one it shows otherwise, and it SHALL be a toggle to assistive technology: its pressed state SHALL tell whether the bubble is hidden, and its name SHALL be the same in both states and follow the language. Hiding SHALL last only for the sentence on screen: the bubble SHALL come back as soon as what it says changes, which is on going on or back a beat, on replay, on a change of step, on a reason for a wrong answer (a tap that brings the same reason for the same cell again changes nothing, so the bubble stays hidden), on a hint, on the sentence a nudge adds, and on the practice being solved. A change of language, of style or of the window's size SHALL NOT bring it back. A bubble that stands in the fixed place above the bar SHALL be hidden the same way as one that points at the board. While the bubble is hidden a practice SHALL be answered as usual, and an explanation SHALL go on by the main action or by a tap on the board, as it does while the bubble shows. The button SHALL NOT be shown on a step that shows the hint menu, nor with the lesson's completion card; hiding SHALL NOT be kept from one step to the next, nor saved.

#### Scenario: Hiding and showing
- **WHEN** the player presses the hide button on the first step of Rules and then presses it again
- **THEN** after the first press no bubble is on screen while row 5 stays lit, and after the second the bubble shows the same sentence in the same place

#### Scenario: The next sentence brings it back
- **WHEN** the bubble is hidden on a beat and the player presses the main action
- **THEN** the next beat's sentence is shown in the bubble and the hide button is no longer switched on

#### Scenario: A wrong answer brings it back
- **WHEN** the bubble is hidden on a practice and the player taps a wrong cell
- **THEN** the bubble shows the prompt and the reason

#### Scenario: A bubble above the bar
- **WHEN** the player presses the hide button on Hidden Single's independent practice, whose prompt stands above the bar
- **THEN** no bubble is on screen and the board's last row shows whole

#### Scenario: The button keeps its place
- **WHEN** the player goes from a step of one beat, which has no replay button, to a step of several beats, which has one
- **THEN** the hide button is where it was

#### Scenario: No button on the hint menu
- **WHEN** Filling in's step that shows the hint menu is shown
- **THEN** there is no hide button

#### Scenario: The button follows the language
- **WHEN** the player switches the language while the bubble is hidden
- **THEN** the button's accessible name switches language, it still tells that the bubble is hidden, and the bubble stays hidden


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: Skipping to the end
The lesson's header SHALL show, to the right of the lesson's name, an action to skip to the end, on every step but the closing step. In a lesson not yet finished, the action SHALL first open a dialog, in the look of the app's other dialogs, that says the remaining steps will be skipped and the lesson will count as finished, with a main action to skip and a second action to keep going. Skipping SHALL go straight to the closing step, whether or not the practices between are solved, record the lesson as finished and open the completion dialog as finishing the lesson does. Keeping going, tapping outside the dialog or pressing the system Back key SHALL close the dialog and leave the player on the beat they were on. In a lesson already finished the action SHALL go straight to the closing step without asking. The action to skip to practice SHALL NOT exist.

#### Scenario: Skipping a lesson for the first time
- **WHEN** the player taps the action on the second step of Naked Pair, which is not finished, and confirms
- **THEN** the completion dialog opens, the lesson list shows Naked Pair as finished, and the count of finished lessons has gone up by one

#### Scenario: Keeping going
- **WHEN** the player taps the action on the second beat of a step and chooses to keep going
- **THEN** the dialog closes, the same beat is shown, and the lesson is not recorded as finished

#### Scenario: A lesson already finished
- **WHEN** the player opens a finished lesson again and taps the action
- **THEN** the closing step is shown at once, with no dialog asking first

#### Scenario: From an unsolved practice
- **WHEN** the player taps the action on an unsolved practice and confirms
- **THEN** the closing step is shown, and the lesson is recorded as finished

#### Scenario: The dialog follows the language
- **WHEN** the player switches the language and opens the dialog
- **THEN** its title, its words and its two actions are in the new language


<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: The lesson header's short name
The header of a lesson's screen SHALL show the lesson's short name where it has one, and its full name otherwise, centred between the Back action and the action to skip to the end. XYZ-Wing and WXYZ-Wing SHALL have a short name in English; the lesson list and the completion dialog SHALL keep the full name. A name that does not fit SHALL keep 8px from both actions, shrinking its font down to the floor of 13px, then truncating with an ellipsis; only the lesson screen's header does this.

#### Scenario: The longest English name
- **WHEN** XYZ-Wing and WXYZ-Wing is opened in English on a 375 wide window
- **THEN** the header's name is the short one, it touches neither the Back action nor the action to skip to the end, and the lesson list still shows the full name

<!-- @trace
source: lesson-panel-redesign
updated: 2026-12-08
code:
  - src/style/styles/aurora/icons.ts
  - src/assets/fonts/cubic-11.woff2
  - src/presentation/i18n/messages/lessons/contentZhHant.ts
  - src/style/styles/aurora/skin.css
  - src/style/styles/pixel/skin.css
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/style/styles/chalkboard/icons.ts
  - src/presentation/i18n/messages/lessons/en.ts
  - src/style/styles/paper/skin.css
  - src/presentation/components/icon/index.ts
  - src/style/styles/blueprint/icons.ts
  - src/domain/lessons/practice.ts
  - src/domain/lessons/Lesson.ts
  - src/domain/lessons/verifyLesson.ts
  - src/style/styles/ink/icons.ts
  - src/presentation/pages/lessons/LessonPanel.vue
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/pages/lessons/LessonSkipDialog.vue
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/style/styles/cyber/icons.ts
  - src/style/styles/cyber/skin.css
  - src/presentation/pages/lessons/LessonScreen.vue
  - src/style/styles/pixel/icons.ts
  - src/presentation/pages/lessons/LessonCoach.vue
  - src/style/styles/tactile/icons.ts
  - src/presentation/i18n/messages/lessons/contentEn.ts
  - src/presentation/pages/lessons/lessonTitleFit.ts
  - src/presentation/pages/lessons/LessonBar.vue
  - src/style/styles/minimal/skin.css
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/pages/lessons/LessonControls.vue
  - CLAUDE.md
  - src/presentation/pages/lessons/LessonHintMenu.vue
  - src/style/iconSet.ts
  - src/style/styles/paper/icons.ts
  - src/presentation/pages/lessons/coachTarget.ts
  - src/domain/lessons/content/basicsAndEasy.ts
  - src/presentation/pages/lessons/useCoachPlacement.ts
  - src/style/styles/tactile/skin.css
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/noto-sans-tc.woff2
  - src/presentation/pages/lessons/LessonSettingsScene.vue
  - src/presentation/pages/lessons/useLessonSkip.ts
  - src/presentation/pages/lessons/coachPlacement.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/style/styles/blueprint/skin.css
  - src/style/index.css
  - src/assets/fonts/noto-serif-tc.woff2
  - src/style/styles/ink/skin.css
  - src/style/styles/chalkboard/skin.css
tests:
  - src/__tests__/style/styles/pixel/pixelSkin.test.ts
  - src/__tests__/presentation/pages/lessons/coachTarget.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/practice.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/presentation/pages/lessons/LessonList.test.ts
  - src/__tests__/style/reducedMotion.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/LessonCoach.test.ts
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/presentation/pages/lessons/useStuckNudge.test.ts
  - src/__tests__/presentation/pages/lessons/lessonTitleFit.test.ts
  - src/__tests__/presentation/pages/lessons/coachPlacement.test.ts
  - src/__tests__/presentation/dialogScrims.test.ts
  - src/__tests__/presentation/pages/lessons/useCoachPlacement.test.ts
  - src/__tests__/presentation/components/icon/icon.test.ts
  - src/__tests__/theme/paletteContrast.test.ts
-->

---
### Requirement: Naked Pair is told as the owner laid it out
Naked Pair SHALL have 9 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`NakedPair.dc.html` version 2, 2026-12-22): `lookAtRow`, `taken`, `notSame`, `anyHouse`, the guided practice tapping column 8's two cells, the guided practice removing a candidate in column 8, the practice on their own tapping box 2's two cells, the practice on their own removing a candidate in box 2, and the closing step. The four explanation steps SHALL share one board. `lookAtRow` SHALL be three beats with row 9 coloured and the other cells' candidates dimmed: the first frames row 9, the second marks row 9, column 2 as the pattern and frames it, the third adds row 9, column 8 and frames the two cells, each in its own frame as other cells stand between them. `taken` SHALL be three beats with row 9 coloured and the two pattern cells kept: the first frames row 9, the second removes 5 from row 9, column 7 and frames that cell, the third names the technique and frames the two pattern cells; the name SHALL come after the removal. `notSame` SHALL be two beats with row 1 coloured, showing two cells that are no pair: the first marks and frames row 1, column 7, the second adds row 1, column 9 and frames it alone. `anyHouse` SHALL be two beats showing a pair in a column and a pair in a box: the first colours column 4, marks row 8 and row 9 of column 4 as the pattern and frames the two in one frame; the second colours box 1 in place of column 4, adds row 1, column 2 and row 3, column 1 to the pattern and frames those two, each in its own frame, the column's pair keeping its pattern colour. No beat's bubble SHALL cover a cell the beat frames. Each of the four practices SHALL frame the column or box its prompt names and SHALL NOT show the tap ripple, as where to tap is found by reasoning first; their boards, prompts and hints SHALL stay as they were, the last hint giving the answer.

#### Scenario: A row is looked at first
- **WHEN** the player opens Naked Pair
- **THEN** row 9 is coloured and framed whole, no cell is marked as the pattern, and the bubble says two of the row's cells have the same candidates

#### Scenario: Two cells apart get a frame each
- **WHEN** the player reaches `lookAtRow`'s third beat
- **THEN** row 9, column 2 and row 9, column 8 are each framed and marked as the pattern, and no cell between them is framed

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `taken`'s second beat
- **THEN** the 5 in row 9, column 7 is shown removed and that cell alone is framed, and the technique is named only on the third beat

#### Scenario: Two cells that are no pair
- **WHEN** the player reaches `notSame`'s second beat
- **THEN** row 1 is coloured, row 1, column 9 alone is framed, nothing is shown removed, and the two marked cells hold different candidates

#### Scenario: A pair in a column and a pair in a box
- **WHEN** the player moves from `anyHouse`'s first beat to its second
- **THEN** column 4 stops being coloured, box 1 is coloured, row 1, column 2 and row 3, column 1 are each framed, and the bar's main action offers the practice

#### Scenario: The practice frames what its prompt names
- **WHEN** the player reaches the guided practice that asks for column 8's two cells
- **THEN** column 8 is framed, no tap ripple is shown, and nothing marks the two cells to find

##### Example: Naked Pair's beats
| Step | Beat | Range | Pattern | Removed | Framed | Bubble points at |
| ---- | ---- | ----- | ------- | ------- | ------ | ---------------- |
| `lookAtRow` | 1 | row 9 | none | none | row 9 | row 9, column 5 |
| `lookAtRow` | 2 | row 9 | row 9, column 2 | none | row 9, column 2 | row 9, column 2 |
| `lookAtRow` | 3 | row 9 | row 9, columns 2 and 8 | none | row 9, columns 2 and 8 | row 9, column 8 |
| `taken` | 1 | row 9 | row 9, columns 2 and 8 | none | row 9 | row 9, column 5 |
| `taken` | 2 | row 9 | row 9, columns 2 and 8 | 5 in row 9, column 7 | row 9, column 7 | row 9, column 7 |
| `taken` | 3 | row 9 | row 9, columns 2 and 8 | 5 in row 9, column 7 | row 9, columns 2 and 8 | row 9, column 8 |
| `notSame` | 1 | row 1 | row 1, column 7 | none | row 1, column 7 | row 1, column 7 |
| `notSame` | 2 | row 1 | row 1, columns 7 and 9 | none | row 1, column 9 | row 1, column 9 |
| `anyHouse` | 1 | column 4 | rows 8 and 9 of column 4 | none | rows 8 and 9 of column 4 | row 8, column 4 |
| `anyHouse` | 2 | box 1 | rows 8 and 9 of column 4; row 1, column 2; row 3, column 1 | none | row 1, column 2; row 3, column 1 | row 3, column 1 |

##### Example: Naked Pair's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap column 8's two cells | column 8 | none |
| guided, remove a candidate in column 8 | column 8 | none |
| on their own, tap box 2's two cells | box 2 | none |
| on their own, remove a candidate in box 2 | box 2 | none |

---
### Requirement: Hidden Pair is told as the owner laid it out
Hidden Pair SHALL have 8 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`HiddenPair.dc.html` version 2, 2026-12-23): `lookAtDigit`, `taken`, `notSame`, the guided practice tapping column 7's two cells, the guided practice removing a candidate from the pair, the practice on their own tapping box 3's two cells, the practice on their own removing candidates from the pair, and the closing step. The three explanation steps SHALL share one board, with row 9 coloured and the rest dimmed. `lookAtDigit` SHALL be three beats, each framing row 9, column 6 and row 9, column 8, each in its own frame: the first leaves only the candidate 2s undimmed, the second only the candidate 9s, the third dims neither digit alone but marks the two cells as the pattern with 2 and 9 stressed. `taken` SHALL be four beats with the two pattern cells kept: the first frames the two cells, the second removes 4 from row 9, column 8 and frames that cell alone, the third frames the two cells and says that the candidate removed is in the pair's own cell, the fourth frames the two cells and names the technique; the name SHALL come after the removal. `notSame` SHALL be two beats showing two digits that are no pair, with no cell marked as the pattern and nothing removed: the first leaves only the candidate 1s undimmed and frames row 9, column 3 and row 9, column 7; the second leaves only the candidate 8s undimmed and frames row 9, columns 2 and 3 in one frame. No beat's bubble SHALL cover a cell the beat frames. The practices SHALL frame column 7, the pair's two cells, box 3 and box 3, in that order, and SHALL NOT show the tap ripple, as where to tap is found by reasoning first. The prompt of the practice in column 7 SHALL first say that columns have hidden pairs too, and the prompt that asks for box 3's cells SHALL first say that boxes do; the practices' boards and hints SHALL stay as they were, the last hint giving the answer.

#### Scenario: A digit is looked at first
- **WHEN** the player opens Hidden Pair
- **THEN** row 9 is coloured, only the candidate 2s are undimmed, row 9, column 6 and row 9, column 8 are each framed, and no cell is marked as the pattern

#### Scenario: Both digits together
- **WHEN** the player moves from `lookAtDigit`'s second beat to its third
- **THEN** row 9's other candidates are no longer dimmed for the sake of the 9s, and the two framed cells are marked as the pattern with their 2s and 9s stressed

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `taken`'s second beat
- **THEN** the 4 in row 9, column 8 is shown removed and that cell alone is framed, and the technique is named only on the fourth beat

#### Scenario: Two digits that are no pair
- **WHEN** the player reaches `notSame`'s second beat
- **THEN** only the candidate 8s are undimmed, row 9, columns 2 and 3 share one frame, nothing is shown removed, and the bar's main action offers the practice

#### Scenario: The practice in a column
- **WHEN** the player reaches the guided practice that asks for column 7's two cells
- **THEN** column 7 is framed, the prompt says that columns have hidden pairs too, no tap ripple is shown, and nothing marks the two cells to find

#### Scenario: Removing from the pair on their own
- **WHEN** the player reaches the practice on their own that removes candidates from the pair in box 3
- **THEN** the whole of box 3 is framed, and the bubble covers no cell of box 3

##### Example: Hidden Pair's beats
| Step | Beat | Undimmed digit | Pattern | Removed | Framed | Bubble points at |
| ---- | ---- | -------------- | ------- | ------- | ------ | ---------------- |
| `lookAtDigit` | 1 | 2 | none | none | row 9, columns 6 and 8 | row 9, column 6 |
| `lookAtDigit` | 2 | 9 | none | none | row 9, columns 6 and 8 | row 9, column 8 |
| `lookAtDigit` | 3 | none alone | row 9, columns 6 and 8 | none | row 9, columns 6 and 8 | row 9, column 8 |
| `taken` | 1 | none alone | row 9, columns 6 and 8 | none | row 9, columns 6 and 8 | row 9, column 8 |
| `taken` | 2 | none alone | row 9, columns 6 and 8 | 4 in row 9, column 8 | row 9, column 8 | row 9, column 8 |
| `taken` | 3 | none alone | row 9, columns 6 and 8 | 4 in row 9, column 8 | row 9, columns 6 and 8 | row 9, column 8 |
| `taken` | 4 | none alone | row 9, columns 6 and 8 | 4 in row 9, column 8 | row 9, columns 6 and 8 | row 9, column 8 |
| `notSame` | 1 | 1 | none | none | row 9, columns 3 and 7 | row 9, column 3 |
| `notSame` | 2 | 8 | none | none | row 9, columns 2 and 3 | row 9, column 2 |

##### Example: Hidden Pair's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap column 7's two cells | column 7 | none |
| guided, remove a candidate from the pair | row 2, column 7 and row 7, column 7 | none |
| on their own, tap box 3's two cells | box 3 | none |
| on their own, remove candidates from the pair | box 3 | none |

---
### Requirement: Naked Subset is told as the owner laid it out
Naked Subset, the lesson on the naked triple and quad, SHALL have 9 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`NakedSubset.dc.html` version 2, 2026-12-23): `threeCells`, `taken`, `notThree`, `quad`, the guided practice tapping column 1's three cells, the guided practice removing a candidate from column 1, the practice on their own tapping box 9's three cells, the practice on their own removing a candidate from box 9, and the closing step. `threeCells`, `taken` and `notThree` SHALL share one board, the first two with row 1 coloured and `notThree` with row 2 coloured; `quad` SHALL have its own board with row 4 coloured; on all four the rest is dimmed. `threeCells` SHALL be four beats: the first frames the whole of row 1 with no cell marked as the pattern, the second marks and frames row 1, columns 3 and 4 in one frame, the third adds row 1, column 9 to both, in a frame of its own, and the fourth keeps those marks and says that three cells with three digits use them all. `taken` SHALL be three beats with the three pattern cells kept: the first frames the whole of row 1, the second removes 1 from row 1, column 7 and frames that cell alone, the third frames the three cells and names the technique. `notThree` SHALL be two beats showing three cells that are no triple, both framing row 2, columns 6, 7 and 8 in one frame, with no cell marked as the pattern, no digit stressed and nothing removed. `quad` SHALL be four beats: the first says that the board is a new one and marks and frames row 4, columns 1, 2 and 3 in one frame, the second adds row 4, column 6 to both, in a frame of its own, the third removes 9 from row 4, column 9 and frames that cell alone, the fourth frames the four cells and names the technique. Each technique's name SHALL come after its removal. In `threeCells` and `taken` the pattern cells' 1s, 7s and 8s SHALL be stressed, and in `quad` their 6s, 7s, 8s and 9s. No beat's bubble SHALL cover a cell the beat frames. The practices SHALL frame column 1, column 1, box 9 and box 9, in that order, and SHALL NOT show the tap ripple, as where to tap is found by reasoning first. The prompt that asks for column 1's cells SHALL first say that columns have naked triples too, and the prompt that asks for box 9's cells SHALL first say that boxes do; the practices' boards and hints SHALL stay as they were, the last hint giving the answer.

#### Scenario: The row is looked at first
- **WHEN** the player opens Naked Subset
- **THEN** row 1 is coloured and framed whole, and no cell is marked as the pattern

#### Scenario: The three cells together
- **WHEN** the player reaches `threeCells`' third beat
- **THEN** row 1, columns 3, 4 and 9 are marked as the pattern with their 1s, 7s and 8s stressed, columns 3 and 4 share one frame, and column 9 has its own

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `taken`'s second beat
- **THEN** the 1 in row 1, column 7 is shown removed and that cell alone is framed, and the technique is named only on the third beat

#### Scenario: Three cells that are no triple
- **WHEN** the player reaches `notThree`'s second beat
- **THEN** row 2, columns 6, 7 and 8 share one frame, no cell is marked as the pattern, and nothing is shown removed

#### Scenario: Four cells on a new board
- **WHEN** the player moves from `notThree`'s last beat to `quad`
- **THEN** the board changes to the quad's, the bubble says that it is a new board, and row 4, columns 1, 2 and 3 share one frame

#### Scenario: The quad is removed from, then named
- **WHEN** the player moves through `quad`'s third and fourth beats
- **THEN** the third shows the 9 in row 4, column 9 removed with that cell alone framed, and the fourth frames the four cells, names the technique, and the bar's main action offers the practice

#### Scenario: The practice in a column
- **WHEN** the player reaches the guided practice that asks for column 1's three cells
- **THEN** column 1 is framed, the prompt says that columns have naked triples too, no tap ripple is shown, and nothing marks the three cells to find

#### Scenario: Removing from the box on their own
- **WHEN** the player reaches the practice on their own that removes a candidate from box 9
- **THEN** the whole of box 9 is framed, and the bubble covers no cell of box 9

##### Example: Naked Subset's beats
| Step | Beat | Coloured | Pattern | Removed | Framed | Bubble points at |
| ---- | ---- | -------- | ------- | ------- | ------ | ---------------- |
| `threeCells` | 1 | row 1 | none | none | row 1 | row 1, column 5 |
| `threeCells` | 2 | row 1 | row 1, columns 3 and 4 | none | row 1, columns 3 and 4 | row 1, column 3 |
| `threeCells` | 3 | row 1 | row 1, columns 3, 4 and 9 | none | row 1, columns 3, 4 and 9 | row 1, column 9 |
| `threeCells` | 4 | row 1 | row 1, columns 3, 4 and 9 | none | row 1, columns 3, 4 and 9 | row 1, column 4 |
| `taken` | 1 | row 1 | row 1, columns 3, 4 and 9 | none | row 1 | row 1, column 5 |
| `taken` | 2 | row 1 | row 1, columns 3, 4 and 9 | 1 in row 1, column 7 | row 1, column 7 | row 1, column 7 |
| `taken` | 3 | row 1 | row 1, columns 3, 4 and 9 | 1 in row 1, column 7 | row 1, columns 3, 4 and 9 | row 1, column 4 |
| `notThree` | 1 | row 2 | none | none | row 2, columns 6, 7 and 8 | row 2, column 7 |
| `notThree` | 2 | row 2 | none | none | row 2, columns 6, 7 and 8 | row 2, column 7 |
| `quad` | 1 | row 4 | row 4, columns 1, 2 and 3 | none | row 4, columns 1, 2 and 3 | row 4, column 2 |
| `quad` | 2 | row 4 | row 4, columns 1, 2, 3 and 6 | none | row 4, columns 1, 2, 3 and 6 | row 4, column 6 |
| `quad` | 3 | row 4 | row 4, columns 1, 2, 3 and 6 | 9 in row 4, column 9 | row 4, column 9 | row 4, column 9 |
| `quad` | 4 | row 4 | row 4, columns 1, 2, 3 and 6 | 9 in row 4, column 9 | row 4, columns 1, 2, 3 and 6 | row 4, column 2 |

##### Example: Naked Subset's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap column 1's three cells | column 1 | none |
| guided, remove a candidate from column 1 | column 1 | none |
| on their own, tap box 9's three cells | box 9 | none |
| on their own, remove a candidate from box 9 | box 9 | none |

<!-- @trace
source: lesson-frames-naked-subset
updated: 2026-12-23
code:
  - src/domain/lessons/content/medium.ts
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
tests:
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
-->

---
### Requirement: Hidden Subset is told as the owner laid it out
Hidden Subset, the lesson on the hidden triple and quad, SHALL have 11 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`HiddenSubset.dc.html` version 2, 2026-12-23): `lookAtDigit`, `taken`, `complement`, `newBoard`, `notThree`, `quad`, the guided practice tapping box 6's three cells, the guided practice removing candidates from the triple, the practice on their own tapping column 8's three cells, the practice on their own removing candidates from the triple, and the closing step. `lookAtDigit`, `taken` and `complement` SHALL share one board, with row 8 coloured; `newBoard`, `notThree` and `quad` SHALL share another, with column 3 coloured; on all six the rest is dimmed. Cells side by side SHALL share one frame, and cells apart SHALL each have their own.

`lookAtDigit` SHALL be four beats: the first three each leave one digit's candidates undimmed, 5, then 8, then 7, frame the cells of row 8 that hold it and mark no pattern, the third saying that no digit needs all three cells; the fourth dims no digit alone, marks and frames the three cells as the pattern with 5, 7 and 8 stressed, and says that the three digits must take them. `taken` SHALL be four beats with the three pattern cells kept: the first frames them, the second removes 1 from row 8, column 8 and frames that cell alone, the third removes 1 from row 8, column 9 and frames that cell alone, and the fourth frames the three cells and names the technique. `complement` SHALL be five beats, with the two removed 1s still shown removed throughout: the first frames row 8, columns 4, 5 and 6, the second marks them as the pattern with 1, 6 and 9 stressed and calls them a naked triple, the third marks both groups, frames the whole of row 8 and says that this always holds, the fourth frames row 8, columns 8 and 9 and says that both groups remove the same candidates, and the fifth frames the whole of row 8 and says to look for the smaller group.

`newBoard` SHALL be told at once, not in beats: it says that the board is a new one, frames the whole of column 3 and marks the quad's four cells with 2, 3 and 6 stressed, its bubble standing clear of column 3. `notThree` SHALL be two beats, both framing those four cells with 2, 3 and 6 stressed and nothing removed, showing that three digits spread over four cells are no triple. `quad` SHALL be four beats: the first leaves only the candidate 9s undimmed and frames column 3, rows 4 and 5, the second frames the four cells with 2, 3, 6 and 9 stressed, the third removes every other candidate from the four cells, and the fourth names the technique. Each technique's name SHALL come after its removal.

On `lookAtDigit`, `taken`, `complement` and `newBoard` no bubble SHALL cover a cell its step or beat frames. On `notThree` and `quad` the bubble stands between frames only two rows apart, so in styles whose type is wider or set with more room between lines it MAY reach over part of a framed cell; the player can hide the bubble to see the whole board. The practices SHALL frame box 6, the triple's three cells, column 8 and the triple's three cells, in that order, and SHALL NOT show the tap ripple, as where to tap is found by reasoning first. The prompt that asks for box 6's cells SHALL first say that boxes have hidden triples too, and the prompt that asks for column 8's cells SHALL first say that columns do; the practices' boards and hints SHALL stay as they were, the last hint giving the answer.

#### Scenario: A digit is looked at first
- **WHEN** the player opens Hidden Subset
- **THEN** row 8 is coloured, only the candidate 5s are undimmed, row 8, column 2 and row 8, column 8 are each framed, and no cell is marked as the pattern

#### Scenario: The three digits together
- **WHEN** the player moves from `lookAtDigit`'s third beat to its fourth
- **THEN** no digit is left undimmed alone, and row 8, columns 2, 8 and 9 are marked as the pattern with their 5s, 7s and 8s stressed

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `taken`'s third beat
- **THEN** the 1s in row 8, columns 8 and 9 are shown removed and column 9's cell alone is framed, and the technique is named only on the fourth beat

#### Scenario: The new board's bubble leaves the column clear
- **WHEN** the player moves from `complement`'s last beat to `newBoard` on a phone screen 390 by 844 or 375 by 667
- **THEN** the board changes to the quad's, the whole of column 3 is framed, the bubble says that it is a new board and stands below the board, covering no cell of column 3, and there is no replay button

#### Scenario: Three digits that are no triple
- **WHEN** the player reaches `notThree`'s second beat
- **THEN** column 3, rows 1, 4, 5 and 7 are framed with their 2s, 3s and 6s stressed, and nothing is shown removed

#### Scenario: The quad is removed from, then named
- **WHEN** the player moves through `quad`'s third and fourth beats
- **THEN** the third shows every candidate of the four cells other than 2, 3, 6 and 9 removed, and the fourth keeps them removed, names the technique, and the bar's main action offers the practice

#### Scenario: The practice in a box
- **WHEN** the player reaches the guided practice that asks for box 6's three cells
- **THEN** box 6 is framed, the prompt says that boxes have hidden triples too, no tap ripple is shown, and nothing marks the three cells to find

#### Scenario: Removing from the triple on their own
- **WHEN** the player reaches the practice on their own that removes candidates from the triple in column 8
- **THEN** column 8, rows 1, 2 and 9 are framed, rows 1 and 2 in one frame, and the bubble covers none of the three cells

##### Example: Hidden Subset's explanation
| Step | Beat | Coloured | Undimmed digit | Stressed | Pattern | Removed | Framed | Bubble points at |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| `lookAtDigit` | 1 | row 8 | 5 | none | none | none | row 8, columns 2 and 8 | row 8, column 2 |
| `lookAtDigit` | 2 | row 8 | 8 | none | none | none | row 8, columns 2 and 9 | row 8, column 9 |
| `lookAtDigit` | 3 | row 8 | 7 | none | none | none | row 8, columns 2, 8 and 9 | row 8, column 8 |
| `lookAtDigit` | 4 | row 8 | none alone | 5, 7, 8 | row 8, columns 2, 8 and 9 | none | row 8, columns 2, 8 and 9 | row 8, column 8 |
| `taken` | 1 | row 8 | none alone | 5, 7, 8 | row 8, columns 2, 8 and 9 | none | row 8, columns 2, 8 and 9 | row 8, column 8 |
| `taken` | 2 | row 8 | none alone | 5, 7, 8 | row 8, columns 2, 8 and 9 | 1 in row 8, column 8 | row 8, column 8 | row 8, column 8 |
| `taken` | 3 | row 8 | none alone | 5, 7, 8 | row 8, columns 2, 8 and 9 | 1 in row 8, columns 8 and 9 | row 8, column 9 | row 8, column 9 |
| `taken` | 4 | row 8 | none alone | 5, 7, 8 | row 8, columns 2, 8 and 9 | 1 in row 8, columns 8 and 9 | row 8, columns 2, 8 and 9 | row 8, column 8 |
| `complement` | 1 | row 8 | none alone | none | none | 1 in row 8, columns 8 and 9 | row 8, columns 4, 5 and 6 | row 8, column 5 |
| `complement` | 2 | row 8 | none alone | 1, 6, 9 | row 8, columns 4, 5 and 6 | 1 in row 8, columns 8 and 9 | row 8, columns 4, 5 and 6 | row 8, column 5 |
| `complement` | 3 | row 8 | none alone | 1, 5, 6, 7, 8, 9 | row 8, columns 2, 4, 5, 6, 8 and 9 | 1 in row 8, columns 8 and 9 | row 8 | row 8, column 5 |
| `complement` | 4 | row 8 | none alone | 1, 5, 6, 7, 8, 9 | row 8, columns 2, 4, 5, 6, 8 and 9 | 1 in row 8, columns 8 and 9 | row 8, columns 8 and 9 | row 8, column 8 |
| `complement` | 5 | row 8 | none alone | 1, 5, 6, 7, 8, 9 | row 8, columns 2, 4, 5, 6, 8 and 9 | 1 in row 8, columns 8 and 9 | row 8 | row 8, column 5 |
| `newBoard` | told at once | column 3 | none alone | 2, 3, 6 | column 3, rows 1, 4, 5 and 7 | none | column 3 | column 3, from below the board |
| `notThree` | 1 | column 3 | none alone | 2, 3, 6 | column 3, rows 1, 4, 5 and 7 | none | column 3, rows 1, 4, 5 and 7 | row 1, column 3 |
| `notThree` | 2 | column 3 | none alone | 2, 3, 6 | column 3, rows 1, 4, 5 and 7 | none | column 3, rows 1, 4, 5 and 7 | row 1, column 3 |
| `quad` | 1 | column 3 | 9 | none | column 3, rows 1, 4, 5 and 7 | none | column 3, rows 4 and 5 | row 4, column 3 |
| `quad` | 2 | column 3 | none alone | 2, 3, 6, 9 | column 3, rows 1, 4, 5 and 7 | none | column 3, rows 1, 4, 5 and 7 | row 4, column 3 |
| `quad` | 3 | column 3 | none alone | 2, 3, 6, 9 | column 3, rows 1, 4, 5 and 7 | 5 and 8 in row 1, 8 in row 4, 5 and 7 in row 5, 4 and 5 in row 7 | column 3, rows 1, 4, 5 and 7 | row 4, column 3 |
| `quad` | 4 | column 3 | none alone | 2, 3, 6, 9 | column 3, rows 1, 4, 5 and 7 | 5 and 8 in row 1, 8 in row 4, 5 and 7 in row 5, 4 and 5 in row 7 | column 3, rows 1, 4, 5 and 7 | row 4, column 3 |

##### Example: Hidden Subset's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap box 6's three cells | box 6 | none |
| guided, remove candidates from the triple | row 4, columns 8 and 9, and row 6, column 8 | none |
| on their own, tap column 8's three cells | column 8 | none |
| on their own, remove candidates from the triple | column 8, rows 1, 2 and 9 | none |

<!-- @trace
source: lesson-frames-hidden-subset
updated: 2026-12-23
code:
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/presentation/i18n/messages/lessons/contentMediumZhHant.ts
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/i18n/messages/lessons/contentMediumEn.ts
  - src/assets/fonts/noto-serif-tc.woff2
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/assets/fonts/cubic-11.woff2
  - src/assets/fonts/noto-sans-tc.woff2
  - src/domain/lessons/content/medium.ts
tests:
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
-->

---
### Requirement: X-Wing is told as the owner laid it out
X-Wing SHALL have 11 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`XWing.dc.html` version 2, 2026-12-23): `twoRows`, `caseOne`, `caseTwo`, `remove`, `findIt`, `columns`, the guided practice tapping the four corners in rows 3 and 6, the guided practice removing a candidate from columns 2 and 7, the practice on their own tapping an X-Wing's four corners, the practice on their own removing a candidate from rows 5 and 7, and the closing step. The six explanations SHALL share one board, leave only the candidate 4s undimmed and dim the rest. The corners are the cells where rows 1 and 7 cross columns 3 and 7; cells apart SHALL each have their own frame.

`twoRows` SHALL be three beats: the first colours row 1 and frames its two places for 4, the second colours row 7 instead and frames its two, and the third colours both rows, marks and frames the four corners, and draws the four sides of the rectangle they make, all as the same dashed line. No other explanation and no practice of X-Wing SHALL draw a line between cells, as solid and dashed lines come to mean something only in X-Chain. `caseOne` and `caseTwo` SHALL be two beats each, one for each place of row 1's 4: the first lights and frames the supposed corner, the second lights and frames the corner across from it, and neither draws a cross. `remove` SHALL be three beats with columns 3 and 7 coloured: the first frames the four corners and says that either way the two columns' 4s sit on them, the second removes 4 from row 9, column 7 and frames that cell alone, and the third frames the four corners and names the technique, saying that the two diagonals look like an X. The technique's name SHALL come after its removal.

`findIt` SHALL be three beats: the first colours the three rows where 4 has exactly two places and frames all six places, the second keeps rows 1 and 2 and says that they use different columns, so nothing can go, and the third keeps rows 1 and 7 and says that they make an X-Wing. `columns` SHALL be three beats: the first colours column 1 and frames its two places for 4, the second colours column 9 too and frames the four corners the two columns make with rows 2 and 9, and the third colours rows 2 and 9 instead, removes 4 from row 9, column 7 and frames that cell alone. The Chinese sentences SHALL call the shape 長方形 throughout the lesson, and so SHALL the Chinese line on X-Wing in the lesson list and the game's Chinese explanation of an X-Wing hint.

No bubble SHALL cover a cell its beat frames. On `remove`'s second beat it MAY reach over the two corners in row 7, which that beat does not frame; the player can hide the bubble to see the whole board. The practices SHALL frame rows 3 and 6, columns 2 and 7, nothing, and rows 5 and 7, in that order, each row or column in its own frame, and SHALL NOT show the tap ripple, as where to tap is found by reasoning first. The practices' boards and hint order SHALL stay as they were, the last hint giving the answer.

#### Scenario: The rectangle is seen in the first step
- **WHEN** the player moves through `twoRows` to its third beat
- **THEN** rows 1 and 7 are coloured, the four corners are marked and framed, and four dashed lines join them into a rectangle

#### Scenario: The lines are gone once the argument starts
- **WHEN** the player moves from `twoRows` to `caseOne`
- **THEN** no line is drawn between cells, and only row 1, column 3 is framed

#### Scenario: The corner across from the supposed one
- **WHEN** the player reaches `caseTwo`'s second beat
- **THEN** row 1, column 7 and row 7, column 3 are lit, only row 7, column 3 is framed, and no cell shows a cross

#### Scenario: The removal comes before the name
- **WHEN** the player moves through `remove`'s second and third beats
- **THEN** the second shows the 4 in row 9, column 7 removed with that cell alone framed, and the third keeps it removed, frames the four corners and names the technique

#### Scenario: The same 4 from columns
- **WHEN** the player reaches `columns`' third beat
- **THEN** rows 2 and 9 are coloured, the 4 in row 9, column 7 is shown removed with that cell alone framed, and the bar's main action offers the practice

#### Scenario: A guided practice without lines
- **WHEN** the player reaches the guided practice that removes a candidate from columns 2 and 7
- **THEN** column 2 and column 7 are each framed, the four corners are marked, no line is drawn between them, and no tap ripple is shown

#### Scenario: The practice on their own names no columns
- **WHEN** the player reaches the practice on their own that asks for an X-Wing's four corners on two columns
- **THEN** nothing is framed, nothing marks the four corners to find, and no tap ripple is shown

##### Example: X-Wing's explanation
| Step | Beat | Coloured | Pattern | Lit | Removed | Lines | Framed | Bubble points at |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| `twoRows` | 1 | row 1 | none | none | none | none | row 1, columns 3 and 7 | row 1, column 3 |
| `twoRows` | 2 | row 7 | none | none | none | none | row 7, columns 3 and 7 | row 7, column 3 |
| `twoRows` | 3 | rows 1 and 7 | the four corners | none | none | the four sides, dashed | the four corners | row 7, column 3 |
| `caseOne` | 1 | none | the four corners | row 1, column 3 | none | none | row 1, column 3 | row 1, column 3 |
| `caseOne` | 2 | none | the four corners | row 1, column 3; row 7, column 7 | none | none | row 7, column 7 | row 7, column 7 |
| `caseTwo` | 1 | none | the four corners | row 1, column 7 | none | none | row 1, column 7 | row 1, column 7 |
| `caseTwo` | 2 | none | the four corners | row 1, column 7; row 7, column 3 | none | none | row 7, column 3 | row 7, column 3 |
| `remove` | 1 | columns 3 and 7 | the four corners | none | none | none | the four corners | row 1, column 3 |
| `remove` | 2 | columns 3 and 7 | the four corners | none | 4 in row 9, column 7 | none | row 9, column 7 | row 9, column 7 |
| `remove` | 3 | columns 3 and 7 | the four corners | none | 4 in row 9, column 7 | none | the four corners | row 1, column 7 |
| `findIt` | 1 | rows 1, 2 and 7 | none | none | none | none | row 1, columns 3 and 7; row 2, columns 1 and 9; row 7, columns 3 and 7 | row 2, column 1 |
| `findIt` | 2 | rows 1 and 2 | none | none | none | none | row 1, columns 3 and 7; row 2, columns 1 and 9 | row 2, column 1 |
| `findIt` | 3 | rows 1 and 7 | none | none | none | none | the four corners | row 7, column 3 |
| `columns` | 1 | column 1 | none | none | none | none | row 2, column 1; row 9, column 1 | row 2, column 1 |
| `columns` | 2 | columns 1 and 9 | none | none | none | none | row 2, columns 1 and 9; row 9, columns 1 and 9 | row 2, column 9 |
| `columns` | 3 | rows 2 and 9 | none | none | 4 in row 9, column 7 | none | row 9, column 7 | row 9, column 7 |

##### Example: X-Wing's practices
| Practice | Framed | Tap ripple |
| -------- | ------ | ---------- |
| guided, tap the four corners in rows 3 and 6 | row 3 and row 6 | none |
| guided, remove a candidate from columns 2 and 7 | column 2 and column 7 | none |
| on their own, tap an X-Wing's four corners | none | none |
| on their own, remove a candidate from rows 5 and 7 | row 5 and row 7 | none |

<!-- @trace
source: lesson-frames-x-wing
updated: 2026-12-23
code:
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/assets/fonts/noto-serif-tc.woff2
  - src/domain/lessons/content/hard.ts
  - src/presentation/i18n/messages/lessons/zh-Hant.ts
  - src/presentation/i18n/messages/zh-Hant.ts
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
  - src/assets/fonts/cubic-11.woff2
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/assets/fonts/noto-sans-tc.woff2
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
tests:
  - src/__tests__/style/styleCoverage.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
-->

---
### Requirement: Swordfish and Jellyfish is told as the owner laid it out
Swordfish and Jellyfish SHALL have 13 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`Fish.dc.html` version 2, 2026-12-23, with the prompt of step 11 reworded when it was approved): `threeRows`, `caseOne`, `caseTwo`, `remove`, `findIt`, `columns`, `fourRows`, `jellyfishRemove`, the guided practice tapping the six cells in rows 3, 6 and 9, the guided practice removing a candidate from columns 2, 3 and 6, the practice on their own tapping a Swordfish's six cells found from columns, the practice on their own removing a candidate from rows 4, 6 and 9, and the closing step. The first six explanations SHALL share one board and leave only the candidate 9s undimmed; `fourRows` and `jellyfishRemove` SHALL share another and leave only the 6s undimmed. Cells next to each other SHALL share a frame, and cells apart SHALL each have their own.

`threeRows` SHALL be four beats: the first three each colour one of rows 1, 3 and 6 in place of the one before and frame its two places for 9, and the fourth colours columns 1, 4 and 8 instead, marks and frames the six cells, and draws the six sides that join them. `fourRows` SHALL be three beats: the first colours rows 2 and 3 and frames their places for 6, the second does the same for rows 6 and 7, and the third colours columns 1, 3, 5 and 9 instead, marks and frames the eight cells, and draws the eight sides that join them. Every side SHALL be the same dashed line, and no other explanation and no practice of the lesson SHALL draw a line between cells. `caseOne` and `caseTwo` SHALL be three beats each, one for each place of row 1's 9: each beat lights and frames the one cell it places, those before it staying lit, and none draws a cross.

`remove` SHALL be three beats with columns 1, 4 and 8 coloured: the first frames the six cells and says that either way they hold the three columns' 9s, the second removes 9 from row 2, column 8 and frames that cell alone, and the third frames the six cells, says that three rows each needing a 9 fill just three columns, and names the technique. `jellyfishRemove` SHALL be three beats with columns 1, 3, 5 and 9 coloured: the first frames the eight cells, the second removes the three 6s together and frames their cells, and the third frames nothing, keeps the pattern and the removals, names the technique and says that the rule is the same for any number of lines. Each technique's name SHALL come after its removal.

`findIt` SHALL be two beats: the first colours rows 1, 3 and 6 and says to look for three rows whose places together fall in three columns, and the second colours rows 1, 2 and 3 instead, frames every place of 9 in them and says that three rows can't fill five columns, so nothing can go. `columns` SHALL be four beats: the first three add columns 2, 5 and 7 one at a time, marking and framing every place of 9 in the columns so far, the third saying that a column with two places does as well as one with three; the fourth colours rows 2, 4 and 5 instead, removes the same 9 from row 2, column 8 and frames that cell alone.

In Chinese no bubble SHALL cover a cell its beat frames. In English a bubble MAY cover one framed cell on `findIt`'s first beat, `fourRows`' second and third, and `jellyfishRemove`'s first; on `jellyfishRemove`'s third beat, which frames nothing, it MAY reach over cells of the pattern. The player can hide the bubble to see the whole board. The practices SHALL frame rows 3, 6 and 9, columns 2, 3 and 6, nothing, and rows 4, 6 and 9, in that order, and SHALL NOT show the tap ripple, as where to tap is found by reasoning first. On the board of the practices on their own, one set of three columns SHALL make a Swordfish with the practice's digit and no set of three rows SHALL, so there is one answer to find and a player who looks from rows is never told a true Swordfish is wrong; the hints SHALL name the columns before the rows, the last hint of the removal giving the answer.

#### Scenario: The six cells are joined in the first step
- **WHEN** the player moves through `threeRows` to its fourth beat
- **THEN** columns 1, 4 and 8 are coloured, the six cells are marked and framed, and six dashed lines join them

#### Scenario: The lines are gone once the argument starts
- **WHEN** the player moves from `threeRows` to `caseOne`
- **THEN** no line is drawn between cells, and only row 1, column 1 is framed

#### Scenario: A supposition followed to its end
- **WHEN** the player reaches `caseTwo`'s third beat
- **THEN** row 1, column 8, row 3, column 4 and row 6, column 1 are lit, only row 6, column 1 is framed, and no cell shows a cross

#### Scenario: The removal comes before the name
- **WHEN** the player moves through `remove`'s second and third beats
- **THEN** the second shows the 9 in row 2, column 8 removed with that cell alone framed, and the third keeps it removed, frames the six cells and names the technique

#### Scenario: A column with only two places
- **WHEN** the player reaches `columns`' third beat
- **THEN** columns 2, 5 and 7 are coloured and all eight places of 9 in them are framed, three in column 2, three in column 5 and two in column 7

#### Scenario: The last beat frames nothing
- **WHEN** the player reaches `jellyfishRemove`'s third beat
- **THEN** no cell is framed, the eight cells stay marked and the three 6s stay removed, the bubble points at row 7, column 3, and the bar's main action offers the practice

#### Scenario: The practice on their own names no columns
- **WHEN** the player reaches the practice on their own that asks for a Swordfish's six cells
- **THEN** nothing is framed, nothing marks the six cells to find, and no tap ripple is shown

#### Scenario: One Swordfish to find
- **WHEN** the lesson content tests run
- **THEN** they fail if any three rows still without the practice's digit on the board on their own have places for it in three columns or fewer, or if any three such columns other than 1, 4 and 9 have places for it in three rows or fewer

##### Example: Swordfish and Jellyfish's explanation
| Step | Beat | Coloured | Pattern | Lit | Removed | Lines | Framed | Bubble points at |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| `threeRows` | 1 | row 1 | none | none | none | none | row 1, columns 1 and 8 | row 1, column 1 |
| `threeRows` | 2 | row 3 | none | none | none | none | row 3, columns 4 and 8 | row 3, column 4 |
| `threeRows` | 3 | row 6 | none | none | none | none | row 6, columns 1 and 4 | row 6, column 1 |
| `threeRows` | 4 | columns 1, 4 and 8 | the six cells | none | none | six, dashed | the six cells | row 6, column 1 |
| `caseOne` | 1 | none | the six cells | row 1, column 1 | none | none | row 1, column 1 | row 1, column 1 |
| `caseOne` | 2 | none | the six cells | the one before; row 6, column 4 | none | none | row 6, column 4 | row 6, column 4 |
| `caseOne` | 3 | none | the six cells | the two before; row 3, column 8 | none | none | row 3, column 8 | row 3, column 8 |
| `caseTwo` | 1 | none | the six cells | row 1, column 8 | none | none | row 1, column 8 | row 1, column 8 |
| `caseTwo` | 2 | none | the six cells | the one before; row 3, column 4 | none | none | row 3, column 4 | row 3, column 4 |
| `caseTwo` | 3 | none | the six cells | the two before; row 6, column 1 | none | none | row 6, column 1 | row 6, column 1 |
| `remove` | 1 | columns 1, 4 and 8 | the six cells | none | none | none | the six cells | row 6, column 4 |
| `remove` | 2 | columns 1, 4 and 8 | the six cells | none | 9 in row 2, column 8 | none | row 2, column 8 | row 2, column 8 |
| `remove` | 3 | columns 1, 4 and 8 | the six cells | none | 9 in row 2, column 8 | none | the six cells | row 6, column 1 |
| `findIt` | 1 | rows 1, 3 and 6 | none | none | none | none | the six cells | row 6, column 1 |
| `findIt` | 2 | rows 1, 2 and 3 | none | none | none | none | row 1, columns 1 and 8; row 2, columns 2, 5 and 8; row 3, columns 4 and 8 | row 3, column 4 |
| `columns` | 1 | column 2 | column 2, rows 2, 4 and 5 | none | none | none | the pattern | row 5, column 2 |
| `columns` | 2 | columns 2 and 5 | the one before; column 5, rows 2, 4 and 5 | none | none | none | the pattern | row 5, column 5 |
| `columns` | 3 | columns 2, 5 and 7 | the two before; column 7, rows 4 and 5 | none | none | none | the pattern | row 5, column 7 |
| `columns` | 4 | rows 2, 4 and 5 | as before | none | 9 in row 2, column 8 | none | row 2, column 8 | row 2, column 8 |
| `fourRows` | 1 | rows 2 and 3 | none | none | none | none | row 2, columns 5 and 9; row 3, columns 1 and 3 | row 3, column 3 |
| `fourRows` | 2 | rows 6 and 7 | none | none | none | none | row 6, columns 1 and 5; row 7, columns 3 and 9 | row 7, column 3 |
| `fourRows` | 3 | columns 1, 3, 5 and 9 | the eight cells | none | none | eight, dashed | the eight cells | row 7, column 3 |
| `jellyfishRemove` | 1 | columns 1, 3, 5 and 9 | the eight cells | none | none | none | the eight cells | row 7, column 3 |
| `jellyfishRemove` | 2 | columns 1, 3, 5 and 9 | the eight cells | none | 6 in row 1, column 9 and row 8, columns 3 and 9 | none | those three cells | row 8, column 3 |
| `jellyfishRemove` | 3 | columns 1, 3, 5 and 9 | the eight cells | none | as before | none | none | row 7, column 3 |

##### Example: Swordfish and Jellyfish's practices
| Practice | Framed | Marked besides | Tap ripple |
| -------- | ------ | -------------- | ---------- |
| guided, tap | row 3, row 6 and row 9, a frame each | nothing | none |
| guided, remove | columns 2 and 3 in one frame, column 6 in its own | the six cells | none |
| on their own, tap | nothing | nothing | none |
| on their own, remove | row 4, row 6 and row 9, a frame each | the six cells | none |

<!-- @trace
source: lesson-frames-fish
updated: 2026-12-23
code:
  - src/domain/lessons/content/hard.ts
  - src/assets/fonts/lxgw-wenkai-tc-regular.woff2
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/assets/fonts/cubic-11.woff2
  - src/assets/fonts/cubic-11-characters.txt
  - src/assets/fonts/lxgw-wenkai-tc-bold.woff2
  - src/assets/fonts/noto-sans-tc.woff2
  - src/assets/fonts/noto-serif-tc.woff2
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/assets/fonts/lxgw-wenkai-tc-characters.txt
tests:
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
-->

---
### Requirement: XY-Wing is told as the owner laid it out
XY-Wing SHALL have 11 steps, in this order, as the owner laid them out on the design canvas 「課程逐步分解」 (`XYWing.dc.html` version 2, 2026-12-24): `threeCells`, `caseOne`, `caseTwo`, `remove`, `findIt`, `nothingToRemove`, the guided practice tapping the pivot in row 4, column 2 and its two ends, the guided practice removing a candidate that both ends see, the practice on their own tapping an XY-Wing's three cells, the practice on their own removing a candidate that both ends see, and the closing step. The six explanations SHALL share one board and dim every cell outside what they mark. Cells next to each other SHALL share a frame, and cells apart SHALL each have their own.

`threeCells` SHALL be six beats with the three cells marked throughout: the first frames all three and says that each has just two candidates left; the second frames the pivot and names it; the third colours row 8 and frames the end in it, stressing the 5 it shares with the pivot; the fourth colours column 4 instead and frames the end in it, stressing the shared 7; the fifth colours nothing, frames both ends, stresses their 3 and names them the ends; and the sixth frames the three cells, stresses 5 and 7, and draws a line from the pivot to each end. Both lines SHALL be the same dashed line, and no other explanation and no practice of the lesson SHALL draw a line between cells. `caseOne` and `caseTwo` SHALL be two beats each, one for each candidate of the pivot, marking only the pivot and the end that candidate decides: each beat lights and frames the one cell it places, the pivot staying lit, and none draws a cross.

`remove` SHALL be five beats: the first frames both ends and says that one of them must be 3; the second colours row 4 and column 1, kept to the end of the step, frames row 4, column 1 and says that it shares a line with each end; the third frames that cell and both ends and says that cells sharing a row, column or box see each other; the fourth removes the cell's 3 and frames it alone; and the fifth frames the three cells and names the technique. The words for seeing SHALL be explained before the removal uses them, and the technique's name SHALL come after the removal.

`findIt` SHALL be three beats with every cell of the board that has just two candidates marked: the first frames nothing, as a frame round neighbouring cells would take in a cell with more; the second colours the pivot's row, column and box and frames the pivot; the third frames both ends and says what they need. `nothingToRemove` SHALL be four beats marking the same pivot with two other ends: the first two frame the pivot with one end each, stressing the digit they share; the third colours row 3 and column 2 and frames row 3, column 2, the only cell besides the pivot that sees both ends; the fourth frames the pivot and that cell and says why there is no 3 to remove. No candidate SHALL be shown removed in it.

No bubble SHALL cover a cell its beat or practice frames; on `findIt`'s first beat, which frames nothing, it MAY reach over cells of the pattern. The practices SHALL frame the pivot, both ends, nothing, and both ends, in that order, and SHALL NOT show the tap ripple, as where to tap is found by reasoning first. The guided practice that taps cells SHALL colour row 4 and box 4, which its prompt names, instead of framing them, as they overlap. The practices that remove SHALL colour no row, column or box until a hint does, as the houses of the two ends lead to the answer. The board of the practices on their own SHALL hold one XY-Wing and no other, whether or not another would remove anything, so there is one answer to find and a player who finds a true XY-Wing is never told it is wrong; the hints SHALL name the pivot before the ends, and the houses the ends share with the answer before the answer.

#### Scenario: The pivot and its ends are joined last
- **WHEN** the player moves through `threeCells` to its sixth beat
- **THEN** no row or column is coloured, the three cells are marked and framed, and two dashed lines join the pivot to row 8, column 1 and to row 4, column 4

#### Scenario: The lines are gone once the argument starts
- **WHEN** the player moves from `threeCells` to `caseOne`
- **THEN** no line is drawn between cells, only the pivot and row 8, column 1 are marked, and only the pivot is framed

#### Scenario: Seeing is explained before it is used
- **WHEN** the player moves through `remove`'s third and fourth beats
- **THEN** the third says what it means for cells to see each other with no candidate removed yet, and the fourth shows the 3 in row 4, column 1 removed with that cell alone framed

#### Scenario: The removal comes before the name
- **WHEN** the player reaches `remove`'s fifth beat
- **THEN** the 3 in row 4, column 1 stays removed, the three cells are framed, and the technique is named for the first time in the explanations

#### Scenario: Every two-candidate cell is coloured
- **WHEN** the player reaches `findIt`'s first beat
- **THEN** the twelve cells with just two candidates are marked, no cell is framed, and the bubble points at row 3, column 4, one of them

#### Scenario: Tapping an end first
- **WHEN** the player taps row 4, column 9 first in the guided practice that asks for the pivot and its ends
- **THEN** the lesson says to tap the pivot first, and the cell is not counted

#### Scenario: The practice on their own names no place
- **WHEN** the player reaches the practice on their own that asks for an XY-Wing's three cells
- **THEN** nothing is framed, nothing marks the three cells to find, and no tap ripple is shown

#### Scenario: One XY-Wing to find
- **WHEN** the lesson content tests run
- **THEN** they fail if the board on their own holds any XY-Wing other than the pivot in row 7, column 3 with its ends in row 4, column 3 and row 8, column 2

##### Example: XY-Wing's explanation
| Step | Beat | Coloured | Pattern | Lit | Removed | Lines | Stressed | Framed | Bubble points at |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| `threeCells` | 1 | none | the three cells | none | none | none | none | the three cells | row 8, column 4 |
| `threeCells` | 2 | none | the three cells | none | none | none | none | row 8, column 4 | row 8, column 4 |
| `threeCells` | 3 | row 8 | the three cells | none | none | none | 5 | row 8, column 1 | row 8, column 1 |
| `threeCells` | 4 | column 4 | the three cells | none | none | none | 7 | row 4, column 4 | row 4, column 4 |
| `threeCells` | 5 | none | the three cells | none | none | none | 3 | both ends | row 4, column 4 |
| `threeCells` | 6 | none | the three cells | none | none | two, dashed | 5 and 7 | the three cells | row 4, column 4 |
| `caseOne` | 1 | none | row 8, column 1; row 8, column 4 | row 8, column 4 | none | none | 5 | row 8, column 4 | row 8, column 4 |
| `caseOne` | 2 | none | row 8, column 1; row 8, column 4 | row 8, column 1; row 8, column 4 | none | none | 3 | row 8, column 1 | row 8, column 1 |
| `caseTwo` | 1 | none | row 4, column 4; row 8, column 4 | row 8, column 4 | none | none | 7 | row 8, column 4 | row 8, column 4 |
| `caseTwo` | 2 | none | row 4, column 4; row 8, column 4 | row 4, column 4; row 8, column 4 | none | none | 3 | row 4, column 4 | row 4, column 4 |
| `remove` | 1 | none | the three cells | none | none | none | 3 | both ends | row 8, column 1 |
| `remove` | 2 | row 4 and column 1 | the three cells | none | none | none | 3 | row 4, column 1 | row 4, column 1 |
| `remove` | 3 | row 4 and column 1 | the three cells | none | none | none | 3 | row 4, column 1; row 4, column 4; row 8, column 1 | row 4, column 1 |
| `remove` | 4 | row 4 and column 1 | the three cells | none | 3 in row 4, column 1 | none | 3 | row 4, column 1 | row 4, column 1 |
| `remove` | 5 | row 4 and column 1 | the three cells | none | 3 in row 4, column 1 | none | 3 | the three cells | row 8, column 4 |
| `findIt` | 1 | none | the twelve cells | none | none | none | none | none | row 3, column 4 |
| `findIt` | 2 | row 8, column 4 and box 8 | the twelve cells | none | none | none | none | row 8, column 4 | row 8, column 4 |
| `findIt` | 3 | row 8, column 4 and box 8 | the twelve cells | none | none | none | none | both ends | row 8, column 1 |
| `nothingToRemove` | 1 | none | the other three cells | none | none | none | 5 | row 3, column 4; row 8, column 4 | row 3, column 4 |
| `nothingToRemove` | 2 | none | the other three cells | none | none | none | 7 | row 8, column 2; row 8, column 4 | row 8, column 2 |
| `nothingToRemove` | 3 | row 3 and column 2 | the other three cells | none | none | none | 3 | row 3, column 2 | row 3, column 2 |
| `nothingToRemove` | 4 | row 3 and column 2 | the other three cells | none | none | none | 3 | row 3, column 2; row 8, column 4 | row 3, column 2 |

- The three cells are the pivot, row 8, column 4, and the ends, row 8, column 1 and row 4, column 4.
- The twelve cells are row 3, columns 4 and 5; row 4, columns 1 and 4; row 5, columns 2 and 5; row 7, columns 1, 2 and 5; and row 8, columns 1, 2 and 4.
- The other three cells are the same pivot and the ends row 3, column 4 and row 8, column 2.

##### Example: XY-Wing's practices
| Practice | Coloured | Framed | Marked besides | Tap ripple |
| -------- | -------- | ------ | -------------- | ---------- |
| guided, tap | row 4 and box 4 | row 4, column 2 | nothing | none |
| guided, remove | nothing | row 4, column 9; row 6, column 3 | the three cells | none |
| on their own, tap | nothing | nothing | nothing | none |
| on their own, remove | nothing | row 4, column 3; row 8, column 2 | the three cells | none |

<!-- @trace
source: lesson-frames-xy-wing
updated: 2026-12-24
code:
  - src/domain/lessons/content/hard.ts
  - src/presentation/pages/lessons/useLessonSession.ts
  - src/presentation/i18n/messages/lessons/contentHardEn.ts
  - src/presentation/i18n/messages/lessons/contentHardZhHant.ts
  - src/presentation/pages/lessons/LessonScreen.vue
tests:
  - src/__tests__/domain/lessons/content/marksBeforeBeats.ts
  - src/__tests__/presentation/pages/lessons/useLessonSession.test.ts
  - src/__tests__/presentation/pages/lessons/useLessonBeats.test.ts
  - src/__tests__/presentation/pages/lessons/LessonScreen.test.ts
  - src/__tests__/domain/lessons/content/lessonContent.test.ts
-->
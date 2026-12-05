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

#### Scenario: Skipping the explanation

- **WHEN** the player taps the action to skip to practice during an explanation
- **THEN** the lesson moves to the next practice step after the current step, never to an earlier one

#### Scenario: No practice left to skip to

- **WHEN** an explanation step has no practice step after it
- **THEN** the action to skip to practice is not offered, and the main action says next rather than offering a turn

#### Scenario: The practice is the next step

- **WHEN** the next step after an explanation is a practice step
- **THEN** the main action offers the practice, and the action to skip to practice is not offered

#### Scenario: Practice must be solved to move on

- **WHEN** the current practice step is unsolved
- **THEN** the next-step action and arrow are disabled

#### Scenario: Going back

- **WHEN** the player taps the previous arrow on a later step
- **THEN** the previous step shows again with what the player did there kept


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

A wrong tap SHALL leave the player on the same step, SHALL NOT change the board, and SHALL say why it was wrong. A wrong digit stays in its cell, marked as wrong, until the player's next action; it is not part of the board. Tapping a cell that already holds a digit is not a wrong tap, unless the step asks for that very cell: it SHALL give no reason and only clears a reason shown before it. On a fill or place step it also lights that digit across the board, as in a game, and a place step keeps it lit through a wrong tap, as the player is still looking for it. A lit digit is not dimmed. A place step that holds its digit lights no other: tapping a filled cell changes nothing.

#### Scenario: The reasons given

- **WHEN** the player taps a wrong cell
- **THEN** the message matches the reason, as in the example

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
### Requirement: Layered hints

Each practice step SHALL offer a hint that gives more with each use, and SHALL give the answer only at its last level. A step SHALL have only one level only where its prompt already names the answer, as the Filling in lesson's fill step does. Hints SHALL NOT count towards game statistics.

#### Scenario: Hints narrow step by step

- **WHEN** the player uses the hint repeatedly on a Hidden Single step
- **THEN** it shows the box first, then the digit's only place in that box, and lastly the cell itself

#### Scenario: The Rules lesson teaches step by step

- **WHEN** the player uses the hint repeatedly on the Rules lesson's fill step
- **THEN** it names a cell first, then says its row, column and box hold eight digits between them, and lastly gives the digit, and begins again on the next cell once that one is filled

#### Scenario: The last hint leaves the hint action disabled

- **WHEN** the last hint level has been shown
- **THEN** the hint action is disabled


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
### Requirement: One message at a time

The lesson panel SHALL show one message at a time, and a change of message SHALL NOT move the board.

#### Scenario: A wrong tap replaces the prompt

- **WHEN** the player taps a wrong cell
- **THEN** the reason replaces the prompt until the next tap, and the board's position is unchanged

#### Scenario: Small phones

- **WHEN** a lesson is shown on a 360×640 screen
- **THEN** the board, the panel and its actions all fit without scrolling the page

#### Scenario: The narrowest phones

- **WHEN** a lesson is shown 320 wide, in a language or style whose words run long
- **THEN** the stage tag's words shorten, and the step arrows beside it stay on screen; a long message may scroll inside the panel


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
### Requirement: Board placement on tall screens

When a window has more room than the lesson's tallest panel needs, the panel SHALL stay at the bottom of the screen and the spare room SHALL go above and below the board, so the board sits about midway between the header and the panel. The board's place SHALL depend only on the window, not on the message shown. A window without that spare room SHALL keep the board directly under the header.

#### Scenario: A tall narrow phone

- **WHEN** a lesson is shown on a 390×844 screen
- **THEN** the panel's bottom edge is where it is on any other step, and the gap above the board and the gap below it differ by no more than a line of the panel's text, for a two-line message

#### Scenario: Every step keeps the board in place

- **WHEN** the player moves through a lesson on any window
- **THEN** the board's position is the same on every step

#### Scenario: A small phone has no room to spare

- **WHEN** a lesson is shown on a 360×640 screen
- **THEN** the board sits directly under the header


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
### Requirement: Completion

Finishing a lesson SHALL open a dialog in the style's completion look, with the lesson's name, its one-sentence takeaway and how many lessons are finished, record the lesson as finished, and offer the next lesson. The last lesson of a group with a difficulty SHALL offer a new game at that difficulty instead; Basics has none, so its last lesson goes on to the next lesson. The dialog SHALL offer only that and going back to the list, which the system Back key also does, and the lesson panel SHALL NOT show behind it. Going on to the next lesson SHALL fade one lesson out and the next in.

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
- X-Wing SHALL show how to look for one: one digit at a time, the lines where it has exactly two places, then two such lines whose places share the same two crossing lines.
- XY-Wing SHALL show how to look for one, marking the cells with exactly two candidates as the only ones it uses, and SHALL show an XY-Wing whose shared digit is in no cell that sees both ends, so nothing can be removed.

#### Scenario: A box that does not point
- **WHEN** the player reaches Pointing's counter-example
- **THEN** the box and the digit's candidates in it are marked, they lie on more than one row or column, and no candidate is shown removed

#### Scenario: An XY-Wing with nothing to remove
- **WHEN** the player reaches XY-Wing's counter-example
- **THEN** two steps mark the pivot and both ends: the first says they make an XY-Wing, the second that no cell that sees both ends holds the shared digit

#### Scenario: The claims are checked
- **WHEN** the lesson content tests run
- **THEN** they fail if a counter-example's candidates do lie on one line or in one box, if a line X-Wing's tip marks has other than two places for its digit, if a cell XY-Wing's tip marks has other than two candidates, or if any cell that sees both ends of the XY-Wing counter-example holds the shared digit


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
### Requirement: Complementary subsets
The Hidden Triple and Quad lesson SHALL show, after its hidden triple, that the other empty cells of the same house form a naked group of their own, and SHALL say that one of the two groups always has four cells or fewer, so no group larger than four needs looking for, and that the smaller group is the one to look for. The complementary group shown SHALL have between two and four cells.

#### Scenario: The other cells form a group
- **WHEN** the player reaches the step after the hidden triple
- **THEN** the house's other empty cells are marked, together holding exactly as many candidates as there are cells

#### Scenario: The claim is checked
- **WHEN** the lesson content tests run
- **THEN** they fail if the marked cells' candidates, taken together, do not number exactly as many as the cells, or if there are fewer than two or more than four cells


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
During a practice step that is not solved and still has a hint left, the lesson SHALL nudge the player toward the hint action after three wrong answers in a row or ten seconds with no action. A wrong answer is an action that brings a correcting message; an action that moves the step forward resets the count, and neutral actions such as selecting a cell leave it as it is. While nudging, the message area SHALL add, after what it already says, that the hint can help, unless it is showing a hint, whose words SHALL stay as they are; and the hint button SHALL draw attention: flashing a few times in the style's primary colour when motion is allowed, and staying highlighted without flashing when it is not. Asking for a hint, solving the step or leaving it SHALL end the nudge and start the count again.

#### Scenario: Three wrong answers in a row
- **WHEN** the player taps three cells in a row that each bring a correcting message
- **THEN** the message area says the hint can help and the hint button draws attention

#### Scenario: Ten seconds without an action
- **WHEN** ten seconds pass on an unsolved practice step with no action
- **THEN** the nudge appears

#### Scenario: Motion off
- **WHEN** the nudge appears with motion effects off
- **THEN** the hint button stays highlighted without flashing

#### Scenario: A hint ends the nudge
- **WHEN** the player asks for a hint while nudged
- **THEN** the hint shows, the nudge ends, and the count starts again

#### Scenario: A hint on screen keeps its words
- **WHEN** ten seconds pass while a hint is shown
- **THEN** the hint button draws attention, and the hint's words stay without the added line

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
### Requirement: Arguments light up a beat at a time, each told beside its cell
An explanation step whose text names cells that the step newly marks (the digit that rules a cell out, the crossed cells, a pattern's cells, the answer, a removal) SHALL show its marks in beats; steps that only frame a house, restate the whole marked pattern or state a rule or a name SHALL keep one sentence. Each beat SHALL carry its own short sentence and the cell it is about (a beat told on the Settings screen carries the toggles it frames instead, and a beat about one of the game's controls carries that control); a beat that adds no marks SHALL go on about the cell of the beat before it. Entering the step SHALL show its first beat: the step's base marks with the first beat added. A bubble SHALL then stand beside that beat's cell, its tail pointing at the cell's middle, holding the beat's sentence and, when the step has more than one beat, its count (such as "1/2"). The step SHALL move forward one beat when the player taps the bubble, taps the board, presses the panel's Next button or the step navigator's next arrow; moving forward from the last beat SHALL go to the next step. The navigator's previous arrow SHALL go back one beat, and from the first beat to the previous step, at its last beat when it has beats. Going back SHALL NOT play a light-up effect. The replay button beside the step's stage tag SHALL return to the first beat; a step of one beat SHALL have no replay button. Steps reached by the step dots SHALL start at their first beat. Nothing SHALL advance on a timer. After the last beat the board SHALL show the same full marks the step showed before this change, except in Filling in, Hidden Single, Naked Single, Pointing and Claiming, which the owner laid out again step by step. The steps with beats SHALL be: Filling in `notes`, `undo`, `hint` and `autoNotes`; Hidden Single `lookAtBox`, `firstRow`, `secondRow`, `onlyCell`, `lookAtRow`, `rowColumn`, `rowBox`, `rowOnly`, `supposeFits`, `supposeFollows` and `supposeFails`; Naked Single `lookAtCell`, `houses` and `onlyDigit`; Pointing `lookAtBox`, `lineTaken` and `notOneLine`; Claiming `lookAtLine`, `boxTaken` and `notOneBox`; Naked Pair `sameTwo` and `remove`; Hidden Pair `remove`; Naked Subset `threeCells`, `remove`, `quad` and `quadRemove`; Hidden Subset `threeDigits`, `remove`, `complement`, `quad` and `quadRemove`; X-Wing `rowOne`, `rowTwo`, `caseOne`, `caseTwo` and `remove`; Fish `threeRows`, `caseOne`, `caseTwo`, `remove` and `jellyfishRemove`; XY-Wing `pivot`, `ends`, `caseOne`, `caseTwo`, `remove` and `nothingToRemove`; W-Wing `pair`, `linkRow`, `caseOne`, `caseTwo` and `remove`; XYZ-Wing `pivot`, `ends`, `caseFive`, `caseNine`, `casePivot`, `remove`, `wxyz` and `wxyzRemove`; X-Chain `strongRow`, `strongColumn`, `follow`, `ends` and `remove`; and XY-Chain `cells`, `start`, `middle`, `last`, `ends` and `remove`. Rules, and Filling in's `fill` and `tapToLight`, SHALL keep whole sentences. Practice steps, hints, the game's hint mode, the Walkthrough and Game Review SHALL have neither beats nor a bubble.

#### Scenario: Entering a step shows its first beat
- **WHEN** the player moves to X-Wing's `caseOne`
- **THEN** row 1, column 3 is lit at once, and a bubble beside it reads the first beat's sentence and "1/2", with no timer adding the next beat

##### Example: moving through X-Wing's caseOne
| Action | Beat shown | Bubble beside |
| ------ | ---------- | ------------- |
| enter the step | 1 of 2 | row 1, column 3 |
| tap the bubble | 2 of 2 | row 7, column 7 |
| tap the board | next step, `caseTwo`, beat 1 | row 1, column 7 |
| previous arrow | `caseOne`, beat 2 | row 7, column 7 |
| replay | `caseOne`, beat 1 | row 1, column 3 |

#### Scenario: Next goes through the beats first
- **WHEN** the player presses Next on the first of a step's two beats, then again
- **THEN** the first press shows the second beat, and the second goes to the next step

#### Scenario: Going back shows the beat without its effect
- **WHEN** the player presses the previous arrow on the second beat with motion allowed
- **THEN** the first beat is shown and no cell carries `data-step-joining`

#### Scenario: A step of one beat
- **WHEN** the player moves to X-Wing's `remove`
- **THEN** a bubble beside row 9, column 7 reads its sentence with no count, there is no replay button, and tapping the bubble goes to the next step

#### Scenario: No bubble without beats
- **WHEN** an explanation step has no beats, or the step is a practice step
- **THEN** no bubble and no replay button are shown, and the board shows the full marks at once

#### Scenario: Motion off keeps the beats
- **WHEN** motion effects are off in Settings, or the system asks for reduced motion, and the player taps through a step with beats
- **THEN** each tap shows the next beat at once, without a light-up effect, a bubble animation or a colour transition, and replay still works

#### Scenario: The sentences follow the language
- **WHEN** the player switches the language on a step with beats
- **THEN** the bubble's sentence, the panel's sentences and the replay button's accessible name switch language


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
### Requirement: The panel keeps the sentences told so far
On a step with beats, the explanation panel SHALL tell the beats' sentences as they come. In a window of any height it SHALL show every sentence up to the current beat as one paragraph, the current one marked in the lit cell's colour and the earlier ones dimmed, so after the last beat it holds the whole explanation. Where the paragraph does not fit, the panel SHALL scroll, the newest sentence kept in view, and SHALL NOT hold back the current sentence for the bubble alone (the owner's call, 2026-11-16: a short window's line saying where told sentences gather read as odd, and the words are on the board already). The bubble SHALL announce its sentence to screen readers, and the panel of a step with beats SHALL NOT announce it again.

#### Scenario: A tall window grows the paragraph
- **WHEN** the player reaches the second beat of XY-Chain's `cells` in a 390 × 844 window
- **THEN** the panel shows the first two sentences, the second marked and the first dimmed

#### Scenario: A short window grows the same paragraph
- **WHEN** the player reaches the second beat of XY-Chain's `cells` in a 320 × 568 window
- **THEN** the panel shows the first two sentences, the second marked and kept in view, and scrolls back to the first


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
### Requirement: Beats are verified against the full marks
The lesson content tests SHALL check every step with beats: its full marks, the base marks with every beat added, SHALL give the same board and links as the marks the step had before this change (Hidden Single excepted, as laid out again by the owner); the solver SHALL still check any removal against the full marks; every beat SHALL have its sentence in both languages; and the cell each beat points at SHALL be one of the cells that beat changes, or, for a beat that adds no marks or links, the cell of the beat before it; on a step whose beats frame where they look, instead, the cell each beat points at SHALL lie in that beat's frame.

#### Scenario: A beat that changes the full picture
- **WHEN** a step's beats, added together, mark a cell differently from the step's earlier marks
- **THEN** the lesson content tests fail and name the step

#### Scenario: Every listed step has beats
- **WHEN** the lesson content tests run
- **THEN** they fail if any of the listed steps has no beats

#### Scenario: A beat points at a cell it does not change
- **WHEN** a beat that adds marks points at a cell it leaves as it was, or a beat that adds nothing points at a cell other than the last beat's
- **THEN** the lesson content tests fail and name the step and the beat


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
An explanation step told on a group of the Settings screen, in place of the board, SHALL show that group as the Settings screen shows it, its heading, icon, card and toggles drawn by the same components and read from the same list of toggles, every toggle shown on. The board SHALL be hidden in its place, so nothing else on the lesson screen moves when the step comes or goes; the group SHALL take the board's place and size, and SHALL be scaled down, never cut off, when it is taller than that place. Each beat SHALL frame the toggles it names with the style's lesson frame and play the frame's light-up as a board's frame does (only going forward, with motion allowed), and its bubble SHALL stand above or below the frame, its tail pointing at the frame's middle, on the side it fits on between the group's top and the panel, covering less of the framed toggles. The toggles SHALL NOT respond to taps or take keyboard focus, and SHALL NOT change the player's settings; tapping the group SHALL go on a beat, as tapping the board does. The group SHALL be hidden from assistive technology, the bubble and the panel telling what it shows.

#### Scenario: The toggles cannot be changed from the lesson
- **WHEN** the player taps Auto Notes at Start on Filling in's `autoNotes` step
- **THEN** the step moves on a beat, and the setting is unchanged

#### Scenario: The group follows the language
- **WHEN** the player switches the language on Filling in's `autoNotes` step
- **THEN** the group's heading, the toggles' names and descriptions, the bubble and the panel switch language

#### Scenario: A short window
- **WHEN** Filling in's `autoNotes` step is shown on a 375 by 667 window
- **THEN** the whole group is shown within the board's place, scaled down, and the panel is not covered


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
A step marked to show the game's controls SHALL show, between the board and the panel, the row of controls the game shows under its board (Undo, Notes and Hint), drawn by the same component as the game's, so that each style's look for them applies unchanged. A lesson with any such step SHALL keep the row's place, with the game's section gap above and below it, on every one of its steps, empty on a step that is not marked, so that the board stays in one place through the lesson on a window with room for the row and the panel's full height. On a window without that room, a step that does not show the row SHALL give the row's place to the panel. A lesson with no such step SHALL keep no place for the row and SHALL be laid out exactly as before. On an explanation step and on the closing step the row SHALL NOT respond to taps or take keyboard focus and SHALL be hidden from assistive technology, the bubble and the panel telling what it shows; a tap on it SHALL go on a beat, as a tap on the board does. On a practice step only the control the practice is done with SHALL respond; each other control SHALL change nothing, bring no message, not count as a wrong answer, and carry `aria-disabled="true"`. The Hint control SHALL NOT open the game's hint menu from a lesson.

#### Scenario: The row appears when it is first told
- **WHEN** the player moves from Filling in's fourth step to its fifth on a 390 by 844 window
- **THEN** Undo, Notes and Hint appear under the board, looking as they do in the game, and the board is where it was on the fourth step

#### Scenario: A lesson without controls is unchanged
- **WHEN** Hidden Single is opened
- **THEN** there is no controls row and no place kept for one, and the board and the panel are where they were before this change

#### Scenario: A control the practice is not done with
- **WHEN** the player taps Hint, then Undo, on Filling in's notes practice
- **THEN** nothing on the board or the panel changes, no message is shown, and the count of wrong answers in a row stays as it was

#### Scenario: A tap on the row goes on a beat
- **WHEN** the player taps the Notes control on the first beat of Filling in's `notes`
- **THEN** the second beat is shown, and notes are not turned on

#### Scenario: A short window gives the place back
- **WHEN** Filling in's first step is shown on a 375 by 667 window
- **THEN** no empty place is kept between the board and the panel, and the panel shows as much of its message as it did before this change

#### Scenario: The row follows the language
- **WHEN** the player switches the language on a step that shows the row
- **THEN** the three controls' words switch language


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
### Requirement: A beat can frame one of the game's controls
A beat of an explanation step about one of the game's controls SHALL carry its sentence and that control, and no marks on the board: while it is shown, the board SHALL carry no frame and no digit lit by an earlier beat. The control SHALL be framed by the style's lesson frame, a little out from it, and the frame SHALL play its light-up as a board's frame does: only on the beat that brings it, reached going forward, with motion allowed. The beat's bubble SHALL stand above the control, never below it, its tail pointing down at the control's middle, and SHALL stay within the screen's width; on a step that shows the hint menu the bubble SHALL stand above the menu instead, its tail pointing down at the menu's middle. The panel SHALL gather the step's sentences as on any step told in beats. One step SHALL be able to hold beats on the board and beats on a control.

#### Scenario: The frame moves from the cell to the control
- **WHEN** the player goes on from the first beat of Filling in's `notes`
- **THEN** row 3, column 3 is no longer framed or lit, the Notes control is framed, the bubble stands above it with the count "2/2", and the panel holds both sentences with the second marked

#### Scenario: Going back plays no light-up
- **WHEN** the player presses the previous arrow on the undo practice, with motion allowed
- **THEN** `undo`'s beat is shown with the Undo control framed, and the frame does not play its light-up

#### Scenario: Motion off
- **WHEN** motion effects are off and the player reaches `hint`
- **THEN** the Hint control's frame is shown at once, without a light-up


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
### Requirement: A lesson can show the hint menu
An explanation step marked to show the hint menu SHALL show the game's hint menu card (its title, Check Conflicts with its description, and Reveal Cell), drawn by the same component as the game's, above the controls row and centred on the screen, without the game's scrim. The card SHALL NOT respond to taps or take keyboard focus and SHALL be hidden from assistive technology; a tap on it SHALL go on a beat. The game's own hint menu SHALL look and behave as it did before this change.

#### Scenario: The menu cannot be used from the lesson
- **WHEN** the player taps Reveal Cell on the card shown on Filling in's `hint`
- **THEN** the lesson moves on to the next step, and no cell is revealed

#### Scenario: The card follows the language
- **WHEN** the player switches the language on Filling in's `hint`
- **THEN** the card's title and its two options switch language

#### Scenario: The game's menu is unchanged
- **WHEN** the player taps Hint in a game
- **THEN** the hint menu rises over its scrim as before, and Check Conflicts and Reveal Cell work as before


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
After its first four steps Filling in SHALL go on, as the owner laid it out on the design canvas 「課程逐步分解」 (`FillingInControls.dc.html`, version 1, settled 2026-12-05), with `notes`, the notes practice, `undo`, the undo practice, `hint`, `autoNotes` and the closing step, 11 steps in all. The controls row SHALL be shown on `notes`, the notes practice, `undo`, the undo practice, `hint` and the closing step, and SHALL NOT be shown on the first four steps or on `autoNotes`. `notes` SHALL be two beats: the first lights and frames row 3, column 3 and says it could be 2 or 7; the second frames the Notes control and says digits pressed with it on are written small. The notes practice SHALL be done with the row's Notes control: turning it on, choosing row 3, column 3, and writing 2 and 7; pressing a digit with Notes off SHALL say to turn Notes on first. `undo` SHALL be one beat framing the Undo control, on a board with 2 and 7 written in row 3, column 3, whatever the player did on the notes practice. The undo practice SHALL open on the same board, frame the Undo control, and leave the note 2. `hint` SHALL be one beat framing the Hint control with the hint menu shown, on a board with 2 written in row 3, column 3. `autoNotes` SHALL be told on the Settings screen's input group, in place of the board, in three beats: the first frames Auto Notes at Start, the second Auto-Clear Notes, the third both, saying both are on by default and can be turned off in Settings; the settings SHALL be named as the Settings screen names them. The takeaway SHALL name filling in, lighting a digit, notes, undo and the hint. Erasing SHALL NOT be taught.

#### Scenario: Notes are written with the game's control
- **WHEN** the player taps Notes, taps row 3, column 3, and presses 2 and 7 on the notes practice
- **THEN** Notes shows as on, 2 and 7 are written as notes in the cell, the practice is solved, and the panel never shows a notes button of its own

#### Scenario: A digit pressed with Notes off
- **WHEN** the player taps row 3, column 3 and presses 2 on the notes practice without turning Notes on
- **THEN** nothing is written, and the panel says to turn Notes on first

#### Scenario: Undo takes away what the player wrote last
- **WHEN** the player wrote 7 before 2 on the notes practice and moves on
- **THEN** `undo` shows 2 and 7 in row 3, column 3, the undo practice's prompt names the 2 and its press of Undo leaves the 7, and `hint` and the closing step show the 7

#### Scenario: The settings are shown where the board was
- **WHEN** the player moves on from `hint`
- **THEN** the board is hidden in its place, the Settings screen's input group is shown there with its four toggles on, Auto Notes at Start is framed, the controls row is not shown, and the panel stays where it was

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
| 9 `hint` | explanation | shown, hint menu above it | the Hint control | the one written first |
| 10 `autoNotes`, beats 1 to 3 | explanation on the Settings screen | place kept, not shown | Auto Notes at Start; Auto-Clear Notes; both | — |
| 11 | closing | shown | none | the one written first |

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
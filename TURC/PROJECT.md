# Project: Turkish Learning Web Application

## Architecture
- **Frontend / Framework**: React 18/19 + Vite 6 + TypeScript + Tailwind CSS.
- **Database**: Static TypeScript/JSON curriculum database (~10,000 Turkish items across A2, B1, B2, C1, C2 levels generated via Gemini API).
- **Engine**: Client-side Spaced Repetition System (SM-2 SRS with 365-day interval cap) & Daily Scheduler engine with persistence (`localStorage`).
- **Interface**: Zero-choice landing UI with step-by-step (pas-à-pas) micro-mastery flow (15-30 min bursts, anti-gamification retention metrics).
- **Simulation & Testing**: Programmatic simulation scripts (`simulate-session.ts`, `simulate-multiday.ts`) & 70/70 passing E2E test suite across 4 tiers.

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| 1 | M1: Static Database & Foundation | App setup & A2-C2 Turkish static curriculum database (~10,000 items) | None | DONE |
| 2 | M2: Spaced Repetition & Daily Engine | Daily lesson scheduler & SM-2 SRS algorithm | M1 | DONE |
| 3 | M3: Zero-Choice Web UI | Step-by-step pas-à-pas guided zero-choice UI | M1, M2 | DONE |
| 4 | M4: Integration & Simulation Scripts | Multi-day simulation CLI & 100+ day simulation harnesses | M1, M2, M3 | DONE |
| E2E | E2E Testing Track | Requirement-driven test suite (Tiers 1-4) & TEST_READY.md | Parallel | DONE |
| 5 | M5: Final E2E Pass & Hardening | Pass 100% E2E tests + Tier 5 Adversarial Hardening (Clean Forensic Audit) | M1-M4, E2E | DONE |
| 6 | M6: Draft v3 Interleaved Micro-Loop & TTS | Interleaved 3-step micro-loop, Web Speech TTS (tr-TR), Gamification & Vocab Vault | M1-M5 | DONE |

## Interface Contracts
### Daily Scheduler ↔ Database
- `getLessonsByLevel(level: Level): LessonContent[]`
- `getCurriculumItemById(id: string): CurriculumItem`

### Daily Scheduler ↔ Spaced Repetition Engine
- `calculateNextSession(userHistory: UserProgress): DailySession`
- `recordItemReview(itemId: string, qualityRating: ReviewRating): UserProgress`

### Web UI ↔ Daily Scheduler
- `getCurrentDailySession(): DailySession`
- `submitAnswer(exerciseId: string, answer: string): ExerciseResult`
- `completeDailySession(): SessionCompletionSummary`

## Code Layout
- `src/data/curriculum/`: Static Turkish A2-C2 curriculum (vocab, grammar, exercises)
- `src/engine/`: Spaced repetition algorithm, progress state manager, daily curriculum builder
- `src/components/`: Web UI components (`ZeroChoiceContainer`, `StepByStepFlowController`, `ExerciseCard`, `InlineFeedbackCard`, `CompletionView`)
- `src/App.tsx`: Root zero-choice application view
- `scripts/`: Programmatic simulation scripts (`simulate-session.ts`, `simulate-multiday.ts`, `generate-curriculum-gemini.ts`)
- `tests/`: Unit, integration, and E2E browser test suites

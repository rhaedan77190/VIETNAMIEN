# Test Infrastructure & Specification Document
**Project**: Turkish Learning Web Application E2E Test Suite  
**Document Version**: 1.0.0  
**Date**: 2026-07-21  

---

## 1. Test Philosophy

The Turkish Learning Web Application E2E test suite adheres to a **requirement-driven, opaque-box (black-box) testing philosophy**. 

- **Requirement-Driven**: Every test case directly traces back to functional requirements (R1–R4) and core interface contracts specified in `PROJECT.md`.
- **Opaque-Box Testing**: Tests validate component behaviors through public API contracts and UI state representations without depending on private internal implementation details.
- **Genuine Execution**: No mock facades or hardcoded pass results. All test suites exercise real logic and state transitions.

---

## 2. Feature Inventory

| Feature ID | Feature Name | Description | Key Interface Contracts |
|------------|--------------|-------------|-------------------------|
| **F1** | Static Database | Sourced static Turkish A2–C2 curriculum containing vocabulary, grammar rules, and exercise items. | `getLessonsByLevel(level: Level)`, `getCurriculumItemById(id: string)` |
| **F2** | Daily Lesson Scheduler | Autonomous scheduling engine presenting daily learning packages without manual user selection. | `calculateNextSession(userHistory: UserProgress)`, `getCurrentDailySession()` |
| **F3** | Spaced Repetition Engine | Core algorithm calculating review intervals, item retention decay, and quality rating adjustments. | `recordItemReview(itemId: string, qualityRating: ReviewRating)` |
| **F4** | Zero-Choice Web UI | Web interface presenting the active daily lesson immediately on load without intermediate navigation. | `submitAnswer(exerciseId: string, answer: string)`, `completeDailySession()` |
| **F5** | Multi-Day Simulation | Programmatic end-to-end simulation of multi-day user progression, verifying long-term retention & schedule evolution. | Full integration across F1–F4 |

---

## 3. Testing Methodology

The test suite employs four complementary testing methodologies:

1. **Category-Partition Method**:
   - Decomposes inputs and system states into functional categories and equivalence classes (e.g., levels: A2, B1, B2, C1, C2; review ratings: 0–5; session statuses: unstarted, in-progress, completed).
   - Generates representative test cases covering valid and invalid equivalence partitions.

2. **Boundary Value Analysis (BVA)**:
   - Evaluates system behavior at domain boundaries:
     - Level boundaries (A2 entry level, C2 completion boundary).
     - Rating scale boundaries (0 = complete blackout, 5 = perfect recall).
     - Progress boundaries (empty history, 1 item review, 1000+ items review).
     - Storage limits (corrupted LocalStorage, zero-byte persistence).

3. **Pairwise Combinatorial Testing**:
   - Systematically tests 2-way interactions between feature components:
     - Scheduler Level Selection × Spaced Repetition Rating × UI Completion State.
     - Static Content Retrieval × User History Progression × Session Reset.

4. **Real-World Workload Simulation**:
   - Models realistic user usage patterns across time:
     - Consistent daily learner (7-day, 14-day, 30-day streak with mixed ratings).
     - Struggling learner (repeated low ratings triggering frequent reviews).
     - Intermittent learner (gaps between sessions testing retention decay).

---

## 4. Coverage Thresholds & Tiering

The test architecture is structured into four distinct test tiers, each with mandatory coverage thresholds:

| Tier | Name | Target Scope | Minimum Coverage Requirement |
|------|------|--------------|------------------------------|
| **Tier 1** | Smoke & Unit Verification | Functional correctness of individual features (F1–F5). | **≥ 5 tests per feature** (≥ 25 total tests). |
| **Tier 2** | Boundary Value & Equivalence | Boundary conditions, invalid inputs, edge cases. | **≥ 5 tests per feature** (≥ 25 total tests). |
| **Tier 3** | Pairwise Interaction Testing | Multi-component integration & pairwise feature interactions. | Systematic pairwise coverage across F1–F5. |
| **Tier 4** | Real-World & E2E Workloads | Multi-day simulation scenarios & zero-choice UI lifecycle. | Complete multi-day user journey simulations. |

---

## 5. Test Runner Architecture & Directory Layout

### 5.1 Architecture

The test harness (`tests/harness.ts`) is a custom, zero-dependency TypeScript test framework designed for clean, deterministic Node.js test execution.

Key components:
1. **Suite & Test Registration**: `describe()`, `test()`, `it()`, `beforeEach()`, `afterEach()`.
2. **Rich Assertion Library**:
   - `expect(val).toEqual(expected)` / `assert.equal(actual, expected)`
   - `expect(val).toDeepEqual(expected)` / `assert.deepEqual(actual, expected)`
   - `assert.truthy(val)`, `assert.falsy(val)`
   - `assert.throws(fn, expectedError)`
   - `assert.greaterThan(actual, threshold)`, `assert.greaterThanOrEqual(actual, threshold)`
   - `assert.contains(haystack, needle)`
   - `assert.matches(str, regex)`
3. **Browser Environment Mocking Helpers**:
   - `MockLocalStorage`: In-memory implementation of the HTML5 Web Storage API (`getItem`, `setItem`, `removeItem`, `clear`, `key`, `length`).
   - `MockDOMElement`: Lightweight DOM element simulation for testing zero-choice UI rendering and answer submissions in Node.js.
   - `setupMockBrowserEnvironment()`: Sets up global `window`, `document`, and `localStorage`.
4. **Auto-Discovery & Reporting Runner**:
   - `tests/runner.ts` automatically discovers and imports test files across `tests/tier1/`, `tests/tier2/`, `tests/tier3/`, and `tests/tier4/`.
   - Formats visual test execution output (color-coded, suite groupings, timing, failure stack traces).
   - Exits with status code `0` if all tests pass, and status code `1` if any test fails.

### 5.2 Directory Layout

```
/Users/arthurdiot/Desktop/TURC/
├── TEST_INFRA.md                      # Test infrastructure specification (this file)
├── package.json                       # Node.json configuration & test scripts
├── tsconfig.json                      # TypeScript configuration
├── tests/
│   ├── harness.ts                     # Core test harness, assertions, mock helpers, runner core
│   ├── runner.ts                      # Main entry script for auto-discovering and executing all tiers
│   ├── tier1/                         # Tier 1: Smoke & Unit Verification (≥5 tests/feature)
│   │   ├── static_db.test.ts
│   │   ├── scheduler.test.ts
│   │   ├── spaced_repetition.test.ts
│   │   ├── zero_choice_ui.test.ts
│   │   └── multiday_simulation.test.ts
│   ├── tier2/                         # Tier 2: Boundary Value & Equivalence (≥5 tests/feature)
│   │   ├── static_db_bva.test.ts
│   │   ├── scheduler_bva.test.ts
│   │   ├── spaced_repetition_bva.test.ts
│   │   ├── zero_choice_ui_bva.test.ts
│   │   └── multiday_simulation_bva.test.ts
│   ├── tier3/                         # Tier 3: Pairwise & Interaction Testing
│   │   └── pairwise_interactions.test.ts
│   └── tier4/                         # Tier 4: Real-World Workload & E2E Simulation
│       └── real_world_scenarios.test.ts
```

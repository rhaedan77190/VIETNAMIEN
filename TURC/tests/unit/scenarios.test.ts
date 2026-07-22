import { describe, it, expect } from 'vitest';
import {
  SCENARIO_PRESETS,
  getScenarioById,
  getScenariosByLevel
} from '../../src/data/curriculum/scenarios';

describe('Scenario Presets Unit Tests', () => {
  it('should contain preset scenarios covering A2 to C2 levels', () => {
    expect(SCENARIO_PRESETS.length).toBeGreaterThan(4);

    const levels = SCENARIO_PRESETS.map((s) => s.level);
    expect(levels).toContain('A2');
    expect(levels).toContain('B1');
    expect(levels).toContain('B2');
    expect(levels).toContain('C1');
    expect(levels).toContain('C2');
  });

  it('should include required specific scenario topics', () => {
    const ids = SCENARIO_PRESETS.map((s) => s.id);
    expect(ids).toContain('cafe-istanbul-a2');
    expect(ids).toContain('hotel-cappadocia-b1');
    expect(ids).toContain('job-interview-b2');
    expect(ids).toContain('literature-c1');
  });

  it('should validate structure of scenario presets', () => {
    for (const scenario of SCENARIO_PRESETS) {
      expect(scenario.id).toBeDefined();
      expect(scenario.title).toBeDefined();
      expect(scenario.titleTr).toBeDefined();
      expect(scenario.level).toBeDefined();
      expect(scenario.aiPersona).toBeDefined();
      expect(scenario.roleplayContext).toBeDefined();
      expect(scenario.initialMessage).toBeDefined();
      expect(scenario.suggestedQuickActions.length).toBeGreaterThan(0);
    }
  });

  it('should retrieve scenarios by ID and level correctly', () => {
    const cafe = getScenarioById('cafe-istanbul-a2');
    expect(cafe).toBeDefined();
    expect(cafe?.level).toBe('A2');

    const c1Scenarios = getScenariosByLevel('C1');
    expect(c1Scenarios.length).toBeGreaterThan(0);
    expect(c1Scenarios[0].level).toBe('C1');
  });
});

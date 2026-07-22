/**
 * Turkish Learning Web Application - Core Test Harness & Framework
 * 
 * Provides suite registration, assertions, browser state mocking helpers,
 * test discovery, and formatted test execution.
 */

import * as fs from 'fs';
import * as path from 'path';

// ==========================================
// 1. Interfaces & Types
// ==========================================

export interface TestCase {
  name: string;
  fn: () => void | Promise<void>;
}

export interface TestSuite {
  name: string;
  beforeEachHooks: Array<() => void | Promise<void>>;
  afterEachHooks: Array<() => void | Promise<void>>;
  tests: TestCase[];
}

export interface TestResult {
  suiteName: string;
  testName: string;
  passed: boolean;
  error?: Error;
  durationMs: number;
}

export interface SuiteResult {
  name: string;
  passed: number;
  failed: number;
  durationMs: number;
  results: TestResult[];
}

// Global state tracking current suite context
let currentSuite: TestSuite | null = null;
const registeredSuites: TestSuite[] = [];

/**
 * Resets registered suites state (useful for isolating file loads).
 */
export function resetRegistry(): void {
  registeredSuites.length = 0;
  currentSuite = null;
}

/**
 * Returns a copy of currently registered suites.
 */
export function getRegisteredSuites(): TestSuite[] {
  return [...registeredSuites];
}

// ==========================================
// 2. Suite & Test Registration Functions
// ==========================================

export function describe(name: string, fn: () => void): void {
  const suite: TestSuite = {
    name,
    beforeEachHooks: [],
    afterEachHooks: [],
    tests: [],
  };
  const prevSuite = currentSuite;
  currentSuite = suite;
  registeredSuites.push(suite);

  try {
    fn();
  } finally {
    currentSuite = prevSuite;
  }
}

export function test(name: string, fn: () => void | Promise<void>): void {
  if (!currentSuite) {
    // Fallback suite if test defined outside describe block
    describe('Default Suite', () => {
      test(name, fn);
    });
    return;
  }
  currentSuite.tests.push({ name, fn });
}

export const it = test;

export function beforeEach(fn: () => void | Promise<void>): void {
  if (!currentSuite) {
    throw new Error('beforeEach must be called inside a describe block');
  }
  currentSuite.beforeEachHooks.push(fn);
}

export function afterEach(fn: () => void | Promise<void>): void {
  if (!currentSuite) {
    throw new Error('afterEach must be called inside a describe block');
  }
  currentSuite.afterEachHooks.push(fn);
}

// ==========================================
// 3. Assertion Utilities
// ==========================================

export class AssertionError extends Error {
  constructor(message: string, public actual?: any, public expected?: any) {
    super(message);
    this.name = 'AssertionError';
  }
}

function stringify(val: any): string {
  if (val === undefined) return 'undefined';
  if (typeof val === 'function') return `[Function ${val.name || 'anonymous'}]`;
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
}

function deepEqualValues(a: any, b: any): boolean {
  if (a === b) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') {
    return false;
  }
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() === b.getTime();
  }
  if (a instanceof RegExp && b instanceof RegExp) {
    return a.toString() === b.toString();
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
    if (!deepEqualValues(a[key], b[key])) return false;
  }
  return true;
}

export const assert = {
  equal(actual: any, expected: any, message?: string): void {
    if (actual !== expected) {
      throw new AssertionError(
        message || `Expected ${stringify(actual)} to equal ${stringify(expected)}`,
        actual,
        expected
      );
    }
  },

  deepEqual(actual: any, expected: any, message?: string): void {
    if (!deepEqualValues(actual, expected)) {
      throw new AssertionError(
        message || `Expected ${stringify(actual)} to deep equal ${stringify(expected)}`,
        actual,
        expected
      );
    }
  },

  truthy(actual: any, message?: string): void {
    if (!actual) {
      throw new AssertionError(
        message || `Expected ${stringify(actual)} to be truthy`,
        actual,
        true
      );
    }
  },

  falsy(actual: any, message?: string): void {
    if (actual) {
      throw new AssertionError(
        message || `Expected ${stringify(actual)} to be falsy`,
        actual,
        false
      );
    }
  },

  throws(fn: () => void, expected?: string | RegExp | ((err: any) => boolean), message?: string): void {
    let threw = false;
    let caughtError: any = null;
    try {
      fn();
    } catch (err) {
      threw = true;
      caughtError = err;
    }

    if (!threw) {
      throw new AssertionError(message || 'Expected function to throw an error, but it executed without throwing.');
    }

    if (expected) {
      if (typeof expected === 'string') {
        const errStr = caughtError instanceof Error ? caughtError.message : String(caughtError);
        if (!errStr.includes(expected)) {
          throw new AssertionError(
            message || `Expected thrown error message to contain "${expected}", got "${errStr}"`
          );
        }
      } else if (expected instanceof RegExp) {
        const errStr = caughtError instanceof Error ? caughtError.message : String(caughtError);
        if (!expected.test(errStr)) {
          throw new AssertionError(
            message || `Expected thrown error message to match ${expected}, got "${errStr}"`
          );
        }
      } else if (typeof expected === 'function') {
        if (!expected(caughtError)) {
          throw new AssertionError(
            message || `Thrown error failed custom verification function: ${stringify(caughtError)}`
          );
        }
      }
    }
  },

  greaterThan(actual: number, threshold: number, message?: string): void {
    if (typeof actual !== 'number' || typeof threshold !== 'number' || Number.isNaN(actual)) {
      throw new AssertionError(message || `Invalid numeric inputs: actual=${actual}, threshold=${threshold}`);
    }
    if (actual <= threshold) {
      throw new AssertionError(
        message || `Expected ${actual} to be greater than ${threshold}`,
        actual,
        threshold
      );
    }
  },

  greaterThanOrEqual(actual: number, threshold: number, message?: string): void {
    if (typeof actual !== 'number' || typeof threshold !== 'number' || Number.isNaN(actual)) {
      throw new AssertionError(message || `Invalid numeric inputs: actual=${actual}, threshold=${threshold}`);
    }
    if (actual < threshold) {
      throw new AssertionError(
        message || `Expected ${actual} to be greater than or equal to ${threshold}`,
        actual,
        threshold
      );
    }
  },

  contains(haystack: string | any[], needle: any, message?: string): void {
    if (typeof haystack === 'string') {
      if (!haystack.includes(needle)) {
        throw new AssertionError(
          message || `Expected string "${haystack}" to contain "${needle}"`,
          haystack,
          needle
        );
      }
    } else if (Array.isArray(haystack)) {
      const found = haystack.some(item => deepEqualValues(item, needle));
      if (!found) {
        throw new AssertionError(
          message || `Expected array ${stringify(haystack)} to contain ${stringify(needle)}`,
          haystack,
          needle
        );
      }
    } else {
      throw new AssertionError(message || `Target is neither a string nor an array: ${stringify(haystack)}`);
    }
  },

  matches(str: string, regex: RegExp, message?: string): void {
    if (typeof str !== 'string') {
      throw new AssertionError(message || `Expected string input, got ${typeof str}`);
    }
    if (!regex.test(str)) {
      throw new AssertionError(
        message || `Expected string "${str}" to match pattern ${regex}`,
        str,
        regex
      );
    }
  }
};

/**
 * Fluent BDD expectation builder.
 */
export function expect(actual: any) {
  return {
    toEqual: (expected: any, msg?: string) => assert.equal(actual, expected, msg),
    toDeepEqual: (expected: any, msg?: string) => assert.deepEqual(actual, expected, msg),
    toBeTruthy: (msg?: string) => assert.truthy(actual, msg),
    toBeFalsy: (msg?: string) => assert.falsy(actual, msg),
    toThrow: (expected?: string | RegExp | ((err: any) => boolean), msg?: string) => {
      if (typeof actual !== 'function') {
        throw new AssertionError('expect(fn).toThrow() requires fn to be a function');
      }
      assert.throws(actual, expected, msg);
    },
    toBeGreaterThan: (threshold: number, msg?: string) => assert.greaterThan(actual, threshold, msg),
    toBeGreaterThanOrEqual: (threshold: number, msg?: string) => assert.greaterThanOrEqual(actual, threshold, msg),
    toContain: (needle: any, msg?: string) => assert.contains(actual, needle, msg),
    toMatch: (regex: RegExp, msg?: string) => assert.matches(actual, regex, msg)
  };
}

// ==========================================
// 4. Mocking Helpers (LocalStorage & Mock DOM)
// ==========================================

export class MockLocalStorage implements Storage {
  private store: Map<string, string> = new Map();

  get length(): number {
    return this.store.size;
  }

  clear(): void {
    this.store.clear();
  }

  getItem(key: string): string | null {
    return this.store.has(key) ? this.store.get(key)! : null;
  }

  setItem(key: string, value: string): void {
    this.store.set(key, String(value));
  }

  removeItem(key: string): void {
    this.store.delete(key);
  }

  key(index: number): string | null {
    const keys = Array.from(this.store.keys());
    return keys[index] !== undefined ? keys[index] : null;
  }
}

export class MockDOMElement {
  public tagName: string;
  public id: string = '';
  public className: string = '';
  public innerHTML: string = '';
  private _textContent: string = '';
  get innerText(): string { return this._textContent; }
  set innerText(val: string) { this._textContent = String(val); }
  get textContent(): string { return this._textContent; }
  set textContent(val: string) { this._textContent = String(val); }
  public value: string = '';
  public disabled: boolean = false;
  public style: any = {};
  public attributes: Map<string, string> = new Map();
  public children: MockDOMElement[] = [];
  public parentElement: MockDOMElement | null = null;
  private eventListeners: Map<string, Function[]> = new Map();

  constructor(tagName: string) {
    this.tagName = tagName.toUpperCase();
  }

  setAttribute(name: string, value: string): void {
    this.attributes.set(name.toLowerCase(), value);
    if (name.toLowerCase() === 'id') this.id = value;
    if (name.toLowerCase() === 'class') this.className = value;
  }

  getAttribute(name: string): string | null {
    return this.attributes.get(name.toLowerCase()) ?? null;
  }

  removeAttribute(name: string): void {
    this.attributes.delete(name.toLowerCase());
  }

  appendChild(child: MockDOMElement): MockDOMElement {
    child.parentElement = this;
    this.children.push(child);
    return child;
  }

  addEventListener(event: string, handler: Function): void {
    const listeners = this.eventListeners.get(event) || [];
    listeners.push(handler);
    this.eventListeners.set(event, listeners);
  }

  removeEventListener(event: string, handler: Function): void {
    const listeners = this.eventListeners.get(event) || [];
    const index = listeners.indexOf(handler);
    if (index !== -1) {
      listeners.splice(index, 1);
    }
  }

  dispatchEvent(event: string | { type: string; [key: string]: any }): boolean {
    const type = typeof event === 'string' ? event : event.type;
    const listeners = this.eventListeners.get(type) || [];
    const eventObj = typeof event === 'string' ? { type, target: this } : { target: this, ...event };
    for (const listener of listeners) {
      listener(eventObj);
    }
    return true;
  }

  click(): void {
    if (this.disabled) return;
    this.dispatchEvent('click');
  }

  querySelector(selector: string): MockDOMElement | null {
    const matches = this.querySelectorAll(selector);
    return matches.length > 0 ? matches[0] : null;
  }

  querySelectorAll(selector: string): MockDOMElement[] {
    const results: MockDOMElement[] = [];
    const matchFunc = (elem: MockDOMElement): boolean => {
      if (selector.startsWith('#')) {
        return elem.id === selector.substring(1);
      }
      if (selector.startsWith('.')) {
        return elem.className.split(' ').includes(selector.substring(1));
      }
      if (selector.includes('[')) {
        const attrMatch = selector.match(/\[([a-zA-Z0-9_-]+)(?:=|\^=|\$=|\*=)?['"]?([^'"\]]*)['"]?\]/);
        if (attrMatch) {
          const attrName = attrMatch[1];
          const attrVal = attrMatch[2];
          const actualVal = elem.getAttribute(attrName);
          return attrVal ? actualVal === attrVal : actualVal !== null;
        }
      }
      return elem.tagName === selector.toUpperCase();
    };

    const traverse = (elem: MockDOMElement) => {
      for (const child of elem.children) {
        if (matchFunc(child)) {
          results.push(child);
        }
        traverse(child);
      }
    };
    traverse(this);
    return results;
  }
}

export class MockDocument {
  public body: MockDOMElement = new MockDOMElement('BODY');
  public documentElement: MockDOMElement = new MockDOMElement('HTML');

  createElement(tagName: string): MockDOMElement {
    return new MockDOMElement(tagName);
  }

  createElementNS(_ns: string, tagName: string): MockDOMElement {
    return new MockDOMElement(tagName);
  }

  getElementById(id: string): MockDOMElement | null {
    return this.body.querySelector(`#${id}`);
  }

  querySelector(selector: string): MockDOMElement | null {
    return this.body.querySelector(selector);
  }

  querySelectorAll(selector: string): MockDOMElement[] {
    return this.body.querySelectorAll(selector);
  }
}

export class MockSpeechSynthesis {
  public speaking: boolean = false;
  public pending: boolean = false;
  public paused: boolean = false;
  public lastUtterance: any = null;
  public spokenHistory: any[] = [];

  speak(utterance: any): void {
    this.lastUtterance = utterance;
    this.spokenHistory.push(utterance);
    this.speaking = true;
    setTimeout(() => { this.speaking = false; }, 10);
  }

  cancel(): void {
    this.speaking = false;
    this.pending = false;
  }

  pause(): void { this.paused = true; }
  resume(): void { this.paused = false; }
  getVoices(): any[] {
    return [{ lang: 'tr-TR', name: 'Turkish Female Voice', default: true }];
  }
}

export class MockSpeechSynthesisUtterance {
  public text: string;
  public lang: string = 'tr-TR';
  public rate: number = 1.0;
  public pitch: number = 1.0;
  public voice: any = null;
  public onend: (() => void) | null = null;
  public onerror: ((err: any) => void) | null = null;

  constructor(text: string = '') {
    this.text = text;
  }
}

/**
 * Sets up a mock browser environment (window, document, localStorage) in Node.js.
 */
export function setupMockBrowserEnvironment(): {
  localStorage: any;
  document: any;
  window: any;
} {
  const localStorage = (typeof window !== 'undefined' && window.localStorage && typeof window.localStorage.getItem === 'function')
    ? window.localStorage
    : new MockLocalStorage();
  const speechSynthesis = new MockSpeechSynthesis();

  if (typeof window !== 'undefined' && window.document && typeof window.document.createElement === 'function') {
    if (!('speechSynthesis' in window)) {
      (window as any).speechSynthesis = speechSynthesis;
    }
    if (!('SpeechSynthesisUtterance' in window)) {
      (window as any).SpeechSynthesisUtterance = MockSpeechSynthesisUtterance;
    }
    if (!('localStorage' in window) || typeof window.localStorage?.getItem !== 'function') {
      try {
        Object.defineProperty(window, 'localStorage', { value: localStorage, writable: true });
      } catch {
        (window as any).localStorage = localStorage;
      }
    }
    return { localStorage, document: window.document, window };
  }

  const document = new MockDocument();
  const windowObj: any = {
    localStorage,
    document,
    speechSynthesis,
    SpeechSynthesisUtterance: MockSpeechSynthesisUtterance,
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => true,
    location: { href: 'http://localhost:3000/' }
  };

  (globalThis as any).localStorage = localStorage;
  (globalThis as any).sessionStorage = new MockLocalStorage();
  (globalThis as any).document = document;
  (globalThis as any).window = windowObj;
  (globalThis as any).speechSynthesis = speechSynthesis;
  (globalThis as any).SpeechSynthesisUtterance = MockSpeechSynthesisUtterance;

  return { localStorage, document, window: windowObj };
}


// ==========================================
// 5. Test Suite Execution Core
// ==========================================

/**
 * Executes a single test suite and records detailed pass/fail results.
 */
export async function runSuite(suite: TestSuite): Promise<SuiteResult> {
  const suiteStartTime = Date.now();
  let passedCount = 0;
  let failedCount = 0;
  const results: TestResult[] = [];

  for (const t of suite.tests) {
    const testStartTime = Date.now();
    let passed = false;
    let error: Error | undefined;

    try {
      // Execute beforeEach hooks
      for (const hook of suite.beforeEachHooks) {
        await hook();
      }

      // Execute actual test function
      await t.fn();
      passed = true;
      passedCount++;
    } catch (err: any) {
      passed = false;
      failedCount++;
      error = err instanceof Error ? err : new Error(String(err));
    } finally {
      // Execute afterEach hooks
      for (const hook of suite.afterEachHooks) {
        try {
          await hook();
        } catch (hookErr) {
          console.error(`Error in afterEach hook for test "${t.name}":`, hookErr);
        }
      }
    }

    const durationMs = Date.now() - testStartTime;
    results.push({
      suiteName: suite.name,
      testName: t.name,
      passed,
      error,
      durationMs
    });
  }

  return {
    name: suite.name,
    passed: passedCount,
    failed: failedCount,
    durationMs: Date.now() - suiteStartTime,
    results
  };
}

/**
 * Recursively discovers all .test.ts files in a directory.
 */
export function discoverTestFiles(dirPath: string): string[] {
  const testFiles: string[] = [];

  if (!fs.existsSync(dirPath)) {
    return testFiles;
  }

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      testFiles.push(...discoverTestFiles(fullPath));
    } else if (entry.isFile() && (entry.name.endsWith('.test.ts') || entry.name.endsWith('.spec.ts'))) {
      testFiles.push(fullPath);
    }
  }

  return testFiles.sort();
}

/**
 * Formats and prints test suite results to stdout with colors and summary.
 */
export function printExecutionReport(suiteResults: SuiteResult[], totalTimeMs: number): boolean {
  console.log('\n==================================================');
  console.log('       TURKISH LEARNING APP E2E TEST RUNNER');
  console.log('==================================================\n');

  let totalPassed = 0;
  let totalFailed = 0;

  for (const suiteRes of suiteResults) {
    console.log(`\nSuite: \x1b[1m${suiteRes.name}\x1b[0m (${suiteRes.durationMs}ms)`);
    for (const res of suiteRes.results) {
      if (res.passed) {
        console.log(`  \x1b[32m✔ PASS\x1b[0m ${res.testName} (${res.durationMs}ms)`);
        totalPassed++;
      } else {
        console.log(`  \x1b[31m✖ FAIL\x1b[0m ${res.testName} (${res.durationMs}ms)`);
        if (res.error) {
          console.log(`    \x1b[31mError: ${res.error.message}\x1b[0m`);
          if (res.error.stack) {
            const stackLines = res.error.stack.split('\n').slice(1, 4).join('\n    ');
            console.log(`    \x1b[90m${stackLines}\x1b[0m`);
          }
        }
        totalFailed++;
      }
    }
  }

  const totalTests = totalPassed + totalFailed;
  console.log('\n--------------------------------------------------');
  console.log(`Summary: ${totalPassed}/${totalTests} Passed | ${totalFailed} Failed`);
  console.log(`Total Duration: ${totalTimeMs}ms`);
  console.log('--------------------------------------------------\n');

  if (totalFailed > 0) {
    console.log('\x1b[31mTEST SUITE FAILED\x1b[0m\n');
    return false;
  } else {
    console.log('\x1b[32mALL TEST SUITES PASSED DETERMINISTICALLY\x1b[0m\n');
    return true;
  }
}

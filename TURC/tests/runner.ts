/**
 * Turkish Learning Web Application - Master Test Runner Entry Script
 * 
 * Auto-discovers and executes tests across tests/tier1/, tests/tier2/,
 * tests/tier3/, and tests/tier4/. Returns exit code 0 on pass, 1 on failure.
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import {
  discoverTestFiles,
  getRegisteredSuites,
  resetRegistry,
  runSuite,
  printExecutionReport,
  setupMockBrowserEnvironment,
  describe,
  it,
  expect,
  assert,
  MockLocalStorage,
  MockDOMElement
} from './harness';

function getTestsDir(): string {
  if (typeof __dirname !== 'undefined') {
    return __dirname;
  }
  try {
    return path.dirname(fileURLToPath(import.meta.url));
  } catch {
    return path.join(process.cwd(), 'tests');
  }
}

async function main() {
  const rootTestsDir = getTestsDir();
  const startTime = Date.now();

  // Initialize mock browser environment globally before loading test files
  setupMockBrowserEnvironment();

  // Auto-discover test files specifically in tier1, tier2, tier3, tier4 directories
  const tierDirs = ['tier1', 'tier2', 'tier3', 'tier4'].map(d => path.join(rootTestsDir, d));
  const testFiles: string[] = [];
  for (const tierDir of tierDirs) {
    if (fs.existsSync(tierDir)) {
      testFiles.push(...discoverTestFiles(tierDir));
    }
  }

  if (testFiles.length === 0) {
    console.log('No test files found in tier directories. Running Harness Self-Verification Suite...');
    
    // Register self-verification tests to validate harness functionality
    describe('Harness Self-Verification Suite', () => {
      it('verifies basic equality assertions', () => {
        expect(1 + 1).toEqual(2);
        assert.equal('turkish', 'turkish');
      });

      it('verifies deep equality assertions', () => {
        const objA = { level: 'A2', count: 10, items: ['merhaba', 'selam'] };
        const objB = { level: 'A2', count: 10, items: ['merhaba', 'selam'] };
        expect(objA).toDeepEqual(objB);
      });

      it('verifies numeric and string boundary assertions', () => {
        assert.greaterThan(5, 0);
        assert.greaterThanOrEqual(5, 5);
        assert.contains('Turkish Learning App', 'Turkish');
        assert.matches('Lesson A2-01', /^Lesson [A-Z0-9-]+$/);
      });

      it('verifies error throwing assertions', () => {
        assert.throws(() => {
          throw new Error('Invalid lesson ID');
        }, 'Invalid lesson ID');
      });

      it('verifies MockLocalStorage state behavior', () => {
        const storage = new MockLocalStorage();
        storage.setItem('user_progress', JSON.stringify({ level: 'B1', score: 100 }));
        expect(storage.length).toEqual(1);
        const data = JSON.parse(storage.getItem('user_progress')!);
        expect(data.level).toEqual('B1');
        storage.removeItem('user_progress');
        expect(storage.length).toEqual(0);
      });

      it('verifies MockDOMElement interaction behavior', () => {
        const container = new MockDOMElement('DIV');
        const button = new MockDOMElement('BUTTON');
        button.setAttribute('id', 'submit-btn');
        let clicked = false;
        button.addEventListener('click', () => {
          clicked = true;
        });
        container.appendChild(button);

        const foundBtn = container.querySelector('#submit-btn');
        expect(foundBtn).toBeTruthy();
        foundBtn?.click();
        expect(clicked).toBeTruthy();
      });
    });
  } else {
    console.log(`Discovered ${testFiles.length} test file(s) in tier directories:`);
    resetRegistry();
    for (const file of testFiles) {
      console.log(`  - ${path.relative(rootTestsDir, file)}`);
      // Import each test file dynamically to populate registered suites
      await import(file);
    }
  }

  const suites = getRegisteredSuites();
  const suiteResults = [];

  for (const suite of suites) {
    const res = await runSuite(suite);
    suiteResults.push(res);
  }

  const durationMs = Date.now() - startTime;
  const success = printExecutionReport(suiteResults, durationMs);

  process.exit(success ? 0 : 1);
}

main().catch(err => {
  console.error('Fatal error in test runner:', err);
  process.exit(1);
});

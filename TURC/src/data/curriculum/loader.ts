import fs from 'fs';

/**
 * Fast direct filesystem JSON loader for Node / Vitest test environments.
 * Prevents Vitest worker RPC timeout when loading large curriculum JSON files.
 */
export function loadCurriculumJson<T>(importMetaUrl: string, fileName: string, fallbackData?: any): T {
  try {
    if (typeof process !== 'undefined' && (process as any).versions?.node && typeof fs?.existsSync === 'function') {
      const filePath = new URL(fileName, importMetaUrl).pathname;
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(content) as T;
      }
    }
  } catch {
    // Fall back to fallbackData if present
  }
  return (fallbackData || []) as T;
}

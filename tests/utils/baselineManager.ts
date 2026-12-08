import fs from 'fs';
import path from 'path';
import { QualityViolation } from './qualityReporter';

const BASELINE_FILE_PATH = path.resolve(process.cwd(), 'tests/config/baseline.json');

export interface BaselineEntry {
  ruleId: string;
  category: string;
  page: string;
  element: string;
  observed: string;
  expected: string;
  severity: string;
  fingerprint: string;
}

export function generateFingerprint(v: QualityViolation): string {
  const normObserved = v.observed.slice(0, 80).trim().replace(/\s+/g, ' ');
  return `${v.ruleId}::${v.page}::${v.element}::${normObserved}`;
}

export class BaselineManager {
  private baselineEntries: Map<string, BaselineEntry> = new Map();
  private isUpdateMode: boolean;

  constructor() {
    this.isUpdateMode = process.env.UPDATE_BASELINE === '1' || process.env.UPDATE_BASELINE === 'true';
    this.loadBaseline();
  }

  private loadBaseline() {
    if (fs.existsSync(BASELINE_FILE_PATH)) {
      try {
        const raw = fs.readFileSync(BASELINE_FILE_PATH, 'utf-8');
        const data: BaselineEntry[] = JSON.parse(raw);
        for (const entry of data) {
          this.baselineEntries.set(entry.fingerprint, entry);
        }
      } catch (err) {
        console.warn('Failed to parse baseline.json, starting empty', err);
      }
    }
  }

  public isBaselineViolation(v: QualityViolation): boolean {
    const fp = generateFingerprint(v);
    return this.baselineEntries.has(fp);
  }

  public saveBaseline(allViolations: QualityViolation[]) {
    const entries: BaselineEntry[] = allViolations.map((v) => ({
      ...v,
      fingerprint: generateFingerprint(v)
    }));

    fs.writeFileSync(BASELINE_FILE_PATH, JSON.stringify(entries, null, 2), 'utf-8');
    console.log(`\n[BaselineManager] Saved ${entries.length} baseline violations to ${BASELINE_FILE_PATH}\n`);
  }

  public getBaselineCount(): number {
    return this.baselineEntries.size;
  }
}

export const globalBaselineManager = new BaselineManager();

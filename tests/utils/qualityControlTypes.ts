import fs from 'fs';
import path from 'path';

// Re-export canonical pure types from src/data/qualityControlTypes
export type {
  QualityCheckOptions,
  QualitySeverity,
  ScanResultViolation,
  CategoryScore,
  ScanRecord,
  ExecutionCategoryState,
  ExecutionProgress
} from '../../src/data/qualityControlTypes';

import type { ScanRecord } from '../../src/data/qualityControlTypes';

const HISTORY_FILE_PATH = path.resolve(process.cwd(), 'tests/config/scanHistory.json');

export function loadScanHistory(): ScanRecord[] {
  if (!fs.existsSync(HISTORY_FILE_PATH)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(HISTORY_FILE_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to load scan history:', err);
    return [];
  }
}

export function saveScanRecord(record: ScanRecord): void {
  const history = loadScanHistory();
  const filtered = history.filter(h => h.id !== record.id);
  filtered.unshift(record);
  const trimmed = filtered.slice(0, 50);
  try {
    const dir = path.dirname(HISTORY_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(HISTORY_FILE_PATH, JSON.stringify(trimmed, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save scan record:', err);
  }
}

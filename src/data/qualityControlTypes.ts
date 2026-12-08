/**
 * Quality Control & Governance Shared Types
 * Single Canonical Source of Truth for QC Types across the application & test runners.
 */

export interface QualityCheckOptions {
  routePath?: string;
  categories?: string[]; // e.g. ['typography', 'content', 'responsive', 'accessibility', 'seo', 'buttons', 'routes', 'runtime']
  isFullScan?: boolean;
}

export type QualitySeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'REVIEW';

export interface ScanResultViolation {
  id: string;
  ruleId: string;
  severity: QualitySeverity;
  category: string;
  element: string;
  observed: string;
  expected: string;
  page: string;
  status: 'OPEN' | 'RESOLVED';
  snippet?: string;
  requiresHumanReview?: boolean;
  governanceType?: 'AUTOMATED_ERROR' | 'AUTOMATED_WARNING' | 'HUMAN_REVIEW_REQUIRED';
}

export interface CategoryScore {
  category: string;
  name: string;
  score: number;
  totalChecks: number;
  passedChecks: number;
  failedChecks: number;
}

export interface ScanRecord {
  id: string;
  timestamp: string;
  durationMs: number;
  scanType: 'PAGE' | 'FULL_WEBSITE';
  targetRoute: string;
  overallScore: number;
  qaReadiness: 'READY' | 'NOT_READY';
  categories: CategoryScore[];
  violations: ScanResultViolation[];
  totalTests: number;
  passedTests: number;
  failedTests: number;
}

export interface ExecutionCategoryState {
  id: string;
  name: string;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  total: number;
  passed: number;
  failed: number;
}

export interface ExecutionProgress {
  status: 'IDLE' | 'PREPARING' | 'RUNNING' | 'COMPLETED' | 'ERROR';
  targetRoute: string;
  targetName?: string;
  isFullScan: boolean;
  startedAt: number;
  completedAt?: number;
  lastUpdatedAt: number;
  totalChecks: number;
  completedChecks: number;
  passedChecks: number;
  failedChecks: number;
  runningChecks: number;
  pendingChecks: number;
  currentCategory: string;
  currentCategoryName: string;
  currentTestTitle: string;
  percent: number;
  errorMessage?: string;
  categoryProgress: Record<string, ExecutionCategoryState>;
  log: string[];
}

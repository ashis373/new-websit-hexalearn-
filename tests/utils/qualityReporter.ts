export interface QualityViolation {
  ruleId: string;
  category: 'TYPOGRAPHY' | 'SENTENCE_CASE' | 'CONTENT' | 'RESPONSIVE' | 'BUTTONS' | 'DESIGN_TOKENS' | 'ACCESSIBILITY' | 'SEO' | 'ROUTES' | 'RUNTIME';
  page: string;
  element: string;
  observed: string;
  expected: string;
  severity: 'P0' | 'P1' | 'P2' | 'P3';
}

export class QualityReporter {
  private violations: QualityViolation[] = [];

  addViolation(v: QualityViolation) {
    this.violations.push(v);
  }

  getViolations(): QualityViolation[] {
    return this.violations;
  }

  formatViolation(v: QualityViolation): string {
    return [
      `\n[${v.severity}] Rule: ${v.ruleId} (${v.category})`,
      `  Page:     ${v.page}`,
      `  Element:  ${v.element}`,
      `  Observed: ${v.observed}`,
      `  Expected: ${v.expected}`
    ].join('\n');
  }

  printSummary(): string {
    if (this.violations.length === 0) {
      return 'All Quality Gate Checks PASSED with 0 violations.';
    }

    const grouped: Record<string, QualityViolation[]> = {};
    for (const v of this.violations) {
      grouped[v.category] = grouped[v.category] || [];
      grouped[v.category].push(v);
    }

    const lines: string[] = [
      `\n======================================================`,
      `  HEXALEARN QUALITY GATE REPORT: ${this.violations.length} VIOLATION(S) FOUND`,
      `======================================================`
    ];

    for (const [cat, list] of Object.entries(grouped)) {
      lines.push(`\n--- ${cat} (${list.length} issues) ---`);
      for (const item of list.slice(0, 10)) {
        lines.push(this.formatViolation(item));
      }
      if (list.length > 10) {
        lines.push(`  ... and ${list.length - 10} more in ${cat}`);
      }
    }

    lines.push(`\n======================================================\n`);
    return lines.join('\n');
  }
}

export const globalQualityReporter = new QualityReporter();

import { Plugin } from 'vite';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { ALL_WEBSITE_ROUTES } from '../config/pageRegistry';
import { WEBSITE_QUALITY_RULES } from '../config/websiteQualityRules';
import { 
  ScanRecord, 
  ScanResultViolation, 
  CategoryScore, 
  ExecutionProgress,
  ExecutionCategoryState,
  loadScanHistory, 
  saveScanRecord 
} from './qualityControlTypes';

const SPEC_FILE_MAP: Record<string, string> = {
  typography: 'tests/specs/01_typography.spec.ts',
  sentence_case: 'tests/specs/02_sentence_case.spec.ts',
  content: 'tests/specs/03_content_rules.spec.ts',
  responsive: 'tests/specs/04_responsive.spec.ts',
  buttons: 'tests/specs/05_buttons_cta.spec.ts',
  design_tokens: 'tests/specs/06_design_tokens.spec.ts',
  accessibility: 'tests/specs/07_accessibility.spec.ts',
  seo: 'tests/specs/08_seo.spec.ts',
  routes: 'tests/specs/09_routes_links.spec.ts',
  runtime: 'tests/specs/10_console_runtime.spec.ts'
};

const CATEGORY_NAMES: Record<string, string> = {
  typography: 'Typography & Hierarchy',
  sentence_case: 'Sentence Case Standard',
  content: 'Content Discipline & Em Dash Rule',
  responsive: 'Responsive Layouts & Viewports',
  buttons: 'Buttons & CTA Integrity',
  design_tokens: 'Design Tokens & Brand Colors',
  accessibility: 'Accessibility & WCAG 2.1 AA',
  seo: 'SEO & Metadata',
  routes: 'Routes & Navigation',
  runtime: 'Runtime & Console Errors'
};

let activeScanProcess: any = null;
let currentProgress: ExecutionProgress = {
  status: 'IDLE',
  targetRoute: '',
  targetName: '',
  isFullScan: false,
  startedAt: 0,
  lastUpdatedAt: 0,
  totalChecks: 0,
  completedChecks: 0,
  passedChecks: 0,
  failedChecks: 0,
  runningChecks: 0,
  pendingChecks: 0,
  currentCategory: '',
  currentCategoryName: '',
  currentTestTitle: '',
  percent: 0,
  categoryProgress: {},
  log: []
};

export function qualityControlVitePlugin(): Plugin {
  return {
    name: 'hexalearn-quality-control-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlObj = new URL(req.url || '', 'http://127.0.0.1');
        const pathname = urlObj.pathname;

        if (pathname.startsWith('/api/quality/')) {
          if (pathname === '/api/quality/routes' && req.method === 'GET') {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(ALL_WEBSITE_ROUTES));
            return;
          }

          if (pathname === '/api/quality/rules' && req.method === 'GET') {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(WEBSITE_QUALITY_RULES));
            return;
          }

          if (pathname === '/api/quality/history' && req.method === 'GET') {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(loadScanHistory()));
            return;
          }

          if (pathname === '/api/quality/status' && req.method === 'GET') {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(currentProgress));
            return;
          }

          if (pathname === '/api/quality/scan' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk; });
            req.on('end', async () => {
              try {
                const payload = JSON.parse(body || '{}');
                const { routePath = '/', categories = Object.keys(SPEC_FILE_MAP), isFullScan = false } = payload;

                if (currentProgress.status === 'RUNNING' || currentProgress.status === 'PREPARING') {
                  res.statusCode = 409;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ error: 'A scan is already in progress' }));
                  return;
                }

                // Determine target spec files
                const specFiles: string[] = [];
                const activeCategories: string[] = [];
                for (const cat of categories) {
                  if (SPEC_FILE_MAP[cat]) {
                    specFiles.push(SPEC_FILE_MAP[cat]);
                    activeCategories.push(cat);
                  }
                }

                if (specFiles.length === 0) {
                  for (const [cat, file] of Object.entries(SPEC_FILE_MAP)) {
                    specFiles.push(file);
                    activeCategories.push(cat);
                  }
                }

                const targetRouteObj = ALL_WEBSITE_ROUTES.find(r => r.path === routePath);
                const targetName = isFullScan ? 'All Canonical Routes (62 Pages)' : (targetRouteObj?.name || routePath);

                // Initialize category progress states
                const categoryProgress: Record<string, ExecutionCategoryState> = {};
                let initialTotalChecks = 0;

                for (const cat of activeCategories) {
                  // In single page mode:
                  // responsive runs across 9 viewports for sample routes or target route
                  // accessibility runs across axe tests (usually 1 per target)
                  // other specs run 1 per target route
                  let estimatedChecksForCat = 1;
                  if (isFullScan) {
                    estimatedChecksForCat = cat === 'responsive' ? (9 * 6) : (cat === 'accessibility' ? 12 : ALL_WEBSITE_ROUTES.length);
                  } else {
                    estimatedChecksForCat = cat === 'responsive' ? 9 : 1;
                  }
                  
                  initialTotalChecks += estimatedChecksForCat;
                  categoryProgress[cat] = {
                    id: cat,
                    name: CATEGORY_NAMES[cat] || cat,
                    status: 'PENDING',
                    total: estimatedChecksForCat,
                    passed: 0,
                    failed: 0
                  };
                }

                const now = Date.now();
                currentProgress = {
                  status: 'PREPARING',
                  targetRoute: isFullScan ? 'All Canonical Routes' : routePath,
                  targetName,
                  isFullScan,
                  startedAt: now,
                  lastUpdatedAt: now,
                  totalChecks: initialTotalChecks,
                  completedChecks: 0,
                  passedChecks: 0,
                  failedChecks: 0,
                  runningChecks: 0,
                  pendingChecks: initialTotalChecks,
                  currentCategory: activeCategories[0] || '',
                  currentCategoryName: CATEGORY_NAMES[activeCategories[0]] || '',
                  currentTestTitle: 'Preparing quality check runner...',
                  percent: 0,
                  categoryProgress,
                  log: [`Preparing scan for ${isFullScan ? 'full website' : routePath}...`]
                };

                // Respond immediately to UI that runner has accepted request
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ message: 'Scan started', target: routePath, categories: activeCategories }));

                // Build CLI command arguments with both json reporter and line/list output for streaming
                const args = ['playwright', 'test', ...specFiles, '--reporter=list,json'];
                if (!isFullScan && routePath) {
                  const escapedRoute = routePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                  args.push('-g', escapedRoute);
                }

                const startTime = Date.now();
                const isWindows = process.platform === 'win32';
                const cmd = isWindows ? 'npx.cmd' : 'npx';

                let rawStdout = '';
                let rawStderr = '';

                currentProgress.status = 'RUNNING';
                currentProgress.lastUpdatedAt = Date.now();
                currentProgress.runningChecks = 1;
                currentProgress.pendingChecks = Math.max(0, currentProgress.totalChecks - currentProgress.completedChecks - currentProgress.runningChecks);

                const proc = spawn(cmd, args, {
                  cwd: process.cwd(),
                  env: { ...process.env, CI: '1' },
                  shell: isWindows
                });
                activeScanProcess = proc;

                const processLine = (line: string) => {
                  const cleanLine = line.replace(/\u001b\[[0-9;]*m/g, '').trim();
                  if (!cleanLine) return;

                  currentProgress.lastUpdatedAt = Date.now();

                  // Check if line indicates running count (e.g., "Running 10 tests using 4 workers")
                  const runningMatch = cleanLine.match(/Running\s+(\d+)\s+tests?/i);
                  if (runningMatch) {
                    const discoveredTests = parseInt(runningMatch[1], 10);
                    if (discoveredTests > 0) {
                      currentProgress.totalChecks = discoveredTests;
                      currentProgress.pendingChecks = Math.max(0, discoveredTests - currentProgress.completedChecks);
                    }
                  }

                  // Match Playwright list reporter output line
                  // e.g. "ok  1 [chromium] › tests\specs\04_responsive.spec.ts:21:9 › 04. Responsive ... › Check overflow at 1440px on / (4.4s)"
                  // or "1) [chromium] › tests\specs\03_content_rules.spec.ts:10:9 › ... FAILED"
                  // or "  x  1 [chromium] › tests\specs\03_content_rules.spec.ts ..."
                  const isPassed = /^(?:✓|ok\s+\d+|PASS)/i.test(cleanLine);
                  const isFailed = /^(?:✕|x\s+\d+|\d+\)\s+\[|FAIL)/i.test(cleanLine) || cleanLine.includes('Error:') || cleanLine.includes('FAILED');
                  
                  // Extract spec file from line
                  let matchedCat: string | null = null;
                  for (const [cat, specPath] of Object.entries(SPEC_FILE_MAP)) {
                    const baseName = path.basename(specPath, '.ts');
                    if (cleanLine.includes(baseName) || cleanLine.includes(cat)) {
                      matchedCat = cat;
                      break;
                    }
                  }

                  if (matchedCat) {
                    currentProgress.currentCategory = matchedCat;
                    currentProgress.currentCategoryName = CATEGORY_NAMES[matchedCat] || matchedCat;
                    if (currentProgress.categoryProgress[matchedCat]) {
                      if (currentProgress.categoryProgress[matchedCat].status === 'PENDING') {
                        currentProgress.categoryProgress[matchedCat].status = 'RUNNING';
                      }
                    }
                  }

                  // Extract test title snippet
                  const testTitleMatch = cleanLine.match(/›\s+([^›\(\n\r]+)(?:\s*\([0-9.]+m?s\))?$/);
                  if (testTitleMatch) {
                    currentProgress.currentTestTitle = testTitleMatch[1].trim();
                  } else if (cleanLine.length > 5 && !cleanLine.startsWith('{') && !cleanLine.startsWith('"')) {
                    currentProgress.currentTestTitle = cleanLine.slice(0, 100);
                  }

                  if (isPassed || isFailed) {
                    currentProgress.completedChecks++;
                    if (isPassed) {
                      currentProgress.passedChecks++;
                      if (matchedCat && currentProgress.categoryProgress[matchedCat]) {
                        currentProgress.categoryProgress[matchedCat].passed++;
                      }
                    } else if (isFailed) {
                      currentProgress.failedChecks++;
                      if (matchedCat && currentProgress.categoryProgress[matchedCat]) {
                        currentProgress.categoryProgress[matchedCat].failed++;
                        currentProgress.categoryProgress[matchedCat].status = 'FAILED';
                      }
                    }

                    // Check if category is completed
                    if (matchedCat && currentProgress.categoryProgress[matchedCat]) {
                      const catState = currentProgress.categoryProgress[matchedCat];
                      if (catState.passed + catState.failed >= catState.total) {
                        catState.status = catState.failed > 0 ? 'FAILED' : 'COMPLETED';
                      }
                    }

                    if (currentProgress.totalChecks < currentProgress.completedChecks) {
                      currentProgress.totalChecks = currentProgress.completedChecks;
                    }

                    currentProgress.runningChecks = currentProgress.completedChecks >= currentProgress.totalChecks ? 0 : 1;
                    currentProgress.pendingChecks = Math.max(0, currentProgress.totalChecks - currentProgress.completedChecks - currentProgress.runningChecks);
                    currentProgress.percent = currentProgress.totalChecks > 0 
                      ? Math.min(99, Math.round((currentProgress.completedChecks / currentProgress.totalChecks) * 100))
                      : 5;
                  }

                  // Append to recent log buffer (limit to 30 lines)
                  if (!cleanLine.startsWith('{') && !cleanLine.startsWith('"') && cleanLine.length > 3) {
                    currentProgress.log.push(cleanLine.slice(0, 150));
                    if (currentProgress.log.length > 30) {
                      currentProgress.log.shift();
                    }
                  }
                };

                proc.stdout?.on('data', data => {
                  const text = data.toString();
                  rawStdout += text;
                  const lines = text.split(/\r?\n/);
                  for (const line of lines) {
                    processLine(line);
                  }
                });

                proc.stderr?.on('data', data => {
                  const text = data.toString();
                  rawStderr += text;
                  const lines = text.split(/\r?\n/);
                  for (const line of lines) {
                    processLine(line);
                  }
                });

                proc.on('error', err => {
                  activeScanProcess = null;
                  currentProgress.status = 'ERROR';
                  currentProgress.errorMessage = `Process execution error: ${err.message}`;
                  currentProgress.lastUpdatedAt = Date.now();
                  currentProgress.log.push(`Process execution error: ${err.message}`);
                });

                proc.on('close', code => {
                  const durationMs = Date.now() - startTime;
                  activeScanProcess = null;

                  try {
                    let parsedJson: any = null;
                    const jsonStartIndex = rawStdout.indexOf('{');
                    const jsonEndIndex = rawStdout.lastIndexOf('}');
                    
                    if (jsonStartIndex !== -1 && jsonEndIndex !== -1) {
                      const cleanJson = rawStdout.substring(jsonStartIndex, jsonEndIndex + 1);
                      parsedJson = JSON.parse(cleanJson);
                    }

                    const scanRecord = buildScanRecord(
                      routePath,
                      isFullScan,
                      activeCategories,
                      durationMs,
                      parsedJson,
                      rawStderr
                    );

                    saveScanRecord(scanRecord);

                    // Mark all active categories as complete or failed based on final score
                    for (const cat of activeCategories) {
                      const catScore = scanRecord.categories.find(c => c.category === cat);
                      if (catScore) {
                        currentProgress.categoryProgress[cat] = {
                          id: cat,
                          name: CATEGORY_NAMES[cat] || cat,
                          status: catScore.failedChecks > 0 ? 'FAILED' : 'COMPLETED',
                          total: catScore.totalChecks,
                          passed: catScore.passedChecks,
                          failed: catScore.failedChecks
                        };
                      }
                    }

                    currentProgress.status = 'COMPLETED';
                    currentProgress.completedAt = Date.now();
                    currentProgress.lastUpdatedAt = Date.now();
                    currentProgress.completedChecks = scanRecord.totalTests;
                    currentProgress.totalChecks = scanRecord.totalTests;
                    currentProgress.passedChecks = scanRecord.passedTests;
                    currentProgress.failedChecks = scanRecord.failedTests;
                    currentProgress.runningChecks = 0;
                    currentProgress.pendingChecks = 0;
                    currentProgress.percent = 100;
                    currentProgress.currentTestTitle = 'Quality gate execution complete';
                    currentProgress.log.push(`Scan finished in ${(durationMs / 1000).toFixed(1)}s with score ${scanRecord.overallScore}% (${scanRecord.qaReadiness})`);
                  } catch (parseErr: any) {
                    console.error('Error parsing Playwright result:', parseErr);
                    currentProgress.status = 'ERROR';
                    currentProgress.errorMessage = `Error parsing scan results: ${parseErr.message}`;
                    currentProgress.lastUpdatedAt = Date.now();
                    currentProgress.log.push(`Error parsing results: ${parseErr.message}`);
                  }
                });

              } catch (err: any) {
                if (!res.headersSent) {
                  res.statusCode = 500;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ error: err.message }));
                }
              }
            });
            return;
          }
        }

        next();
      });
    }
  };
}

function buildScanRecord(
  targetRoute: string,
  isFullScan: boolean,
  requestedCategories: string[],
  durationMs: number,
  parsedJson: any,
  rawError: string
): ScanRecord {
  const violations: ScanResultViolation[] = [];
  let totalTests = 0;
  let passedTests = 0;
  let failedTests = 0;

  const categoryCheckStats: Record<string, { total: number; passed: number; failed: number }> = {};
  for (const cat of requestedCategories) {
    categoryCheckStats[cat] = { total: 0, passed: 0, failed: 0 };
  }

  if (parsedJson && parsedJson.suites) {
    function traverseSuites(suite: any) {
      if (suite.specs) {
        for (const spec of suite.specs) {
          totalTests++;
          const isOk = spec.ok;
          
          // Match category from spec file name
          let catKey = 'content';
          for (const [key, filePath] of Object.entries(SPEC_FILE_MAP)) {
            if (spec.file && spec.file.includes(path.basename(filePath))) {
              catKey = key;
              break;
            }
          }

          if (!categoryCheckStats[catKey]) {
            categoryCheckStats[catKey] = { total: 0, passed: 0, failed: 0 };
          }
          categoryCheckStats[catKey].total++;

          if (isOk) {
            passedTests++;
            categoryCheckStats[catKey].passed++;
          } else {
            failedTests++;
            categoryCheckStats[catKey].failed++;

            // Extract failure message from results
            for (const testItem of spec.tests || []) {
              for (const result of testItem.results || []) {
                if (result.status === 'failed' || result.status === 'timedOut') {
                  const errorMsg = result.error?.message || 'Check failed';
                  const parsedViolation = parseViolationFromError(errorMsg, targetRoute, catKey);
                  violations.push(parsedViolation);
                }
              }
            }
          }
        }
      }
      if (suite.suites) {
        for (const child of suite.suites) {
          traverseSuites(child);
        }
      }
    }

    for (const rootSuite of parsedJson.suites) {
      traverseSuites(rootSuite);
    }
  }

  // Calculate category scores
  const categories: CategoryScore[] = Object.keys(categoryCheckStats).map(key => {
    const stat = categoryCheckStats[key];
    const score = stat.total > 0 ? Math.round((stat.passed / stat.total) * 100) : 100;
    return {
      category: key,
      name: CATEGORY_NAMES[key] || key,
      score,
      totalChecks: stat.total,
      passedChecks: stat.passed,
      failedChecks: stat.failed
    };
  });

  const overallScore = totalTests > 0 ? Math.round((passedTests / totalTests) * 100) : 100;
  
  // QA Readiness: Block if critical or high severity violations exist
  const hasCriticalOrHigh = violations.some(v => v.severity === 'CRITICAL' || v.severity === 'HIGH');
  const qaReadiness = (hasCriticalOrHigh || overallScore < 90) ? 'NOT_READY' : 'READY';

  return {
    id: `scan_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    timestamp: new Date().toISOString(),
    durationMs,
    scanType: isFullScan ? 'FULL_WEBSITE' : 'PAGE',
    targetRoute,
    overallScore,
    qaReadiness,
    categories,
    violations,
    totalTests,
    passedTests,
    failedTests
  };
}

function parseViolationFromError(errorMsg: string, fallbackRoute: string, category: string): ScanResultViolation {
  // Strip ANSI color / style escape sequences e.g. \u001b[31m, \u001b[0m
  const cleanError = errorMsg.replace(/\u001b\[[0-9;]*m/g, '');

  // Check for formatted quality reporter output
  // [P1] Rule: CONTENT-DASH-001 (CONTENT) \n Page: ... \n Element: ... \n Observed: ... \n Expected: ...
  const ruleMatch = cleanError.match(/\[(P0|P1|P2|P3)\]\s+Rule:\s+([A-Z0-9\-_]+)/);
  const pageMatch = cleanError.match(/Page:\s+([^\r\n]+)/);
  const elementMatch = cleanError.match(/Element:\s+([^\r\n]+)/);
  const observedMatch = cleanError.match(/Observed:\s+([^\r\n]+)/);
  const expectedMatch = cleanError.match(/Expected:\s+([^\r\n]+)/);

  let severity: QualitySeverity = 'MEDIUM';
  let governanceType: 'AUTOMATED_ERROR' | 'AUTOMATED_WARNING' | 'HUMAN_REVIEW_REQUIRED' = 'AUTOMATED_WARNING';
  let requiresHumanReview = false;

  if (ruleMatch) {
    if (ruleMatch[1] === 'P0') {
      severity = 'CRITICAL';
      governanceType = 'AUTOMATED_ERROR';
    } else if (ruleMatch[1] === 'P1') {
      severity = 'HIGH';
      governanceType = 'AUTOMATED_ERROR';
    } else if (ruleMatch[1] === 'P2') {
      severity = 'MEDIUM';
      governanceType = 'AUTOMATED_WARNING';
    } else {
      severity = 'REVIEW';
      governanceType = 'HUMAN_REVIEW_REQUIRED';
      requiresHumanReview = true;
    }
  } else if (cleanError.includes('CONTENT-DASH-001') || cleanError.includes('em dash') || cleanError.includes('TYPO-H1-001')) {
    severity = 'HIGH';
    governanceType = 'AUTOMATED_ERROR';
  } else if (cleanError.includes('CLAIM-') || cleanError.includes('FACT-DRIFT')) {
    severity = 'REVIEW';
    governanceType = 'HUMAN_REVIEW_REQUIRED';
    requiresHumanReview = true;
  }

  let ruleId = ruleMatch ? ruleMatch[2].trim() : 'RULE-GENERIC-001';
  if (!ruleMatch) {
    if (cleanError.includes('CONTENT-DASH-001') || cleanError.includes('em dash')) ruleId = 'CONTENT-DASH-001';
    else if (cleanError.includes('CONTENT-PUNCTUATION-001') || cleanError.includes('Oxford comma')) ruleId = 'CONTENT-PUNCTUATION-001';
    else if (cleanError.includes('TYPO-H1-001')) ruleId = 'TYPO-H1-001';
    else if (cleanError.includes('TYPO-H1-002')) ruleId = 'TYPO-H1-002';
    else if (cleanError.includes('TYPO-FONT-001')) ruleId = 'TYPO-FONT-001';
    else if (cleanError.includes('CASE-TITLE-001')) ruleId = 'CASE-TITLE-001';
    else if (cleanError.includes('RESP-OVERFLOW-001')) ruleId = 'RESP-OVERFLOW-001';
  }

  const page = pageMatch ? pageMatch[1].trim() : fallbackRoute;
  const element = elementMatch ? elementMatch[1].trim() : 'DOM Element';
  const observed = observedMatch ? observedMatch[1].trim() : cleanError.slice(0, 120).trim();
  const expected = expectedMatch ? expectedMatch[1].trim() : 'Compliance with HexaLearn design & quality rules';

  return {
    id: `viol_${Math.random().toString(36).substring(2, 9)}`,
    ruleId,
    severity,
    category: CATEGORY_NAMES[category] || category,
    element,
    observed,
    expected,
    page,
    status: 'OPEN',
    snippet: observed,
    requiresHumanReview,
    governanceType
  };
}

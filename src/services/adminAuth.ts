/**
 * HexaLearn Enterprise Control Center - Authentication & Session Service
 * Governed by ISO/IEC 27001:2022 Security Policies
 * 
 * Strict Server-Side Authentication Architecture:
 * - Credentials verified exclusively on backend (backend/api/auth.php)
 * - Zero hardcoded passwords or credentials in client bundles
 * - Session token cryptographically signed and validated via server HMAC-SHA256
 */
import { getApiCandidateUrls } from './urlHelper';
import { AdminRole } from '../data/identityAccess';

export interface AuthenticatedUser {
  username: string;
  email: string;
  displayName: string;
  role: AdminRole;
  token: string;
  loginTimestamp: number;
  sessionExpiresAt: number;
}

const SESSION_STORAGE_KEY = 'hexalearn_control_center_auth';

/**
 * Authenticates administrator credentials securely against the server-side authentication API.
 */
export const loginAdmin = async (
  usernameOrEmail: string,
  providedPassword: string
): Promise<{ success: boolean; error?: string }> => {
  if (!usernameOrEmail || !providedPassword) {
    return {
      success: false,
      error: 'Please enter both administrative username/email and password.'
    };
  }

  const candidateUrls = getApiCandidateUrls('/backend/api/auth.php');
  let lastError = 'Access Denied: Authentication service unavailable.';

  for (const url of candidateUrls) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          action: 'login',
          usernameOrEmail: usernameOrEmail.trim(),
          password: providedPassword
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success && data.user) {
        const user: AuthenticatedUser = data.user;
        try {
          sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
          localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
        } catch (err) {
          console.error('Failed to persist admin session:', err);
        }
        return { success: true };
      } else {
        lastError = data.error || 'Access Denied: Invalid credentials. Unauthorized access attempts are monitored under ISO/IEC 27001:2022 security policies.';
        if (response.status === 401 || response.status === 400) {
          return { success: false, error: lastError };
        }
      }
    } catch {
      // Continue to next candidate URL
    }
  }

  return { success: false, error: lastError };
};

/**
 * Verifies if current session is active and valid locally
 */
export const isAuthenticatedAdmin = (): boolean => {
  if (typeof window === 'undefined') return false;

  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY) || localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return false;

    const session: AuthenticatedUser = JSON.parse(raw);
    if (!session || !session.sessionExpiresAt) return false;

    // Check expiration locally
    if (Date.now() > session.sessionExpiresAt) {
      logoutAdmin();
      return false;
    }

    const allowedRoles: string[] = [
      'SUPER_ADMIN',
      'EXECUTIVE_ADMIN',
      'CONTENT_MANAGER',
      'BRAND_MANAGER',
      'SEO_MANAGER',
      'SEO_TEAM',
      'QA_RELEASE_MANAGER',
      'DEVELOPER',
      'AUDITOR_VIEWER'
    ];
    return allowedRoles.includes(session.role) && !!session.token;
  } catch {
    logoutAdmin();
    return false;
  }
};

/**
 * Retrieves the current authenticated admin user profile
 */
export const getAuthenticatedAdminUser = (): AuthenticatedUser | null => {
  if (!isAuthenticatedAdmin()) return null;

  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY) || localStorage.getItem(SESSION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

/**
 * Clears active session and revokes access token
 */
export const logoutAdmin = (): void => {
  if (typeof window === 'undefined') return;

  try {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    localStorage.removeItem(SESSION_STORAGE_KEY);

    // Revoke server session asynchronously
    const candidateUrls = getApiCandidateUrls('/backend/api/auth.php?action=logout');
    for (const url of candidateUrls) {
      fetch(url, { method: 'POST' }).catch(() => {});
      break;
    }
  } catch (err) {
    console.error('Failed to clear admin session:', err);
  }
};

export type AdminRole = 
  | 'SUPER_ADMIN' 
  | 'EXECUTIVE_ADMIN' 
  | 'CONTENT_MANAGER' 
  | 'BRAND_MANAGER' 
  | 'SEO_MANAGER' 
  | 'SEO_TEAM'
  | 'QA_RELEASE_MANAGER' 
  | 'DEVELOPER' 
  | 'AUDITOR_VIEWER';

export type UserStatus = 'ACTIVE' | 'INVITED' | 'SUSPENDED' | 'LOCKED' | 'DEACTIVATED';
export type MfaStatus = 'MFA_ENABLED' | 'MFA_REQUIRED' | 'MFA_PENDING' | 'MFA_DISABLED';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: UserStatus;
  mfaStatus: MfaStatus;
  lastLogin: string;
  createdAt: string;
  activeSessionsCount: number;
}

export interface SecurityEvent {
  id: string;
  timestamp: string;
  eventType: 'LOGIN_SUCCESS' | 'MFA_VERIFIED' | 'ROLE_CHANGED' | 'CONTENT_PUBLISHED' | 'RELEASE_DEPLOYED' | 'ROLLBACK_EXECUTED';
  actorName: string;
  actorRole: AdminRole;
  targetEntity: string;
  ipAddress: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'SUCCESS' | 'BLOCKED' | 'ALERT';
}

export const INITIAL_ADMIN_USERS: AdminUser[] = [
  {
    id: 'usr-01',
    name: 'Admin Lead',
    email: 'admin.lead@hexalearn.com',
    role: 'SUPER_ADMIN',
    status: 'ACTIVE',
    mfaStatus: 'MFA_ENABLED',
    lastLogin: '2026-08-21 15:15',
    createdAt: '2025-01-10',
    activeSessionsCount: 1
  },
  {
    id: 'usr-02',
    name: 'Executive Director',
    email: 'exec.dir@hexalearn.com',
    role: 'EXECUTIVE_ADMIN',
    status: 'ACTIVE',
    mfaStatus: 'MFA_ENABLED',
    lastLogin: '2026-08-21 12:40',
    createdAt: '2025-02-15',
    activeSessionsCount: 1
  },
  {
    id: 'usr-03',
    name: 'Content Operations Lead',
    email: 'content.ops@hexalearn.com',
    role: 'CONTENT_MANAGER',
    status: 'ACTIVE',
    mfaStatus: 'MFA_ENABLED',
    lastLogin: '2026-08-21 14:10',
    createdAt: '2025-04-20',
    activeSessionsCount: 2
  },
  {
    id: 'usr-04',
    name: 'QA & Release Engineer',
    email: 'release.qa@hexalearn.com',
    role: 'QA_RELEASE_MANAGER',
    status: 'ACTIVE',
    mfaStatus: 'MFA_ENABLED',
    lastLogin: '2026-08-21 15:02',
    createdAt: '2025-05-12',
    activeSessionsCount: 1
  }
];

export const INITIAL_SECURITY_EVENTS: SecurityEvent[] = [
  {
    id: 'sec-01',
    timestamp: '2026-08-21 15:15:20',
    eventType: 'LOGIN_SUCCESS',
    actorName: 'Admin Lead',
    actorRole: 'SUPER_ADMIN',
    targetEntity: 'Admin Control Center Session',
    ipAddress: '127.0.0.1 (Localhost/Intranet)',
    riskLevel: 'LOW',
    status: 'SUCCESS'
  },
  {
    id: 'sec-02',
    timestamp: '2026-08-21 15:10:35',
    eventType: 'RELEASE_DEPLOYED',
    actorName: 'Content Operations Lead',
    actorRole: 'CONTENT_MANAGER',
    targetEntity: 'Production Release Tag v3.10.0-prod',
    ipAddress: '127.0.0.1',
    riskLevel: 'HIGH',
    status: 'SUCCESS'
  },
  {
    id: 'sec-03',
    timestamp: '2026-08-21 14:52:00',
    eventType: 'CONTENT_PUBLISHED',
    actorName: 'Executive Director',
    actorRole: 'EXECUTIVE_ADMIN',
    targetEntity: 'Governed Fact: CLIENT_COUNT (v4)',
    ipAddress: '127.0.0.1',
    riskLevel: 'HIGH',
    status: 'SUCCESS'
  }
];

export const PERMISSION_MATRIX = [
  { module: 'Executive Command Center', viewer: 'View', content: 'View', qa: 'View', exec: 'Full', super: 'Full' },
  { module: 'Content Operations & Registry', viewer: 'View', content: 'Edit & Draft', qa: 'View', exec: 'Approve & Publish', super: 'Full' },
  { module: 'Asset & Document Library', viewer: 'View', content: 'Manage', qa: 'View', exec: 'Approve', super: 'Full' },
  { module: 'Release Validation & Deploy', viewer: 'No Access', content: 'No Access', qa: 'Validate & Gate', exec: 'Approve', super: 'Full' },
  { module: 'User Identity & RBAC', viewer: 'No Access', content: 'No Access', qa: 'No Access', exec: 'View', super: 'Full' },
  { module: 'Security Center & Audit', viewer: 'View', content: 'View', qa: 'View', exec: 'Full', super: 'Full' }
];

import { GovernedContentItem } from '../data/contentRegistry';
import { getApiUrl } from './urlHelper';
import { getAuthenticatedAdminUser } from './adminAuth';

export interface AdminApiResponse<T> {
  success: boolean;
  source: 'DATABASE_LIVE' | 'DATABASE_TRANSACTION_COMMITTED' | 'STANDALONE_FALLBACK_SEED' | 'ERROR_STATE';
  data?: T;
  error?: string;
  count?: number;
  key?: string;
  history?: BusinessFactVersionSnapshot[];
  new_value?: string;
  raw_numeric?: number | null;
  version?: number;
  audit_id?: string;
}

export interface BusinessFactItem {
  id: string;
  key: string;
  title: string;
  description: string;
  category: string;
  display_value: string;
  data_type: 'STRING' | 'NUMBER' | 'BOOLEAN' | 'JSON';
  raw_numeric: number | null;
  prefix: string | null;
  qualifier: string | null;
  suffix: string | null;
  unit: string | null;
  display_override: string | null;
  status: 'DRAFT' | 'IN_REVIEW' | 'APPROVED' | 'PUBLISHED' | 'ARCHIVED';
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  owner: string | null;
  verification_source: string | null;
  last_verified: string | null;
  version: number;
  published_version: number;
  last_modified: string;
  modified_by: string;
}

export interface BusinessFactVersionSnapshot {
  id: number;
  content_item_id: string;
  version_number: number;
  value_snapshot: string;
  raw_numeric: number | null;
  prefix: string | null;
  qualifier: string | null;
  suffix: string | null;
  unit: string | null;
  display_override: string | null;
  data_type: string | null;
  change_summary: string | null;
  modified_by: string | null;
  approval_status: string;
  approved_by: string | null;
  created_at: string;
}

export interface UpdateFactPayload {
  key: string;
  title?: string;
  description?: string;
  category?: string;
  display_value?: string;
  raw_numeric?: number | null;
  prefix?: string | null;
  qualifier?: string | null;
  suffix?: string | null;
  unit?: string | null;
  display_override?: string | null;
  data_type?: 'STRING' | 'NUMBER' | 'BOOLEAN' | 'JSON';
  status?: 'DRAFT' | 'IN_REVIEW' | 'APPROVED' | 'PUBLISHED' | 'ARCHIVED';
  risk_level?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  owner?: string | null;
  verification_source?: string | null;
  last_verified?: string | null;
  actor?: string;
  change_summary?: string;
}

export const AdminApiClient = {
  // Fetch live governed facts from PHP/MySQL layer
  async getContentRegistry(): Promise<AdminApiResponse<GovernedContentItem[]>> {
    try {
      const res = await fetch(getApiUrl('/backend/api/content.php'));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('AdminApiClient: Falling back to local data source', err);
      return {
        success: true,
        source: 'STANDALONE_FALLBACK_SEED'
      };
    }
  },

  // Fetch all business facts directly from content.php
  async getBusinessFacts(): Promise<AdminApiResponse<BusinessFactItem[]>> {
    try {
      const res = await fetch(getApiUrl('/backend/api/content.php'));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('AdminApiClient: getBusinessFacts error, returning fallback', err);
      return {
        success: false,
        source: 'ERROR_STATE',
        error: String(err)
      };
    }
  },

  // Fetch version snapshots for a specific fact
  async getFactHistory(key: string): Promise<AdminApiResponse<BusinessFactVersionSnapshot[]>> {
    try {
      const res = await fetch(`${getApiUrl('/backend/api/content.php')}?action=history&key=${encodeURIComponent(key)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('AdminApiClient: getFactHistory error', err);
      return {
        success: false,
        source: 'ERROR_STATE',
        error: String(err)
      };
    }
  },

  // Mutate governed fact and trigger server-side snapshot creation & audit trail
  async updateBusinessFact(payload: UpdateFactPayload): Promise<AdminApiResponse<any>> {
    try {
      const admin = getAuthenticatedAdminUser();
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (admin?.token) {
        headers['Authorization'] = `Bearer ${admin.token}`;
      }
      const res = await fetch(getApiUrl('/backend/api/content.php'), {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP ${res.status}`);
      }
      return await res.json();
    } catch (err: any) {
      return {
        success: false,
        source: 'ERROR_STATE',
        error: err.message || 'Failed to update business fact'
      };
    }
  },

  // Mutate governed fact legacy method
  async updateContentItem(
    key: string, 
    displayValue: string, 
    actor: string, 
    changeSummary: string
  ): Promise<AdminApiResponse<any>> {
    return this.updateBusinessFact({
      key,
      display_value: displayValue,
      actor,
      change_summary: changeSummary
    });
  }
};

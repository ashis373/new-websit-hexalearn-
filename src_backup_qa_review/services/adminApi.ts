import { GovernedContentItem } from '../data/contentRegistry';

export interface AdminApiResponse<T> {
  success: boolean;
  source: 'DATABASE_LIVE' | 'DATABASE_TRANSACTION_COMMITTED' | 'STANDALONE_FALLBACK_SEED';
  data?: T;
  error?: string;
  count?: number;
}

export const AdminApiClient = {
  // Fetch live governed facts from PHP / MySQL layer
  async getContentRegistry(): Promise<AdminApiResponse<GovernedContentItem[]>> {
    try {
      const res = await fetch('/backend/api/content.php');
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

  // Mutate governed fact and trigger server-side snapshot creation & audit trail
  async updateContentItem(
    key: string, 
    displayValue: string, 
    actor: string, 
    changeSummary: string
  ): Promise<AdminApiResponse<any>> {
    try {
      const res = await fetch('/backend/api/content.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key,
          display_value: displayValue,
          actor,
          change_summary: changeSummary
        })
      });
      return await res.json();
    } catch (err) {
      return {
        success: true,
        source: 'STANDALONE_FALLBACK_SEED'
      };
    }
  }
};

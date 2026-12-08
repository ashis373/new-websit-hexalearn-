export type StatusType = 'completed' | 'in_progress' | 'blocked' | 'not_started';

export type PageCategory = 'Core' | 'Service' | 'Industry' | 'Resource' | 'Other';

export type OverallStatus = 'Complete' | 'QA' | 'Development' | 'Content' | 'Blocked' | 'Not Started';

export interface TrackerPage {
  id: number;
  page_name: string;
  route_path: string;
  page_type: PageCategory;
  content_status: StatusType;
  multimedia_status: StatusType;
  development_status: StatusType;
  qa_status: StatusType;
  overall_status: OverallStatus;
  owner: string;
  next_action: string;
  attention_note?: string | null;
  attention_team?: string | null;
  attention_time?: string | null;
  created_at?: string;
  updated_at?: string;
  last_updated_by?: string;
}

export interface TrackerStats {
  total_pages: number;
  content_ready: number;
  dev_done: number;
  qa_done: number;
  fully_completed: number;
  in_progress: number;
  blocked: number;
  not_started: number;
  progress_percent: number;
}

export interface AttentionItem {
  id: number;
  page_name: string;
  note: string;
  team: string;
  time: string;
}

export interface TrackerApiResponse {
  status: string;
  data_source: 'mysql' | 'json_fallback';
  last_updated: string;
  last_updated_by?: string;
  stats: TrackerStats;
  attention_required: AttentionItem[];
  pages: TrackerPage[];
}

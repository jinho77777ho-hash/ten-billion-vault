export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; email: string | null; display_name: string | null; created_at: string | null };
        Insert: { id: string; email?: string | null; display_name?: string | null; created_at?: string | null };
        Update: { id?: string; email?: string | null; display_name?: string | null; created_at?: string | null };
      };
      categories: {
        Row: { id: string; user_id: string; name: string; color: string | null; created_at: string | null };
        Insert: { id?: string; user_id: string; name: string; color?: string | null; created_at?: string | null };
        Update: { id?: string; user_id?: string; name?: string; color?: string | null; created_at?: string | null };
      };
      routine_templates: {
        Row: { id: string; user_id: string; title: string; description: string | null; sort_order: number | null; is_active: boolean | null; created_at: string | null };
        Insert: { id?: string; user_id: string; title: string; description?: string | null; sort_order?: number | null; is_active?: boolean | null; created_at?: string | null };
        Update: { id?: string; user_id?: string; title?: string; description?: string | null; sort_order?: number | null; is_active?: boolean | null; created_at?: string | null };
      };
      daily_tasks: {
        Row: { id: string; user_id: string; task_date: string; title: string; is_done: boolean | null; sort_order: number | null; created_at: string | null; updated_at: string | null };
        Insert: { id?: string; user_id: string; task_date: string; title: string; is_done?: boolean | null; sort_order?: number | null; created_at?: string | null; updated_at?: string | null };
        Update: { id?: string; user_id?: string; task_date?: string; title?: string; is_done?: boolean | null; sort_order?: number | null; created_at?: string | null; updated_at?: string | null };
      };
      daily_logs: {
        Row: { id: string; user_id: string; log_date: string; keyword_count: number | null; published_count: number | null; review_note: string | null; created_at: string | null; updated_at: string | null };
        Insert: { id?: string; user_id: string; log_date: string; keyword_count?: number | null; published_count?: number | null; review_note?: string | null; created_at?: string | null; updated_at?: string | null };
        Update: { id?: string; user_id?: string; log_date?: string; keyword_count?: number | null; published_count?: number | null; review_note?: string | null; created_at?: string | null; updated_at?: string | null };
      };
      keywords: {
        Row: KeywordRow;
        Insert: KeywordInsert;
        Update: KeywordUpdate;
      };
      keyword_metrics: {
        Row: MetricRow;
        Insert: MetricInsert;
        Update: Partial<MetricInsert>;
      };
      keyword_notes: {
        Row: { id: string; user_id: string; keyword_id: string; note: string; created_at: string | null };
        Insert: { id?: string; user_id: string; keyword_id: string; note: string; created_at?: string | null };
        Update: { id?: string; user_id?: string; keyword_id?: string; note?: string; created_at?: string | null };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type KeywordRow = {
  id: string;
  user_id: string;
  category_id: string | null;
  keyword_date: string;
  keyword: string;
  search_intent: string | null;
  platform: string | null;
  competition_level: string | null;
  profit_level: string | null;
  difficulty_level: string | null;
  priority_score: number | null;
  status: string | null;
  is_favorite: boolean | null;
  published_url: string | null;
  memo: string | null;
  created_at: string | null;
  updated_at: string | null;
};

export type KeywordInsert = Omit<KeywordRow, "id" | "created_at" | "updated_at"> & {
  id?: string;
  created_at?: string | null;
  updated_at?: string | null;
};

export type KeywordUpdate = Partial<KeywordInsert>;

export type MetricRow = {
  id: string;
  user_id: string;
  keyword_id: string;
  checked_date: string;
  views: number | null;
  clicks: number | null;
  rank_position: number | null;
  memo: string | null;
  created_at: string | null;
};

export type MetricInsert = {
  id?: string;
  user_id: string;
  keyword_id: string;
  checked_date?: string;
  views?: number | null;
  clicks?: number | null;
  rank_position?: number | null;
  memo?: string | null;
  created_at?: string | null;
};

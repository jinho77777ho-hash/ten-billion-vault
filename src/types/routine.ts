export type RoutineTemplate = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  sort_order: number | null;
  is_active: boolean | null;
  created_at: string | null;
};

export type DailyTask = {
  id: string;
  user_id: string;
  task_date: string;
  title: string;
  is_done: boolean | null;
  sort_order: number | null;
  created_at: string | null;
  updated_at: string | null;
};

export interface Todo {
  id: number;
  user_id: string;
  task: string;
  is_complete: boolean;
  inserted_at: string;
  is_pending?: boolean;
  group_id?: number;
}

export interface Group {
  id: number;
  user_id: string;
  name: string;
  created_at: string;
}

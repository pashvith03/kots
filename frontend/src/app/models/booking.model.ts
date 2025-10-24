export interface Booking {
  id?: number;
  user_id: number;
  resource_id: number;
  resource_type: string;
  start_date: string;
  end_date: string;
  status: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

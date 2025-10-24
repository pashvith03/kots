export interface Flat {
  id?: number;
  number: string;
  tower_name: string;
  floor: number;
  type: string;
  area: number;
  rent: number;
  status: string;
  description?: string;
  current_tenant_id?: number;
  lease_start_date?: string;
  lease_end_date?: string;
}

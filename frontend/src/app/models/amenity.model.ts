export interface Amenity {
  id?: number;
  name: string;
  description?: string;
  type: string;
  capacity: number;
  location?: string;
  is_available: boolean;
}

export interface Tower {
  id?: number;
  name: string;
  floors: number;
  flats_per_floor: number;
  address: string;
  latitude?: number;
  longitude?: number;
}

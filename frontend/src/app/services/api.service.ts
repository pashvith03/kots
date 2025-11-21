import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tower } from '../models/tower.model';
import { Flat } from '../models/flat.model';
import { Amenity } from '../models/amenity.model';
import { Booking } from '../models/booking.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Tower endpoints
  getTowers(): Observable<Tower[]> {
    return this.http.get<Tower[]>(`${this.apiUrl}/towers`);
  }

  addTower(tower: Tower): Observable<any> {
    const towerData = {
      name: tower.name,
      floors: tower.floors,
      flats_per_floor: tower.flats_per_floor,
      address: tower.address,
      location: {
        lat: tower.latitude || 0,
        lng: tower.longitude || 0
      }
    };
    return this.http.post(`${this.apiUrl}/towers`, towerData);
  }

  updateTower(id: number, tower: Tower): Observable<any> {
    const towerData = {
      name: tower.name,
      floors: tower.floors,
      flats_per_floor: tower.flats_per_floor,
      address: tower.address,
      location: {
        lat: tower.latitude || 0,
        lng: tower.longitude || 0
      }
    };
    return this.http.put(`${this.apiUrl}/towers/${id}`, towerData);
  }

  deleteTower(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/towers/${id}`);
  }

  // Flat endpoints
  getFlats(): Observable<Flat[]> {
    return this.http.get<Flat[]>(`${this.apiUrl}/flats`);
  }

  addFlat(flat: Flat): Observable<any> {
    return this.http.post(`${this.apiUrl}/flats`, flat);
  }

  updateFlat(id: number, flat: Flat): Observable<any> {
    return this.http.put(`${this.apiUrl}/flats/${id}`, flat);
  }

  deleteFlat(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/flats/${id}`);
  }

  // Amenity endpoints
  getAmenities(): Observable<Amenity[]> {
    return this.http.get<Amenity[]>(`${this.apiUrl}/amenities`);
  }

  addAmenity(amenity: Amenity): Observable<any> {
    return this.http.post(`${this.apiUrl}/amenities`, amenity);
  }

  updateAmenity(id: number, amenity: Amenity): Observable<any> {
    return this.http.put(`${this.apiUrl}/amenities/${id}`, amenity);
  }

  deleteAmenity(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/amenities/${id}`);
  }

  // Booking endpoints
  getBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/bookings`);
  }

  addBooking(booking: Booking): Observable<any> {
    return this.http.post(`${this.apiUrl}/bookings`, booking);
  }

  updateBooking(id: number, booking: Partial<Booking>): Observable<any> {
    return this.http.put(`${this.apiUrl}/bookings/${id}`, booking);
  }

  

  checkBookingAvailability(resourceId: number, resourceType: string, startDate: string, endDate: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/bookings/check-availability`, {
      resource_id: resourceId,
      resource_type: resourceType,
      start_date: startDate,
      end_date: endDate
    });
  }
}

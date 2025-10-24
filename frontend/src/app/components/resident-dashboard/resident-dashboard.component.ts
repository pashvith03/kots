import { Component, OnInit, PLATFORM_ID, inject, ChangeDetectorRef } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { Tower } from '../../models/tower.model';
import { Flat } from '../../models/flat.model';
import { Amenity } from '../../models/amenity.model';
import { Booking } from '../../models/booking.model';

@Component({
  selector: 'app-resident-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './resident-dashboard.component.html',
  styleUrls: ['./resident-dashboard.component.css']
})
export class ResidentDashboardComponent implements OnInit {
  private platformId = inject(PLATFORM_ID);
  private cdr = inject(ChangeDetectorRef);
  
  towers: Tower[] = [];
  allFlats: Flat[] = [];
  amenities: Amenity[] = [];
  myBookings: Booking[] = [];

  selectedTower: Tower | null = null;
  selectedFlat: Flat | null = null;
  towerFlats: Flat[] = [];
  flatAmenities: Amenity[] = [];

  showBookingModal = false;
  bookingForm: FormGroup;
  bookingType: 'flat' | 'amenity' = 'flat';
  selectedResourceId: number = 0;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router
  ) {
    this.bookingForm = this.fb.group({
      start_date: ['', Validators.required],
      end_date: ['', Validators.required],
      notes: ['']
    });
  }

  ngOnInit(): void {
    // Only load data in browser, not during SSR
    if (isPlatformBrowser(this.platformId)) {
      this.loadData();
    }
  }

  loadData(): void {
    console.log('loadData() called in resident dashboard');
    this.apiService.getTowers().subscribe({
      next: (towers) => {
        this.towers = towers;
        console.log('Resident - Towers loaded:', towers);
        console.log('Resident - Towers count:', towers.length);
        this.cdr.detectChanges(); // Force change detection
      },
      error: (err) => console.error('Resident - Error loading towers:', err)
    });
    this.apiService.getFlats().subscribe({
      next: (flats) => {
        this.allFlats = flats;
        console.log('Resident - Flats loaded:', flats);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Resident - Error loading flats:', err)
    });
    this.apiService.getAmenities().subscribe({
      next: (amenities) => {
        this.amenities = amenities;
        console.log('Resident - Amenities loaded:', amenities);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Resident - Error loading amenities:', err)
    });
    this.apiService.getBookings().subscribe({
      next: (bookings) => {
        // Filter bookings for current user (in real app, get user ID from auth service)
        this.myBookings = bookings;
        console.log('Resident - Bookings loaded:', bookings);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Resident - Error loading bookings:', err)
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  selectTower(tower: Tower): void {
    this.selectedTower = tower;
    this.selectedFlat = null;
    this.towerFlats = this.allFlats.filter(flat => flat.tower_name === tower.name);
    this.flatAmenities = [];
  }

  selectFlat(flat: Flat): void {
    this.selectedFlat = flat;
    // In a real app, amenities would be filtered by flat/tower
    // For now, showing all amenities
    this.flatAmenities = this.amenities;
  }

  backToTowers(): void {
    this.selectedTower = null;
    this.selectedFlat = null;
    this.towerFlats = [];
    this.flatAmenities = [];
  }

  backToFlats(): void {
    this.selectedFlat = null;
    this.flatAmenities = [];
  }

  openBookingModal(type: 'flat' | 'amenity', resourceId: number): void {
    this.bookingType = type;
    this.selectedResourceId = resourceId;
    this.showBookingModal = true;
    this.bookingForm.reset();
  }

  closeBookingModal(): void {
    this.showBookingModal = false;
    this.bookingForm.reset();
  }

  submitBooking(): void {
    if (this.bookingForm.valid) {
      const startDate = this.bookingForm.value.start_date;
      const endDate = this.bookingForm.value.end_date;
      
      // Validate dates
      if (new Date(startDate) >= new Date(endDate)) {
        alert('End date must be after start date!');
        return;
      }
      
      if (new Date(startDate) < new Date()) {
        alert('Cannot book for past dates!');
        return;
      }

      const bookingData: Booking = {
        user_id: 1, // In real app, get from auth service
        resource_id: this.selectedResourceId,
        resource_type: this.bookingType,
        start_date: startDate,
        end_date: endDate,
        status: 'pending',
        notes: this.bookingForm.value.notes
      };

      this.apiService.addBooking(bookingData).subscribe({
        next: () => {
          this.loadData();
          this.closeBookingModal();
          alert('Booking request submitted successfully!');
        },
        error: (err) => {
          console.error('Error creating booking:', err);
          if (err.status === 409) {
            // Conflict - already booked
            const errorData = err.error;
            if (errorData.conflicting_booking) {
              const conflict = errorData.conflicting_booking;
              const conflictStart = new Date(conflict.start_date).toLocaleString();
              const conflictEnd = new Date(conflict.end_date).toLocaleString();
              alert(
                `Already booked for this time period!\n\n` +
                `Existing booking:\n` +
                `From: ${conflictStart}\n` +
                `To: ${conflictEnd}\n` +
                `Status: ${conflict.status}\n\n` +
                `Please choose different dates.`
              );
            } else {
              alert('Already booked for this time period. Please choose different dates.');
            }
          } else {
            alert('Failed to create booking. Please try again.');
          }
        }
      });
    }
  }

  getBookingResourceName(booking: Booking): string {
    if (booking.resource_type === 'flat') {
      const flat = this.allFlats.find(f => f.id === booking.resource_id);
      return flat ? `Unit ${flat.number} - ${flat.tower_name}` : 'Unknown Unit';
    } else if (booking.resource_type === 'amenity') {
      const amenity = this.amenities.find(a => a.id === booking.resource_id);
      return amenity ? amenity.name : 'Unknown Amenity';
    }
    return 'Unknown';
  }

  getStatusClass(status: string): string {
    return status.toLowerCase();
  }

  isResourceBooked(resourceId: number, resourceType: 'flat' | 'amenity'): boolean {
    const now = new Date();
    return this.myBookings.some(booking => 
      booking.resource_id === resourceId &&
      booking.resource_type === resourceType &&
      (booking.status === 'approved' || booking.status === 'pending') &&
      new Date(booking.start_date) <= now &&
      new Date(booking.end_date) >= now
    );
  }

  getResourceBookingInfo(resourceId: number, resourceType: 'flat' | 'amenity'): string {
    const activeBooking = this.myBookings.find(booking => 
      booking.resource_id === resourceId &&
      booking.resource_type === resourceType &&
      (booking.status === 'approved' || booking.status === 'pending') &&
      new Date(booking.end_date) >= new Date()
    );
    
    if (activeBooking) {
      const endDate = new Date(activeBooking.end_date).toLocaleDateString();
      return `Booked until ${endDate}`;
    }
    return 'Available';
  }
}


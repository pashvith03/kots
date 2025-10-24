import { Component, OnInit, AfterViewInit, PLATFORM_ID, inject, ChangeDetectorRef } from '@angular/core';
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
  selector: 'app-dealer-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dealer-dashboard.component.html',
  styleUrls: ['./dealer-dashboard.component.css']
})
export class DealerDashboardComponent implements OnInit, AfterViewInit {
  activeTab = 'towers';
  private platformId = inject(PLATFORM_ID);
  private cdr = inject(ChangeDetectorRef);
  
  towers: Tower[] = [];
  flats: Flat[] = [];
  amenities: Amenity[] = [];
  bookings: Booking[] = [];

  towerForm: FormGroup;
  flatForm: FormGroup;
  amenityForm: FormGroup;

  showTowerModal = false;
  showFlatModal = false;
  showAmenityModal = false;
  
  editingTower: Tower | null = null;
  editingFlat: Flat | null = null;
  editingAmenity: Amenity | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router
  ) {
    this.towerForm = this.fb.group({
      name: ['', Validators.required],
      floors: [0, [Validators.required, Validators.min(1)]],
      flats_per_floor: [0, [Validators.required, Validators.min(1)]],
      address: ['', Validators.required],
      latitude: [0],
      longitude: [0]
    });

    this.flatForm = this.fb.group({
      number: ['', Validators.required],
      tower_name: ['', Validators.required],
      floor: [0, [Validators.required, Validators.min(0)]],
      type: ['', Validators.required],
      area: [0, [Validators.required, Validators.min(1)]],
      rent: [0, [Validators.required, Validators.min(0)]],
      status: ['available', Validators.required],
      description: ['']
    });

    this.amenityForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      type: ['', Validators.required],
      capacity: [0, [Validators.required, Validators.min(1)]],
      location: [''],
      is_available: [true]
    });
  }

  ngOnInit(): void {
    // Only load data in browser, not during SSR
    if (isPlatformBrowser(this.platformId)) {
      // Load data immediately
      this.loadData();
    }
  }

  ngAfterViewInit(): void {
    // Force change detection after view initialization
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.cdr.detectChanges();
      }, 0);
    }
  }

  loadData(): void {
    console.log('Dealer - loadData() called');
    this.apiService.getTowers().subscribe({
      next: (towers) => {
        this.towers = towers;
        console.log('Dealer - Towers loaded:', towers);
        console.log('Dealer - Towers count:', towers.length);
        this.cdr.markForCheck();
      },
      error: (err) => console.error('Dealer - Error loading towers:', err)
    });
    this.apiService.getFlats().subscribe({
      next: (flats) => {
        this.flats = flats;
        console.log('Dealer - Flats loaded:', flats);
        this.cdr.markForCheck();
      },
      error: (err) => console.error('Dealer - Error loading flats:', err)
    });
    this.apiService.getAmenities().subscribe({
      next: (amenities) => {
        this.amenities = amenities;
        console.log('Dealer - Amenities loaded:', amenities);
        this.cdr.markForCheck();
      },
      error: (err) => console.error('Dealer - Error loading amenities:', err)
    });
    this.apiService.getBookings().subscribe({
      next: (bookings) => {
        this.bookings = bookings;
        console.log('Dealer - Bookings loaded:', bookings);
        this.cdr.markForCheck();
      },
      error: (err) => console.error('Error loading bookings:', err)
    });
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // Tower operations
  openTowerModal(tower?: Tower): void {
    if (tower) {
      this.editingTower = tower;
      this.towerForm.patchValue(tower);
    } else {
      this.editingTower = null;
      this.towerForm.reset({
        name: '',
        floors: 1,
        flats_per_floor: 1,
        address: '',
        latitude: 0,
        longitude: 0
      });
    }
    this.showTowerModal = true;
  }

  closeTowerModal(): void {
    this.showTowerModal = false;
    this.editingTower = null;
    this.towerForm.reset({
      name: '',
      floors: 0,
      flats_per_floor: 0,
      address: '',
      latitude: 0,
      longitude: 0
    });
  }

  saveTower(): void {
    if (this.towerForm.valid) {
      const towerData = this.towerForm.value;
      
      if (this.editingTower && this.editingTower.id) {
        // UPDATE existing tower
        this.apiService.updateTower(this.editingTower.id, towerData).subscribe({
          next: (response) => {
            console.log('Tower updated:', response);
            // Update the tower in the list
            const index = this.towers.findIndex(t => t.id === this.editingTower!.id);
            if (index !== -1) {
              this.towers[index] = { id: this.editingTower!.id, ...towerData };
            }
            this.closeTowerModal();
          },
          error: (err) => console.error('Error updating tower:', err)
        });
      } else {
        // ADD new tower
        this.apiService.addTower(towerData).subscribe({
          next: (response) => {
            console.log('Tower added:', response);
            // Add the new tower to the list immediately
            this.towers.push({
              id: response.id || Date.now(),
              ...towerData
            });
            this.closeTowerModal();
          },
          error: (err) => console.error('Error saving tower:', err)
        });
      }
    }
  }

  deleteTower(id: number): void {
    if (confirm('Are you sure you want to delete this tower?')) {
      // Delete from backend
      this.apiService.deleteTower(id).subscribe({
        next: () => {
          // Remove from UI after successful backend deletion
          this.towers = this.towers.filter(tower => tower.id !== id);
          console.log('Tower deleted successfully:', id);
        },
        error: (err) => console.error('Error deleting tower:', err)
      });
    }
  }

  // Flat operations
  openFlatModal(flat?: Flat): void {
    if (flat) {
      this.editingFlat = flat;
      this.flatForm.patchValue(flat);
    } else {
      this.editingFlat = null;
      this.flatForm.reset({
        number: '',
        tower_name: '',
        floor: 0,
        type: '',
        area: 1,
        rent: 0,
        status: 'available',
        description: ''
      });
    }
    this.showFlatModal = true;
  }

  closeFlatModal(): void {
    this.showFlatModal = false;
    this.editingFlat = null;
    this.flatForm.reset({
      number: '',
      tower_name: '',
      floor: 0,
      type: '',
      area: 0,
      rent: 0,
      status: 'available',
      description: ''
    });
  }

  saveFlat(): void {
    if (this.flatForm.valid) {
      const flatData = this.flatForm.value;
      
      if (this.editingFlat && this.editingFlat.id) {
        // UPDATE existing flat
        this.apiService.updateFlat(this.editingFlat.id, flatData).subscribe({
          next: (response) => {
            console.log('Flat updated:', response);
            // Update the flat in the list
            const index = this.flats.findIndex(f => f.id === this.editingFlat!.id);
            if (index !== -1) {
              this.flats[index] = { id: this.editingFlat!.id, ...flatData };
            }
            this.closeFlatModal();
          },
          error: (err) => console.error('Error updating flat:', err)
        });
      } else {
        // ADD new flat
        this.apiService.addFlat(flatData).subscribe({
          next: (response) => {
            console.log('Flat added:', response);
            // Add the new flat to the list immediately
            this.flats.push({
              id: response.id || Date.now(),
              ...flatData
            });
            this.closeFlatModal();
          },
          error: (err) => console.error('Error saving flat:', err)
        });
      }
    }
  }

  deleteFlat(id: number): void {
    if (confirm('Are you sure you want to delete this unit?')) {
      // Delete from backend
      this.apiService.deleteFlat(id).subscribe({
        next: () => {
          // Remove from UI after successful backend deletion
          this.flats = this.flats.filter(flat => flat.id !== id);
          console.log('Unit deleted successfully:', id);
        },
        error: (err) => console.error('Error deleting unit:', err)
      });
    }
  }

  // Amenity operations
  openAmenityModal(amenity?: Amenity): void {
    if (amenity) {
      this.editingAmenity = amenity;
      this.amenityForm.patchValue(amenity);
    } else {
      this.editingAmenity = null;
      this.amenityForm.reset({
        name: '',
        description: '',
        type: '',
        capacity: 1,
        location: '',
        is_available: true
      });
    }
    this.showAmenityModal = true;
  }

  closeAmenityModal(): void {
    this.showAmenityModal = false;
    this.editingAmenity = null;
    this.amenityForm.reset({
      name: '',
      description: '',
      type: '',
      capacity: 0,
      location: '',
      is_available: true
    });
  }

  saveAmenity(): void {
    if (this.amenityForm.valid) {
      const amenityData = this.amenityForm.value;
      
      if (this.editingAmenity && this.editingAmenity.id) {
        // UPDATE existing amenity
        this.apiService.updateAmenity(this.editingAmenity.id, amenityData).subscribe({
          next: (response) => {
            console.log('Amenity updated:', response);
            // Update the amenity in the list
            const index = this.amenities.findIndex(a => a.id === this.editingAmenity!.id);
            if (index !== -1) {
              this.amenities[index] = { id: this.editingAmenity!.id, ...amenityData };
            }
            this.closeAmenityModal();
          },
          error: (err) => console.error('Error updating amenity:', err)
        });
      } else {
        // ADD new amenity
        this.apiService.addAmenity(amenityData).subscribe({
          next: (response) => {
            console.log('Amenity added:', response);
            // Add the new amenity to the list immediately
            this.amenities.push({
              id: response.id || Date.now(),
              ...amenityData
            });
            this.closeAmenityModal();
          },
          error: (err) => console.error('Error saving amenity:', err)
        });
      }
    }
  }

  deleteAmenity(id: number): void {
    if (confirm('Are you sure you want to delete this amenity?')) {
      // Delete from backend
      this.apiService.deleteAmenity(id).subscribe({
        next: () => {
          // Remove from UI after successful backend deletion
          this.amenities = this.amenities.filter(amenity => amenity.id !== id);
          console.log('Amenity deleted successfully:', id);
        },
        error: (err) => console.error('Error deleting amenity:', err)
      });
    }
  }

  // Booking operations
  approveBooking(booking: Booking): void {
    if (booking.id) {
      this.apiService.updateBooking(booking.id, { status: 'approved' }).subscribe({
        next: () => {
          booking.status = 'approved';
          console.log('Booking approved:', booking);
        },
        error: (err) => console.error('Error approving booking:', err)
      });
    }
  }

  rejectBooking(booking: Booking): void {
    if (booking.id) {
      this.apiService.updateBooking(booking.id, { status: 'rejected' }).subscribe({
        next: () => {
          booking.status = 'rejected';
          console.log('Booking rejected:', booking);
        },
        error: (err) => console.error('Error rejecting booking:', err)
      });
    }
  }

  getBookingResourceName(booking: Booking): string {
    if (booking.resource_type === 'flat') {
      const flat = this.flats.find(f => f.id === booking.resource_id);
      return flat ? `Unit ${flat.number}` : 'Unknown Unit';
    } else if (booking.resource_type === 'amenity') {
      const amenity = this.amenities.find(a => a.id === booking.resource_id);
      return amenity ? amenity.name : 'Unknown Amenity';
    }
    return 'Unknown';
  }
}

# Property Management System - Frontend

This Angular application provides a complete property management system with separate dashboards for dealers/admins and residents.

## Features

### Registration & Login
- User registration with role selection (Resident/Dealer)
- Secure login with JWT authentication
- Form validation and error handling

### Dealer Dashboard (Admin)
- **Towers Management**: Add, edit, and delete towers with location details
- **Units Management**: Add, edit, and delete apartment units
- **Amenities Management**: Add, edit, and delete amenities
- **Bookings Management**: View all booking requests, approve or reject them

### Resident Dashboard
- Browse available towers
- View units in selected towers
- View amenities associated with units
- Book units and amenities
- Track booking status (Pending, Approved, Rejected)
- View all personal bookings

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Angular CLI (v20 or higher)
- Backend API running on http://localhost:5000

### Installation

1. Navigate to the frontend directory:
```powershell
cd frontend
```

2. Install dependencies:
```powershell
npm install
```

3. Start the development server:
```powershell
npm start
```

4. Open your browser and navigate to:
```
http://localhost:4200
```

## Backend Requirements

Make sure your backend is running on `http://localhost:5000` with the following endpoints:

### Authentication
- POST `/register` - User registration
- POST `/login` - User login

### Towers
- GET `/towers` - Get all towers
- POST `/towers` - Add a new tower

### Units (Flats)
- GET `/flats` - Get all units
- POST `/flats` - Add a new unit

### Amenities
- GET `/amenities` - Get all amenities
- POST `/amenities` - Add a new amenity

### Bookings
- GET `/bookings` - Get all bookings
- POST `/bookings` - Create a new booking

## User Roles

### Admin/Dealer
- Email: Any email with role 'admin' during registration
- Can manage all towers, units, and amenities
- Can approve/reject booking requests

### Resident/User
- Email: Any email with role 'user' during registration
- Can browse towers, units, and amenities
- Can create booking requests
- Can view booking status

## Application Flow

1. **Registration**: New users register with their details and select role
2. **Login**: Users log in with email and password
3. **Routing**: 
   - Admins are redirected to `/dealer-dashboard`
   - Residents are redirected to `/resident-dashboard`

### For Residents:
1. View all available towers
2. Click on a tower to see its units
3. Click on a unit to see amenities
4. Book units or amenities
5. View booking status in "My Bookings" section

### For Dealers:
1. Add/Edit/Delete towers from Towers tab
2. Add/Edit/Delete units from Units tab
3. Add/Edit/Delete amenities from Amenities tab
4. View and manage booking requests in Bookings tab
5. Approve or reject pending bookings

## Project Structure

```
frontend/src/app/
├── components/
│   ├── login/                 # Login component
│   ├── register/              # Registration component
│   ├── dealer-dashboard/      # Dealer/Admin dashboard
│   └── resident-dashboard/    # Resident dashboard
├── models/                    # TypeScript interfaces
│   ├── user.model.ts
│   ├── tower.model.ts
│   ├── flat.model.ts
│   ├── amenity.model.ts
│   └── booking.model.ts
├── services/                  # Angular services
│   ├── auth.service.ts       # Authentication service
│   └── api.service.ts        # API communication service
├── guards/                    # Route guards
│   └── auth.guard.ts         # Authentication guards
├── app.routes.ts             # Application routes
└── app.config.ts             # Application configuration
```

## API Integration

The application communicates with the backend using the `ApiService` and `AuthService`:

- **AuthService**: Handles login, registration, and token management
- **ApiService**: Handles all CRUD operations for towers, units, amenities, and bookings

## Security

- JWT tokens are stored in localStorage
- Route guards protect authenticated routes
- Role-based guards ensure users can only access appropriate dashboards

## Notes

1. The backend doesn't currently have UPDATE and DELETE endpoints, so those operations are logged to console
2. User ID is hardcoded to 1 in the resident dashboard - in production, this should come from the decoded JWT token
3. All bookings are visible to all users - in production, filter bookings by user ID
4. Consider adding pagination for large datasets
5. Add error handling and loading states for better UX

## Future Enhancements

- Add UPDATE and DELETE API endpoints in backend
- Implement proper user session management
- Add booking history and analytics
- Implement real-time notifications
- Add image upload for towers and units
- Implement search and filter functionality
- Add payment integration
- Mobile responsive improvements

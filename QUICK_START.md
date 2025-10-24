# Property Management System - Quick Start Guide

## Overview
This is a full-stack property management application with:
- **Backend**: Flask (Python) with PostgreSQL
- **Frontend**: Angular 20 with standalone components

## 🚀 Quick Start Guide

## ✅ Docker Setup Complete!

All containers are now running successfully:
- **PostgreSQL Database**: Running on port 5432
- **Flask Backend**: Running on port 5000
- **Angular Frontend**: Running on port 4200

## 🌐 Access the Application

Open your browser and navigate to:
```
http://localhost:4200
```

## 🔑 Test Credentials

The database has been seeded with dummy data. You can register new users or use test accounts.

### To Create Test Users:

**Dealer/Admin Account:**
1. Go to http://localhost:4200
2. Click "Register"
3. Fill in:
   - Email: `dealer@test.com`
   - Password: `dealer123`
   - Role: Select "Dealer"
4. Click Register
5. Login with these credentials
6. You'll be redirected to the Dealer Dashboard

**Resident Account:**
1. Click "Register"
2. Fill in:
   - Email: `resident@test.com`
   - Password: `resident123`
   - Role: Select "Resident"
3. Click Register
4. Login with these credentials
5. You'll be redirected to the Resident Dashboard

## 📊 What's Available

### Dealer Dashboard Features:
- **Towers Tab**: 10 dummy towers ready to view/edit/delete
- **Units Tab**: 10 dummy units ready to view/edit/delete
- **Amenities Tab**: 10 dummy amenities ready to view/edit/delete
- **Bookings Tab**: View all booking requests and approve/reject them

### Resident Dashboard Features:
- Browse all available towers
- View units in each tower
- View all amenities
- Book amenities with date/time selection
- Automatic booking conflict detection
- View your booking status (Pending/Approved/Rejected)

## 🛠️ Docker Commands

### View Running Containers
```powershell
docker ps
```

### View Container Logs
```powershell
# Backend logs
docker logs backend

# Frontend logs
docker logs frontend

# Database logs
docker logs postgres-db
```

### Stop All Containers
```powershell
docker-compose down
```

### Start All Containers
```powershell
docker-compose up -d
```

### Rebuild Containers (after code changes)
```powershell
docker-compose down
docker-compose up --build -d
```

### Reset Database (remove all data)
```powershell
docker-compose down -v
docker-compose up -d
```

### Reseed Database
```powershell
docker exec backend python seed_data.py
```

## 🔧 API Endpoints

The backend API is available at `http://localhost:5000`

### Authentication
- POST `/register` - Register a new user
- POST `/login` - Login and get JWT token

### Towers
- GET `/towers` - List all towers
- POST `/towers` - Create a new tower
- PUT `/towers/<id>` - Update a tower
- DELETE `/towers/<id>` - Delete a tower

### Units/Flats
- GET `/flats` - List all units
- POST `/flats` - Create a new unit
- PUT `/flats/<id>` - Update a unit
- DELETE `/flats/<id>` - Delete a unit

### Amenities
- GET `/amenities` - List all amenities
- POST `/amenities` - Create a new amenity
- PUT `/amenities/<id>` - Update an amenity
- DELETE `/amenities/<id>` - Delete an amenity

### Bookings
- GET `/bookings` - List all bookings
- POST `/bookings` - Create a new booking
- POST `/bookings/check-availability` - Check if a time slot is available
- PUT `/bookings/<id>` - Update booking status (approve/reject)

## 🚀 Quick Start Guide

### 1. Start Backend

```powershell
cd backend
.\myenv\Scripts\Activate.ps1
python main.py
```

Backend will run on: http://localhost:5000

### 2. Start Frontend

```powershell
cd frontend
npm install  # First time only
npm start
```

Frontend will run on: http://localhost:4200

## First Time Setup

### Backend Setup
1. Make sure PostgreSQL is installed and running
2. Update database credentials in `backend/databaseconfig.py`:
   ```python
   SQLALCHEMY_DATABASE_URI = "postgresql://postgres:your_password@localhost/your_database"
   ```
3. Activate virtual environment and run:
   ```powershell
   cd backend
   .\myenv\Scripts\Activate.ps1
   python main.py
   ```
4. Database tables will be created automatically

### Frontend Setup
```powershell
cd frontend
npm install
npm start
```

## Usage

### Creating Test Users

#### 1. Register as Dealer/Admin
- Go to http://localhost:4200/register
- Fill in the form:
  - Email: admin@example.com
  - Password: password123
  - First Name: Admin
  - Last Name: User
  - **Role: Dealer/Admin** ← Important!
  - Phone: 1234567890
- Click Register
- Login with the credentials
- You'll be redirected to Dealer Dashboard

#### 2. Register as Resident
- Go to http://localhost:4200/register
- Fill in the form:
  - Email: resident@example.com
  - Password: password123
  - First Name: Resident
  - Last Name: User
  - **Role: Resident** ← Important!
  - Apartment Number: A101
  - Phone: 9876543210
- Click Register
- Login with the credentials
- You'll be redirected to Resident Dashboard

## Dealer Workflow

1. **Login** as dealer/admin
2. **Add Towers**:
   - Go to "Towers" tab
   - Click "Add Tower"
   - Enter: Name, Floors, Flats per Floor, Address, Coordinates
   - Click Save

3. **Add Units**:
   - Go to "Units" tab
   - Click "Add Unit"
   - Fill in unit details (select tower from dropdown)
   - Click Save

4. **Add Amenities**:
   - Go to "Amenities" tab
   - Click "Add Amenity"
   - Fill in amenity details
   - Click Save

5. **Manage Bookings**:
   - Go to "Bookings" tab
   - View all booking requests
   - Click "Approve" or "Reject" for pending bookings

## Resident Workflow

1. **Login** as resident
2. **Browse Towers**:
   - View all available towers on the main page
   - Click on any tower to see its units

3. **View Units**:
   - See all units in the selected tower
   - View unit details (floor, type, area, rent)
   - Click on a unit to see amenities

4. **View Amenities**:
   - See all available amenities
   - View amenity details (type, capacity, location)

5. **Book Resources**:
   - Click "Book Unit" or "Book Amenity"
   - Select start and end date/time
   - Add optional notes
   - Submit request

6. **Track Bookings**:
   - Scroll down to "My Bookings" section
   - View all your bookings with status:
     - **Pending**: Waiting for dealer approval
     - **Approved**: Booking confirmed
     - **Rejected**: Booking declined

## Features Demonstration

### For Dealers:
✅ Add/Edit/Delete Towers
✅ Add/Edit/Delete Units
✅ Add/Edit/Delete Amenities
✅ View all booking requests
✅ Approve/Reject bookings

### For Residents:
✅ Browse towers hierarchically
✅ View units by tower
✅ View amenities for units
✅ Book units and amenities
✅ Track booking status
✅ View booking history

## Troubleshooting

### Backend Issues

**Database Connection Error:**
```
Check PostgreSQL is running
Verify credentials in databaseconfig.py
Ensure database exists
```

**Module Not Found:**
```powershell
cd backend
.\myenv\Scripts\Activate.ps1
pip install flask flask-cors flask-sqlalchemy psycopg2 bcrypt pyjwt
```

### Frontend Issues

**Port 4200 Already in Use:**
```powershell
# Kill the process or use different port
ng serve --port 4201
```

**Module Not Found:**
```powershell
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**CORS Error:**
- Make sure backend is running on port 5000
- Check CORS is enabled in backend main.py

## API Endpoints

### Authentication
- POST `/register` - Register new user
- POST `/login` - Login user

### Towers
- GET `/towers` - Get all towers
- POST `/towers` - Add tower

### Units
- GET `/flats` - Get all units
- POST `/flats` - Add unit

### Amenities
- GET `/amenities` - Get all amenities
- POST `/amenities` - Add amenity

### Bookings
- GET `/bookings` - Get all bookings
- POST `/bookings` - Create booking

## Notes

1. **Current Limitations**:
   - Edit and Delete buttons log to console (backend endpoints needed)
   - Booking approval/rejection needs backend update endpoint
   - User ID is hardcoded (should decode from JWT)

2. **See BACKEND_ENHANCEMENTS.md** for suggested backend improvements

3. **See frontend/FRONTEND_README.md** for detailed frontend documentation

## Production Checklist

Before deploying to production:

- [ ] Add UPDATE and DELETE API endpoints
- [ ] Implement proper JWT verification
- [ ] Add error handling and validation
- [ ] Implement pagination for large datasets
- [ ] Add file upload for images
- [ ] Set up environment variables
- [ ] Configure production database
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Implement proper logging
- [ ] Add unit and integration tests
- [ ] Set up CI/CD pipeline

## Support

For issues or questions:
1. Check the error console in browser (F12)
2. Check backend terminal for errors
3. Verify all services are running
4. Check database connections

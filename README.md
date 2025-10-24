# 🏢 Apartment Management System

A full-stack property management application built with Angular 20 and Flask, featuring role-based dashboards for dealers and residents with complete CRUD operations and booking management.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
  - [Docker Setup (Recommended)](#docker-setup-recommended)
  - [Manual Setup](#manual-setup)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

## ✨ Features

### Dealer/Admin Dashboard
- 🏗️ **Tower Management**: Create, read, update, and delete towers
- 🏠 **Unit Management**: Full CRUD operations for apartment units
- 🎯 **Amenity Management**: Manage building amenities (gym, pool, etc.)
- 📋 **Booking Management**: Approve or reject resident booking requests
- 📊 Real-time data updates with automatic UI refresh

### Resident Dashboard
- 🔍 **Browse Properties**: View all towers and their units
- 🎫 **Book Amenities**: Reserve amenities with date/time selection
- ⚠️ **Conflict Detection**: Automatic validation prevents double bookings
- 📱 **Booking Status**: Track pending, approved, and rejected bookings
- 🔔 Real-time booking conflict notifications

### Security & Authentication
- 🔐 JWT-based authentication
- 👥 Role-based access control (Dealer/Resident)
- 🛡️ Protected routes with Angular guards
- 🔑 Secure password hashing with bcrypt

## 🛠️ Tech Stack

### Frontend
- **Framework**: Angular 20 (Standalone Components)
- **Language**: TypeScript
- **UI**: HTML5, CSS3
- **SSR**: Server-Side Rendering enabled
- **HTTP Client**: Angular HttpClient with RxJS

### Backend
- **Framework**: Flask 3.1.2
- **Language**: Python 3.10
- **ORM**: SQLAlchemy with Flask-SQLAlchemy
- **Database**: PostgreSQL 15
- **Authentication**: PyJWT
- **CORS**: Flask-CORS

### DevOps
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL 15 Alpine
- **Deployment**: Multi-stage Docker builds

## 📦 Prerequisites

### For Docker Setup (Recommended)
- Docker Desktop (latest version)
- Docker Compose (included with Docker Desktop)

### For Manual Setup
- **Node.js**: v20.x or higher
- **npm**: v10.x or higher
- **Python**: 3.10 or higher
- **PostgreSQL**: 15 or higher
- **Git**: Latest version

## 🚀 Installation

### Docker Setup (Recommended)

This is the easiest and fastest way to get the application running.

1. **Clone the repository**
   ```powershell
   git clone <repository-url>
   cd KotsAssignment
   ```

2. **Start all services**
   ```powershell
   docker-compose up -d
   ```

3. **Wait for containers to be healthy** (about 15-20 seconds)
   ```powershell
   docker ps
   ```
   
   You should see all three containers running:
   - `postgres-db` - Database (port 5432)
   - `backend` - Flask API (port 5000)
   - `frontend` - Angular SSR (port 4200)

4. **Seed the database with dummy data**
   ```powershell
   docker exec backend python seed_data.py
   ```

5. **Access the application**
   
   Open your browser and navigate to: **http://localhost:4200**

That's it! The application is ready to use.

### Manual Setup

If you prefer to run services locally without Docker:

#### 1. Database Setup

```powershell
# Install PostgreSQL if not already installed
# Create a new database
psql -U postgres
CREATE DATABASE dbname;
\q
```

#### 2. Backend Setup

```powershell
# Navigate to backend directory
cd backend

# Activate virtual environment
.\myenv\Scripts\Activate.ps1

# Install dependencies (if needed)
pip install -r requirements.txt

# Configure database connection
# Edit databaseconfig.py with your PostgreSQL credentials

# Run the backend
python main.py
```

Backend will start on: **http://localhost:5000**

#### 3. Frontend Setup

```powershell
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

Frontend will start on: **http://localhost:4200**

#### 4. Seed Database (Optional)

```powershell
# In backend directory with activated virtual environment
python seed_data.py
```

## 📖 Usage

### First-Time Setup

1. **Access the Application**
   
   Open your browser and go to: http://localhost:4200

2. **Register a Dealer Account**
   - Click the "Register" button
   - Fill in the registration form:
     - Email: `dealer@test.com`
     - Password: `dealer123`
     - First Name: `Admin`
     - Last Name: `User`
     - Role: Select **"Dealer"**
   - Click "Register"

3. **Login as Dealer**
   - Use the credentials you just created
   - You'll be redirected to the Dealer Dashboard

4. **Register a Resident Account**
   - Logout (if logged in)
   - Click "Register" again
   - Fill in the form:
     - Email: `resident@test.com`
     - Password: `resident123`
     - First Name: `John`
     - Last Name: `Doe`
     - Role: Select **"Resident"**
   - Click "Register"

5. **Login as Resident**
   - Use the resident credentials
   - You'll be redirected to the Resident Dashboard

### Dealer Dashboard Usage

The Dealer Dashboard has four tabs:

#### Towers Tab
- View all towers in a table
- **Add Tower**: Click "Add Tower", fill in name and location
- **Edit Tower**: Click edit icon, modify details, click "Update"
- **Delete Tower**: Click delete icon (confirmation required)

#### Units Tab
- View all apartment units
- **Add Unit**: Click "Add Unit", select tower, fill in details
- **Edit Unit**: Click edit icon, modify details, click "Update"
- **Delete Unit**: Click delete icon

#### Amenities Tab
- View all amenities
- **Add Amenity**: Click "Add Amenity", fill in name and description
- **Edit Amenity**: Click edit icon, modify details, click "Update"
- **Delete Amenity**: Click delete icon

#### Bookings Tab
- View all booking requests from residents
- See booking details: resource, dates, status
- **Approve**: Click "Approve" button (turns green when approved)
- **Reject**: Click "Reject" button (turns red when rejected)

### Resident Dashboard Usage

#### Browse Properties
1. View list of all available towers
2. Click "View Units" to see apartments in that tower
3. View unit details (number, floor, size, price, status)

#### Book Amenities
1. Click "Book Amenities" to see all available facilities
2. For each amenity:
   - View name and description
   - Select start date and time
   - Select end date and time
3. Click "Book Now"
4. System automatically checks for conflicts
5. If conflict exists, you'll see details of the conflicting booking
6. If available, booking is created with "Pending" status

#### View Booking Status
- See all your bookings with their current status:
  - 🟡 **Pending**: Awaiting dealer approval
  - 🟢 **Approved**: Confirmed by dealer
  - 🔴 **Rejected**: Denied by dealer

## 📡 API Documentation

Base URL: `http://localhost:5000`

### Authentication Endpoints

#### Register User
```http
POST /register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "first_name": "John",
  "last_name": "Doe",
  "role": "Resident"
}

Response: 201 Created
{
  "message": "User registered successfully"
}
```

#### Login
```http
POST /login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "role": "Resident"
}
```

### Tower Endpoints

```http
GET    /towers          # List all towers
POST   /towers          # Create tower
PUT    /towers/<id>     # Update tower
DELETE /towers/<id>     # Delete tower
```

### Unit/Flat Endpoints

```http
GET    /flats           # List all units
POST   /flats           # Create unit
PUT    /flats/<id>      # Update unit
DELETE /flats/<id>      # Delete unit
```

### Amenity Endpoints

```http
GET    /amenities       # List all amenities
POST   /amenities       # Create amenity
PUT    /amenities/<id>  # Update amenity
DELETE /amenities/<id>  # Delete amenity
```

### Booking Endpoints

```http
GET    /bookings                      # List all bookings
POST   /bookings                      # Create booking
PUT    /bookings/<id>                 # Update booking status
POST   /bookings/check-availability   # Check time slot availability
```

**Note**: All endpoints except `/register` and `/login` require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

## 📁 Project Structure

```
KotsAssignment/
├── backend/
│   ├── main.py                 # Flask application & API routes
│   ├── models.py               # SQLAlchemy database models
│   ├── databaseconfig.py       # Database configuration
│   ├── seed_data.py            # Database seeding script
│   ├── requirements.txt        # Python dependencies
│   ├── Dockerfile              # Backend container config
│   ├── .dockerignore          # Docker ignore file
│   └── myenv/                  # Python virtual environment
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── login/              # Login component
│   │   │   │   ├── register/           # Registration component
│   │   │   │   ├── dealer-dashboard/   # Dealer dashboard
│   │   │   │   └── resident-dashboard/ # Resident dashboard
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts     # Authentication service
│   │   │   │   └── api.service.ts      # API service
│   │   │   ├── models/                 # TypeScript interfaces
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts       # Route guards
│   │   │   ├── app.routes.ts           # Application routes
│   │   │   └── app.config.ts           # App configuration
│   │   ├── main.ts                     # Main entry point
│   │   ├── main.server.ts              # Server entry point
│   │   └── server.ts                   # SSR server
│   ├── angular.json                    # Angular configuration
│   ├── package.json                    # Node dependencies
│   ├── Dockerfile                      # Frontend container config
│   └── .dockerignore                   # Docker ignore file
│
├── docker-compose.yml          # Multi-container orchestration
├── README.md                   # This file
├── QUICK_START.md             # Quick start guide
└── DOCKER_DEPLOYMENT.md       # Docker deployment guide
```

## ⚙️ Configuration

### Environment Variables

#### Backend (docker-compose.yml)
```yaml
DATABASE_URL=postgresql://postgres:admin@db:5432/dbname
FLASK_APP=main.py
FLASK_ENV=development
```

#### Database (docker-compose.yml)
```yaml
POSTGRES_DB=dbname
POSTGRES_USER=postgres
POSTGRES_PASSWORD=admin
```

### Frontend API Configuration

Edit `frontend/src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000'
};
```

### Database Configuration

For manual setup, edit `backend/databaseconfig.py`:
```python
SQLALCHEMY_DATABASE_URI = os.getenv(
    'DATABASE_URL',
    'postgresql://postgres:admin@localhost:5432/dbname'
)
```

## 🔧 Troubleshooting

### Docker Issues

#### Containers Keep Restarting
```powershell
# Check logs
docker logs backend --tail 50
docker logs frontend --tail 50

# Reset everything
docker-compose down -v
docker-compose up --build -d
```

#### Port Already in Use
```powershell
# Stop containers
docker-compose down

# Find process using port
netstat -ano | findstr :4200

# Kill the process (replace PID)
taskkill /PID <PID> /F
```

#### Database Connection Failed
```powershell
# Remove volumes and restart
docker-compose down -v
docker-compose up -d

# Wait for health check
docker ps
```

### Frontend Issues

#### Build Errors
```powershell
# Clear cache and rebuild
cd frontend
rd /s /q node_modules
del package-lock.json
npm install
npm run build
```

#### SSR Errors
```powershell
# Verify SSR build
npm run build
node dist/frontend/server/server.mjs
```

### Backend Issues

#### Module Not Found
```powershell
cd backend
.\myenv\Scripts\Activate.ps1
pip install -r requirements.txt
```

#### Database Migration Issues
```powershell
# Drop and recreate tables
# In Python shell
from main import app, db
with app.app_context():
    db.drop_all()
    db.create_all()
```

## 🐳 Docker Commands Reference

```powershell
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# View specific service logs
docker logs backend
docker logs frontend
docker logs postgres-db

# Rebuild containers
docker-compose up --build -d

# Reset database
docker-compose down -v
docker-compose up -d

# Execute commands in container
docker exec -it backend bash
docker exec -it frontend sh

# Check container status
docker ps
docker ps -a

# Seed database
docker exec backend python seed_data.py
```

## 🎯 Development Workflow

### Making Changes

#### Backend Changes
```powershell
# Edit files in backend/
# Restart backend container
docker-compose restart backend

# Or rebuild if dependencies changed
docker-compose up --build -d backend
```

#### Frontend Changes
```powershell
# Edit files in frontend/
# Rebuild frontend container
docker-compose up --build -d frontend
```

### Testing

#### Backend Testing
```powershell
# Run backend locally for testing
cd backend
.\myenv\Scripts\Activate.ps1
python main.py
```

#### Frontend Testing
```powershell
# Run frontend in development mode
cd frontend
npm start
```

## 📝 Additional Notes

- **JWT Tokens**: Stored in browser localStorage, expires after session
- **SSR**: Frontend uses Server-Side Rendering for better performance
- **CORS**: Enabled for cross-origin requests during development
- **Data Persistence**: All data persists in Docker volumes
- **Booking Conflicts**: Automatically detected based on date/time overlap
- **Password Security**: All passwords hashed with bcrypt
- **Role Validation**: Routes protected with role-based guards

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created as part of the KOTS Assignment

## 🙏 Acknowledgments

- Angular Team for the excellent framework
- Flask Team for the lightweight backend framework
- PostgreSQL Team for the robust database
- Docker Team for containerization tools

---

**Need Help?** Check out:
- [QUICK_START.md](QUICK_START.md) for quick setup guide
- [DOCKER_DEPLOYMENT.md](DOCKER_DEPLOYMENT.md) for detailed Docker instructions

**Application URL**: http://localhost:4200  
**API URL**: http://localhost:5000  
**Database**: PostgreSQL on port 5432

Enjoy building with the Apartment Management System! 🎉

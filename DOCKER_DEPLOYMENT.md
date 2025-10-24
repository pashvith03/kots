# Docker Deployment Guide

## Prerequisites
- Docker Desktop installed and running
- Docker Compose installed (included with Docker Desktop)

## Quick Start

### 1. Stop existing containers (if any)
```bash
docker stop backend frontend
docker rm backend frontend
```

### 2. Build and start all services
```bash
docker-compose up --build -d
```

This will start:
- **PostgreSQL Database** on port `5432`
- **Flask Backend** on port `5000`
- **Angular Frontend** on port `4200`

### 3. Check container status
```bash
docker-compose ps
```

### 4. View logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```

### 5. Access the application
- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:5000
- **Database**: localhost:5432

## Useful Commands

### Stop all services
```bash
docker-compose down
```

### Stop and remove volumes (removes database data)
```bash
docker-compose down -v
```

### Rebuild a specific service
```bash
docker-compose up --build backend -d
docker-compose up --build frontend -d
```

### Restart a service
```bash
docker-compose restart backend
docker-compose restart frontend
```

### Execute commands inside a container
```bash
# Backend shell
docker-compose exec backend sh

# Frontend shell
docker-compose exec frontend sh

# Database shell
docker-compose exec db psql -U postgres -d apartment_management
```

### Seed the database
```bash
docker-compose exec backend python seed_data.py
```

## Environment Variables

Copy `.env.example` to `.env` and modify as needed:
```bash
cp .env.example .env
```

## Troubleshooting

### Backend not connecting to database
```bash
# Check if database is healthy
docker-compose ps

# Check database logs
docker-compose logs db

# Restart backend after database is ready
docker-compose restart backend
```

### Frontend not loading
```bash
# Check frontend logs
docker-compose logs frontend

# Rebuild frontend
docker-compose up --build frontend -d
```

### Port already in use
```bash
# Find and kill the process using the port
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change the port in docker-compose.yml
```

### Clean rebuild (nuclear option)
```bash
docker-compose down -v
docker system prune -af
docker-compose up --build -d
```

## Production Deployment

For production, update the following:
1. Change `SECRET_KEY` in `.env`
2. Change `POSTGRES_PASSWORD` in `.env`
3. Set `FLASK_ENV=production`
4. Use a production WSGI server (gunicorn) instead of Flask development server
5. Build frontend in production mode
6. Set up proper SSL/TLS certificates
7. Use a reverse proxy (nginx)

## Network Architecture

```
┌─────────────────┐
│   Frontend      │ :4200
│   (Angular)     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Backend       │ :5000
│   (Flask)       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Database      │ :5432
│   (PostgreSQL)  │
└─────────────────┘
```

All services communicate via the `app-network` Docker network.

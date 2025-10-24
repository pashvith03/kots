# Application Architecture & Flow

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Angular Frontend (Port 4200)              │  │
│  │                                                         │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │  │
│  │  │   Login/     │  │   Dealer     │  │   Resident   │ │  │
│  │  │  Register    │  │  Dashboard   │  │  Dashboard   │ │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │  │
│  │         │                 │                  │          │  │
│  │         └─────────────────┴──────────────────┘          │  │
│  │                           │                              │  │
│  │                  ┌────────▼────────┐                    │  │
│  │                  │  Auth Service   │                    │  │
│  │                  │  API Service    │                    │  │
│  │                  └────────┬────────┘                    │  │
│  └─────────────────────────┬┬┴──────────────────────────┘  │
└──────────────────────────┬─┼┼────────────────────────────┘
                           │ ││
                      HTTP │ ││ JSON
                           │ ││
┌──────────────────────────▼─▼▼────────────────────────────┐
│              Flask Backend (Port 5000)                     │
│  ┌─────────────────────────────────────────────────────┐  │
│  │                  main.py (Routes)                    │  │
│  │                                                       │  │
│  │  /register  /login  /towers  /flats  /amenities     │  │
│  │  /bookings                                           │  │
│  └──────────────────────┬────────────────────────────┬──┘  │
│                         │                            │     │
│  ┌──────────────────────▼────────┐  ┌───────────────▼───┐ │
│  │     models.py (ORM)            │  │  databaseconfig.py│ │
│  │  User, Tower, Flat,            │  │                   │ │
│  │  Amenity, Booking, Payment     │  │  DB Connection    │ │
│  └──────────────────────┬─────────┘  └───────────────┬───┘ │
└─────────────────────────┼──────────────────────────┬─┼─────┘
                          │                          │ │
                          │                          │ │
┌─────────────────────────▼──────────────────────────▼─▼─────┐
│                 PostgreSQL Database                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │  users   │ │  towers  │ │  flats   │ │amenities │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│  ┌──────────┐ ┌──────────┐                                 │
│  │ bookings │ │ payments │                                 │
│  └──────────┘ └──────────┘                                 │
└─────────────────────────────────────────────────────────────┘
```

## User Flow Diagrams

### Registration & Login Flow

```
┌──────────┐
│  Start   │
└────┬─────┘
     │
     ▼
┌─────────────────┐
│ Visit /register │
└────┬────────────┘
     │
     ▼
┌──────────────────────┐      ┌──────────────────┐
│  Fill Registration   │─────▶│  Select Role:    │
│       Form           │      │  • Resident      │
└──────────────────────┘      │  • Dealer/Admin  │
     │                        └──────────────────┘
     │
     ▼
┌──────────────────────┐
│  POST /register      │
└────┬─────────────────┘
     │
     ├─────── Success ─────┐
     │                      ▼
     │              ┌──────────────┐
     │              │ Redirect to  │
     │              │   /login     │
     │              └──────────────┘
     │                      │
     └────── Error ─────┐   │
                        ▼   ▼
                ┌────────────────┐
                │  Enter Email & │
                │    Password    │
                └────┬───────────┘
                     │
                     ▼
                ┌──────────────────┐
                │  POST /login     │
                └────┬─────────────┘
                     │
         ┌───────────┴───────────┐
         │                       │
    Role: Admin             Role: User
         │                       │
         ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│ Dealer          │     │ Resident        │
│ Dashboard       │     │ Dashboard       │
└─────────────────┘     └─────────────────┘
```

### Dealer Dashboard Flow

```
┌─────────────────────────┐
│   Dealer Dashboard      │
└───────┬─────────────────┘
        │
        ├─── Tab 1: Towers ─────┐
        │                        ▼
        │               ┌──────────────────┐
        │               │ • View all towers│
        │               │ • Add tower      │
        │               │ • Edit tower     │
        │               │ • Delete tower   │
        │               └──────────────────┘
        │
        ├─── Tab 2: Units ─────┐
        │                       ▼
        │              ┌──────────────────┐
        │              │ • View all units │
        │              │ • Add unit       │
        │              │ • Edit unit      │
        │              │ • Delete unit    │
        │              └──────────────────┘
        │
        ├─── Tab 3: Amenities ─┐
        │                       ▼
        │              ┌──────────────────┐
        │              │ • View amenities │
        │              │ • Add amenity    │
        │              │ • Edit amenity   │
        │              │ • Delete amenity │
        │              └──────────────────┘
        │
        └─── Tab 4: Bookings ──┐
                                ▼
                       ┌──────────────────┐
                       │ • View all       │
                       │   booking        │
                       │   requests       │
                       │ • Approve ✓      │
                       │ • Reject ✗       │
                       └──────────────────┘
```

### Resident Dashboard Flow

```
┌──────────────────────┐
│ Resident Dashboard   │
└──────────┬───────────┘
           │
           ▼
┌────────────────────────┐
│ View: All Towers       │
│ ┌────┐ ┌────┐ ┌────┐  │
│ │Tower│ │Tower│ │Tower│ │
│ │  A  │ │  B  │ │  C  │ │
│ └──┬─┘ └────┘ └────┘  │
└────┼──────────────────┘
     │ Click Tower
     ▼
┌────────────────────────┐
│ View: Units in Tower A │
│ ┌─────┐ ┌─────┐       │
│ │Unit │ │Unit │       │
│ │ 101 │ │ 102 │       │
│ └──┬──┘ └─────┘       │
│    │                   │
│ [Book Unit] ──────┐    │
└────┼──────────────┼───┘
     │ Click Unit   │
     ▼              │
┌────────────────────┐  │
│ View: Amenities    │  │
│ ┌──────┐ ┌──────┐ │  │
│ │ Gym  │ │ Pool │ │  │
│ └──┬───┘ └──────┘ │  │
│    │               │  │
│ [Book Amenity]─┐  │  │
└────────────────┼──┘  │
                 │     │
                 └─────┘
                   │
                   ▼
         ┌──────────────────┐
         │ Booking Modal    │
         │ ┌──────────────┐ │
         │ │ Start Date   │ │
         │ │ End Date     │ │
         │ │ Notes        │ │
         │ └──────────────┘ │
         │   [Submit]       │
         └────┬─────────────┘
              │
              ▼
         ┌──────────────────┐
         │ POST /bookings   │
         │ Status: Pending  │
         └────┬─────────────┘
              │
              ▼
         ┌──────────────────┐
         │ My Bookings      │
         │ ┌──────────────┐ │
         │ │Booking #1    │ │
         │ │Status:Pending│ │
         │ └──────────────┘ │
         └──────────────────┘
              │
              │ Dealer approves
              ▼
         ┌──────────────────┐
         │ Status: Approved │
         └──────────────────┘
```

## Data Models Relationship

```
┌─────────────┐
│    User     │
│─────────────│
│ id          │──┐
│ email       │  │
│ password    │  │
│ role        │  │
└─────────────┘  │
                 │
                 │ current_tenant_id
                 │
┌─────────────┐  │
│   Tower     │  │
│─────────────│  │    ┌─────────────┐
│ id          │──┼───▶│    Flat     │
│ name        │  │    │─────────────│
│ floors      │  │    │ id          │
│ address     │  └───▶│ tenant_id   │
└─────────────┘       │ tower_name  │──┐
                      │ floor       │  │
                      │ type        │  │
                      │ rent        │  │
                      └─────────────┘  │
                                       │
                      ┌─────────────┐  │
                      │  Amenity    │  │
                      │─────────────│  │
                      │ id          │  │
                      │ name        │  │
                      │ type        │  │
                      │ capacity    │  │
                      └─────────────┘  │
                           │           │
                           └───────────┘
                                │
                                │ resource_id
                                ▼
                      ┌─────────────┐
                      │  Booking    │◀───┐
                      │─────────────│    │
                      │ id          │    │
                      │ user_id     │────┘
                      │ resource_id │
                      │ resource_type│
                      │ status      │
                      │ start_date  │
                      │ end_date    │
                      └─────────────┘
```

## Booking Status Lifecycle

```
Resident Creates Booking
         │
         ▼
    ┌─────────┐
    │ PENDING │ ◀──── Initial status when created
    └────┬────┘
         │
         │ Dealer reviews
         │
    ┌────┴────┐
    │         │
    ▼         ▼
┌──────────┐ ┌──────────┐
│ APPROVED │ │ REJECTED │
└──────────┘ └──────────┘
    ✓            ✗
```

## Component Communication

```
┌──────────────────────────────────────────┐
│           Angular Application            │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │         Auth Service               │  │
│  │  • login()                         │  │
│  │  • logout()                        │  │
│  │  • getToken()                      │  │
│  │  • getRole()                       │  │
│  │  • isLoggedIn()                    │  │
│  └──────────────┬─────────────────────┘  │
│                 │                        │
│                 │ Used by                │
│                 │                        │
│  ┌──────────────▼─────────────────────┐  │
│  │         Components                 │  │
│  │  • LoginComponent                  │  │
│  │  • RegisterComponent               │  │
│  │  • DealerDashboardComponent        │  │
│  │  • ResidentDashboardComponent      │  │
│  └──────────────┬─────────────────────┘  │
│                 │                        │
│                 │ Call                   │
│                 │                        │
│  ┌──────────────▼─────────────────────┐  │
│  │         API Service                │  │
│  │  • getTowers()                     │  │
│  │  • getFlats()                      │  │
│  │  • getAmenities()                  │  │
│  │  • getBookings()                   │  │
│  │  • addTower()                      │  │
│  │  • addFlat()                       │  │
│  │  • addAmenity()                    │  │
│  │  • addBooking()                    │  │
│  └──────────────┬─────────────────────┘  │
│                 │                        │
└─────────────────┼────────────────────────┘
                  │ HTTP Requests
                  │
                  ▼
           ┌──────────────┐
           │   Backend    │
           │  Flask API   │
           └──────────────┘
```

## Security Flow

```
┌─────────────┐
│ User Login  │
└──────┬──────┘
       │
       ▼
┌──────────────────┐
│ POST /login      │
│ { email, pwd }   │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Backend verifies │
│ bcrypt check     │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Generate JWT     │
│ with user info   │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Return token +   │
│ role to frontend │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Store in         │
│ localStorage     │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Include token in │
│ future API calls │
└──────────────────┘
```

This architecture provides a clear separation of concerns and enables scalable development!

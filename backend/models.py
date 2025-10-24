from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    first_name = db.Column(db.String(100))
    last_name = db.Column(db.String(100))
    role = db.Column(db.String(20), default='user')  # admin or user
    apartment_number = db.Column(db.String(20))
    phone_number = db.Column(db.String(20))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Flat(db.Model):
    __tablename__ = 'flats'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    number = db.Column(db.String(20), nullable=False)          # flat number like "A101"
    tower_name = db.Column(db.String(50), nullable=False)      # explicitly use tower_name instead of tower
    floor = db.Column(db.Integer, nullable=False)
    type = db.Column(db.String(20), nullable=False)
    area = db.Column(db.Float, nullable=False)
    rent = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(50), nullable=False)          # e.g., "occupied", "available"
    description = db.Column(db.Text, nullable=True)
    current_tenant_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)
    lease_start_date = db.Column(db.DateTime, nullable=True)
    lease_end_date = db.Column(db.DateTime, nullable=True)

    # Optional: relationship with User
    tenant = db.relationship('User', backref='flats', lazy=True)

class Amenity(db.Model):
    __tablename__ = 'amenities'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    description = db.Column(db.Text)
    type = db.Column(db.String(50))
    capacity = db.Column(db.Integer)
    location = db.Column(db.String(150))
    is_available = db.Column(db.Boolean, default=True)

class Booking(db.Model):
    __tablename__ = 'bookings'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'))
    resource_id = db.Column(db.Integer)
    resource_type = db.Column(db.String(50))
    start_date = db.Column(db.DateTime)
    end_date = db.Column(db.DateTime)
    status = db.Column(db.String(50))
    notes = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Payment(db.Model):
    __tablename__ = 'payments'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'))
    flat_id = db.Column(db.Integer, db.ForeignKey('flats.id'))
    amount = db.Column(db.Float)
    type = db.Column(db.String(50))
    status = db.Column(db.String(50))
    due_date = db.Column(db.DateTime)
    paid_date = db.Column(db.DateTime, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Tower(db.Model):
    __tablename__ = 'towers'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    floors = db.Column(db.Integer)
    flats_per_floor = db.Column(db.Integer)
    address = db.Column(db.String(255))
    latitude = db.Column(db.Float)
    longitude = db.Column(db.Float)

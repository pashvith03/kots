from flask import Flask, request, jsonify
from databaseconfig import DatabaseConfig
from models import db, User, Flat, Amenity, Booking, Payment, Tower
from flask_cors import CORS
from bcrypt import checkpw, gensalt, hashpw
from datetime import datetime
import jwt

app = Flask(__name__)
app.config.from_object(DatabaseConfig)
db.init_app(app)


CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

SECRET_KEY = app.config['SECRET_KEY']

# Helper: safe jwt encode that falls back to internal api if top-level encode missing
def jwt_safe_encode(payload, key, algorithm='HS256'):
    try:
        return jwt.encode(payload, key, algorithm=algorithm)
    except AttributeError:
        # fallback: some jwt distributions expose encode under api_jwt
        api = getattr(jwt, 'api_jwt', None)
        if api and hasattr(api, 'encode'):
            return api.encode(payload, key, algorithm=algorithm)
        raise

@app.route('/')
def home():
    return jsonify({'message': 'API is running successfully!'})

# ---------------- USER ROUTES ----------------
@app.route("/register", methods=['POST', 'OPTIONS'])
def register_user():
    if request.method == 'OPTIONS':
        return '', 200
    
    try:
        data = request.get_json()
        if not data:
            return jsonify({'message': 'Invalid JSON'}), 400
        
        required = ['email', 'password', 'first_name', 'last_name']
        missing = [f for f in required if not data.get(f)]
        if missing:
            return jsonify({'message': f'Missing fields: {missing}'}), 400
        
        if User.query.filter_by(email=data['email']).first():
            return jsonify({'message': 'Email already registered'}), 409
        
        hashed_pw = hashpw(data['password'].encode('utf-8'), gensalt())
        new_user = User(
            email=data['email'],
            password=hashed_pw.decode('utf-8'),
            first_name=data['first_name'],
            last_name=data['last_name'],
            role=data.get('role', 'user'),
            apartment_number=data.get('apartment_number'),
            phone_number=data.get('phone_number')
        )
        db.session.add(new_user)
        db.session.commit()
        return jsonify({'message': 'User registered successfully!', 'email': new_user.email}), 201
    except Exception as e:
        db.session.rollback()
        print(f'[REGISTER ERROR] {str(e)}')
        return jsonify({'message': f'Registration failed: {str(e)}'}), 500

@app.route("/login", methods=['POST', 'OPTIONS'])
def login_user():
    if request.method == 'OPTIONS':
        return '', 200
    
    try:
        data = request.get_json()
        if not data:
            return jsonify({'message': 'Invalid JSON'}), 400
        
        if not data.get('email') or not data.get('password'):
            return jsonify({'message': 'Email and password required'}), 400
        
        user = User.query.filter_by(email=data['email']).first()
        if not user:
            return jsonify({'message': 'Invalid username or password!'}), 401
        
        password_hash = user.password.encode('utf-8') if isinstance(user.password, str) else user.password
        if not checkpw(data['password'].encode('utf-8'), password_hash):
            return jsonify({'message': 'Invalid username or password!'}), 401

        token = jwt_safe_encode({'email': user.email, 'role': user.role}, SECRET_KEY, algorithm='HS256')
        return jsonify({'message': 'Login successful!', 'jwt_token': token, 'role': user.role}), 200
    except Exception as e:
        print(f'[LOGIN ERROR] {str(e)}')
        return jsonify({'message': f'Login failed: {str(e)}'}), 500

@app.route('/users', methods=['GET'])
def get_users():
    users = User.query.all()
    return jsonify([{
        'id': u.id, 'email': u.email, 'first_name': u.first_name,
        'last_name': u.last_name, 'role': u.role
    } for u in users])

# ---------------- FLAT ROUTES ----------------
@app.route('/flats', methods=['GET'])
def get_flats():
    flats = Flat.query.all()
    return jsonify([{
        'id': f.id, 
        'number': f.number, 
        'tower_name': f.tower_name,
        'floor': f.floor,
        'type': f.type,
        'area': f.area,
        'rent': f.rent, 
        'status': f.status, 
        'description': f.description
    } for f in flats])

@app.route('/flats', methods=['POST'])
def add_flat():
    data = request.get_json()
    new_flat = Flat(
        number=data['number'],
        tower_name=data['tower_name'],        # updated key
        floor=data['floor'],
        type=data['type'],
        area=data['area'],
        rent=data['rent'],
        status=data['status'],
        description=data.get('description'),
        current_tenant_id=data.get('current_tenant_id'),
        lease_start_date=data.get('lease_start_date'),
        lease_end_date=data.get('lease_end_date')
    )
    db.session.add(new_flat)
    db.session.commit()
    return jsonify({'message': 'Flat added successfully!', 'id': new_flat.id}), 201

@app.route('/flats/<int:id>', methods=['PUT'])
def update_flat(id):
    flat = Flat.query.get_or_404(id)
    data = request.get_json()
    flat.number = data.get('number', flat.number)
    flat.tower_name = data.get('tower_name', flat.tower_name)
    flat.floor = data.get('floor', flat.floor)
    flat.type = data.get('type', flat.type)
    flat.area = data.get('area', flat.area)
    flat.rent = data.get('rent', flat.rent)
    flat.status = data.get('status', flat.status)
    flat.description = data.get('description', flat.description)
    db.session.commit()
    return jsonify({'message': 'Flat updated successfully!'}), 200

@app.route('/flats/<int:id>', methods=['DELETE'])
def delete_flat(id):
    flat = Flat.query.get_or_404(id)
    db.session.delete(flat)
    db.session.commit()
    return jsonify({'message': 'Flat deleted successfully!'}), 200


# ---------------- AMENITIES ----------------
@app.route('/amenities', methods=['GET'])
def get_amenities():
    amenities = Amenity.query.all()
    return jsonify([{
        'id': a.id, 
        'name': a.name, 
        'description': a.description,
        'type': a.type, 
        'capacity': a.capacity,
        'location': a.location,
        'is_available': a.is_available
    } for a in amenities])

@app.route('/amenities', methods=['POST'])
def add_amenity():
    data = request.get_json()
    amenity = Amenity(
        name=data['name'],
        description=data.get('description'),
        type=data['type'],
        capacity=data['capacity'],
        location=data.get('location'),
        is_available=data.get('is_available', True)
    )
    db.session.add(amenity)
    db.session.commit()
    return jsonify({'message': 'Amenity added successfully!', 'id': amenity.id}), 201

@app.route('/amenities/<int:id>', methods=['PUT'])
def update_amenity(id):
    amenity = Amenity.query.get_or_404(id)
    data = request.get_json()
    amenity.name = data.get('name', amenity.name)
    amenity.description = data.get('description', amenity.description)
    amenity.type = data.get('type', amenity.type)
    amenity.capacity = data.get('capacity', amenity.capacity)
    amenity.location = data.get('location', amenity.location)
    amenity.is_available = data.get('is_available', amenity.is_available)
    db.session.commit()
    return jsonify({'message': 'Amenity updated successfully!'}), 200

@app.route('/amenities/<int:id>', methods=['DELETE'])
def delete_amenity(id):
    amenity = Amenity.query.get_or_404(id)
    db.session.delete(amenity)
    db.session.commit()
    return jsonify({'message': 'Amenity deleted successfully!'}), 200

# ---------------- BOOKINGS ----------------
@app.route('/bookings', methods=['GET'])
def get_bookings():
    bookings = Booking.query.all()
    return jsonify([{
        'id': b.id, 
        'user_id': b.user_id, 
        'resource_id': b.resource_id,
        'resource_type': b.resource_type, 
        'start_date': b.start_date.isoformat() if b.start_date else None,
        'end_date': b.end_date.isoformat() if b.end_date else None,
        'status': b.status,
        'notes': b.notes
    } for b in bookings])

@app.route('/bookings/check-availability', methods=['POST'])
def check_booking_availability():
    data = request.get_json()
    start_date = datetime.fromisoformat(data['start_date'])
    end_date = datetime.fromisoformat(data['end_date'])
    resource_id = data['resource_id']
    resource_type = data['resource_type']
    
    # Check for overlapping bookings
    overlapping = Booking.query.filter(
        Booking.resource_id == resource_id,
        Booking.resource_type == resource_type,
        Booking.status.in_(['pending', 'approved']),
        Booking.start_date < end_date,
        Booking.end_date > start_date
    ).first()
    
    if overlapping:
        return jsonify({
            'available': False,
            'message': 'Already booked for this time period',
            'conflicting_booking': {
                'start_date': overlapping.start_date.isoformat(),
                'end_date': overlapping.end_date.isoformat(),
                'status': overlapping.status
            }
        }), 200
    
    return jsonify({'available': True, 'message': 'Available for booking'}), 200

@app.route('/bookings', methods=['POST'])
def add_booking():
    data = request.get_json()
    start_date = datetime.fromisoformat(data['start_date'])
    end_date = datetime.fromisoformat(data['end_date'])
    resource_id = data['resource_id']
    resource_type = data['resource_type']
    
    # Check for overlapping bookings (approved or pending)
    overlapping = Booking.query.filter(
        Booking.resource_id == resource_id,
        Booking.resource_type == resource_type,
        Booking.status.in_(['pending', 'approved']),
        Booking.start_date < end_date,
        Booking.end_date > start_date
    ).first()
    
    if overlapping:
        return jsonify({
            'message': 'Already booked for this time period',
            'error': 'BOOKING_CONFLICT',
            'conflicting_booking': {
                'start_date': overlapping.start_date.isoformat(),
                'end_date': overlapping.end_date.isoformat(),
                'status': overlapping.status
            }
        }), 409  # 409 Conflict status code
    
    booking = Booking(
        user_id=data['user_id'],
        resource_id=resource_id,
        resource_type=resource_type,
        start_date=start_date,
        end_date=end_date,
        status=data['status'],
        notes=data.get('notes')
    )
    db.session.add(booking)
    db.session.commit()
    return jsonify({'message': 'Booking created successfully!', 'id': booking.id}), 201

@app.route('/bookings/<int:id>', methods=['PUT'])
def update_booking(id):
    booking = Booking.query.get_or_404(id)
    data = request.get_json()
    booking.status = data.get('status', booking.status)
    booking.notes = data.get('notes', booking.notes)
    if 'start_date' in data:
        booking.start_date = datetime.fromisoformat(data['start_date'])
    if 'end_date' in data:
        booking.end_date = datetime.fromisoformat(data['end_date'])
    db.session.commit()
    return jsonify({'message': 'Booking updated successfully!'}), 200

# ---------------- PAYMENTS ----------------
@app.route('/payments', methods=['GET'])
def get_payments():
    payments = Payment.query.all()
    return jsonify([{
        'id': p.id, 'user_id': p.user_id, 'amount': p.amount,
        'status': p.status, 'type': p.type
    } for p in payments])

@app.route('/payments', methods=['POST'])
def add_payment():
    data = request.get_json()
    payment = Payment(
        user_id=data['user_id'],
        flat_id=data['flat_id'],
        amount=data['amount'],
        type=data['type'],
        status=data['status'],
        due_date=datetime.fromisoformat(data['due_date']),
        paid_date=datetime.fromisoformat(data['paid_date']) if data.get('paid_date') else None
    )
    db.session.add(payment)
    db.session.commit()
    return jsonify({'message': 'Payment added successfully!'}), 201

# ---------------- TOWERS ----------------
@app.route('/towers', methods=['GET'])
def get_towers():
    towers = Tower.query.all()
    return jsonify([{
        'id': t.id, 
        'name': t.name, 
        'floors': t.floors, 
        'flats_per_floor': t.flats_per_floor,
        'address': t.address,
        'latitude': t.latitude,
        'longitude': t.longitude
    } for t in towers])

@app.route('/towers', methods=['POST'])
def add_tower():
    data = request.get_json()
    tower = Tower(
        name=data['name'],
        floors=data['floors'],
        flats_per_floor=data['flats_per_floor'],
        address=data['address'],
        latitude=data['location']['lat'],
        longitude=data['location']['lng']
    )
    db.session.add(tower)
    db.session.commit()
    return jsonify({'message': 'Tower added successfully!', 'id': tower.id}), 201

@app.route('/towers/<int:id>', methods=['PUT'])
def update_tower(id):
    tower = Tower.query.get_or_404(id)
    data = request.get_json()
    tower.name = data.get('name', tower.name)
    tower.floors = data.get('floors', tower.floors)
    tower.flats_per_floor = data.get('flats_per_floor', tower.flats_per_floor)
    tower.address = data.get('address', tower.address)
    if 'location' in data:
        tower.latitude = data['location']['lat']
        tower.longitude = data['location']['lng']
    db.session.commit()
    return jsonify({'message': 'Tower updated successfully!'}), 200

@app.route('/towers/<int:id>', methods=['DELETE'])
def delete_tower(id):
    tower = Tower.query.get_or_404(id)
    db.session.delete(tower)
    db.session.commit()
    return jsonify({'message': 'Tower deleted successfully!'}), 200

if __name__ == "__main__":
    with app.app_context():
        # db.drop_all()
        db.create_all()
    app.run(host='0.0.0.0', port=5000, debug=True)

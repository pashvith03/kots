# Backend API Enhancement Suggestions

The current backend is missing some important endpoints for full CRUD functionality. Here are the suggested additions to `backend/main.py`:

## Missing Endpoints

### Towers
```python
# Update Tower
@app.route('/towers/<int:id>', methods=['PUT'])
def update_tower(id):
    data = request.get_json()
    tower = Tower.query.get(id)
    if not tower:
        return jsonify({'message': 'Tower not found'}), 404
    
    tower.name = data.get('name', tower.name)
    tower.floors = data.get('floors', tower.floors)
    tower.flats_per_floor = data.get('flats_per_floor', tower.flats_per_floor)
    tower.address = data.get('address', tower.address)
    if 'location' in data:
        tower.latitude = data['location'].get('lat', tower.latitude)
        tower.longitude = data['location'].get('lng', tower.longitude)
    
    db.session.commit()
    return jsonify({'message': 'Tower updated successfully!'}), 200

# Delete Tower
@app.route('/towers/<int:id>', methods=['DELETE'])
def delete_tower(id):
    tower = Tower.query.get(id)
    if not tower:
        return jsonify({'message': 'Tower not found'}), 404
    
    db.session.delete(tower)
    db.session.commit()
    return jsonify({'message': 'Tower deleted successfully!'}), 200
```

### Flats/Units
```python
# Update Flat
@app.route('/flats/<int:id>', methods=['PUT'])
def update_flat(id):
    data = request.get_json()
    flat = Flat.query.get(id)
    if not flat:
        return jsonify({'message': 'Flat not found'}), 404
    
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

# Delete Flat
@app.route('/flats/<int:id>', methods=['DELETE'])
def delete_flat(id):
    flat = Flat.query.get(id)
    if not flat:
        return jsonify({'message': 'Flat not found'}), 404
    
    db.session.delete(flat)
    db.session.commit()
    return jsonify({'message': 'Flat deleted successfully!'}), 200

# Get Flats by Tower
@app.route('/flats/tower/<string:tower_name>', methods=['GET'])
def get_flats_by_tower(tower_name):
    flats = Flat.query.filter_by(tower_name=tower_name).all()
    return jsonify([{
        'id': f.id, 'number': f.number, 'tower_name': f.tower_name,
        'floor': f.floor, 'type': f.type, 'area': f.area,
        'rent': f.rent, 'status': f.status, 'description': f.description
    } for f in flats])
```

### Amenities
```python
# Update Amenity
@app.route('/amenities/<int:id>', methods=['PUT'])
def update_amenity(id):
    data = request.get_json()
    amenity = Amenity.query.get(id)
    if not amenity:
        return jsonify({'message': 'Amenity not found'}), 404
    
    amenity.name = data.get('name', amenity.name)
    amenity.description = data.get('description', amenity.description)
    amenity.type = data.get('type', amenity.type)
    amenity.capacity = data.get('capacity', amenity.capacity)
    amenity.location = data.get('location', amenity.location)
    amenity.is_available = data.get('is_available', amenity.is_available)
    
    db.session.commit()
    return jsonify({'message': 'Amenity updated successfully!'}), 200

# Delete Amenity
@app.route('/amenities/<int:id>', methods=['DELETE'])
def delete_amenity(id):
    amenity = Amenity.query.get(id)
    if not amenity:
        return jsonify({'message': 'Amenity not found'}), 404
    
    db.session.delete(amenity)
    db.session.commit()
    return jsonify({'message': 'Amenity deleted successfully!'}), 200
```

### Bookings
```python
# Update Booking Status
@app.route('/bookings/<int:id>', methods=['PUT'])
def update_booking(id):
    data = request.get_json()
    booking = Booking.query.get(id)
    if not booking:
        return jsonify({'message': 'Booking not found'}), 404
    
    booking.status = data.get('status', booking.status)
    booking.notes = data.get('notes', booking.notes)
    
    db.session.commit()
    return jsonify({'message': 'Booking updated successfully!'}), 200

# Get Bookings by User
@app.route('/bookings/user/<int:user_id>', methods=['GET'])
def get_user_bookings(user_id):
    bookings = Booking.query.filter_by(user_id=user_id).all()
    return jsonify([{
        'id': b.id, 'user_id': b.user_id, 'resource_id': b.resource_id,
        'resource_type': b.resource_type, 'status': b.status,
        'start_date': b.start_date.isoformat(), 'end_date': b.end_date.isoformat(),
        'notes': b.notes
    } for b in bookings])

# Delete Booking
@app.route('/bookings/<int:id>', methods=['DELETE'])
def delete_booking(id):
    booking = Booking.query.get(id)
    if not booking:
        return jsonify({'message': 'Booking not found'}), 404
    
    db.session.delete(booking)
    db.session.commit()
    return jsonify({'message': 'Booking deleted successfully!'}), 200
```

### User Profile
```python
# Get Current User Profile (requires authentication middleware)
@app.route('/user/profile', methods=['GET'])
def get_user_profile():
    # You'll need to implement JWT token verification here
    # For now, this is a placeholder
    token = request.headers.get('Authorization')
    if not token:
        return jsonify({'message': 'No token provided'}), 401
    
    # Decode token and get user_email
    # user = User.query.filter_by(email=decoded_email).first()
    # return user data
    pass
```

## Frontend Service Updates

Once these endpoints are added to the backend, update the `api.service.ts` file:

```typescript
// In api.service.ts

// Tower operations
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

// Flat operations
updateFlat(id: number, flat: Flat): Observable<any> {
  return this.http.put(`${this.apiUrl}/flats/${id}`, flat);
}

deleteFlat(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/flats/${id}`);
}

getFlatsByTower(towerName: string): Observable<Flat[]> {
  return this.http.get<Flat[]>(`${this.apiUrl}/flats/tower/${towerName}`);
}

// Amenity operations
updateAmenity(id: number, amenity: Amenity): Observable<any> {
  return this.http.put(`${this.apiUrl}/amenities/${id}`, amenity);
}

deleteAmenity(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/amenities/${id}`);
}

// Booking operations
updateBooking(id: number, booking: Partial<Booking>): Observable<any> {
  return this.http.put(`${this.apiUrl}/bookings/${id}`, booking);
}

deleteBooking(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/bookings/${id}`);
}

getUserBookings(userId: number): Observable<Booking[]> {
  return this.http.get<Booking[]>(`${this.apiUrl}/bookings/user/${userId}`);
}
```

## CORS Configuration

Make sure CORS is properly configured in your backend to allow these HTTP methods:

```python
from flask_cors import CORS

app = Flask(__name__)
CORS(app, resources={
    r"/*": {
        "origins": "*",
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"]
    }
})
```

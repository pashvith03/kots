from main import app
from models import db, Tower, Flat, Amenity
from datetime import datetime

def seed_data():
    with app.app_context():
        print("Starting to seed data...")
        
        # Clear existing data (optional - comment out if you want to keep existing data)
        # Tower.query.delete()
        # Flat.query.delete()
        # Amenity.query.delete()
        # db.session.commit()
        # print("Cleared existing data")
        
        # Create 10 Towers
        towers_data = [
            {'name': 'Sunrise Tower', 'floors': 15, 'flats_per_floor': 8, 'address': '123 Main Street, Downtown', 'latitude': 40.7128, 'longitude': -74.0060},
            {'name': 'Ocean View', 'floors': 20, 'flats_per_floor': 6, 'address': '456 Beach Road, Seaside', 'latitude': 40.7589, 'longitude': -73.9851},
            {'name': 'Green Valley', 'floors': 12, 'flats_per_floor': 10, 'address': '789 Valley Drive, Hillside', 'latitude': 40.7614, 'longitude': -73.9776},
            {'name': 'Sky Heights', 'floors': 25, 'flats_per_floor': 5, 'address': '321 Cloud Avenue, Uptown', 'latitude': 40.7489, 'longitude': -73.9680},
            {'name': 'Golden Gate', 'floors': 18, 'flats_per_floor': 7, 'address': '654 Golden Street, Midtown', 'latitude': 40.7580, 'longitude': -73.9855},
            {'name': 'Palm Paradise', 'floors': 10, 'flats_per_floor': 12, 'address': '987 Palm Boulevard, Coastal', 'latitude': 40.7549, 'longitude': -73.9840},
            {'name': 'Diamond Plaza', 'floors': 22, 'flats_per_floor': 6, 'address': '147 Diamond Road, Central', 'latitude': 40.7589, 'longitude': -73.9790},
            {'name': 'Royal Residency', 'floors': 16, 'flats_per_floor': 8, 'address': '258 Royal Lane, Westside', 'latitude': 40.7614, 'longitude': -73.9845},
            {'name': 'Maple Gardens', 'floors': 14, 'flats_per_floor': 9, 'address': '369 Maple Street, Eastside', 'latitude': 40.7489, 'longitude': -73.9720},
            {'name': 'Crystal Heights', 'floors': 30, 'flats_per_floor': 4, 'address': '741 Crystal Avenue, Heights', 'latitude': 40.7580, 'longitude': -73.9680}
        ]
        
        towers = []
        for data in towers_data:
            tower = Tower(**data)
            db.session.add(tower)
            towers.append(tower)
        
        db.session.commit()
        print(f"Added {len(towers)} towers")
        
        # Create 10 Flats/Units
        flats_data = [
            {'number': 'A101', 'tower_name': 'Sunrise Tower', 'floor': 1, 'type': '2BHK', 'area': 1200, 'rent': 2500, 'status': 'available', 'description': 'Spacious 2 bedroom apartment with balcony'},
            {'number': 'B205', 'tower_name': 'Ocean View', 'floor': 2, 'type': '3BHK', 'area': 1800, 'rent': 3500, 'status': 'available', 'description': 'Luxury 3 bedroom with ocean view'},
            {'number': 'C303', 'tower_name': 'Green Valley', 'floor': 3, 'type': '1BHK', 'area': 800, 'rent': 1500, 'status': 'available', 'description': 'Cozy 1 bedroom studio apartment'},
            {'number': 'D402', 'tower_name': 'Sky Heights', 'floor': 4, 'type': '4BHK', 'area': 2500, 'rent': 5000, 'status': 'available', 'description': 'Premium 4 bedroom penthouse style'},
            {'number': 'E501', 'tower_name': 'Golden Gate', 'floor': 5, 'type': '2BHK', 'area': 1300, 'rent': 2800, 'status': 'available', 'description': 'Modern 2 bedroom with city view'},
            {'number': 'F108', 'tower_name': 'Palm Paradise', 'floor': 1, 'type': '3BHK', 'area': 1900, 'rent': 3800, 'status': 'available', 'description': 'Spacious 3 bedroom with garden access'},
            {'number': 'G710', 'tower_name': 'Diamond Plaza', 'floor': 7, 'type': '2BHK', 'area': 1400, 'rent': 3000, 'status': 'available', 'description': 'Corner unit with extra windows'},
            {'number': 'H315', 'tower_name': 'Royal Residency', 'floor': 3, 'type': '3BHK', 'area': 2000, 'rent': 4000, 'status': 'available', 'description': 'Luxury apartment with premium fittings'},
            {'number': 'I902', 'tower_name': 'Maple Gardens', 'floor': 9, 'type': '1BHK', 'area': 900, 'rent': 1800, 'status': 'available', 'description': 'High floor 1 bedroom with great views'},
            {'number': 'J1205', 'tower_name': 'Crystal Heights', 'floor': 12, 'type': '4BHK', 'area': 3000, 'rent': 6000, 'status': 'available', 'description': 'Ultra-luxury penthouse apartment'}
        ]
        
        flats = []
        for data in flats_data:
            flat = Flat(**data)
            db.session.add(flat)
            flats.append(flat)
        
        db.session.commit()
        print(f"Added {len(flats)} flats/units")
        
        # Create 10 Amenities
        amenities_data = [
            {'name': 'Swimming Pool', 'description': 'Olympic size swimming pool with lifeguard', 'type': 'Recreation', 'capacity': 50, 'location': 'Ground Floor, Building A', 'is_available': True},
            {'name': 'Gym & Fitness Center', 'description': 'Fully equipped gym with modern equipment', 'type': 'Fitness', 'capacity': 30, 'location': '1st Floor, Building B', 'is_available': True},
            {'name': 'Tennis Court', 'description': 'Professional tennis court with lighting', 'type': 'Sports', 'capacity': 4, 'location': 'Outdoor Area', 'is_available': True},
            {'name': 'Community Hall', 'description': 'Large hall for events and gatherings', 'type': 'Event', 'capacity': 200, 'location': '2nd Floor, Main Building', 'is_available': True},
            {'name': 'Kids Play Area', 'description': 'Safe and fun play area for children', 'type': 'Recreation', 'capacity': 25, 'location': 'Garden Area', 'is_available': True},
            {'name': 'Yoga Studio', 'description': 'Peaceful yoga and meditation studio', 'type': 'Wellness', 'capacity': 20, 'location': '3rd Floor, Building C', 'is_available': True},
            {'name': 'BBQ Area', 'description': 'Outdoor barbecue and picnic area', 'type': 'Recreation', 'capacity': 15, 'location': 'Rooftop, Building A', 'is_available': True},
            {'name': 'Library & Reading Room', 'description': 'Quiet reading space with book collection', 'type': 'Education', 'capacity': 30, 'location': '1st Floor, Building D', 'is_available': True},
            {'name': 'Indoor Games Room', 'description': 'Table tennis, pool table, and board games', 'type': 'Recreation', 'capacity': 20, 'location': 'Basement, Main Building', 'is_available': True},
            {'name': 'Business Center', 'description': 'Co-working space with high-speed internet', 'type': 'Work', 'capacity': 15, 'location': '2nd Floor, Building E', 'is_available': True}
        ]
        
        amenities = []
        for data in amenities_data:
            amenity = Amenity(**data)
            db.session.add(amenity)
            amenities.append(amenity)
        
        db.session.commit()
        print(f"Added {len(amenities)} amenities")
        
        print("\n=== Data Seeding Complete ===")
        print(f"Total Towers: {Tower.query.count()}")
        print(f"Total Flats: {Flat.query.count()}")
        print(f"Total Amenities: {Amenity.query.count()}")
        print("=============================")

if __name__ == '__main__':
    seed_data()

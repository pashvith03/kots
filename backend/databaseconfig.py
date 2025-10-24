import os

class DatabaseConfig:
    # Use DATABASE_URL from environment variable if available, otherwise use default
    SQLALCHEMY_DATABASE_URI = os.getenv(
        'DATABASE_URL', 
        'postgresql://postgres:admin@host.docker.internal:5432/dbname'
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = os.getenv('SECRET_KEY', 'maxx')




"""
MongoDB Connection Manager
Manages database connections and provides access to collections.
"""

from pymongo import MongoClient
from pymongo.database import Database
from typing import Optional
import os
from dotenv import load_dotenv

load_dotenv()

class DatabaseManager:
    """Singleton database manager for MongoDB connections."""

    _instance: Optional['DatabaseManager'] = None
    _client: Optional[MongoClient] = None
    _db: Optional[Database] = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(DatabaseManager, cls).__new__(cls)
        return cls._instance

    def __init__(self):
        """Initialize database connection if not already initialized."""
        if self._client is None:
            self._connect()

    def _connect(self):
        """Establish MongoDB connection."""
        try:
            mongodb_uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017/")
            db_name = os.getenv("MONGODB_DB_NAME", "chefos")

            self._client = MongoClient(mongodb_uri)
            self._db = self._client[db_name]

            # Test connection
            self._client.server_info()
            print(f"✅ MongoDB connected successfully to database: {db_name}")

        except Exception as e:
            print(f"❌ MongoDB connection failed: {str(e)}")
            raise

    def get_database(self) -> Database:
        """Get database instance."""
        if self._db is None:
            self._connect()
        return self._db

    def get_collection(self, collection_name: str):
        """Get a specific collection from the database."""
        return self.get_database()[collection_name]

    def close(self):
        """Close database connection."""
        if self._client:
            self._client.close()
            print("🔌 MongoDB connection closed")


# Global database instance
db_manager = DatabaseManager()

def get_db() -> Database:
    """
    Dependency function to get database instance.
    Use this in FastAPI endpoints with Depends(get_db)
    """
    return db_manager.get_database()

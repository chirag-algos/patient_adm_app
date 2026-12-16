import os
from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI")
if not MONGODB_URI:
    raise RuntimeError("MONGODB_URI environment variable is required")

client = MongoClient(MONGODB_URI)
db = client["hospital_admission_db"]
patients_col = db["patients"]
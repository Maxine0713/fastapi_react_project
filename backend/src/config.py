from dotenv import load_dotenv
import os
from pathlib import Path

load_dotenv(dotenv_path=".env")

HOST = os.getenv("HOST", "localhost")
PORT = int(os.getenv("PORT", 8000))
FRONTEND_URL = os.getenv("FRONTEND_URL", f"http://{HOST}:3000")


STAFF_FILE_PATH = Path("src/data/staff.json")

PREFIXV1 = "/api/v1"

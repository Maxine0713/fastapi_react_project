import uvicorn
from src.config import HOST,PORT 
if __name__ == "__main__":
    uvicorn.run("src.app:app", host=HOST, port=PORT, reload=False)

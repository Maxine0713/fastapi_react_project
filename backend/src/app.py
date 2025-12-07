from fastapi import FastAPI

# CORS 中介軟體
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import mimetypes
import os
from src.config import FRONTEND_URL, PREFIXV1

# API路由
from src.routes import test

app = FastAPI()

# 允許的前端來源清單
origins = [
    "http://127.0.0.1:8000",  # 本地測試
    FRONTEND_URL,  # 前端測試網址
    # 部署後的正式網址
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # 允許的來源
    allow_credentials=True,  # 允許 Cookie / JWT
    allow_methods=["*"],  # 允許所有 HTTP 方法
    allow_headers=["*"],  # 允許所有 header
)

# 掛載 API 路由

app.include_router(test.router, prefix=PREFIXV1)


# 掛載前端靜態檔案（僅處理 assets 資料夾）
app.mount("/assets", StaticFiles(directory="../frontend/dist/assets"), name="assets")


# SPA 路由 fallback - 支援 BrowserRouter
@app.get("/{full_path:path}")
async def spa_fallback(full_path: str):
    # API 路徑直接回 Not Found
    if full_path.startswith("api"):
        return {"detail": "Not Found"}

    # 處理靜態檔案請求（如 favicon.ico, robots.txt 等）
    if "." in full_path.split("/")[-1]:
        file_path = os.path.join(
            os.path.dirname(__file__), "../../frontend/dist", full_path
        )
        if os.path.exists(file_path):
            mime_type, _ = mimetypes.guess_type(file_path)
            return FileResponse(file_path, media_type=mime_type)

    # 所有其他路徑（包括 React Router 路徑）都返回 index.html
    index_path = os.path.join(
        os.path.dirname(__file__), "../../frontend/dist/index.html"
    )
    return FileResponse(index_path)

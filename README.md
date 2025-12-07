本專案為全端應用，包含：
- **後端**：Python (FastAPI)，RESTful API，位於 `backend/`
- **前端**：React + Vite，位於 `frontend/`

---

## 專案結構

```
customer-stable-project/
├── backend/    # 後端 API 服務
├── frontend/   # 前端網頁
└── README.md   # 專案總覽
```

---

## 快速啟動

### 後端 Backend
1. 進入 `backend/`
2. 建立虛擬環境（建議）：
   ```bash
   python -m venv venv
   source venv/bin/activate  # macOS/Linux
   # 或 venv\Scripts\activate  # Windows
   ```
3. 安裝依賴：
   ```bash
   pip install -r requirements.txt
   ```
4. 複製 `.env.example` 為 `.env` 並設定

### 前端 Frontend
1. 進入 `frontend/`
2. 安裝依賴：`npm install`
3. 複製 `.env.example` 為 `.env` 並設定

### 掛載網站至FastAPI
後端 FastAPI 會自動掛載前端打包後的靜態檔案（`frontend/dist/assets`），並支援 SPA fallback。

#### 操作步驟：
1. 先在前端專案資料夾執行打包，產生 `dist` 靜態檔案：
   ```bash
   cd frontend
   npm run build
   # 產生 dist 資料夾，靜態檔案位於 dist/assets
   ```
2. 回到 backend，啟動 FastAPI 服務：
   ```bash
   python run.py
   ```
3. 此時可直接透過 FastAPI 伺服器存取 `/assets` 路徑下的前端靜態資源。
4. 若使用 SPA 路由，未命中的路徑會自動 fallback 至前端 `index.html`，確保前端路由可正常運作。

### 驗證啟動成功
- 確認後端服務是否成功啟動，瀏覽 `http://127.0.0.1:8000/docs` 查看 API 文件。
- 前端畫面，瀏覽 `http://127.0.0.1:8000`
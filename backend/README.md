# Backend 說明文件

本資料夾為後端 API 服務，採用 Python FastAPI 框架開發，並支援 CORS、靜態檔案服務與 RESTful API。

---

## 專案結構

```
backend/
├── requirements.txt   # 依賴套件
├── run.py             # 啟動入口
├── src/
│   ├── app.py         # FastAPI 主程式
│   ├── config.py      # 設定檔與環境變數
│   └── routes/        # API 路由
│       └── test.py    # 範例 API
└── README.md          # 本說明文件
```

---

## 快速啟動

1. 安裝依賴：
   ```bash
   pip install -r requirements.txt
   ```
2. 複製環境變數範本並設定：
   ```bash
   cp .env.example .env
   ```
3. 啟動服務：
   ```bash
   python run.py
   ```

---

## API 測試
- 啟動後可訪問 `/api/v1/test` 取得測試回應。
- 跨域來源請依 `src/config.py` 設定。

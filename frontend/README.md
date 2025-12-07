# 前端說明文件 (Frontend)

本資料夾為 React + Vite 前端專案，支援現代化開發流程、路由、API 串接與 UI 元件。

---

## 主要技術
- React 19
- Vite 7
- React Router 7
- Redux Toolkit
- Axios
- Bootstrap 5 / Bootstrap Icons

---

## 專案結構

```
frontend/
├── public/                # 靜態資源
├── src/                   # 前端原始碼
│   ├── api/               # API 請求封裝
│   ├── layouts/           # 版型元件
│   ├── pages/             # 各頁面
│   ├── routers/           # 路由設定
│   ├── ui-component/      # 共用 UI 元件
│   ├── App.jsx            # 入口元件
│   └── main.jsx           # 進入點
├── package.json           # 套件管理
├── vite.config.js         # Vite 設定
├── jsconfig.json          # 路徑別名設定
└── README.md              # 本說明文件
```

---

## 快速啟動

1. 安裝依賴：
   ```bash
   npm install
   ```
2. 複製環境變數範本並設定：
   ```bash
   cp .env.example .env
   ```
3. 啟動開發伺服器：
   ```bash
   npm run dev
   ```


---

## 主要指令
- `npm run dev`：啟動開發伺服器
- `npm run build`：打包專案



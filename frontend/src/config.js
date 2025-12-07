// src/config.js
export const API_BASE_URL = import.meta.env.VITE_API_URL;

export const CASE_STATUS_OPTIONS = [
  { value: "normal", label: "正常", color: "success" },  // 綠色
  { value: "warning", label: "觀察", color: "warning" },  // 黃色
  { value: "abnormal", label: "異常", color: "danger" }   // 紅色
];

export const ROLE_CONFIG_OPTIONS = [
  { value: "admin", label: '管理者', badge: 'primary' },
  { value: "viewer", label: '使用者', badge: 'secondary' }
];
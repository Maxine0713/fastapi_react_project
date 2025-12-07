import axios from "axios";
import { API_BASE_URL } from '@/config';

const api = axios.create({
  baseURL: `${API_BASE_URL}/test`, // FastAPI 伺服器位址
  withCredentials: true,           // 允許跨域攜帶 Cookie
});
// 統一回應攔截器，處理成功與錯誤
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // 若有回應則回傳後端錯誤內容，否則回傳網路錯誤
    if (error.response) {
      return Promise.resolve({
        message: error.response.data?.message || '伺服器錯誤',
        status: error.response.data?.status || 'error',
        code: error.response.status
      });
    } else {
      return Promise.resolve({
        message: 'Network Error',
        status: 'error',
        code: 0
      });
    }
  }
);


export const getTest = async () => {
  const res = await api.get("");
  if (res.status === "error" || res.code >= 400) {
    window.alert(res.message || "發生錯誤");
    return null;
  }
  return res;
}
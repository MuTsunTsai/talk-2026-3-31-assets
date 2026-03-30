import axios, { AxiosInstance, AxiosError } from "axios";
import { API_BASE_URL } from "../utils/constants";

// 建立 axios 實例，設定基礎路徑與逾時時間
const apiClient: AxiosInstance = axios.create({
	baseURL: API_BASE_URL,
	timeout: 15000,
	headers: {
		"Content-Type": "application/json",
	},
});

// 請求攔截器：自動附加認證 Token
apiClient.interceptors.request.use(
	(config) => {
		const token = localStorage.getItem("auth_token");
		if (token && config.headers) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

// 回應攔截器：統一處理錯誤
apiClient.interceptors.response.use(
	(response) => {
		return response;
	},
	(error: AxiosError) => {
		if (error.response) {
			const { status } = error.response;

			// 401 未授權：清除 Token 並導向登入頁
			if (status === 401) {
				localStorage.removeItem("auth_token");
				localStorage.removeItem("current_user");
				window.location.href = "/login";
			}

			// 403 權限不足
			if (status === 403) {
				console.error("[API] 權限不足，無法存取此資源");
			}

			// 500 伺服器錯誤
			if (status >= 500) {
				console.error("[API] 伺服器發生錯誤，請稍後再試");
			}
		} else if (error.request) {
			// 請求已發出但沒有收到回應
			console.error("[API] 網路連線失敗，請檢查網路狀態");
		}

		return Promise.reject(error);
	}
);

export default apiClient;

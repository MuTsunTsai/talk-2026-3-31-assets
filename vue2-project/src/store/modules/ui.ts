// UI 模組 - 處理介面狀態，包含側邊欄、主題、Toast 訊息、麵包屑與彈窗
import { Module } from "vuex";
import { UiState, RootState, Toast, Breadcrumb } from "@/store/types";

// 用於產生 Toast 唯一 ID 的計數器
let toastId = 0;

const state: UiState = {
	sidebarCollapsed: false,
	theme: "light",
	toasts: [],
	breadcrumbs: [],
	activeModal: null,
};

const ui: Module<UiState, RootState> = {
	namespaced: true,

	state,

	mutations: {
		// 切換側邊欄收合狀態
		TOGGLE_SIDEBAR(state) {
			state.sidebarCollapsed = !state.sidebarCollapsed;
		},

		// 設定主題
		SET_THEME(state, theme: "light" | "dark") {
			state.theme = theme;
		},

		// 新增 Toast 訊息
		ADD_TOAST(state, toast: Toast) {
			state.toasts.push(toast);
		},

		// 移除 Toast 訊息
		REMOVE_TOAST(state, toastId: string) {
			state.toasts = state.toasts.filter(t => t.id !== toastId);
		},

		// 設定麵包屑導航
		SET_BREADCRUMBS(state, breadcrumbs: Breadcrumb[]) {
			state.breadcrumbs = breadcrumbs;
		},

		// 設定當前啟用的彈窗
		SET_ACTIVE_MODAL(state, modalName: string | null) {
			state.activeModal = modalName;
		},
	},

	actions: {
		// 切換側邊欄
		toggleSidebar({ commit }) {
			commit("TOGGLE_SIDEBAR");
		},

		// 設定主題
		setTheme({ commit }, theme: "light" | "dark") {
			commit("SET_THEME", theme);
		},

		// 切換主題（深色 ↔ 淺色）
		toggleTheme({ commit, state }) {
			const newTheme = state.theme === "light" ? "dark" : "light";
			commit("SET_THEME", newTheme);
		},

		// 設定麵包屑導航
		setBreadcrumbs({ commit }, breadcrumbs: Breadcrumb[]) {
			commit("SET_BREADCRUMBS", breadcrumbs);
		},

		// 顯示 Toast 訊息，並在指定時間後自動消失
		showToast({ commit }, payload: { message: string; type?: Toast["type"]; duration?: number }) {
			const id = String(++toastId);
			const toast: Toast = {
				id,
				message: payload.message,
				type: payload.type || "info",
				duration: payload.duration || 3000,
			};

			commit("ADD_TOAST", toast);

			// 設定自動消失計時器
			setTimeout(() => {
				commit("REMOVE_TOAST", id);
			}, toast.duration);
		},

		// 手動關閉 Toast 訊息
		dismissToast({ commit }, toastId: string) {
			commit("REMOVE_TOAST", toastId);
		},
	},

	getters: {
		// 是否為深色主題
		isDarkTheme(state): boolean {
			return state.theme === "dark";
		},

		// 取得當前麵包屑導航
		currentBreadcrumbs(state): Breadcrumb[] {
			return state.breadcrumbs;
		},
	},
};

export default ui;

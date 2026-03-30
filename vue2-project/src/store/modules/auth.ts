// 認證模組 - 處理使用者登入、註冊、登出等認證邏輯
import { Module } from "vuex";
import { AuthState, RootState } from "@/store/types";
import { User } from "@/types/models";
import { UserRole } from "@/types/enums";
import * as authService from "@/services/auth.service";

const state: AuthState = {
	user: null,
	token: "",
	isAuthenticated: false,
	loginError: "",
};

const auth: Module<AuthState, RootState> = {
	namespaced: true,

	state,

	mutations: {
		// 設定當前使用者
		SET_USER(state, user: User | null) {
			state.user = user;
			state.isAuthenticated = !!user;
		},

		// 設定認證 Token
		SET_TOKEN(state, token: string) {
			state.token = token;
		},

		// 清除認證資訊
		CLEAR_AUTH(state) {
			state.user = null;
			state.token = "";
			state.isAuthenticated = false;
			state.loginError = "";
		},

		// 設定登入錯誤訊息
		SET_LOGIN_ERROR(state, error: string) {
			state.loginError = error;
		},
	},

	actions: {
		// 使用者登入
		async login({ commit }, credentials: { email: string; password: string }) {
			try {
				commit("SET_LOGIN_ERROR", "");
				const response = await authService.login(credentials.email, credentials.password);
				commit("SET_TOKEN", response.token);
				commit("SET_USER", response.user);
			} catch (error: any) {
				commit("SET_LOGIN_ERROR", error.message || "登入失敗");
				throw error;
			}
		},

		// 使用者註冊
		async register({ commit }, data: { email: string; password: string; name: string }) {
			try {
				commit("SET_LOGIN_ERROR", "");
				const response = await authService.register(data);
				commit("SET_TOKEN", response.token);
				commit("SET_USER", response.user);
			} catch (error: any) {
				commit("SET_LOGIN_ERROR", error.message || "註冊失敗");
				throw error;
			}
		},

		// 使用者登出
		async logout({ commit }) {
			try {
				await authService.logout();
			} finally {
				commit("CLEAR_AUTH");
			}
		},

		// 取得當前使用者資訊
		async fetchCurrentUser({ commit }) {
			try {
				const user = await authService.getCurrentUser();
				commit("SET_USER", user);
			} catch (error: any) {
				commit("CLEAR_AUTH");
				throw error;
			}
		},
	},

	getters: {
		// 是否已認證
		isAuthenticated(state): boolean {
			return state.isAuthenticated;
		},

		// 當前使用者
		currentUser(state): User | null {
			return state.user;
		},

		// 是否為管理員
		isAdmin(state): boolean {
			return state.user?.role === UserRole.Admin;
		},

		// 使用者顯示名稱
		userDisplayName(state): string {
			return state.user?.name || state.user?.email || "";
		},
	},
};

export default auth;

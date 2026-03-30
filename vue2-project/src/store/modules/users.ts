// 使用者模組 - 處理使用者列表與團隊成員管理
import { Module } from "vuex";
import { UsersState, RootState } from "@/store/types";
import { User } from "@/types/models";
import { UserRole } from "@/types/enums";
import * as userService from "@/services/user.service";

const state: UsersState = {
	users: [],
	teamMembers: [],
	loading: false,
};

const users: Module<UsersState, RootState> = {
	namespaced: true,

	state,

	mutations: {
		// 設定使用者列表
		SET_USERS(state, users: User[]) {
			state.users = users;
		},

		// 設定團隊成員列表
		SET_TEAM_MEMBERS(state, members: User[]) {
			state.teamMembers = members;
		},

		// 更新使用者資料
		UPDATE_USER(state, updatedUser: User) {
			const index = state.users.findIndex(u => u.id === updatedUser.id);
			if (index !== -1) {
				state.users.splice(index, 1, updatedUser);
			}
			// 同步更新團隊成員列表
			const memberIndex = state.teamMembers.findIndex(u => u.id === updatedUser.id);
			if (memberIndex !== -1) {
				state.teamMembers.splice(memberIndex, 1, updatedUser);
			}
		},
	},

	actions: {
		// 取得所有使用者
		async fetchUsers({ commit }) {
			state.loading = true;
			try {
				const users = await userService.getUsers();
				commit("SET_USERS", users);
			} catch (error) {
				throw error;
			} finally {
				state.loading = false;
			}
		},

		// 取得團隊成員
		async fetchTeamMembers({ commit }, projectId: string) {
			state.loading = true;
			try {
				const members = await userService.getTeamMembers(projectId);
				commit("SET_TEAM_MEMBERS", members);
			} catch (error) {
				throw error;
			} finally {
				state.loading = false;
			}
		},

		// 更新使用者個人資料
		async updateUserProfile({ commit }, { id, data }: { id: string; data: Partial<User> }) {
			try {
				const user = await userService.updateProfile(id, data);
				commit("UPDATE_USER", user);
				return user;
			} catch (error) {
				throw error;
			}
		},
	},

	getters: {
		// 取得活躍使用者（排除 Viewer 角色）
		activeUsers(state): User[] {
			return state.users.filter(u => u.role !== UserRole.Viewer);
		},

		// 依 ID 取得使用者（回傳函式）
		userById(state): (id: string) => User | undefined {
			return (id: string) => state.users.find(u => u.id === id);
		},

		// 依角色分組使用者
		usersByRole(state): Record<string, User[]> {
			const grouped: Record<string, User[]> = {};
			for (const role of Object.values(UserRole)) {
				grouped[role] = state.users.filter(u => u.role === role);
			}
			return grouped;
		},
	},
};

export default users;

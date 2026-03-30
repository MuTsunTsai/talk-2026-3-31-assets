// 專案模組 - 處理專案的 CRUD 與篩選邏輯
import { Module } from "vuex";
import { ProjectsState, RootState } from "@/store/types";
import { Project } from "@/types/models";
import { ProjectStatus } from "@/types/enums";
import * as projectService from "@/services/project.service";

const state: ProjectsState = {
	projects: [],
	currentProject: null,
	loading: false,
	error: "",
	filters: {
		status: "",
		search: "",
	},
};

const projects: Module<ProjectsState, RootState> = {
	namespaced: true,

	state,

	mutations: {
		// 設定專案列表
		SET_PROJECTS(state, projects: Project[]) {
			state.projects = projects;
		},

		// 設定當前檢視的專案
		SET_CURRENT_PROJECT(state, project: Project | null) {
			state.currentProject = project;
		},

		// 新增專案
		ADD_PROJECT(state, project: Project) {
			state.projects.push(project);
		},

		// 更新專案
		UPDATE_PROJECT(state, updatedProject: Project) {
			const index = state.projects.findIndex(p => p.id === updatedProject.id);
			if (index !== -1) {
				state.projects.splice(index, 1, updatedProject);
			}
			// 同步更新當前專案
			if (state.currentProject?.id === updatedProject.id) {
				state.currentProject = updatedProject;
			}
		},

		// 刪除專案
		DELETE_PROJECT(state, projectId: string) {
			state.projects = state.projects.filter(p => p.id !== projectId);
			if (state.currentProject?.id === projectId) {
				state.currentProject = null;
			}
		},

		// 設定載入狀態
		SET_LOADING(state, loading: boolean) {
			state.loading = loading;
		},

		// 設定篩選條件
		SET_FILTERS(state, filters: Partial<ProjectsState["filters"]>) {
			state.filters = { ...state.filters, ...filters };
		},
	},

	actions: {
		// 取得所有專案
		async fetchProjects({ commit }) {
			commit("SET_LOADING", true);
			try {
				const projects = await projectService.getProjects();
				commit("SET_PROJECTS", projects);
			} catch (error: any) {
				state.error = error.message || "取得專案列表失敗";
				throw error;
			} finally {
				commit("SET_LOADING", false);
			}
		},

		// 取得單一專案
		async fetchProject({ commit }, projectId: string) {
			commit("SET_LOADING", true);
			try {
				const project = await projectService.getProject(projectId);
				commit("SET_CURRENT_PROJECT", project);
			} catch (error: any) {
				state.error = error.message || "取得專案失敗";
				throw error;
			} finally {
				commit("SET_LOADING", false);
			}
		},

		// 建立新專案
		async createProject({ commit }, data: Partial<Project>) {
			try {
				const project = await projectService.createProject(data);
				commit("ADD_PROJECT", project);
				return project;
			} catch (error: any) {
				state.error = error.message || "建立專案失敗";
				throw error;
			}
		},

		// 更新專案
		async updateProject({ commit }, { id, data }: { id: string; data: Partial<Project> }) {
			try {
				const project = await projectService.updateProject(id, data);
				commit("UPDATE_PROJECT", project);
				return project;
			} catch (error: any) {
				state.error = error.message || "更新專案失敗";
				throw error;
			}
		},

		// 刪除專案
		async deleteProject({ commit }, projectId: string) {
			try {
				await projectService.deleteProject(projectId);
				commit("DELETE_PROJECT", projectId);
			} catch (error: any) {
				state.error = error.message || "刪除專案失敗";
				throw error;
			}
		},
	},

	getters: {
		// 取得進行中的專案
		activeProjects(state): Project[] {
			return state.projects.filter(p => p.status === ProjectStatus.Active);
		},

		// 取得已封存的專案
		archivedProjects(state): Project[] {
			return state.projects.filter(p => p.status === ProjectStatus.Archived);
		},

		// 依 ID 取得專案（回傳函式）
		projectById(state): (id: string) => Project | undefined {
			return (id: string) => state.projects.find(p => p.id === id);
		},

		// 依篩選條件過濾專案
		filteredProjects(state): Project[] {
			let result = state.projects;

			if (state.filters.status) {
				result = result.filter(p => p.status === state.filters.status);
			}

			if (state.filters.search) {
				const keyword = state.filters.search.toLowerCase();
				result = result.filter(
					p =>
						p.name.toLowerCase().includes(keyword) ||
						p.description.toLowerCase().includes(keyword)
				);
			}

			return result;
		},
	},
};

export default projects;

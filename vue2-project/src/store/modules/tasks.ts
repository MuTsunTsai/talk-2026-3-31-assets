// 任務模組 - 處理任務的 CRUD、移動、留言與篩選邏輯
import { Module } from "vuex";
import { TasksState, RootState } from "@/store/types";
import { Task, Comment } from "@/types/models";
import { TaskStatus } from "@/types/enums";
import * as taskService from "@/services/task.service";

const state: TasksState = {
	tasks: [],
	currentTask: null,
	loading: false,
	comments: [],
	filters: {
		status: "",
		priority: "",
		assigneeId: "",
		search: "",
	},
};

const tasks: Module<TasksState, RootState> = {
	namespaced: true,

	state,

	mutations: {
		// 設定任務列表
		SET_TASKS(state, tasks: Task[]) {
			state.tasks = tasks;
		},

		// 設定當前檢視的任務
		SET_CURRENT_TASK(state, task: Task | null) {
			state.currentTask = task;
		},

		// 新增任務
		ADD_TASK(state, task: Task) {
			state.tasks.push(task);
		},

		// 更新任務
		UPDATE_TASK(state, updatedTask: Task) {
			const index = state.tasks.findIndex(t => t.id === updatedTask.id);
			if (index !== -1) {
				state.tasks.splice(index, 1, updatedTask);
			}
			// 同步更新當前任務
			if (state.currentTask?.id === updatedTask.id) {
				state.currentTask = updatedTask;
			}
		},

		// 刪除任務
		DELETE_TASK(state, taskId: string) {
			state.tasks = state.tasks.filter(t => t.id !== taskId);
			if (state.currentTask?.id === taskId) {
				state.currentTask = null;
			}
		},

		// 移動任務（變更狀態）
		MOVE_TASK(state, { taskId, status }: { taskId: string; status: TaskStatus }) {
			const task = state.tasks.find(t => t.id === taskId);
			if (task) {
				task.status = status;
			}
		},

		// 設定任務篩選條件
		SET_TASK_FILTERS(state, filters: Partial<TasksState["filters"]>) {
			state.filters = { ...state.filters, ...filters };
		},

		// 設定留言列表
		SET_COMMENTS(state, comments: Comment[]) {
			state.comments = comments;
		},

		// 新增留言
		ADD_COMMENT(state, comment: Comment) {
			state.comments.push(comment);
		},
	},

	actions: {
		// 取得任務列表（依專案）
		async fetchTasks({ commit }, projectId: string) {
			state.loading = true;
			try {
				const tasks = await taskService.getTasks(projectId);
				commit("SET_TASKS", tasks);
			} catch (error) {
				throw error;
			} finally {
				state.loading = false;
			}
		},

		// 取得單一任務
		async fetchTask({ commit }, taskId: string) {
			state.loading = true;
			try {
				const task = await taskService.getTask(taskId);
				commit("SET_CURRENT_TASK", task);
			} catch (error) {
				throw error;
			} finally {
				state.loading = false;
			}
		},

		// 建立新任務
		async createTask({ commit }, data: Partial<Task>) {
			try {
				const task = await taskService.createTask(data);
				commit("ADD_TASK", task);
				return task;
			} catch (error) {
				throw error;
			}
		},

		// 更新任務
		async updateTask({ commit }, { id, data }: { id: string; data: Partial<Task> }) {
			try {
				const task = await taskService.updateTask(id, data);
				commit("UPDATE_TASK", task);
				return task;
			} catch (error) {
				throw error;
			}
		},

		// 刪除任務
		async deleteTask({ commit }, taskId: string) {
			try {
				await taskService.deleteTask(taskId);
				commit("DELETE_TASK", taskId);
			} catch (error) {
				throw error;
			}
		},

		// 移動任務到指定狀態
		async moveTask({ commit }, { taskId, status }: { taskId: string; status: TaskStatus }) {
			try {
				await taskService.moveTask(taskId, status);
				commit("MOVE_TASK", { taskId, status });
			} catch (error) {
				throw error;
			}
		},

		// 取得任務留言
		async fetchComments({ commit }, taskId: string) {
			try {
				const comments = await taskService.getComments(taskId);
				commit("SET_COMMENTS", comments);
			} catch (error) {
				throw error;
			}
		},

		// 新增留言
		async addComment({ commit }, { taskId, content }: { taskId: string; content: string }) {
			try {
				const comment = await taskService.addComment(taskId, { authorId: "user-001", content });
				commit("ADD_COMMENT", comment);
				return comment;
			} catch (error) {
				throw error;
			}
		},
	},

	getters: {
		// 依狀態分組任務
		tasksByStatus(state): Record<string, Task[]> {
			const grouped: Record<string, Task[]> = {};
			for (const status of Object.values(TaskStatus)) {
				grouped[status] = state.tasks.filter(t => t.status === status);
			}
			return grouped;
		},

		// 依篩選條件過濾任務
		filteredTasks(state): Task[] {
			let result = state.tasks;

			if (state.filters.status) {
				result = result.filter(t => t.status === state.filters.status);
			}

			if (state.filters.priority) {
				result = result.filter(t => t.priority === state.filters.priority);
			}

			if (state.filters.assigneeId) {
				result = result.filter(t => t.assignee?.id === state.filters.assigneeId);
			}

			if (state.filters.search) {
				const keyword = state.filters.search.toLowerCase();
				result = result.filter(
					t =>
						t.title.toLowerCase().includes(keyword) ||
						t.description.toLowerCase().includes(keyword)
				);
			}

			return result;
		},

		// 逾期任務數量
		overdueTaskCount(state): number {
			const now = new Date();
			return state.tasks.filter(
				t => t.dueDate && new Date(t.dueDate) < now && t.status !== TaskStatus.Done
			).length;
		},

		// 依指派人分組任務
		tasksByAssignee(state): Record<string, Task[]> {
			const grouped: Record<string, Task[]> = {};
			for (const task of state.tasks) {
				const assigneeId = task.assignee?.id || "unassigned";
				if (!grouped[assigneeId]) {
					grouped[assigneeId] = [];
				}
				grouped[assigneeId].push(task);
			}
			return grouped;
		},
	},
};

export default tasks;

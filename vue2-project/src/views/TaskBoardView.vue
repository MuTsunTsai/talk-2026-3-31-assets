<template>
	<div class="task-board-page">
		<div class="task-board-header">
			<h2 class="page-title">任務看板</h2>
			<div class="header-actions">
				<div class="view-toggle">
					<base-button
						:type="viewMode === 'board' ? 'primary' : 'default'"
						size="small"
						@click="viewMode = 'board'"
					>
						看板檢視
					</base-button>
					<base-button
						:type="viewMode === 'list' ? 'primary' : 'default'"
						size="small"
						@click="viewMode = 'list'"
					>
						列表檢視
					</base-button>
				</div>
			</div>
		</div>

		<task-filter-bar
			:filters="taskFilters"
			@change="handleFilterChange"
			class="filter-bar"
		/>

		<base-spinner v-if="loading" size="large" class="page-spinner" />

		<template v-else>
			<task-board
				v-if="viewMode === 'board'"
				:tasks="filteredTasks"
				@task-click="openTask"
				@task-move="handleTaskMove"
			/>

			<task-list-view
				v-else
				:tasks="filteredTasks"
				@task-click="openTask"
			/>
		</template>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 任務篩選條件介面
	interface TaskFilters {
		assignee: string;
		priority: string;
		search: string;
	}

	// 任務看板頁面元件
	@Component({
		components: {
			TaskBoard: () => import("@/components/tasks/TaskBoard.vue"),
			TaskFilterBar: () => import("@/components/tasks/TaskFilterBar.vue"),
			TaskListView: () => import("@/components/tasks/TaskListView.vue"),
		},
	})
	export default class TaskBoardView extends Vue {
		// 載入狀態
		loading = false;

		// 檢視模式：看板或列表
		viewMode: "board" | "list" = "board";

		// 任務篩選條件
		taskFilters: TaskFilters = {
			assignee: "all",
			priority: "all",
			search: "",
		};

		// 取得目前專案的所有任務
		get filteredTasks(): unknown[] {
			return this.$store.getters["tasks/filteredTasks"](this.taskFilters);
		}

		// 取得目前專案 ID
		get projectId(): string {
			return this.$route.params.projectId;
		}

		// 元件掛載時載入任務資料
		mounted(): void {
			this.fetchTasks();
		}

		// 載入任務列表
		async fetchTasks(): Promise<void> {
			this.loading = true;
			try {
				await this.$store.dispatch("tasks/fetchTasks", this.projectId);
			} catch (error) {
				this.$store.dispatch("ui/showToast", { message: "載入任務失敗", type: "error" });
			} finally {
				this.loading = false;
			}
		}

		// 處理篩選條件變更
		handleFilterChange(filters: TaskFilters): void {
			this.taskFilters = { ...filters };
		}

		// 開啟任務詳情頁面
		openTask(taskId: string): void {
			this.$router.push({
				name: "TaskDetail",
				params: { projectId: this.projectId, taskId },
			});
		}

		// 處理任務拖曳移動（更新狀態）
		async handleTaskMove(payload: { taskId: string; newStatus: string }): Promise<void> {
			try {
				await this.$store.dispatch("tasks/moveTask", { taskId: payload.taskId, status: payload.newStatus });
			} catch (error) {
				this.$store.dispatch("ui/showToast", { message: "更新任務狀態失敗", type: "error" });
			}
		}
	}
</script>

<style lang="scss" scoped>
	.task-board-page {
		padding: 1rem 0;
	}

	.task-board-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1rem;
	}

	.page-title {
		font-size: 1.5rem;
		font-weight: 700;
		color: #1f2937;
	}

	.view-toggle {
		display: flex;
		gap: 0.5rem;
	}

	.filter-bar {
		margin-bottom: 1rem;
	}

	.page-spinner {
		display: flex;
		justify-content: center;
		align-items: center;
		min-height: 300px;
	}
</style>

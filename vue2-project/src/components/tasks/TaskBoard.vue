<template>
	<div class="task-board">
		<!-- 看板標題與操作列 -->
		<div class="task-board__header">
			<h2 class="task-board__title">任務看板</h2>
			<div class="task-board__actions">
				<button class="btn btn--refresh" @click="refreshBoard">
					<i class="icon-refresh"></i>
					重新整理
				</button>
				<button class="btn btn--add" @click="showCreateForm = true">
					<i class="icon-plus"></i>
					新增任務
				</button>
			</div>
		</div>

		<!-- 看板欄位容器 -->
		<div ref="columns" class="task-board__columns">
			<TaskColumn
				v-for="column in columnDefinitions"
				:key="column.status"
				:ref="'column-' + column.status"
				:status="column.status"
				:tasks="getColumnTasks(column.status)"
				:title="column.title"
				class="task-board__column"
				@drop="handleDrop($event, column.status)"
			>
				<!-- 透過作用域插槽自訂任務卡片 -->
				<template #task="{ task, index }">
					<TaskCard
						:key="task.id"
						:task="task"
						:data-index="index"
						:class="{ 'is-dragged': draggedTask && draggedTask.id === task.id }"
						draggable="true"
						@dragstart.native="onDragStart(task)"
						@dragend.native="onDragEnd"
						@click="openTaskDetail(task)"
						@edit="openTaskEdit(task)"
					/>
				</template>
			</TaskColumn>
		</div>

		<!-- 載入中遮罩 -->
		<div v-if="isLoading" class="task-board__loading">
			<span class="spinner"></span>
			<p>載入中...</p>
		</div>

		<!-- 新增任務表單 -->
		<TaskForm
			v-if="showCreateForm"
			:task="null"
			:project-id="currentProjectId"
			@submit="onCreateTask"
			@cancel="showCreateForm = false"
		/>

		<!-- 任務詳情面板 -->
		<TaskDetail
			v-if="selectedTask"
			:task="selectedTask"
			@close="selectedTask = null"
		/>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";
	import { Task } from "@/types/models";
	import { TaskStatus } from "@/types/enums";
	import TaskColumn from "./TaskColumn.vue";
	import TaskCard from "./TaskCard.vue";
	import TaskForm from "./TaskForm.vue";
	import TaskDetail from "./TaskDetail.vue";
	import { EventBus } from "@/event-bus";

	// 欄位定義介面
	interface ColumnDefinition {
		status: TaskStatus;
		title: string;
	}

	@Component({
		components: {
			TaskColumn,
			TaskCard,
			TaskForm,
			TaskDetail,
		},
	})
	export default class TaskBoard extends Vue {
		// 各欄位的任務資料，以狀態為鍵值
		columnTasks: Record<string, Task[]> = {};

		// 目前被拖曳的任務
		draggedTask: Task | null = null;

		// 選取的任務（用於顯示詳情）
		selectedTask: Task | null = null;

		// 是否顯示新增表單
		showCreateForm: boolean = false;

		// 是否載入中
		isLoading: boolean = false;

		// 欄位定義
		get columnDefinitions(): ColumnDefinition[] {
			return [
				{ status: TaskStatus.Todo, title: "待辦" },
				{ status: TaskStatus.InProgress, title: "進行中" },
				{ status: TaskStatus.InReview, title: "審查中" },
				{ status: TaskStatus.Done, title: "已完成" },
			];
		}

		// 從 Vuex 取得目前的專案 ID
		get currentProjectId(): string {
			return this.$store.state.projects.currentProjectId;
		}

		// 從 Vuex 取得所有任務
		get allTasks(): Task[] {
			return this.$store.state.tasks.tasks;
		}

		// 取得指定欄位的任務
		getColumnTasks(status: TaskStatus): Task[] {
			return this.columnTasks[status] || [];
		}

		// 處理任務拖放到新欄位
		handleDrop(taskId: string, newStatus: TaskStatus): void {
			const task = this.allTasks.find((t: Task) => t.id === taskId);
			if (!task || task.status === newStatus) {
				return;
			}

			// 從原欄位移除
			const oldStatus = task.status;
			const oldColumnTasks = [...(this.columnTasks[oldStatus] || [])];
			const taskIndex = oldColumnTasks.findIndex((t: Task) => t.id === taskId);
			if (taskIndex > -1) {
				oldColumnTasks.splice(taskIndex, 1);
				// 使用 $set 確保 Vue 2 響應性
				this.$set(this.columnTasks, oldStatus, oldColumnTasks);
			}

			// 加入新欄位
			const newColumnTasks = [...(this.columnTasks[newStatus] || [])];
			const updatedTask = { ...task, status: newStatus };
			newColumnTasks.push(updatedTask);
			this.$set(this.columnTasks, newStatus, newColumnTasks);

			// 透過 Vuex 更新任務狀態
			this.$store.dispatch("tasks/moveTask", {
				taskId,
				newStatus,
			});

			// 透過 EventBus 通知其他元件任務已移動
			EventBus.$emit("task:moved", {
				taskId,
				oldStatus,
				newStatus,
			});

			// 等待 DOM 更新後捲動到新欄位
			this.$nextTick(() => {
				this.scrollToColumn(newStatus);
			});
		}

		// 拖曳開始
		onDragStart(task: Task): void {
			this.draggedTask = task;
		}

		// 拖曳結束
		onDragEnd(): void {
			this.draggedTask = null;
		}

		// 捲動到指定欄位
		scrollToColumn(status: TaskStatus): void {
			const columnsEl = this.$refs.columns as HTMLElement;
			if (!columnsEl) {
				return;
			}
			const columnRef = this.$refs["column-" + status] as Vue[];
			if (columnRef && columnRef[0]) {
				const columnEl = columnRef[0].$el as HTMLElement;
				columnsEl.scrollTo({
					left: columnEl.offsetLeft - columnsEl.offsetLeft,
					behavior: "smooth",
				});
			}
		}

		// 重新整理看板
		refreshBoard(): void {
			this.isLoading = true;
			this.$store.dispatch("tasks/fetchTasks").then(() => {
				// 重新分配任務到各欄位
				this.distributeTasksToColumns();
				this.$nextTick(() => {
					this.isLoading = false;
				});
			});
		}

		// 將任務分配到對應的欄位
		distributeTasksToColumns(): void {
			this.columnDefinitions.forEach((column: ColumnDefinition) => {
				const tasks = this.allTasks.filter(
					(t: Task) => t.status === column.status
				);
				// 使用 $set 來保證新增的屬性是響應式的
				this.$set(this.columnTasks, column.status, tasks);
			});
		}

		// 開啟任務詳情
		openTaskDetail(task: Task): void {
			this.selectedTask = task;
		}

		// 開啟任務編輯
		openTaskEdit(task: Task): void {
			this.selectedTask = task;
		}

		// 建立新任務
		onCreateTask(formData: Partial<Task>): void {
			this.$store.dispatch("tasks/createTask", formData).then(() => {
				this.showCreateForm = false;
				this.refreshBoard();
			});
		}

		// 監聽任務更新事件
		onTaskUpdated(payload: { taskId: string }): void {
			const updatedTask = this.allTasks.find(
				(t: Task) => t.id === payload.taskId
			);
			if (updatedTask && this.selectedTask && this.selectedTask.id === payload.taskId) {
				this.selectedTask = { ...updatedTask };
			}
			this.distributeTasksToColumns();
		}

		// 生命週期：元件掛載
		mounted(): void {
			// 從 Vuex 取得任務資料
			this.refreshBoard();

			// 透過 EventBus 監聽任務更新事件
			EventBus.$on("task:updated", this.onTaskUpdated);
			EventBus.$on("task:moved", this.distributeTasksToColumns);
		}

		// 生命週期：元件銷毀前清理事件監聽
		beforeDestroy(): void {
			EventBus.$off("task:updated", this.onTaskUpdated);
			EventBus.$off("task:moved", this.distributeTasksToColumns);
		}
	}
</script>

<style lang="scss" scoped>
	.task-board {
		display: flex;
		flex-direction: column;
		height: 100%;
		padding: 16px;
		background-color: #f4f5f7;

		&__header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 20px;
		}

		&__title {
			font-size: 24px;
			font-weight: 700;
			color: #172b4d;
		}

		&__actions {
			display: flex;
			gap: 8px;
		}

		&__columns {
			display: flex;
			gap: 16px;
			flex: 1;
			overflow-x: auto;
			padding-bottom: 8px;
		}

		&__column {
			flex: 0 0 280px;
			min-width: 280px;
		}

		&__loading {
			position: absolute;
			inset: 0;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			background-color: rgba(255, 255, 255, 0.8);
			z-index: 10;
		}
	}

	.btn {
		padding: 8px 16px;
		border: none;
		border-radius: 4px;
		cursor: pointer;
		font-size: 14px;

		&--refresh {
			background-color: #dfe1e6;
			color: #172b4d;
		}

		&--add {
			background-color: #0052cc;
			color: #fff;
		}
	}

	.spinner {
		width: 32px;
		height: 32px;
		border: 3px solid #dfe1e6;
		border-top-color: #0052cc;
		border-radius: 50%;
		animation: spin 0.8s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>

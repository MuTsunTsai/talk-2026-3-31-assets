<template>
	<div class="task-list-view">
		<!-- 工具列 -->
		<div class="task-list-view__toolbar">
			<div class="task-list-view__sort">
				<label class="task-list-view__sort-label">排序：</label>
				<select v-model="sortBy" class="task-list-view__sort-select">
					<option value="createdAt">建立時間</option>
					<option value="updatedAt">更新時間</option>
					<option value="dueDate">到期日</option>
					<option value="priority">優先度</option>
					<option value="title">標題</option>
				</select>
				<button
					class="task-list-view__sort-order"
					@click="toggleSortOrder"
					:title="sortOrder === 'asc' ? '升冪排序' : '降冪排序'"
				>
					<i :class="sortOrder === 'asc' ? 'icon-sort-asc' : 'icon-sort-desc'"></i>
				</button>
			</div>

			<span class="task-list-view__count">
				共 {{ totalItems }} 筆任務
			</span>
		</div>

		<!-- 表格標題列 -->
		<div class="task-list-view__header">
			<div class="task-list-view__col task-list-view__col--checkbox"></div>
			<div class="task-list-view__col task-list-view__col--title">標題</div>
			<div class="task-list-view__col task-list-view__col--assignee">指派人</div>
			<div class="task-list-view__col task-list-view__col--status">狀態</div>
			<div class="task-list-view__col task-list-view__col--priority">優先度</div>
			<div class="task-list-view__col task-list-view__col--due-date">到期日</div>
		</div>

		<!-- 任務列表 -->
		<div class="task-list-view__body">
			<TaskListItem
				v-for="task in paginatedTasks"
				:key="task.id"
				:task="task"
				@click="$emit('task-click', task)"
				@status-change="onStatusChange"
			/>

			<!-- 空狀態 -->
			<div v-if="sortedTasks.length === 0" class="task-list-view__empty">
				<p>目前沒有任務</p>
			</div>
		</div>

		<!-- 分頁元件 -->
		<div v-if="totalPages > 1" class="task-list-view__pagination">
			<button
				class="task-list-view__page-btn"
				:disabled="currentPage === 1"
				@click="goToPage(currentPage - 1)"
			>
				上一頁
			</button>

			<span class="task-list-view__page-info">
				第 {{ currentPage }} / {{ totalPages }} 頁
			</span>

			<button
				class="task-list-view__page-btn"
				:disabled="currentPage === totalPages"
				@click="goToPage(currentPage + 1)"
			>
				下一頁
			</button>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Watch, Mixins } from "vue-property-decorator";
	import { Task } from "@/types/models";
	import { TaskPriority } from "@/types/enums";
	import TaskListItem from "./TaskListItem.vue";
	import PaginationMixin from "@/mixins/PaginationMixin";

	// 優先度排序權重
	const PRIORITY_WEIGHT: Record<string, number> = {
		[TaskPriority.Urgent]: 4,
		[TaskPriority.High]: 3,
		[TaskPriority.Medium]: 2,
		[TaskPriority.Low]: 1,
	};

	@Component({
		components: {
			TaskListItem,
		},
	})
	export default class TaskListView extends Mixins(PaginationMixin) {
		// 排序欄位
		sortBy: string = "createdAt";

		// 排序方向
		sortOrder: "asc" | "desc" = "desc";

		// 每頁筆數
		pageSize: number = 15;

		// 目前頁碼
		currentPage: number = 1;

		// 從 Vuex 取得任務列表
		get tasks(): Task[] {
			return this.$store.state.tasks.tasks || [];
		}

		// 排序後的任務
		get sortedTasks(): Task[] {
			const sorted = [...this.tasks];
			sorted.sort((a: Task, b: Task) => {
				let comparison = 0;

				switch (this.sortBy) {
					case "title":
						comparison = a.title.localeCompare(b.title);
						break;
					case "priority":
						comparison = (PRIORITY_WEIGHT[a.priority] || 0) - (PRIORITY_WEIGHT[b.priority] || 0);
						break;
					case "dueDate":
						const dateA = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
						const dateB = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
						comparison = dateA - dateB;
						break;
					case "updatedAt":
						comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
						break;
					case "createdAt":
					default:
						comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
						break;
				}

				return this.sortOrder === "asc" ? comparison : -comparison;
			});

			return sorted;
		}

		// 監聽排序結果變化，更新 PaginationMixin 的 totalItems
		@Watch("sortedTasks", { immediate: true })
		onSortedTasksChanged(): void {
			this.totalItems = this.sortedTasks.length;
		}

		// 當前頁的任務
		get paginatedTasks(): Task[] {
			const start = (this.currentPage - 1) * this.pageSize;
			const end = start + this.pageSize;
			return this.sortedTasks.slice(start, end);
		}

		// 切換排序方向
		toggleSortOrder(): void {
			this.sortOrder = this.sortOrder === "asc" ? "desc" : "asc";
		}

		// 跳至指定頁碼
		goToPage(page: number): void {
			if (page >= 1 && page <= this.totalPages) {
				this.currentPage = page;
			}
		}

		// 處理狀態變更
		onStatusChange(payload: { taskId: string; status: string }): void {
			this.$store.dispatch("tasks/updateTask", {
				taskId: payload.taskId,
				data: { status: payload.status },
			});
		}
	}
</script>

<style lang="scss" scoped>
	.task-list-view {
		background-color: var(--color-surface);
		border-radius: 8px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

		&__toolbar {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 12px 16px;
			border-bottom: 1px solid #ebecf0;
		}

		&__sort {
			display: flex;
			align-items: center;
			gap: 8px;
		}

		&__sort-label {
			font-size: 13px;
			color: #6b778c;
		}

		&__sort-select {
			padding: 4px 8px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			font-size: 13px;
		}

		&__sort-order {
			width: 28px;
			height: 28px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			background: var(--color-surface);
			cursor: pointer;
			display: flex;
			align-items: center;
			justify-content: center;

			&:hover {
				background-color: #f4f5f7;
			}
		}

		&__count {
			font-size: 13px;
			color: #6b778c;
		}

		&__header {
			display: flex;
			align-items: center;
			padding: 8px 16px;
			background-color: #f4f5f7;
			font-size: 12px;
			font-weight: 600;
			color: #6b778c;
			text-transform: uppercase;
		}

		&__col {
			&--checkbox { width: 40px; }
			&--title { flex: 1; }
			&--assignee { width: 140px; }
			&--status { width: 100px; }
			&--priority { width: 80px; }
			&--due-date { width: 120px; }
		}

		&__body {
			min-height: 200px;
		}

		&__empty {
			display: flex;
			align-items: center;
			justify-content: center;
			padding: 48px;
			color: #6b778c;
			font-size: 14px;
		}

		&__pagination {
			display: flex;
			justify-content: center;
			align-items: center;
			gap: 16px;
			padding: 12px;
			border-top: 1px solid #ebecf0;
		}

		&__page-btn {
			padding: 6px 14px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			background: var(--color-surface);
			font-size: 13px;
			cursor: pointer;

			&:hover:not(:disabled) {
				background-color: #f4f5f7;
			}

			&:disabled {
				opacity: 0.5;
				cursor: not-allowed;
			}
		}

		&__page-info {
			font-size: 13px;
			color: #6b778c;
		}
	}
</style>

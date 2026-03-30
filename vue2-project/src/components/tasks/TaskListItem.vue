<template>
	<div
		class="task-list-item"
		:class="{ 'task-list-item--completed': isDone }"
		@click="onClick"
	>
		<!-- 完成狀態核取方塊 -->
		<div class="task-list-item__col task-list-item__col--checkbox">
			<input
				type="checkbox"
				class="task-list-item__checkbox"
				:checked="isDone"
				@click.stop="toggleDone"
			/>
		</div>

		<!-- 標題 -->
		<div class="task-list-item__col task-list-item__col--title">
			<span
				class="task-list-item__priority-dot"
				:class="'task-list-item__priority-dot--' + task.priority"
			></span>
			<span class="task-list-item__title">{{ task.title }}</span>
		</div>

		<!-- 指派人 -->
		<div class="task-list-item__col task-list-item__col--assignee">
			<template v-if="task.assignee">
				<img
					:src="task.assignee.avatar"
					:alt="task.assignee.name"
					class="task-list-item__avatar"
				/>
				<span class="task-list-item__assignee-name">
					{{ task.assignee.name }}
				</span>
			</template>
			<span v-else class="task-list-item__unassigned">未指派</span>
		</div>

		<!-- 狀態徽章 -->
		<div class="task-list-item__col task-list-item__col--status">
			<span
				class="task-list-item__status-badge"
				:class="'task-list-item__status-badge--' + task.status"
			>
				{{ task.status | taskStatusLabel }}
			</span>
		</div>

		<!-- 優先度 -->
		<div class="task-list-item__col task-list-item__col--priority">
			<span
				class="task-list-item__priority-badge"
				:class="'task-list-item__priority-badge--' + task.priority"
			>
				{{ task.priority | taskPriorityLabel }}
			</span>
		</div>

		<!-- 到期日（使用全域過濾器） -->
		<div class="task-list-item__col task-list-item__col--due-date">
			<span
				v-if="task.dueDate"
				class="task-list-item__due-date"
				:class="{ 'task-list-item__due-date--overdue': isOverdue }"
			>
				{{ task.dueDate | dateFormat }}
			</span>
			<span v-else class="task-list-item__no-date">—</span>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";
	import { Task } from "@/types/models";
	import { TaskStatus, TaskPriority } from "@/types/enums";

	// 狀態對應的中文標籤
	const STATUS_LABELS: Record<string, string> = {
		[TaskStatus.Todo]: "待辦",
		[TaskStatus.InProgress]: "進行中",
		[TaskStatus.InReview]: "審查中",
		[TaskStatus.Done]: "已完成",
	};

	// 優先度對應的中文標籤
	const PRIORITY_LABELS: Record<string, string> = {
		[TaskPriority.Low]: "低",
		[TaskPriority.Medium]: "中",
		[TaskPriority.High]: "高",
		[TaskPriority.Urgent]: "緊急",
	};

	@Component({
		filters: {
			// 本地過濾器：任務狀態標籤對應
			taskStatusLabel(status: string): string {
				return STATUS_LABELS[status] || status;
			},
			// 本地過濾器：任務優先度標籤對應
			taskPriorityLabel(priority: string): string {
				return PRIORITY_LABELS[priority] || priority;
			},
		},
	})
	export default class TaskListItem extends Vue {
		// 任務資料
		@Prop({ type: Object, required: true })
		readonly task!: Task;

		// 是否已完成
		get isDone(): boolean {
			return this.task.status === TaskStatus.Done;
		}

		// 是否逾期
		get isOverdue(): boolean {
			if (!this.task.dueDate || this.isDone) {
				return false;
			}
			return new Date(this.task.dueDate) < new Date();
		}

		// 點擊列項目
		@Emit("click")
		onClick(): Task {
			return this.task;
		}

		// 切換完成狀態
		toggleDone(): void {
			const newStatus = this.isDone ? TaskStatus.Todo : TaskStatus.Done;
			this.$emit("status-change", {
				taskId: this.task.id,
				status: newStatus,
			});
		}
	}
</script>

<style lang="scss" scoped>
	.task-list-item {
		display: flex;
		align-items: center;
		padding: 10px 16px;
		border-bottom: 1px solid #f4f5f7;
		cursor: pointer;
		transition: background-color 0.15s ease;

		&:hover {
			background-color: #fafbfc;
		}

		&--completed {
			opacity: 0.6;

			.task-list-item__title {
				text-decoration: line-through;
				color: #6b778c;
			}
		}

		&__col {
			display: flex;
			align-items: center;

			&--checkbox { width: 40px; }
			&--title { flex: 1; gap: 8px; }
			&--assignee { width: 140px; gap: 6px; }
			&--status { width: 100px; }
			&--priority { width: 80px; }
			&--due-date { width: 120px; }
		}

		&__checkbox {
			width: 16px;
			height: 16px;
			cursor: pointer;
		}

		&__priority-dot {
			width: 8px;
			height: 8px;
			border-radius: 50%;
			flex-shrink: 0;

			&--low { background-color: #36b37e; }
			&--medium { background-color: #ffab00; }
			&--high { background-color: #ff5630; }
			&--urgent { background-color: #bf2600; }
		}

		&__title {
			font-size: 14px;
			color: #172b4d;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		&__avatar {
			width: 22px;
			height: 22px;
			border-radius: 50%;
			object-fit: cover;
		}

		&__assignee-name {
			font-size: 13px;
			color: #172b4d;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		&__unassigned {
			font-size: 13px;
			color: #97a0af;
			font-style: italic;
		}

		&__status-badge {
			display: inline-block;
			padding: 2px 8px;
			border-radius: 3px;
			font-size: 11px;
			font-weight: 600;

			&--todo {
				background-color: #dfe1e6;
				color: #42526e;
			}

			&--in-progress {
				background-color: #deebff;
				color: #0747a6;
			}

			&--in-review {
				background-color: #fff3e0;
				color: #ff8b00;
			}

			&--done {
				background-color: #e3fcef;
				color: #006644;
			}
		}

		&__priority-badge {
			font-size: 12px;
			font-weight: 500;

			&--low { color: #36b37e; }
			&--medium { color: #ffab00; }
			&--high { color: #ff5630; }
			&--urgent { color: #bf2600; font-weight: 700; }
		}

		&__due-date {
			font-size: 13px;
			color: #6b778c;

			&--overdue {
				color: #de350b;
				font-weight: 600;
			}
		}

		&__no-date {
			font-size: 13px;
			color: #c1c7d0;
		}
	}
</style>

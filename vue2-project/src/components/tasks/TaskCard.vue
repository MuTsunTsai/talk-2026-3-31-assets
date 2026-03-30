<template>
	<div
		class="task-card"
		:class="['task-card--priority-' + task.priority]"
		@click="onClick"
	>
		<!-- 標籤列 -->
		<div v-if="task.labels.length > 0" class="task-card__labels">
			<span
				v-for="label in task.labels"
				:key="label.id"
				class="task-card__label"
				:style="{ backgroundColor: label.color }"
				:title="label.name"
			>
				{{ label.name }}
			</span>
		</div>

		<!-- 任務標題 -->
		<h4 class="task-card__title">{{ task.title }}</h4>

		<!-- 任務描述預覽（使用本地過濾器截斷） -->
		<p
			v-if="task.description"
			class="task-card__description"
		>
			{{ task.description | truncate(80) }}
		</p>

		<!-- 底部資訊列 -->
		<div class="task-card__footer">
			<!-- 指派人頭像 -->
			<div v-if="task.assignee" class="task-card__assignee" :title="task.assignee.name">
				<img
					:src="task.assignee.avatar"
					:alt="task.assignee.name"
					class="task-card__avatar"
				/>
			</div>

			<div class="task-card__meta">
				<!-- 優先度徽章 -->
				<span
					class="task-card__priority"
					:class="['task-card__priority--' + task.priority]"
				>
					{{ priorityLabel }}
				</span>

				<!-- 到期日（使用全域過濾器格式化日期） -->
				<span
					v-if="task.dueDate"
					class="task-card__due-date"
					:class="{ 'task-card__due-date--overdue': isOverdue }"
				>
					<i class="icon-calendar"></i>
					{{ task.dueDate | dateFormat }}
				</span>
			</div>
		</div>

		<!-- 子任務進度 -->
		<div v-if="task.subtasks.length > 0" class="task-card__subtasks">
			<i class="icon-check-list"></i>
			<span>{{ completedSubtasks }}/{{ task.subtasks.length }}</span>
		</div>

		<!-- 編輯按鈕 -->
		<button
			class="task-card__edit-btn"
			@click.stop="onEdit"
			title="編輯任務"
		>
			<i class="icon-edit"></i>
		</button>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";
	import { Task, Subtask } from "@/types/models";
	import { TaskPriority } from "@/types/enums";

	// 優先度對應的中文標籤
	const PRIORITY_LABELS: Record<string, string> = {
		[TaskPriority.Low]: "低",
		[TaskPriority.Medium]: "中",
		[TaskPriority.High]: "高",
		[TaskPriority.Urgent]: "緊急",
	};

	@Component({
		filters: {
			// 本地過濾器：截斷文字
			truncate(value: string, length: number): string {
				if (!value) {
					return "";
				}
				if (value.length <= length) {
					return value;
				}
				return value.substring(0, length) + "...";
			},
		},
	})
	export default class TaskCard extends Vue {
		// 任務資料
		@Prop({ type: Object, required: true })
		readonly task!: Task;

		// 優先度中文標籤
		get priorityLabel(): string {
			return PRIORITY_LABELS[this.task.priority] || "未設定";
		}

		// 判斷是否已逾期
		get isOverdue(): boolean {
			if (!this.task.dueDate) {
				return false;
			}
			return new Date(this.task.dueDate) < new Date();
		}

		// 已完成的子任務數量
		get completedSubtasks(): number {
			return this.task.subtasks.filter((s: Subtask) => s.completed).length;
		}

		// 點擊卡片時發送事件
		@Emit("click")
		onClick(): Task {
			return this.task;
		}

		// 編輯任務時發送事件
		@Emit("edit")
		onEdit(): Task {
			return this.task;
		}
	}
</script>

<style lang="scss" scoped>
	.task-card {
		position: relative;
		padding: 12px;
		background-color: var(--color-surface);
		border-radius: 6px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
		cursor: pointer;
		transition: box-shadow 0.2s ease, transform 0.15s ease;
		border-left: 3px solid transparent;

		&:hover {
			box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
			transform: translateY(-1px);
		}

		// 優先度左邊框顏色
		&--priority-low {
			border-left-color: #36b37e;
		}

		&--priority-medium {
			border-left-color: #ffab00;
		}

		&--priority-high {
			border-left-color: #ff5630;
		}

		&--priority-urgent {
			border-left-color: #bf2600;
		}

		&__labels {
			display: flex;
			flex-wrap: wrap;
			gap: 4px;
			margin-bottom: 8px;
		}

		&__label {
			display: inline-block;
			padding: 2px 8px;
			border-radius: 3px;
			font-size: 11px;
			font-weight: 600;
			color: #fff;
		}

		&__title {
			font-size: 14px;
			font-weight: 500;
			color: #172b4d;
			margin: 0 0 4px;
			line-height: 1.4;
		}

		&__description {
			font-size: 12px;
			color: #6b778c;
			margin: 0 0 8px;
			line-height: 1.4;
		}

		&__footer {
			display: flex;
			align-items: center;
			justify-content: space-between;
		}

		&__avatar {
			width: 28px;
			height: 28px;
			border-radius: 50%;
			object-fit: cover;
		}

		&__meta {
			display: flex;
			align-items: center;
			gap: 8px;
		}

		&__priority {
			font-size: 11px;
			font-weight: 600;
			padding: 2px 6px;
			border-radius: 3px;

			&--low {
				background-color: #e3fcef;
				color: #006644;
			}

			&--medium {
				background-color: #fff3e0;
				color: #ff8b00;
			}

			&--high {
				background-color: #ffebe6;
				color: #bf2600;
			}

			&--urgent {
				background-color: #bf2600;
				color: #fff;
			}
		}

		&__due-date {
			font-size: 11px;
			color: #6b778c;

			&--overdue {
				color: #de350b;
				font-weight: 600;
			}
		}

		&__subtasks {
			display: flex;
			align-items: center;
			gap: 4px;
			margin-top: 8px;
			font-size: 12px;
			color: #5e6c84;
		}

		&__edit-btn {
			position: absolute;
			top: 8px;
			right: 8px;
			width: 24px;
			height: 24px;
			border: none;
			border-radius: 4px;
			background-color: transparent;
			cursor: pointer;
			opacity: 0;
			transition: opacity 0.15s ease;

			.task-card:hover & {
				opacity: 1;
			}
		}
	}
</style>

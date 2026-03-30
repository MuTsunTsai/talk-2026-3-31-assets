<template>
	<div class="upcoming-deadlines">
		<div class="upcoming-deadlines__header">
			<h3 class="upcoming-deadlines__title">即將到期</h3>
			<span class="upcoming-deadlines__count">{{ urgentTasks.length }} 項任務</span>
		</div>

		<!-- 無任務狀態 -->
		<div v-if="urgentTasks.length === 0" class="upcoming-deadlines__empty">
			<p>目前沒有即將到期的任務</p>
		</div>

		<!-- 任務列表 -->
		<div v-else class="upcoming-deadlines__list">
			<div
				v-for="task in urgentTasks"
				:key="task.id"
				class="upcoming-deadlines__item"
				:class="`upcoming-deadlines__item--${getUrgencyLevel(task)}`"
			>
				<!-- 緊急程度指示條 -->
				<div
					class="upcoming-deadlines__urgency-bar"
					:class="`upcoming-deadlines__urgency-bar--${getUrgencyLevel(task)}`"
				></div>

				<!-- 任務內容 -->
				<div class="upcoming-deadlines__item-body">
					<h4 class="upcoming-deadlines__item-title">{{ task.title }}</h4>
					<div class="upcoming-deadlines__item-meta">
						<span class="upcoming-deadlines__item-date">
							{{ task.dueDate | dateFormat }}
						</span>
						<span
							class="upcoming-deadlines__urgency-label"
							:class="`upcoming-deadlines__urgency-label--${getUrgencyLevel(task)}`"
						>
							{{ getUrgencyText(task) }}
						</span>
					</div>
				</div>

				<!-- 指派人 -->
				<div v-if="task.assignee" class="upcoming-deadlines__assignee">
					<span class="upcoming-deadlines__assignee-name">
						{{ task.assignee.name }}
					</span>
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";
	import { Task } from "@/types/models";

	// 緊急程度類型
	type UrgencyLevel = "overdue" | "today" | "this-week" | "upcoming";

	@Component({
		name: "UpcomingDeadlines",
	})
	export default class UpcomingDeadlines extends Vue {
		/**
		 * 從 Vuex 取得有到期日且未完成的任務，並依到期日排序
		 */
		get urgentTasks(): Task[] {
			const tasks: Task[] = this.$store.state.tasks.tasks || [];
			return tasks
				.filter(t => t.dueDate && t.status !== "done")
				.sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
				.slice(0, 8);
		}

		/**
		 * 判斷任務的緊急程度
		 * @param task - 任務物件
		 * @returns 緊急程度等級
		 */
		getUrgencyLevel(task: Task): UrgencyLevel {
			if (!task.dueDate) return "upcoming";

			const now = new Date();
			const dueDate = new Date(task.dueDate);
			const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
			const due = new Date(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate());
			const diffDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

			if (diffDays < 0) return "overdue";
			if (diffDays === 0) return "today";
			if (diffDays <= 7) return "this-week";
			return "upcoming";
		}

		/**
		 * 取得緊急程度的中文描述
		 * @param task - 任務物件
		 * @returns 緊急程度描述文字
		 */
		getUrgencyText(task: Task): string {
			const level = this.getUrgencyLevel(task);
			const labelMap: Record<UrgencyLevel, string> = {
				"overdue": "已逾期",
				"today": "今天到期",
				"this-week": "本週到期",
				"upcoming": "即將到期",
			};
			return labelMap[level];
		}
	}
</script>

<style lang="scss" scoped>
	.upcoming-deadlines {
		background: var(--color-surface);
		border-radius: 12px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
		border: 1px solid #f3f4f6;
		padding: 24px;

		&__header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 16px;
		}

		&__title {
			font-size: 16px;
			font-weight: 700;
			color: #111827;
			margin: 0;
		}

		&__count {
			font-size: 13px;
			color: #9ca3af;
		}

		&__empty {
			text-align: center;
			padding: 32px 0;
			color: #9ca3af;
			font-size: 14px;
		}

		&__list {
			display: flex;
			flex-direction: column;
			gap: 8px;
		}

		&__item {
			display: flex;
			align-items: center;
			gap: 12px;
			padding: 12px;
			border-radius: 8px;
			border: 1px solid #f3f4f6;
			transition: background 0.2s ease;

			&:hover {
				background: #f9fafb;
			}
		}

		&__urgency-bar {
			width: 4px;
			height: 36px;
			border-radius: 2px;
			flex-shrink: 0;

			&--overdue { background: #dc2626; }
			&--today { background: #f59e0b; }
			&--this-week { background: #eab308; }
			&--upcoming { background: #3b82f6; }
		}

		&__item-body {
			flex: 1;
			min-width: 0;
		}

		&__item-title {
			font-size: 14px;
			font-weight: 600;
			color: #111827;
			margin: 0 0 4px;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		&__item-meta {
			display: flex;
			align-items: center;
			gap: 8px;
		}

		&__item-date {
			font-size: 12px;
			color: #6b7280;
		}

		&__urgency-label {
			font-size: 11px;
			font-weight: 600;
			padding: 1px 6px;
			border-radius: 4px;

			&--overdue {
				background: #fef2f2;
				color: #dc2626;
			}

			&--today {
				background: #fffbeb;
				color: #d97706;
			}

			&--this-week {
				background: #fefce8;
				color: #ca8a04;
			}

			&--upcoming {
				background: #eff6ff;
				color: #2563eb;
			}
		}

		&__assignee {
			flex-shrink: 0;
		}

		&__assignee-name {
			font-size: 12px;
			color: #6b7280;
			background: #f3f4f6;
			padding: 2px 8px;
			border-radius: 4px;
		}
	}
</style>

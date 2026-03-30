<template>
	<div
		:class="[
			'notification-item',
			{ 'notification-item--unread': !notification.isRead }
		]"
		@click="handleClick"
	>
		<!-- 通知類型圖示 -->
		<div :class="['notification-item__icon', `notification-item__icon--${notification.type}`]">
			<!-- 任務指派 -->
			<svg v-if="notification.type === 'task_assigned'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
				<circle cx="8.5" cy="7" r="4" />
				<line x1="20" y1="8" x2="20" y2="14" />
				<line x1="23" y1="11" x2="17" y2="11" />
			</svg>
			<!-- 任務完成 -->
			<svg v-else-if="notification.type === 'task_completed'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
				<polyline points="22 4 12 14.01 9 11.01" />
			</svg>
			<!-- 留言新增 -->
			<svg v-else-if="notification.type === 'comment_added'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
			</svg>
			<!-- 專案邀請 -->
			<svg v-else-if="notification.type === 'project_invite'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
			</svg>
			<!-- 截止日期接近 -->
			<svg v-else-if="notification.type === 'deadline_approaching'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				<circle cx="12" cy="12" r="10" />
				<polyline points="12 6 12 12 16 14" />
			</svg>
			<!-- 被提及 -->
			<svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				<circle cx="12" cy="12" r="4" />
				<path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
			</svg>
		</div>

		<!-- 通知內容 -->
		<div class="notification-item__content">
			<p class="notification-item__title">{{ notification.title }}</p>
			<p class="notification-item__message">{{ notification.message }}</p>
			<span class="notification-item__time">{{ notification.createdAt | relativeTime }}</span>
		</div>

		<!-- 未讀標記 -->
		<span v-if="!notification.isRead" class="notification-item__dot"></span>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";
	import { Notification } from "@/types/models";

	/**
	 * 單則通知項目元件
	 * 依據通知類型顯示不同圖示，已讀/未讀有不同視覺樣式
	 * 使用全域 relativeTime 過濾器顯示相對時間
	 */
	@Component
	export default class NotificationItem extends Vue {
		// 通知資料
		@Prop({ type: Object, required: true })
		readonly notification!: Notification;

		/**
		 * 處理通知點擊事件
		 * 標記為已讀並導航至相關頁面
		 */
		@Emit("click")
		async handleClick(): Promise<Notification> {
			if (!this.notification.isRead) {
				await this.$store.dispatch("notifications/markAsRead", this.notification.id);
			}

			// 根據通知類型導航至對應頁面
			if (this.notification.taskId) {
				this.$router.push({
					name: "TaskDetail",
					params: { taskId: this.notification.taskId },
				}).catch(() => {});
			} else if (this.notification.projectId) {
				this.$router.push({
					name: "ProjectBoard",
					params: { projectId: this.notification.projectId },
				}).catch(() => {});
			}

			return this.notification;
		}
	}
</script>

<style lang="scss" scoped>
	.notification-item {
		display: flex;
		align-items: flex-start;
		gap: 12px;
		padding: 12px 16px;
		cursor: pointer;
		transition: background-color 0.15s;
		position: relative;

		&:hover {
			background-color: #f8fafc;
		}

		&:not(:last-child) {
			border-bottom: 1px solid #f1f5f9;
		}

		// 未讀樣式
		&--unread {
			background-color: #f0f7ff;

			&:hover {
				background-color: #e8f2ff;
			}
		}

		// 通知類型圖示
		&__icon {
			flex-shrink: 0;
			width: 36px;
			height: 36px;
			border-radius: 8px;
			display: flex;
			align-items: center;
			justify-content: center;

			svg {
				width: 18px;
				height: 18px;
			}

			// 任務指派 — 藍色
			&--task_assigned {
				background: #e6f7ff;
				color: #1890ff;
			}

			// 任務完成 — 綠色
			&--task_completed {
				background: #f6ffed;
				color: #52c41a;
			}

			// 留言新增 — 紫色
			&--comment_added {
				background: #f9f0ff;
				color: #722ed1;
			}

			// 專案邀請 — 橘色
			&--project_invite {
				background: #fff7e6;
				color: #fa8c16;
			}

			// 截止日期接近 — 紅色
			&--deadline_approaching {
				background: #fff2f0;
				color: #ff4d4f;
			}

			// 被提及 — 青色
			&--mentioned_in_comment {
				background: #e6fffb;
				color: #13c2c2;
			}
		}

		// 通知內容
		&__content {
			flex: 1;
			min-width: 0;
		}

		// 通知標題
		&__title {
			font-size: 14px;
			font-weight: 500;
			color: #1e293b;
			margin: 0 0 2px;
			line-height: 1.4;
		}

		// 通知訊息
		&__message {
			font-size: 13px;
			color: #64748b;
			margin: 0 0 4px;
			line-height: 1.4;
			display: -webkit-box;
			-webkit-line-clamp: 2;
			-webkit-box-orient: vertical;
			overflow: hidden;
		}

		// 時間
		&__time {
			font-size: 12px;
			color: #94a3b8;
		}

		// 未讀圓點
		&__dot {
			position: absolute;
			top: 16px;
			right: 12px;
			width: 8px;
			height: 8px;
			border-radius: 50%;
			background: #3b82f6;
		}
	}
</style>

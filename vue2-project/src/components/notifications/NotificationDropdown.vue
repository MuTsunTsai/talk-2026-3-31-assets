<template>
	<transition name="dropdown-fade">
		<div
			v-if="visible"
			class="notification-dropdown"
			v-click-outside="handleClose"
		>
			<!-- 標頭 -->
			<div class="notification-dropdown__header">
				<h4 class="notification-dropdown__title">通知</h4>
				<button
					class="notification-dropdown__mark-all"
					@click="markAllAsRead"
				>
					全部標為已讀
				</button>
			</div>

			<!-- 通知列表 -->
			<div class="notification-dropdown__list">
				<NotificationItem
					v-for="notification in recentNotifications"
					:key="notification.id"
					:notification="notification"
					@click="handleNotificationClick"
				/>

				<!-- 無通知提示 -->
				<div v-if="recentNotifications.length === 0" class="notification-dropdown__empty">
					<p>目前沒有通知</p>
				</div>
			</div>

			<!-- 底部連結 -->
			<div class="notification-dropdown__footer">
				<router-link
					to="/notifications"
					class="notification-dropdown__view-all"
					@click.native="handleClose"
				>
					查看全部
				</router-link>
			</div>
		</div>
	</transition>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";
	import { Notification } from "@/types/models";
	import NotificationItem from "./NotificationItem.vue";

	/**
	 * 通知下拉選單元件
	 * 顯示最近 5 筆通知，支援「全部標為已讀」與「查看全部」功能
	 * 使用 v-click-outside 指令偵測外部點擊以關閉選單
	 */
	@Component({
		components: {
			NotificationItem,
		},
	})
	export default class NotificationDropdown extends Vue {
		// 是否顯示下拉選單
		@Prop({ type: Boolean, default: false })
		readonly visible!: boolean;

		/**
		 * 從 Vuex 取得最近 5 筆通知
		 */
		get recentNotifications(): Notification[] {
			return this.$store.getters["notifications/recentNotifications"];
		}

		/**
		 * 標記所有通知為已讀
		 */
		async markAllAsRead(): Promise<void> {
			await this.$store.dispatch("notifications/markAllAsRead");
		}

		/**
		 * 處理通知項目點擊
		 */
		handleNotificationClick(notification: Notification): void {
			this.handleClose();
		}

		/**
		 * 關閉下拉選單
		 */
		@Emit("close")
		handleClose(): void {
			// 透過 @Emit 觸發 close 事件
		}
	}
</script>

<style lang="scss" scoped>
	.notification-dropdown {
		position: absolute;
		top: calc(100% + 8px);
		right: 0;
		width: 360px;
		background: var(--color-surface);
		border: 1px solid #e2e8f0;
		border-radius: 12px;
		box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
		z-index: 200;
		overflow: hidden;

		// 標頭
		&__header {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 14px 16px;
			border-bottom: 1px solid #f1f5f9;
		}

		// 標題
		&__title {
			font-size: 15px;
			font-weight: 600;
			color: #1e293b;
			margin: 0;
		}

		// 標為已讀按鈕
		&__mark-all {
			font-size: 13px;
			color: #3b82f6;
			background: none;
			border: none;
			cursor: pointer;
			font-family: inherit;
			padding: 0;

			&:hover {
				color: #2563eb;
				text-decoration: underline;
			}
		}

		// 通知列表
		&__list {
			max-height: 340px;
			overflow-y: auto;
		}

		// 無通知
		&__empty {
			padding: 32px 16px;
			text-align: center;
			color: #94a3b8;
			font-size: 14px;

			p {
				margin: 0;
			}
		}

		// 底部
		&__footer {
			padding: 12px 16px;
			border-top: 1px solid #f1f5f9;
			text-align: center;
		}

		// 查看全部連結
		&__view-all {
			font-size: 14px;
			font-weight: 500;
			color: #3b82f6;
			text-decoration: none;

			&:hover {
				color: #2563eb;
				text-decoration: underline;
			}
		}
	}

	// 過渡動畫
	.dropdown-fade-enter-active,
	.dropdown-fade-leave-active {
		transition: opacity 0.2s ease, transform 0.2s ease;
	}

	.dropdown-fade-enter,
	.dropdown-fade-leave-to {
		opacity: 0;
		transform: translateY(-8px);
	}
</style>

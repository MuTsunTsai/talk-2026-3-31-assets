<template>
	<div class="notification-list">
		<!-- 標頭 -->
		<div class="notification-list__header">
			<h2 class="notification-list__title">所有通知</h2>

			<!-- 篩選切換 -->
			<div class="notification-list__filters">
				<button
					:class="[
						'notification-list__filter-btn',
						{ 'notification-list__filter-btn--active': filter === 'all' }
					]"
					@click="filter = 'all'"
				>
					全部
				</button>
				<button
					:class="[
						'notification-list__filter-btn',
						{ 'notification-list__filter-btn--active': filter === 'unread' }
					]"
					@click="filter = 'unread'"
				>
					未讀 ({{ unreadCount }})
				</button>
			</div>
		</div>

		<!-- 通知列表 -->
		<div class="notification-list__items">
			<NotificationItem
				v-for="notification in paginatedNotifications"
				:key="notification.id"
				:notification="notification"
			/>

			<!-- 無通知提示 -->
			<div v-if="filteredNotifications.length === 0" class="notification-list__empty">
				<p v-if="filter === 'unread'">沒有未讀的通知</p>
				<p v-else>目前沒有任何通知</p>
			</div>
		</div>

		<!-- 分頁控制 -->
		<BasePagination
			v-if="filteredNotifications.length > perPage"
			:current-page="currentPage"
			:total-pages="totalPages"
			:page-range="pageRange"
			@page-change="goToPage"
			@prev="prevPage"
			@next="nextPage"
		/>
	</div>
</template>

<script lang="ts">
	import { Component, Mixins, Watch } from "vue-property-decorator";
	import { Notification } from "@/types/models";
	import PaginationMixin from "@/mixins/PaginationMixin";
	import NotificationItem from "./NotificationItem.vue";
	import BasePagination from "@/components/common/BasePagination.vue";

	/**
	 * 通知列表頁面元件
	 * 混入 PaginationMixin 提供分頁功能
	 * 支援全部/未讀篩選切換
	 */
	@Component({
		components: {
			NotificationItem,
			BasePagination,
		},
	})
	export default class NotificationList extends Mixins(PaginationMixin) {
		// 篩選模式：全部或僅未讀
		filter: "all" | "unread" = "all";

		/**
		 * 從 Vuex 取得所有通知
		 */
		get notifications(): Notification[] {
			return this.$store.state.notifications.notifications;
		}

		/**
		 * 未讀通知數量
		 */
		get unreadCount(): number {
			return this.$store.state.notifications.unreadCount;
		}

		/**
		 * 依篩選條件過濾的通知列表
		 */
		get filteredNotifications(): Notification[] {
			if (this.filter === "unread") {
				return this.notifications.filter((n) => !n.isRead);
			}
			return this.notifications;
		}

		/**
		 * 當前頁面顯示的通知
		 */
		get paginatedNotifications(): Notification[] {
			const start = (this.currentPage - 1) * this.perPage;
			const end = start + this.perPage;
			return this.filteredNotifications.slice(start, end);
		}

		/**
		 * 監聽篩選結果變動，更新總筆數並重設頁碼
		 */
		@Watch("filteredNotifications")
		onFilteredChange(): void {
			this.totalItems = this.filteredNotifications.length;
			this.currentPage = 1;
		}

		/**
		 * 元件建立時取得通知資料
		 */
		created(): void {
			this.perPage = 10;
			this.$store.dispatch("notifications/fetchNotifications");
		}
	}
</script>

<style lang="scss" scoped>
	.notification-list {
		padding: 24px;
		max-width: 720px;
		margin: 0 auto;

		// 標頭
		&__header {
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 20px;
		}

		// 標題
		&__title {
			font-size: 20px;
			font-weight: 600;
			color: #1e293b;
			margin: 0;
		}

		// 篩選按鈕群組
		&__filters {
			display: flex;
			gap: 4px;
			background: #f1f5f9;
			border-radius: 8px;
			padding: 3px;
		}

		// 篩選按鈕
		&__filter-btn {
			padding: 6px 14px;
			font-size: 13px;
			font-weight: 500;
			color: #64748b;
			background: transparent;
			border: none;
			border-radius: 6px;
			cursor: pointer;
			transition: all 0.2s ease;
			font-family: inherit;

			&:hover {
				color: #334155;
			}

			// 啟用狀態
			&--active {
				background: var(--color-surface);
				color: #1e293b;
				box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
			}
		}

		// 通知項目容器
		&__items {
			background: var(--color-surface);
			border: 1px solid #ebeef5;
			border-radius: 12px;
			overflow: hidden;
			margin-bottom: 20px;
		}

		// 無通知
		&__empty {
			padding: 48px 24px;
			text-align: center;
			color: #94a3b8;
			font-size: 15px;

			p {
				margin: 0;
			}
		}
	}
</style>

<template>
	<div class="notifications-page">
		<div class="page-header">
			<div class="header-left">
				<h1 class="page-title">通知中心</h1>
				<p class="page-subtitle">
					{{ unreadCount > 0 ? `您有 ${unreadCount} 則未讀通知` : "沒有未讀通知" }}
				</p>
			</div>
			<div class="header-actions">
				<base-button
					v-if="unreadCount > 0"
					type="default"
					size="small"
					@click="markAllAsRead"
				>
					全部標為已讀
				</base-button>
			</div>
		</div>

		<div class="notifications-filter">
			<base-button
				v-for="tab in filterTabs"
				:key="tab.value"
				:type="activeFilter === tab.value ? 'primary' : 'default'"
				size="small"
				@click="activeFilter = tab.value"
			>
				{{ tab.label }}
			</base-button>
		</div>

		<notification-list
			:filter="activeFilter"
			@read="handleRead"
			@delete="handleDelete"
		/>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 通知頁面元件
	@Component({
		components: {
			NotificationList: () => import("@/components/notifications/NotificationList.vue"),
		},
	})
	export default class Notifications extends Vue {
		// 目前啟用的篩選條件
		activeFilter = "all";

		// 篩選標籤選項
		filterTabs = [
			{ label: "全部", value: "all" },
			{ label: "未讀", value: "unread" },
			{ label: "提及我", value: "mentions" },
			{ label: "任務更新", value: "tasks" },
			{ label: "系統通知", value: "system" },
		];

		// 取得未讀通知數量
		get unreadCount(): number {
			return this.$store.getters["notifications/unreadCount"] || 0;
		}

		// 元件掛載時設定麵包屑
		mounted(): void {
			this.$store.dispatch("ui/setBreadcrumbs", [
				{ label: "首頁", to: "/" },
				{ label: "通知中心" },
			]);

			// 載入通知列表
			this.$store.dispatch("notifications/fetchNotifications");
		}

		// 將所有通知標為已讀
		async markAllAsRead(): Promise<void> {
			try {
				await this.$store.dispatch("notifications/markAllAsRead");
				this.$store.dispatch("ui/showToast", { message: "已將所有通知標為已讀", type: "success" });
			} catch (error) {
				this.$store.dispatch("ui/showToast", { message: "操作失敗", type: "error" });
			}
		}

		// 處理單則通知已讀
		handleRead(notificationId: string): void {
			this.$store.dispatch("notifications/markAsRead", notificationId);
		}

		// 處理刪除通知
		handleDelete(notificationId: string): void {
			// 目前 store 無刪除功能，以標記已讀代替
			this.$store.dispatch("notifications/markAsRead", notificationId);
		}
	}
</script>

<style lang="scss" scoped>
	.notifications-page {
		padding: 1.5rem;
		max-width: 900px;
		margin: 0 auto;
	}

	.page-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		margin-bottom: 1.5rem;
	}

	.header-left {
		flex: 1;
	}

	.page-title {
		font-size: 1.75rem;
		font-weight: 700;
		color: #1f2937;
		margin-bottom: 0.25rem;
	}

	.page-subtitle {
		color: #6b7280;
		font-size: 0.95rem;
	}

	.notifications-filter {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 1.5rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid #e5e7eb;
	}
</style>

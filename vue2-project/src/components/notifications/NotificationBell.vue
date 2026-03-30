<template>
	<div class="notification-bell">
		<!-- 鈴鐺按鈕 -->
		<button
			class="notification-bell__button"
			@click="toggleDropdown"
			:aria-label="`通知 (${unreadCount} 則未讀)`"
		>
			<!-- 鈴鐺圖示 -->
			<svg
				class="notification-bell__icon"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
				<path d="M13.73 21a2 2 0 0 1-3.46 0" />
			</svg>

			<!-- 未讀數量徽章 -->
			<span
				v-if="unreadCount > 0"
				class="notification-bell__badge"
			>
				{{ unreadCount > 99 ? "99+" : unreadCount }}
			</span>
		</button>

		<!-- 通知下拉選單 -->
		<NotificationDropdown
			:visible="dropdownVisible"
			@close="dropdownVisible = false"
		/>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";
	import { EventBus } from "@/event-bus";
	import { Notification } from "@/types/models";
	import NotificationDropdown from "./NotificationDropdown.vue";

	/**
	 * 通知鈴鐺元件
	 * 使用 EventBus 監聽新通知事件（Vue 2 的 $on/$off 模式）
	 * 顯示未讀通知數量徽章，點擊可展開 NotificationDropdown
	 */
	@Component({
		components: {
			NotificationDropdown,
		},
	})
	export default class NotificationBell extends Vue {
		// 下拉選單顯示狀態
		dropdownVisible: boolean = false;

		/**
		 * 從 Vuex 取得未讀通知數量
		 */
		get unreadCount(): number {
			return this.$store.state.notifications.unreadCount;
		}

		/**
		 * 元件掛載後開始監聽新通知事件
		 * 使用 EventBus.$on — Vue 2 的事件匯流排模式
		 */
		mounted(): void {
			EventBus.$on("notification:new", this.handleNewNotification);
		}

		/**
		 * 元件銷毀前移除事件監聽
		 * 使用 EventBus.$off — 避免記憶體洩漏
		 */
		beforeDestroy(): void {
			EventBus.$off("notification:new", this.handleNewNotification);
		}

		/**
		 * 處理新通知事件
		 */
		handleNewNotification(notification: Notification): void {
			this.$store.commit("notifications/ADD_NOTIFICATION", notification);
		}

		/**
		 * 切換下拉選單的顯示狀態
		 */
		toggleDropdown(): void {
			this.dropdownVisible = !this.dropdownVisible;
		}
	}
</script>

<style lang="scss" scoped>
	.notification-bell {
		position: relative;
		display: inline-flex;

		// 鈴鐺按鈕
		&__button {
			position: relative;
			display: flex;
			align-items: center;
			justify-content: center;
			width: 40px;
			height: 40px;
			background: transparent;
			border: none;
			border-radius: 8px;
			cursor: pointer;
			color: #64748b;
			transition: all 0.2s ease;

			&:hover {
				background: #f1f5f9;
				color: #334155;
			}

			&:focus-visible {
				outline: none;
				box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.35);
			}
		}

		// 鈴鐺圖示
		&__icon {
			width: 22px;
			height: 22px;
		}

		// 未讀數量徽章
		&__badge {
			position: absolute;
			top: 2px;
			right: 2px;
			min-width: 18px;
			height: 18px;
			padding: 0 5px;
			background: #ef4444;
			color: #fff;
			font-size: 11px;
			font-weight: 600;
			line-height: 18px;
			text-align: center;
			border-radius: 10px;
			pointer-events: none;
		}
	}
</style>

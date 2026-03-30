<template>
	<header class="app-header" :class="{ 'dark': isDarkTheme }">
		<!-- 側邊欄切換按鈕 -->
		<button class="sidebar-toggle" @click="toggleSidebar">
			<span class="toggle-icon">☰</span>
		</button>

		<!-- 標誌與應用程式名稱 -->
		<div class="header-brand">
			<span class="brand-logo">TF</span>
			<span class="brand-name">TeamFlow</span>
		</div>

		<!-- 麵包屑區域 -->
		<div class="header-breadcrumbs">
			<AppBreadcrumbs />
		</div>

		<!-- 右側工具列 -->
		<div class="header-actions">
			<!-- 搜尋按鈕 -->
			<button class="action-btn" @click="openSearch" title="搜尋">
				<span class="action-icon">🔍</span>
			</button>

			<!-- 通知鈴鐺 -->
			<button class="action-btn notification-btn" @click="toggleNotifications" title="通知">
				<span class="action-icon">🔔</span>
				<span v-if="unreadCount > 0" class="notification-badge">
					{{ unreadCount > 99 ? "99+" : unreadCount }}
				</span>
			</button>

			<!-- 使用者頭像下拉選單 -->
			<BaseDropdown ref="userDropdown" align="right">
				<template v-slot:trigger>
					<button class="user-avatar-btn">
						<BaseAvatar
							:name="currentUser ? currentUser.name : '使用者'"
							size="sm"
						/>
					</button>
				</template>
				<template v-slot:menu>
					<ul class="user-menu-list">
						<li
							v-for="item in userMenuItems"
							:key="item.key"
							class="user-menu-item"
							@click="onUserMenuSelect(item)"
						>
							<span class="user-menu-icon">{{ item.icon }}</span>
							<span class="user-menu-label">{{ item.label }}</span>
						</li>
					</ul>
				</template>
			</BaseDropdown>
		</div>
	</header>
</template>

<script lang="ts">
	import { Component, Mixins } from "vue-property-decorator";
	import ThemeMixin from "@/mixins/ThemeMixin";
	import { EventBus } from "@/event-bus";
	import BaseAvatar from "@/components/common/BaseAvatar.vue";
	import BaseDropdown from "@/components/common/BaseDropdown.vue";
	import AppBreadcrumbs from "@/components/layout/AppBreadcrumbs.vue";

	// 使用者選單項目介面
	interface MenuItem {
		key: string;
		label: string;
		icon: string;
	}

	@Component({
		components: {
			BaseAvatar,
			BaseDropdown,
			AppBreadcrumbs,
		},
	})
	export default class AppHeader extends Mixins(ThemeMixin) {
		/** 未讀通知數量 */
		unreadCount = 0;

		/** 使用者選單項目 */
		get userMenuItems(): MenuItem[] {
			return [
				{ key: "profile", label: "個人檔案", icon: "👤" },
				{ key: "settings", label: "設定", icon: "⚙️" },
				{ key: "logout", label: "登出", icon: "🚪" },
			];
		}

		/** 當前登入使用者 */
		get currentUser() {
			return this.$store.state.auth.user;
		}

		/** 元件掛載時註冊事件監聽 */
		mounted(): void {
			EventBus.$on("notification:new", this.onNewNotification);
			EventBus.$on("global:search", this.openSearch);
		}

		/** 元件銷毀前移除事件監聽，避免記憶體洩漏 */
		beforeDestroy(): void {
			EventBus.$off("notification:new", this.onNewNotification);
			EventBus.$off("global:search", this.openSearch);
		}

		/** 切換側邊欄收合狀態 */
		toggleSidebar(): void {
			this.$store.dispatch("ui/toggleSidebar");
		}

		/** 開啟全域搜尋 */
		openSearch(): void {
			EventBus.$emit("search:open");
		}

		/** 切換通知面板 */
		toggleNotifications(): void {
			this.$router.push("/notifications").catch(() => {});
		}

		/** 收到新通知時更新未讀數量 */
		onNewNotification(): void {
			this.unreadCount++;
		}

		/** 處理使用者選單項目選擇 */
		onUserMenuSelect(item: MenuItem): void {
			// 關閉下拉選單
			const dropdown = this.$refs.userDropdown as any;
			if (dropdown) {
				dropdown.hide();
			}
			switch (item.key) {
				case "profile":
					this.$router.push("/profile").catch(() => {});
					break;
				case "settings":
					this.$router.push("/settings").catch(() => {});
					break;
				case "logout":
					this.$store.dispatch("auth/logout");
					this.$router.push("/login").catch(() => {});
					break;
			}
		}
	}
</script>

<style lang="scss" scoped>
	@import "@/assets/styles/variables";

	.app-header {
		display: flex;
		align-items: center;
		height: $header-height;
		padding: 0 $spacing-md;
		background-color: var(--color-surface);
		border-bottom: 1px solid $border-color;
		box-shadow: $shadow-sm;
		z-index: $z-sticky;
		position: sticky;
		top: 0;
		gap: $spacing-md;

		&.dark {
			background-color: $dark-surface;
			border-bottom-color: $dark-border;
			color: $dark-text;
		}
	}

	.sidebar-toggle {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 36px;
		height: 36px;
		border: none;
		background: transparent;
		border-radius: $border-radius-sm;
		cursor: pointer;
		font-size: $font-size-lg;
		color: $text-secondary;
		transition: background-color $transition-fast;

		&:hover {
			background-color: $gray-100;
		}

		.dark & {
			color: $dark-text;

			&:hover {
				background-color: $dark-border;
			}
		}
	}

	.header-brand {
		display: flex;
		align-items: center;
		gap: $spacing-sm;
		flex-shrink: 0;

		.brand-logo {
			display: flex;
			align-items: center;
			justify-content: center;
			width: 28px;
			height: 28px;
			background-color: $primary;
			color: $white;
			border-radius: $border-radius-sm;
			font-size: $font-size-xs;
			font-weight: $font-weight-bold;
		}

		.brand-name {
			font-size: $font-size-md;
			font-weight: $font-weight-semibold;
			color: $text-primary;

			.dark & {
				color: $dark-text;
			}
		}
	}

	.header-breadcrumbs {
		flex: 1;
		min-width: 0;
		margin-left: $spacing-md;
	}

	.header-actions {
		display: flex;
		align-items: center;
		gap: $spacing-xs;
		flex-shrink: 0;
	}

	.action-btn {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 36px;
		height: 36px;
		border: none;
		background: transparent;
		border-radius: $border-radius-sm;
		cursor: pointer;
		transition: background-color $transition-fast;

		&:hover {
			background-color: $gray-100;

			.dark & {
				background-color: $dark-border;
			}
		}

		.action-icon {
			font-size: $font-size-md;
		}
	}

	.notification-badge {
		position: absolute;
		top: 2px;
		right: 2px;
		min-width: 18px;
		height: 18px;
		padding: 0 4px;
		background-color: $danger;
		color: $white;
		font-size: 10px;
		font-weight: $font-weight-bold;
		border-radius: 9px;
		display: flex;
		align-items: center;
		justify-content: center;
		line-height: 1;
	}

	.user-menu-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.user-menu-item {
		display: flex;
		align-items: center;
		gap: $spacing-sm;
		padding: $spacing-sm 12px;
		font-size: $font-size-base;
		color: $text-primary;
		cursor: pointer;
		border-radius: $border-radius-sm;
		transition: background-color $transition-fast;
		white-space: nowrap;

		&:hover {
			background-color: $gray-100;
		}

		.dark & {
			color: $dark-text;

			&:hover {
				background-color: $dark-border;
			}
		}
	}

	.user-menu-icon {
		font-size: $font-size-md;
		width: 20px;
		text-align: center;
	}

	.user-menu-label {
		font-weight: $font-weight-medium;
	}

	.user-avatar-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		border: none;
		background: transparent;
		border-radius: 50%;
		cursor: pointer;
		padding: 2px;
		transition: box-shadow $transition-fast;

		&:hover {
			box-shadow: 0 0 0 2px $primary-light;
		}
	}

	/* 響應式處理 */
	@media (max-width: 768px) {
		.header-brand .brand-name {
			display: none;
		}

		.header-breadcrumbs {
			display: none;
		}
	}
</style>

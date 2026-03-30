<template>
	<aside
		class="app-sidebar"
		:class="{
			'collapsed': sidebarCollapsed,
			'dark': isDarkTheme,
		}"
	>
		<!-- 導航選單 -->
		<nav class="sidebar-nav">
			<ul class="nav-list">
				<SidebarNavItem
					v-for="item in navItems"
					:key="item.to"
					:icon="item.icon"
					:label="item.label"
					:to="item.to"
					:collapsed="sidebarCollapsed"
					:badge="item.badge"
					@click="onNavItemClick(item)"
				/>
			</ul>
		</nav>

		<!-- 底部區域：主題切換 -->
		<div class="sidebar-footer">
			<ThemeToggle />
		</div>
	</aside>
</template>

<script lang="ts">
	import { Component, Mixins } from "vue-property-decorator";
	import ThemeMixin from "@/mixins/ThemeMixin";
	import SidebarNavItem from "@/components/layout/SidebarNavItem.vue";
	import ThemeToggle from "@/components/layout/ThemeToggle.vue";

	// 導航項目介面
	interface NavItem {
		icon: string;
		label: string;
		to: string;
		badge?: number;
	}

	@Component({
		components: {
			SidebarNavItem,
			ThemeToggle,
		},
	})
	export default class AppSidebar extends Mixins(ThemeMixin) {
		/** 導航選單項目清單 */
		get navItems(): NavItem[] {
			return [
				{ icon: "📊", label: "儀表板", to: "/dashboard" },
				{ icon: "📁", label: "專案", to: "/projects" },
				{ icon: "👥", label: "團隊成員", to: "/team" },
				{ icon: "📈", label: "報表", to: "/reports" },
				{ icon: "🔔", label: "通知", to: "/notifications", badge: this.unreadNotifications },
				{ icon: "⚙️", label: "設定", to: "/settings" },
			];
		}

		/** 側邊欄是否收合（從 Vuex 讀取） */
		get sidebarCollapsed(): boolean {
			return this.$store.state.ui.sidebarCollapsed;
		}

		/** 未讀通知數量 */
		get unreadNotifications(): number {
			return this.$store.state.notifications.unreadCount || 0;
		}

		/** 目前路由路徑，用於高亮判斷 */
		get currentPath(): string {
			return this.$route.path;
		}

		/** 導航項目點擊處理 */
		onNavItemClick(_item: NavItem): void {
			// 行動裝置上點擊後自動收合側邊欄
			if (window.innerWidth < 768 && !this.sidebarCollapsed) {
				this.$store.dispatch("ui/toggleSidebar");
			}
		}
	}
</script>

<style lang="scss" scoped>
	@import "@/assets/styles/variables";

	.app-sidebar {
		display: flex;
		flex-direction: column;
		width: $sidebar-width;
		height: 100vh;
		position: fixed;
		top: 0;
		left: 0;
		background-color: var(--color-surface);
		border-right: 1px solid $border-color;
		z-index: $z-sticky + 1;
		transition: width $transition-base;
		overflow: hidden;

		&.collapsed {
			width: $sidebar-collapsed-width;
		}

		&.dark {
			background-color: $dark-surface;
			border-right-color: $dark-border;
		}
	}

	.sidebar-nav {
		flex: 1;
		overflow-y: auto;
		overflow-x: hidden;
		padding: $spacing-md 0;
		margin-top: $header-height;

		/* 自訂捲軸 */
		&::-webkit-scrollbar {
			width: 4px;
		}

		&::-webkit-scrollbar-track {
			background: transparent;
		}

		&::-webkit-scrollbar-thumb {
			background-color: $gray-300;
			border-radius: 2px;
		}
	}

	.nav-list {
		list-style: none;
		margin: 0;
		padding: 0 $spacing-sm;
		display: flex;
		flex-direction: column;
		gap: $spacing-xs;

		.collapsed & {
			padding: 0 $spacing-xs;
		}
	}

	.sidebar-footer {
		padding: $spacing-md;
		border-top: 1px solid $border-color;
		flex-shrink: 0;

		.dark & {
			border-top-color: $dark-border;
		}

		.collapsed & {
			padding: $spacing-sm;
			display: flex;
			justify-content: center;
		}
	}

	/* 收合/展開過渡動畫 */
	.sidebar-collapse-enter-active,
	.sidebar-collapse-leave-active {
		transition: opacity $transition-base, transform $transition-base;
	}

	.sidebar-collapse-enter,
	.sidebar-collapse-leave-to {
		opacity: 0;
		transform: translateX(-10px);
	}

	/* 響應式：行動裝置覆蓋處理 */
	@media (max-width: 768px) {
		.app-sidebar {
			transform: translateX(0);
			box-shadow: $shadow-lg;

			&.collapsed {
				transform: translateX(-100%);
				width: $sidebar-width;
			}
		}
	}
</style>

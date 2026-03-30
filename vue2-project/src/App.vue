<template>
	<div id="app" :class="appClasses">
		<!-- 認證頁面：不含側邊欄與標頭 -->
		<template v-if="isAuthPage">
			<transition name="fade" mode="out-in">
				<router-view />
			</transition>
		</template>

		<!-- 一般頁面：含完整佈局 -->
		<template v-else>
			<!-- 側邊欄 -->
			<AppSidebar />

			<!-- 主要內容區域 -->
			<div class="app-main" :class="{ 'sidebar-collapsed': sidebarCollapsed }">
				<!-- 頂部標頭 -->
				<AppHeader />

				<!-- 頁面內容 -->
				<main class="app-content">
					<transition name="fade" mode="out-in">
						<router-view />
					</transition>
				</main>

				<!-- 底部頁尾 -->
				<AppFooter />
			</div>
		</template>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";
	import AppHeader from "@/components/layout/AppHeader.vue";
	import AppSidebar from "@/components/layout/AppSidebar.vue";
	import AppFooter from "@/components/layout/AppFooter.vue";

	// 不需要側邊欄/標頭的認證頁面路徑
	const AUTH_ROUTES: string[] = ["/login", "/register", "/forgot-password"];

	@Component({
		components: {
			AppHeader,
			AppSidebar,
			AppFooter,
		},
	})
	export default class App extends Vue {
		/** 側邊欄是否收合 */
		get sidebarCollapsed(): boolean {
			return this.$store.state.ui.sidebarCollapsed;
		}

		/** 是否為深色主題 */
		get isDarkTheme(): boolean {
			return this.$store.getters["ui/isDarkTheme"];
		}

		/** 判斷當前頁面是否為認證頁面（登入/註冊/忘記密碼） */
		get isAuthPage(): boolean {
			return AUTH_ROUTES.includes(this.$route.path);
		}

		/** 應用程式啟動時，如已登入則預先載入全域資料 */
		mounted(): void {
			const token = localStorage.getItem("token");
			if (token) {
				this.$store.dispatch("notifications/fetchNotifications");
				this.$store.dispatch("users/fetchUsers");
				this.$store.dispatch("projects/fetchProjects");
			}
		}

		/** 應用程式根元素的 CSS class */
		get appClasses(): Record<string, boolean> {
			return {
				"dark-theme": this.isDarkTheme,
				"light-theme": !this.isDarkTheme,
				"auth-layout": this.isAuthPage,
			};
		}
	}
</script>

<style lang="scss">
	/* 匯入全域樣式 */
	@import "@/assets/styles/global";
</style>

<style lang="scss" scoped>
	@import "@/assets/styles/variables";

	#app {
		min-height: 100vh;
		font-family: $font-family;
		color: $text-primary;
		background-color: $gray-100;

		&.dark-theme {
			color: $dark-text;
			background-color: $dark-bg;
		}

		&.auth-layout {
			display: flex;
			align-items: center;
			justify-content: center;
		}
	}

	.app-main {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		margin-left: $sidebar-width;
		transition: margin-left $transition-base;

		&.sidebar-collapsed {
			margin-left: $sidebar-collapsed-width;
		}
	}

	.app-content {
		flex: 1;
		padding: $spacing-lg;
		max-width: $content-max-width;
		width: 100%;
		margin: 0 auto;
		box-sizing: border-box;
	}

	/* 頁面切換淡入淡出過渡 */
	.fade-enter-active,
	.fade-leave-active {
		transition: opacity $transition-base;
	}

	.fade-enter,
	.fade-leave-to {
		opacity: 0;
	}

	/* 響應式處理 */
	@media (max-width: 768px) {
		.app-main {
			margin-left: 0;

			&.sidebar-collapsed {
				margin-left: 0;
			}
		}

		.app-content {
			padding: $spacing-md;
		}
	}
</style>

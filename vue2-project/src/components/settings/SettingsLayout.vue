<template>
	<div class="settings-layout" :class="`settings-layout--${currentTheme}`">
		<div class="settings-layout__container">
			<!-- 側邊導覽 -->
			<aside class="settings-layout__sidebar">
				<slot name="navigation">
					<nav class="settings-layout__nav">
						<h3 class="settings-layout__nav-title">設定</h3>
						<ul class="settings-layout__nav-list">
							<li
								v-for="item in navItems"
								:key="item.key"
								class="settings-layout__nav-item"
								:class="{ 'settings-layout__nav-item--active': activeSection === item.key }"
							>
								<a
									href="#"
									class="settings-layout__nav-link"
									@click.prevent="setActiveSection(item.key)"
								>
									<span class="settings-layout__nav-icon">{{ item.icon }}</span>
									{{ item.label }}
								</a>
							</li>
						</ul>
					</nav>
				</slot>
			</aside>
			<!-- 主要內容區域 -->
			<main class="settings-layout__content">
				<slot name="content">
					<router-view />
				</slot>
			</main>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Mixins } from "vue-property-decorator";
	import ThemeMixin from "@/mixins/ThemeMixin";

	// 導覽項目介面
	interface NavItem {
		key: string;
		label: string;
		icon: string;
	}

	/**
	 * 設定頁面佈局元件
	 * 使用 ThemeMixin 支援深色/淺色主題
	 * 提供側邊導覽與內容區的命名插槽
	 */
	@Component
	export default class SettingsLayout extends Mixins(ThemeMixin) {
		// 目前選中的設定區段
		activeSection: string = "general";

		// 導覽項目清單
		get navItems(): NavItem[] {
			return [
				{ key: "general", label: "一般", icon: "⚙" },
				{ key: "notifications", label: "通知", icon: "🔔" },
				{ key: "team", label: "團隊", icon: "👥" },
				{ key: "integrations", label: "整合", icon: "🔗" },
				{ key: "danger", label: "危險區域", icon: "⚠" },
			];
		}

		// 設定目前選中的區段
		setActiveSection(key: string): void {
			this.activeSection = key;
			this.$emit("section-change", key);
		}
	}
</script>

<style lang="scss" scoped>
	.settings-layout {
		min-height: 100vh;
		background-color: #f8fafc;

		&--dark {
			background-color: #0f172a;
		}

		&__container {
			display: flex;
			max-width: 1200px;
			margin: 0 auto;
			padding: 24px;
			gap: 32px;
		}

		// 側邊欄
		&__sidebar {
			width: 220px;
			flex-shrink: 0;
		}

		&__nav-title {
			margin: 0 0 16px 0;
			font-size: 18px;
			font-weight: 700;
			color: #1e293b;
		}

		&__nav-list {
			list-style: none;
			margin: 0;
			padding: 0;
		}

		&__nav-item {
			margin-bottom: 2px;
		}

		&__nav-link {
			display: flex;
			align-items: center;
			gap: 10px;
			padding: 10px 14px;
			border-radius: 8px;
			color: #475569;
			text-decoration: none;
			font-size: 14px;
			transition: all 0.15s ease;

			&:hover {
				background-color: #f1f5f9;
				color: #1e293b;
			}
		}

		&__nav-item--active &__nav-link {
			background-color: #eff6ff;
			color: #3b82f6;
			font-weight: 600;
		}

		&__nav-icon {
			font-size: 16px;
			width: 20px;
			text-align: center;
		}

		// 主要內容
		&__content {
			flex: 1;
			min-width: 0;
		}

		// 深色主題樣式
		&--dark &__nav-title {
			color: #e2e8f0;
		}

		&--dark &__nav-link {
			color: #94a3b8;

			&:hover {
				background-color: #1e293b;
				color: #e2e8f0;
			}
		}

		&--dark &__nav-item--active &__nav-link {
			background-color: #1e3a5f;
			color: #60a5fa;
		}

		// 響應式
		@media (max-width: 768px) {
			&__container {
				flex-direction: column;
				gap: 16px;
			}

			&__sidebar {
				width: 100%;
			}

			&__nav-list {
				display: flex;
				gap: 4px;
				overflow-x: auto;
			}

			&__nav-item {
				margin-bottom: 0;
			}
		}
	}
</style>

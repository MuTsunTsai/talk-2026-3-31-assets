<template>
	<div class="settings-page">
		<div class="page-header">
			<h1 class="page-title">系統設定</h1>
			<p class="page-subtitle">管理您的帳號與應用程式偏好設定</p>
		</div>

		<settings-layout>
			<template #sidebar>
				<nav class="settings-nav">
					<router-link
						v-for="section in settingsSections"
						:key="section.path"
						:to="section.path"
						class="settings-nav-item"
						active-class="settings-nav-item--active"
					>
						<span class="nav-icon">{{ section.icon }}</span>
						<span class="nav-label">{{ section.label }}</span>
					</router-link>
				</nav>
			</template>

			<template #content>
				<router-view />
			</template>
		</settings-layout>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 設定區塊介面
	interface SettingsSection {
		label: string;
		path: string;
		icon: string;
	}

	// 系統設定頁面元件
	@Component({
		components: {
			SettingsLayout: () => import("@/components/settings/SettingsLayout.vue"),
		},
	})
	export default class Settings extends Vue {
		// 設定區塊導覽列表
		settingsSections: SettingsSection[] = [
			{ label: "個人資料", path: "/settings/profile", icon: "👤" },
			{ label: "帳號安全", path: "/settings/security", icon: "🔒" },
			{ label: "通知偏好", path: "/settings/notifications", icon: "🔔" },
			{ label: "外觀設定", path: "/settings/appearance", icon: "🎨" },
			{ label: "團隊管理", path: "/settings/team", icon: "👥" },
			{ label: "整合服務", path: "/settings/integrations", icon: "🔗" },
		];

		// 元件掛載時設定麵包屑
		mounted(): void {
			this.$store.dispatch("ui/setBreadcrumbs", [
				{ label: "首頁", to: "/" },
				{ label: "系統設定" },
			]);
		}
	}
</script>

<style lang="scss" scoped>
	.settings-page {
		padding: 1.5rem;
		max-width: 1200px;
		margin: 0 auto;
	}

	.page-header {
		margin-bottom: 1.5rem;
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

	.settings-nav {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.settings-nav-item {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.75rem 1rem;
		border-radius: 8px;
		color: #4b5563;
		text-decoration: none;
		font-size: 0.95rem;
		transition: background-color 0.15s, color 0.15s;

		&:hover {
			background-color: #f3f4f6;
			color: #1f2937;
		}

		&--active {
			background-color: #eff6ff;
			color: #667eea;
			font-weight: 600;
		}
	}

	.nav-icon {
		font-size: 1.1rem;
		width: 1.5rem;
		text-align: center;
	}

	.nav-label {
		flex: 1;
	}
</style>

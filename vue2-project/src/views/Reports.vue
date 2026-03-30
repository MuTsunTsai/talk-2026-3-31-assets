<template>
	<div class="reports-page">
		<div class="page-header">
			<h1 class="page-title">報表分析</h1>
			<p class="page-subtitle">團隊績效與專案進度統計</p>
		</div>

		<div v-if="!isAdmin" class="access-denied">
			<base-empty-state
				title="權限不足"
				description="此頁面僅限管理員存取。如需檢視報表，請聯繫您的管理員。"
				icon="lock"
			>
				<base-button type="primary" @click="$router.push('/dashboard')">
					返回工作台
				</base-button>
			</base-empty-state>
		</div>

		<report-dashboard v-else />
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 報表頁面元件（僅限管理員）
	@Component({
		components: {
			ReportDashboard: () => import("@/components/reports/ReportDashboard.vue"),
		},
	})
	export default class Reports extends Vue {
		// 判斷目前使用者是否為管理員
		get isAdmin(): boolean {
			return this.$store.getters["auth/isAdmin"] || false;
		}

		// 元件掛載時設定麵包屑並檢查權限
		mounted(): void {
			this.$store.dispatch("ui/setBreadcrumbs", [
				{ label: "首頁", to: "/" },
				{ label: "報表分析" },
			]);

			// 非管理員顯示警告
			if (!this.isAdmin) {
				this.$store.dispatch("ui/showToast", { message: "您沒有存取此頁面的權限", type: "warning" });
			}
		}
	}
</script>

<style lang="scss" scoped>
	.reports-page {
		padding: 1.5rem;
		max-width: 1400px;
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

	.access-denied {
		margin-top: 3rem;
	}
</style>

<template>
	<div class="dashboard-page">
		<div class="dashboard-header">
			<h1 class="page-title">工作台</h1>
			<p class="page-subtitle">歡迎回來，以下是您的工作概覽</p>
		</div>

		<dashboard-stats class="dashboard-stats" />

		<div class="dashboard-grid">
			<div class="dashboard-main">
				<base-card title="近期專案" class="dashboard-card">
					<recent-projects />
				</base-card>

				<base-card title="活動動態" class="dashboard-card">
					<activity-feed />
				</base-card>
			</div>

			<div class="dashboard-sidebar">
				<base-card title="即將到期" class="dashboard-card">
					<upcoming-deadlines />
				</base-card>

				<base-card title="團隊工作量" class="dashboard-card">
					<team-workload />
				</base-card>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 儀表板主頁面元件
	@Component({
		components: {
			DashboardStats: () => import("@/components/dashboard/DashboardStats.vue"),
			ActivityFeed: () => import("@/components/dashboard/ActivityFeed.vue"),
			RecentProjects: () => import("@/components/dashboard/RecentProjects.vue"),
			UpcomingDeadlines: () => import("@/components/dashboard/UpcomingDeadlines.vue"),
			TeamWorkload: () => import("@/components/dashboard/TeamWorkload.vue"),
		},
	})
	export default class Dashboard extends Vue {
		// 元件掛載時設定麵包屑
		mounted(): void {
			this.$store.dispatch("ui/setBreadcrumbs", [
				{ label: "首頁", to: "/" },
				{ label: "工作台" },
			]);
		}
	}
</script>

<style lang="scss" scoped>
	.dashboard-page {
		padding: 1.5rem;
		max-width: 1400px;
		margin: 0 auto;
	}

	.dashboard-header {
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

	.dashboard-stats {
		margin-bottom: 1.5rem;
	}

	.dashboard-grid {
		display: grid;
		grid-template-columns: 2fr 1fr;
		gap: 1.5rem;
	}

	.dashboard-main {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.dashboard-sidebar {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.dashboard-card {
		min-height: 200px;
	}

	@media (max-width: 1024px) {
		.dashboard-grid {
			grid-template-columns: 1fr;
		}
	}
</style>

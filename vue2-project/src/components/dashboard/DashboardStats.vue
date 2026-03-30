<template>
	<div class="dashboard-stats">
		<h3 class="dashboard-stats__heading">總覽</h3>
		<div class="dashboard-stats__grid">
			<StatCard
				v-for="stat in statCards"
				:key="stat.title"
				:title="stat.title"
				:value="stat.value"
				:icon="stat.icon"
				:trend="stat.trend"
				:color="stat.color"
				:is-currency="stat.isCurrency || false"
			/>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";
	import StatCard from "./StatCard.vue";

	// 統計卡片資料結構
	interface StatCardData {
		title: string;
		value: number;
		icon: string;
		trend: number;
		color: string;
		isCurrency?: boolean;
	}

	@Component({
		name: "DashboardStats",
		components: { StatCard },
	})
	export default class DashboardStats extends Vue {
		/**
		 * 從 Vuex 取得全部任務列表
		 */
		get tasks(): any[] {
			return this.$store.state.tasks.tasks || [];
		}

		/**
		 * 從 Vuex 取得全部專案列表
		 */
		get projects(): any[] {
			return this.$store.state.projects.projects || [];
		}

		/**
		 * 統計已完成的任務數量
		 */
		get completedTaskCount(): number {
			return this.tasks.filter(t => t.status === "done").length;
		}

		/**
		 * 統計進行中的任務數量
		 */
		get inProgressTaskCount(): number {
			return this.tasks.filter(t => t.status === "in_progress").length;
		}

		/**
		 * 統計逾期任務數量
		 */
		get overdueTaskCount(): number {
			const now = new Date();
			return this.tasks.filter(
				t => t.dueDate && new Date(t.dueDate) < now && t.status !== "done"
			).length;
		}

		/**
		 * 組裝 4 張統計卡片的資料
		 */
		get statCards(): StatCardData[] {
			return [
				{
					title: "總專案數",
					value: this.projects.length,
					icon: "📁",
					trend: 12,
					color: "blue",
				},
				{
					title: "進行中任務",
					value: this.inProgressTaskCount,
					icon: "🔄",
					trend: 8,
					color: "orange",
				},
				{
					title: "已完成任務",
					value: this.completedTaskCount,
					icon: "✅",
					trend: 24,
					color: "green",
				},
				{
					title: "逾期任務",
					value: this.overdueTaskCount,
					icon: "⚠️",
					trend: -5,
					color: "red",
				},
			];
		}
	}
</script>

<style lang="scss" scoped>
	.dashboard-stats {
		&__heading {
			font-size: 18px;
			font-weight: 700;
			color: #111827;
			margin: 0 0 16px;
		}

		&__grid {
			display: grid;
			grid-template-columns: repeat(4, 1fr);
			gap: 20px;

			@media (max-width: 1024px) {
				grid-template-columns: repeat(2, 1fr);
			}

			@media (max-width: 640px) {
				grid-template-columns: 1fr;
			}
		}
	}
</style>

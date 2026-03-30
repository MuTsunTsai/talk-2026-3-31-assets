<template>
	<div class="report-dashboard">
		<div class="report-dashboard__header">
			<h2 class="report-dashboard__title">報表總覽</h2>
			<!-- 日期範圍選擇器 -->
			<ReportDateRange v-model="dateRange" />
		</div>
		<!-- 圖表網格 -->
		<div class="report-dashboard__grid">
			<div class="report-dashboard__cell report-dashboard__cell--wide">
				<BurndownChart
					:project-id="projectId"
					:date-range="dateRange"
				/>
			</div>
			<div class="report-dashboard__cell report-dashboard__cell--wide">
				<VelocityChart
					:project-id="projectId"
					:date-range="dateRange"
				/>
			</div>
			<div class="report-dashboard__cell">
				<TaskDistribution :project-id="projectId" />
			</div>
			<div class="report-dashboard__cell">
				<TeamPerformance :project-id="projectId" />
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import ReportDateRange from "./ReportDateRange.vue";
	import BurndownChart from "./BurndownChart.vue";
	import VelocityChart from "./VelocityChart.vue";
	import TaskDistribution from "./TaskDistribution.vue";
	import TeamPerformance from "./TeamPerformance.vue";

	// 日期範圍介面
	interface DateRange {
		start: string;
		end: string;
	}

	/**
	 * 報表儀表板容器元件
	 * 統整所有報表子元件，提供日期範圍篩選
	 */
	@Component({
		components: {
			ReportDateRange,
			BurndownChart,
			VelocityChart,
			TaskDistribution,
			TeamPerformance,
		},
	})
	export default class ReportDashboard extends Vue {
		// 專案 ID
		@Prop({ type: String, default: "default-project" })
		readonly projectId!: string;

		// 日期範圍狀態
		dateRange: DateRange = {
			start: this.getDefaultStart(),
			end: this.getDefaultEnd(),
		};

		// 預設開始日期（本月第一天）
		getDefaultStart(): string {
			const now = new Date();
			return new Date(now.getFullYear(), now.getMonth(), 1)
				.toISOString()
				.split("T")[0];
		}

		// 預設結束日期（今天）
		getDefaultEnd(): string {
			return new Date().toISOString().split("T")[0];
		}
	}
</script>

<style lang="scss" scoped>
	.report-dashboard {
		padding: 24px;

		&__header {
			display: flex;
			justify-content: space-between;
			align-items: flex-start;
			margin-bottom: 24px;
			flex-wrap: wrap;
			gap: 16px;
		}

		&__title {
			margin: 0;
			font-size: 22px;
			color: #1e293b;
			font-weight: 700;
		}

		// 圖表網格佈局
		&__grid {
			display: grid;
			grid-template-columns: repeat(2, 1fr);
			gap: 20px;
		}

		&__cell {
			min-width: 0;

			// 寬版佔滿一列
			&--wide {
				grid-column: span 1;
			}
		}

		// 響應式：小螢幕改為單欄
		@media (max-width: 768px) {
			&__grid {
				grid-template-columns: 1fr;
			}

			&__cell--wide {
				grid-column: span 1;
			}
		}
	}
</style>

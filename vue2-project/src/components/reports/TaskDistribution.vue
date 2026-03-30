<template>
	<div class="task-distribution">
		<h3 class="task-distribution__title">任務分佈</h3>
		<!-- CSS 甜甜圈圖 -->
		<div class="task-distribution__chart">
			<div
				class="task-distribution__donut"
				:style="donutStyle"
			>
				<div class="task-distribution__donut-hole">
					<span class="task-distribution__total">{{ totalCount }}</span>
					<span class="task-distribution__total-label">總計</span>
				</div>
			</div>
		</div>
		<!-- 圖例 -->
		<div class="task-distribution__legend">
			<div
				v-for="item in distributionData"
				:key="item.status"
				class="task-distribution__legend-item"
			>
				<span
					class="task-distribution__legend-color"
					:style="{ backgroundColor: item.color }"
				></span>
				<span class="task-distribution__legend-label">{{ item.label }}</span>
				<span class="task-distribution__legend-count">{{ item.count }}</span>
				<span class="task-distribution__legend-percent">
					({{ getPercentage(item.count) }}%)
				</span>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { TaskStatus } from "@/types/enums";

	// 分佈資料介面
	interface DistributionItem {
		status: TaskStatus;
		label: string;
		count: number;
		color: string;
	}

	/**
	 * 任務分佈圖元件
	 * 以 CSS conic-gradient 實現甜甜圈圖
	 */
	@Component
	export default class TaskDistribution extends Vue {
		// 專案 ID
		@Prop({ type: String, required: true })
		readonly projectId!: string;

		// 狀態標籤映射
		get statusLabels(): Record<TaskStatus, string> {
			return {
				[TaskStatus.Todo]: "待辦",
				[TaskStatus.InProgress]: "進行中",
				[TaskStatus.InReview]: "審核中",
				[TaskStatus.Done]: "已完成",
			};
		}

		// 狀態顏色映射
		get statusColors(): Record<TaskStatus, string> {
			return {
				[TaskStatus.Todo]: "#94a3b8",
				[TaskStatus.InProgress]: "#3b82f6",
				[TaskStatus.InReview]: "#f59e0b",
				[TaskStatus.Done]: "#22c55e",
			};
		}

		// 模擬分佈資料
		get distributionData(): DistributionItem[] {
			return [
				{ status: TaskStatus.Todo, label: this.statusLabels[TaskStatus.Todo], count: 12, color: this.statusColors[TaskStatus.Todo] },
				{ status: TaskStatus.InProgress, label: this.statusLabels[TaskStatus.InProgress], count: 8, color: this.statusColors[TaskStatus.InProgress] },
				{ status: TaskStatus.InReview, label: this.statusLabels[TaskStatus.InReview], count: 5, color: this.statusColors[TaskStatus.InReview] },
				{ status: TaskStatus.Done, label: this.statusLabels[TaskStatus.Done], count: 15, color: this.statusColors[TaskStatus.Done] },
			];
		}

		// 任務總數
		get totalCount(): number {
			return this.distributionData.reduce((sum, item) => sum + item.count, 0);
		}

		// conic-gradient 甜甜圈樣式
		get donutStyle(): Record<string, string> {
			let current = 0;
			const segments: string[] = [];
			for (const item of this.distributionData) {
				const percent = (item.count / this.totalCount) * 100;
				segments.push(`${item.color} ${current}% ${current + percent}%`);
				current += percent;
			}
			return {
				background: `conic-gradient(${segments.join(", ")})`,
			};
		}

		// 取得百分比
		getPercentage(count: number): string {
			if (this.totalCount === 0) return "0";
			return ((count / this.totalCount) * 100).toFixed(1);
		}
	}
</script>

<style lang="scss" scoped>
	.task-distribution {
		background: var(--color-surface);
		border-radius: 8px;
		padding: 20px;
		border: 1px solid #e2e8f0;

		&__title {
			margin: 0 0 16px 0;
			font-size: 16px;
			color: #1e293b;
		}

		&__chart {
			display: flex;
			justify-content: center;
			margin-bottom: 20px;
		}

		// 甜甜圈外圈
		&__donut {
			width: 180px;
			height: 180px;
			border-radius: 50%;
			display: flex;
			align-items: center;
			justify-content: center;
			position: relative;
		}

		// 甜甜圈中空
		&__donut-hole {
			width: 110px;
			height: 110px;
			border-radius: 50%;
			background-color: var(--color-surface);
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}

		&__total {
			font-size: 28px;
			font-weight: 700;
			color: #1e293b;
			line-height: 1;
		}

		&__total-label {
			font-size: 12px;
			color: #94a3b8;
			margin-top: 2px;
		}

		// 圖例
		&__legend {
			display: flex;
			flex-direction: column;
			gap: 10px;
		}

		&__legend-item {
			display: flex;
			align-items: center;
			gap: 8px;
			font-size: 14px;
		}

		&__legend-color {
			width: 12px;
			height: 12px;
			border-radius: 3px;
			flex-shrink: 0;
		}

		&__legend-label {
			color: #475569;
			flex: 1;
		}

		&__legend-count {
			font-weight: 600;
			color: #1e293b;
		}

		&__legend-percent {
			color: #94a3b8;
			font-size: 13px;
		}
	}
</style>

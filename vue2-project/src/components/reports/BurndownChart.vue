<template>
	<div class="burndown-chart">
		<h3 class="burndown-chart__title">燃盡圖</h3>
		<div class="burndown-chart__container">
			<!-- Y 軸標籤 -->
			<div class="burndown-chart__y-axis">
				<span
					v-for="tick in yTicks"
					:key="tick"
					class="burndown-chart__y-tick"
				>
					{{ tick }}
				</span>
			</div>
			<!-- 圖表主體 -->
			<div class="burndown-chart__body">
				<!-- 理想線 -->
				<div class="burndown-chart__ideal-line">
					<div
						v-for="(point, index) in idealData"
						:key="'ideal-' + index"
						class="burndown-chart__line-segment burndown-chart__line-segment--ideal"
						:style="getLineStyle(point, idealData[index + 1], totalTasks)"
					></div>
				</div>
				<!-- 實際線 -->
				<div class="burndown-chart__actual-line">
					<div
						v-for="(point, index) in actualData"
						:key="'actual-' + index"
						class="burndown-chart__point"
						:style="getPointStyle(point, totalTasks, index, actualData.length)"
					>
						<span class="burndown-chart__dot burndown-chart__dot--actual"></span>
					</div>
				</div>
				<!-- X 軸標籤 -->
				<div class="burndown-chart__x-axis">
					<span
						v-for="(label, index) in xLabels"
						:key="index"
						class="burndown-chart__x-tick"
					>
						{{ label }}
					</span>
				</div>
			</div>
		</div>
		<!-- 圖例 -->
		<div class="burndown-chart__legend">
			<span class="burndown-chart__legend-item">
				<span class="burndown-chart__legend-color burndown-chart__legend-color--ideal"></span>
				理想進度
			</span>
			<span class="burndown-chart__legend-item">
				<span class="burndown-chart__legend-color burndown-chart__legend-color--actual"></span>
				實際進度
			</span>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";

	// 日期範圍介面
	interface DateRange {
		start: string;
		end: string;
	}

	/**
	 * 燃盡圖元件
	 * 以 CSS 模擬繪製理想進度線與實際進度線
	 */
	@Component
	export default class BurndownChart extends Vue {
		// 專案 ID
		@Prop({ type: String, required: true })
		readonly projectId!: string;

		// 日期範圍
		@Prop({ type: Object, default: () => ({ start: "", end: "" }) })
		readonly dateRange!: DateRange;

		// 模擬總任務數
		get totalTasks(): number {
			return 40;
		}

		// 計算日期天數
		get dayCount(): number {
			if (!this.dateRange.start || !this.dateRange.end) return 10;
			const start = new Date(this.dateRange.start);
			const end = new Date(this.dateRange.end);
			const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
			return Math.max(diff, 1);
		}

		// 理想進度數據（線性遞減）
		get idealData(): number[] {
			const points: number[] = [];
			for (let i = 0; i <= this.dayCount; i++) {
				points.push(this.totalTasks - (this.totalTasks / this.dayCount) * i);
			}
			return points;
		}

		// 模擬實際進度數據
		get actualData(): number[] {
			const points: number[] = [];
			let remaining = this.totalTasks;
			for (let i = 0; i <= this.dayCount; i++) {
				points.push(Math.max(0, Math.round(remaining)));
				// 模擬不均勻的完成速度
				const rate = 0.5 + Math.random() * 1.5;
				remaining -= (this.totalTasks / this.dayCount) * rate;
			}
			return points;
		}

		// Y 軸刻度
		get yTicks(): number[] {
			const ticks: number[] = [];
			for (let i = this.totalTasks; i >= 0; i -= 10) {
				ticks.push(i);
			}
			return ticks;
		}

		// X 軸標籤
		get xLabels(): string[] {
			const labels: string[] = [];
			const step = Math.max(1, Math.floor(this.dayCount / 6));
			for (let i = 0; i <= this.dayCount; i += step) {
				labels.push(`第${i + 1}天`);
			}
			return labels;
		}

		// 取得資料點定位樣式
		getPointStyle(value: number, max: number, index: number, total: number): Record<string, string> {
			const bottom = (value / max) * 100;
			const left = (index / (total - 1)) * 100;
			return {
				position: "absolute",
				bottom: `${bottom}%`,
				left: `${left}%`,
			};
		}

		// 取得線段樣式（模擬用）
		getLineStyle(from: number, to: number | undefined, max: number): Record<string, string> {
			if (to === undefined) return { display: "none" };
			const height = Math.abs(from - to) / max * 100;
			return {
				height: `${height}%`,
			};
		}
	}
</script>

<style lang="scss" scoped>
	.burndown-chart {
		background: var(--color-surface);
		border-radius: 8px;
		padding: 20px;
		border: 1px solid #e2e8f0;

		&__title {
			margin: 0 0 16px 0;
			font-size: 16px;
			color: #1e293b;
		}

		&__container {
			display: flex;
			gap: 8px;
			height: 250px;
		}

		&__y-axis {
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			padding-bottom: 24px;
		}

		&__y-tick {
			font-size: 11px;
			color: #94a3b8;
			text-align: right;
			min-width: 24px;
		}

		&__body {
			flex: 1;
			position: relative;
			border-left: 1px solid #e2e8f0;
			border-bottom: 1px solid #e2e8f0;
			padding-bottom: 24px;
		}

		&__ideal-line,
		&__actual-line {
			position: absolute;
			inset: 0;
			bottom: 24px;
		}

		&__point {
			transform: translate(-50%, 50%);
		}

		&__dot {
			display: block;
			width: 8px;
			height: 8px;
			border-radius: 50%;

			&--actual {
				background-color: #3b82f6;
				box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
			}
		}

		&__line-segment {
			&--ideal {
				background: linear-gradient(to bottom right, transparent 49.5%, #94a3b8 49.5%, #94a3b8 50.5%, transparent 50.5%);
			}
		}

		&__x-axis {
			position: absolute;
			bottom: 0;
			left: 0;
			right: 0;
			display: flex;
			justify-content: space-between;
		}

		&__x-tick {
			font-size: 11px;
			color: #94a3b8;
		}

		// 圖例
		&__legend {
			display: flex;
			gap: 20px;
			margin-top: 16px;
			justify-content: center;
		}

		&__legend-item {
			display: flex;
			align-items: center;
			gap: 6px;
			font-size: 13px;
			color: #475569;
		}

		&__legend-color {
			width: 12px;
			height: 3px;
			border-radius: 2px;

			&--ideal {
				background-color: #94a3b8;
			}

			&--actual {
				background-color: #3b82f6;
			}
		}
	}
</style>

<template>
	<div class="velocity-chart">
		<h3 class="velocity-chart__title">速率圖</h3>
		<div class="velocity-chart__container">
			<!-- Y 軸 -->
			<div class="velocity-chart__y-axis">
				<span
					v-for="tick in yTicks"
					:key="tick"
					class="velocity-chart__y-tick"
				>
					{{ tick }}
				</span>
			</div>
			<!-- 長條圖主體 -->
			<div class="velocity-chart__body">
				<div
					v-for="(bar, index) in barData"
					:key="index"
					class="velocity-chart__bar-wrapper"
				>
					<div
						class="velocity-chart__bar"
						:style="{ height: getBarHeight(bar.value) }"
						:title="`${bar.label}: ${bar.value} 個任務`"
					>
						<span class="velocity-chart__bar-value">{{ bar.value }}</span>
					</div>
					<span class="velocity-chart__bar-label">{{ bar.label }}</span>
				</div>
			</div>
		</div>
		<!-- 平均線說明 -->
		<div class="velocity-chart__summary">
			<span class="velocity-chart__avg">
				平均速率：<strong>{{ averageVelocity }}</strong> 個任務/週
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

	// 長條資料介面
	interface BarItem {
		label: string;
		value: number;
	}

	/**
	 * 速率圖元件
	 * 以 CSS 長條圖呈現每週完成的任務數量
	 */
	@Component
	export default class VelocityChart extends Vue {
		// 專案 ID
		@Prop({ type: String, required: true })
		readonly projectId!: string;

		// 日期範圍
		@Prop({ type: Object, default: () => ({ start: "", end: "" }) })
		readonly dateRange!: DateRange;

		// 模擬長條圖資料
		get barData(): BarItem[] {
			return [
				{ label: "第1週", value: 8 },
				{ label: "第2週", value: 12 },
				{ label: "第3週", value: 6 },
				{ label: "第4週", value: 15 },
				{ label: "第5週", value: 10 },
				{ label: "第6週", value: 14 },
				{ label: "第7週", value: 9 },
				{ label: "第8週", value: 11 },
			];
		}

		// 最大值（用於計算長條高度）
		get maxValue(): number {
			return Math.max(...this.barData.map(b => b.value), 1);
		}

		// Y 軸刻度
		get yTicks(): number[] {
			const ticks: number[] = [];
			const step = Math.ceil(this.maxValue / 4);
			for (let i = Math.ceil(this.maxValue / step) * step; i >= 0; i -= step) {
				ticks.push(i);
			}
			return ticks;
		}

		// 平均速率
		get averageVelocity(): number {
			const total = this.barData.reduce((sum, b) => sum + b.value, 0);
			return Math.round((total / this.barData.length) * 10) / 10;
		}

		// 取得長條高度百分比
		getBarHeight(value: number): string {
			return `${(value / this.maxValue) * 100}%`;
		}
	}
</script>

<style lang="scss" scoped>
	.velocity-chart {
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
			height: 220px;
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
			min-width: 20px;
		}

		&__body {
			flex: 1;
			display: flex;
			align-items: flex-end;
			gap: 8px;
			border-left: 1px solid #e2e8f0;
			border-bottom: 1px solid #e2e8f0;
			padding: 0 8px 24px;
		}

		// 單一長條包裝器
		&__bar-wrapper {
			flex: 1;
			display: flex;
			flex-direction: column;
			align-items: center;
			height: 100%;
			justify-content: flex-end;
		}

		// 長條本體
		&__bar {
			width: 100%;
			max-width: 40px;
			background: linear-gradient(180deg, #3b82f6 0%, #60a5fa 100%);
			border-radius: 4px 4px 0 0;
			position: relative;
			transition: height 0.4s ease;
			min-height: 4px;
		}

		&__bar-value {
			position: absolute;
			top: -20px;
			left: 50%;
			transform: translateX(-50%);
			font-size: 11px;
			font-weight: 600;
			color: #3b82f6;
		}

		&__bar-label {
			margin-top: 6px;
			font-size: 11px;
			color: #94a3b8;
			white-space: nowrap;
		}

		// 統計摘要
		&__summary {
			margin-top: 16px;
			text-align: center;
		}

		&__avg {
			font-size: 14px;
			color: #475569;

			strong {
				color: #3b82f6;
			}
		}
	}
</style>

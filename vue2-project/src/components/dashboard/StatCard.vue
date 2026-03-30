<template>
	<div class="stat-card" :class="`stat-card--${color}`">
		<!-- 圖示區域 -->
		<div class="stat-card__icon-wrapper" :class="`stat-card__icon-wrapper--${color}`">
			<span class="stat-card__icon">{{ icon }}</span>
		</div>

		<!-- 資訊區域 -->
		<div class="stat-card__content">
			<p class="stat-card__title">{{ title }}</p>
			<p class="stat-card__value">
				{{ formattedValue }}
			</p>
		</div>

		<!-- 趨勢指標 -->
		<div
			v-if="trend !== undefined && trend !== null"
			class="stat-card__trend"
			:class="trendClass"
		>
			<span class="stat-card__trend-arrow">{{ trendArrow }}</span>
			<span class="stat-card__trend-value">{{ Math.abs(trend) }}%</span>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";

	@Component({
		name: "StatCard",
	})
	export default class StatCard extends Vue {
		// 統計卡片標題
		@Prop({ type: String, required: true })
		readonly title!: string;

		// 統計數值
		@Prop({ type: Number, required: true })
		readonly value!: number;

		// 顯示的圖示文字
		@Prop({ type: String, default: "📊" })
		readonly icon!: string;

		// 趨勢百分比（正數為上升，負數為下降）
		@Prop({ type: Number, default: null })
		readonly trend!: number | null;

		// 主題色彩
		@Prop({ type: String, default: "blue" })
		readonly color!: string;

		// 是否為金額類型（使用 currency 過濾器）
		@Prop({ type: Boolean, default: false })
		readonly isCurrency!: boolean;

		/**
		 * 格式化顯示數值
		 * 如果是貨幣類型則套用 currency 過濾器，否則加千分位
		 */
		get formattedValue(): string {
			if (this.isCurrency) {
				return this.$options.filters!.currency(this.value);
			}
			return this.value.toLocaleString();
		}

		/**
		 * 趨勢方向箭頭
		 */
		get trendArrow(): string {
			if (this.trend === null || this.trend === 0) return "→";
			return this.trend > 0 ? "↑" : "↓";
		}

		/**
		 * 趨勢的 CSS 類別（上升為綠色、下降為紅色）
		 */
		get trendClass(): string {
			if (this.trend === null || this.trend === 0) return "stat-card__trend--neutral";
			return this.trend > 0 ? "stat-card__trend--up" : "stat-card__trend--down";
		}
	}
</script>

<style lang="scss" scoped>
	.stat-card {
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 20px 24px;
		background: var(--color-surface);
		border-radius: 12px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
		border: 1px solid #f3f4f6;
		transition: box-shadow 0.2s ease;
		position: relative;

		&:hover {
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
		}

		&__icon-wrapper {
			width: 48px;
			height: 48px;
			border-radius: 12px;
			display: flex;
			align-items: center;
			justify-content: center;
			flex-shrink: 0;

			&--blue { background: #eff6ff; }
			&--green { background: #ecfdf5; }
			&--purple { background: #f5f3ff; }
			&--orange { background: #fff7ed; }
			&--red { background: #fef2f2; }
		}

		&__icon {
			font-size: 22px;
		}

		&__content {
			flex: 1;
			min-width: 0;
		}

		&__title {
			font-size: 13px;
			color: #6b7280;
			margin: 0 0 4px;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		&__value {
			font-size: 24px;
			font-weight: 700;
			color: #111827;
			margin: 0;
			line-height: 1.2;
		}

		&__trend {
			display: flex;
			align-items: center;
			gap: 2px;
			padding: 4px 8px;
			border-radius: 20px;
			font-size: 12px;
			font-weight: 600;
			white-space: nowrap;

			&--up {
				background: #ecfdf5;
				color: #059669;
			}

			&--down {
				background: #fef2f2;
				color: #dc2626;
			}

			&--neutral {
				background: #f3f4f6;
				color: #6b7280;
			}
		}

		&__trend-arrow {
			font-size: 11px;
		}
	}
</style>

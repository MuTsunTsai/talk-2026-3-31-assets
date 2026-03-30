<template>
	<div
		class="progress-bar"
		:class="[
			`progress-bar--${variant}`,
			`progress-bar--${size}`,
		]"
	>
		<!-- 進度條軌道 -->
		<div class="progress-bar__track">
			<div
				class="progress-bar__fill"
				:style="{ width: `${clampedValue}%` }"
			></div>
		</div>
		<!-- 百分比標籤 -->
		<span v-if="showLabel" class="progress-bar__label">
			{{ clampedValue }}%
		</span>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";

	/**
	 * 進度條元件
	 * 使用 @Prop validator 確保 value 介於 0-100
	 * 支援多種樣式變體與尺寸
	 */
	@Component
	export default class ProgressBar extends Vue {
		// 進度值（0-100）
		@Prop({
			type: Number,
			default: 0,
			validator: (val: number): boolean => {
				return val >= 0 && val <= 100;
			},
		})
		readonly value!: number;

		// 樣式變體
		@Prop({ type: String, default: "primary" })
		readonly variant!: "primary" | "success" | "warning" | "danger";

		// 尺寸
		@Prop({ type: String, default: "md" })
		readonly size!: "sm" | "md" | "lg";

		// 是否顯示百分比標籤
		@Prop({ type: Boolean, default: false })
		readonly showLabel!: boolean;

		/**
		 * 限制值在 0-100 之間
		 */
		get clampedValue(): number {
			return Math.min(100, Math.max(0, Math.round(this.value)));
		}
	}
</script>

<style lang="scss" scoped>
	.progress-bar {
		display: flex;
		align-items: center;
		gap: 10px;

		// 軌道
		&__track {
			flex: 1;
			background-color: #e2e8f0;
			border-radius: 999px;
			overflow: hidden;
		}

		// 填充條
		&__fill {
			height: 100%;
			border-radius: 999px;
			transition: width 0.4s ease;
		}

		// 標籤
		&__label {
			font-weight: 600;
			flex-shrink: 0;
			min-width: 40px;
			text-align: right;
		}

		// 尺寸變體
		&--sm &__track {
			height: 4px;
		}

		&--sm &__label {
			font-size: 11px;
			color: #64748b;
		}

		&--md &__track {
			height: 8px;
		}

		&--md &__label {
			font-size: 13px;
			color: #475569;
		}

		&--lg &__track {
			height: 14px;
		}

		&--lg &__label {
			font-size: 15px;
			color: #334155;
		}

		// 樣式變體：主要
		&--primary &__fill {
			background: linear-gradient(90deg, #3b82f6, #60a5fa);
		}

		&--primary &__label {
			color: #3b82f6;
		}

		// 樣式變體：成功
		&--success &__fill {
			background: linear-gradient(90deg, #22c55e, #4ade80);
		}

		&--success &__label {
			color: #22c55e;
		}

		// 樣式變體：警告
		&--warning &__fill {
			background: linear-gradient(90deg, #f59e0b, #fbbf24);
		}

		&--warning &__label {
			color: #f59e0b;
		}

		// 樣式變體：危險
		&--danger &__fill {
			background: linear-gradient(90deg, #ef4444, #f87171);
		}

		&--danger &__label {
			color: #ef4444;
		}
	}
</style>

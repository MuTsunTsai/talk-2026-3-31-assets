<template>
	<div :class="['base-spinner', `base-spinner--${size}`]" role="status">
		<svg
			class="base-spinner__svg"
			:style="spinnerStyle"
			viewBox="0 0 50 50"
		>
			<!-- 背景軌道 -->
			<circle
				class="base-spinner__track"
				cx="25"
				cy="25"
				r="20"
				fill="none"
				stroke-width="4"
			/>
			<!-- 旋轉弧線 -->
			<circle
				class="base-spinner__arc"
				cx="25"
				cy="25"
				r="20"
				fill="none"
				stroke-width="4"
				:style="arcStyle"
			/>
		</svg>
		<!-- 無障礙輔助文字 -->
		<span class="base-spinner__sr-only">載入中...</span>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";

	/**
	 * 基礎旋轉載入元件
	 * 純 CSS 動畫驅動的載入指示器
	 * 支援自訂尺寸與顏色
	 */
	@Component
	export default class BaseSpinner extends Vue {
		// 旋轉器尺寸
		@Prop({ type: String, default: "md" })
		readonly size!: "sm" | "md" | "lg";

		// 自訂顏色（可選）
		@Prop({ type: String, default: "" })
		readonly color!: string;

		/**
		 * SVG 容器的內聯樣式
		 */
		get spinnerStyle(): Record<string, string> {
			return {};
		}

		/**
		 * 旋轉弧線的內聯樣式（自訂顏色）
		 */
		get arcStyle(): Record<string, string> {
			if (this.color) {
				return { stroke: this.color };
			}
			return {};
		}
	}
</script>

<style lang="scss" scoped>
	.base-spinner {
		display: inline-flex;
		align-items: center;
		justify-content: center;

		// 尺寸
		&--sm {
			width: 20px;
			height: 20px;
		}

		&--md {
			width: 32px;
			height: 32px;
		}

		&--lg {
			width: 48px;
			height: 48px;
		}

		// SVG 元素
		&__svg {
			width: 100%;
			height: 100%;
			animation: spinner-rotate 1.4s linear infinite;
		}

		// 背景軌道
		&__track {
			stroke: #e2e8f0;
		}

		// 旋轉弧線
		&__arc {
			stroke: #3b82f6;
			stroke-linecap: round;
			stroke-dasharray: 80, 200;
			stroke-dashoffset: 0;
			animation: spinner-dash 1.4s ease-in-out infinite;
		}

		// 螢幕閱讀器輔助文字
		&__sr-only {
			position: absolute;
			width: 1px;
			height: 1px;
			padding: 0;
			margin: -1px;
			overflow: hidden;
			clip: rect(0, 0, 0, 0);
			white-space: nowrap;
			border: 0;
		}
	}

	// 旋轉動畫
	@keyframes spinner-rotate {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}

	// 弧線伸縮動畫
	@keyframes spinner-dash {
		0% {
			stroke-dasharray: 1, 200;
			stroke-dashoffset: 0;
		}
		50% {
			stroke-dasharray: 90, 200;
			stroke-dashoffset: -35;
		}
		100% {
			stroke-dasharray: 90, 200;
			stroke-dashoffset: -124;
		}
	}
</style>

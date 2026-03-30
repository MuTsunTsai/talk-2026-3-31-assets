<template>
	<button
		class="base-button"
		:class="[
			`base-button--${variant}`,
			`base-button--${size}`,
			{ 'base-button--loading': loading, 'base-button--disabled': disabled }
		]"
		:disabled="disabled || loading"
		v-bind="$attrs"
		v-on="$listeners"
	>
		<!-- 載入中旋轉圖示 -->
		<span v-if="loading" class="base-button__spinner">
			<svg class="base-button__spinner-svg" viewBox="0 0 24 24">
				<circle
					class="base-button__spinner-circle"
					cx="12"
					cy="12"
					r="10"
					fill="none"
					stroke="currentColor"
					stroke-width="3"
				/>
			</svg>
		</span>
		<!-- 前置圖示 -->
		<span v-if="icon && !loading" class="base-button__icon">
			<i :class="icon"></i>
		</span>
		<!-- 按鈕文字內容 -->
		<span class="base-button__content">
			<slot></slot>
		</span>
	</button>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";

	// 基礎按鈕元件 — 支援多種樣式變體與載入狀態
	@Component({
		inheritAttrs: false,
	})
	export default class BaseButton extends Vue {
		// 按鈕樣式變體
		@Prop({ type: String, default: "primary" })
		readonly variant!: "primary" | "secondary" | "danger" | "ghost";

		// 按鈕尺寸
		@Prop({ type: String, default: "md" })
		readonly size!: "sm" | "md" | "lg";

		// 是否禁用
		@Prop({ type: Boolean, default: false })
		readonly disabled!: boolean;

		// 是否顯示載入狀態
		@Prop({ type: Boolean, default: false })
		readonly loading!: boolean;

		// 前置圖示的 CSS class 名稱
		@Prop({ type: String, default: undefined })
		readonly icon?: string;
	}
</script>

<style lang="scss" scoped>
	.base-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		border: 1px solid transparent;
		border-radius: 6px;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s ease;
		white-space: nowrap;
		outline: none;
		font-family: inherit;

		&:focus-visible {
			box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.35);
		}

		// 尺寸變體
		&--sm {
			padding: 6px 12px;
			font-size: 13px;
			line-height: 1.4;
		}

		&--md {
			padding: 8px 18px;
			font-size: 14px;
			line-height: 1.5;
		}

		&--lg {
			padding: 12px 24px;
			font-size: 16px;
			line-height: 1.5;
		}

		// 樣式變體：主要
		&--primary {
			background-color: #3b82f6;
			color: #ffffff;
			border-color: #3b82f6;

			&:hover:not(:disabled) {
				background-color: #2563eb;
				border-color: #2563eb;
			}

			&:active:not(:disabled) {
				background-color: #1d4ed8;
			}
		}

		// 樣式變體：次要
		&--secondary {
			background-color: #f1f5f9;
			color: #475569;
			border-color: #e2e8f0;

			&:hover:not(:disabled) {
				background-color: #e2e8f0;
				border-color: #cbd5e1;
			}

			&:active:not(:disabled) {
				background-color: #cbd5e1;
			}
		}

		// 樣式變體：危險
		&--danger {
			background-color: #ef4444;
			color: #ffffff;
			border-color: #ef4444;

			&:hover:not(:disabled) {
				background-color: #dc2626;
				border-color: #dc2626;
			}

			&:active:not(:disabled) {
				background-color: #b91c1c;
			}
		}

		// 樣式變體：幽靈（透明背景）
		&--ghost {
			background-color: transparent;
			color: #64748b;
			border-color: transparent;

			&:hover:not(:disabled) {
				background-color: #f1f5f9;
				color: #334155;
			}

			&:active:not(:disabled) {
				background-color: #e2e8f0;
			}
		}

		// 禁用狀態
		&--disabled,
		&:disabled {
			opacity: 0.55;
			cursor: not-allowed;
		}

		// 載入狀態
		&--loading {
			cursor: wait;
			position: relative;
		}

		// 旋轉圖示容器
		&__spinner {
			display: inline-flex;
			align-items: center;
		}

		&__spinner-svg {
			width: 16px;
			height: 16px;
			animation: button-spin 0.8s linear infinite;
		}

		&__spinner-circle {
			stroke-dasharray: 42;
			stroke-dashoffset: 14;
			stroke-linecap: round;
		}

		// 前置圖示
		&__icon {
			display: inline-flex;
			align-items: center;
			font-size: 1em;
		}

		// 按鈕內容
		&__content {
			display: inline-flex;
			align-items: center;
		}
	}

	@keyframes button-spin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}
</style>

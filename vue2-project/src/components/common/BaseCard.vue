<template>
	<div
		:class="['base-card', { 'base-card--hoverable': hoverable, 'base-card--flat': flat }]"
		v-bind="$attrs"
	>
		<!-- 卡片標頭 -->
		<div v-if="$slots.header || title" class="base-card__header">
			<slot name="header">
				<h3 class="base-card__title">{{ title }}</h3>
			</slot>
		</div>
		<!-- 卡片內容 -->
		<div class="base-card__body">
			<slot></slot>
		</div>
		<!-- 卡片底部 -->
		<div v-if="$slots.footer" class="base-card__footer">
			<slot name="footer"></slot>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";

	/**
	 * 基礎卡片元件
	 * 提供標頭、內容、底部三個區域
	 * 支援懸停效果與扁平模式
	 */
	@Component({
		inheritAttrs: false,
	})
	export default class BaseCard extends Vue {
		// 卡片標題（可選，標頭插槽的預設內容）
		@Prop({ type: String, default: "" })
		readonly title!: string;

		// 是否啟用懸停效果
		@Prop({ type: Boolean, default: false })
		readonly hoverable!: boolean;

		// 是否使用扁平樣式（無陰影）
		@Prop({ type: Boolean, default: false })
		readonly flat!: boolean;
	}
</script>

<style lang="scss" scoped>
	.base-card {
		background-color: var(--color-surface);
		border-radius: 10px;
		border: 1px solid #e2e8f0;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
		overflow: hidden;
		transition: all 0.2s ease;

		// 懸停效果
		&--hoverable {
			cursor: pointer;

			&:hover {
				box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
				transform: translateY(-2px);
				border-color: #cbd5e1;
			}
		}

		// 扁平模式（無陰影）
		&--flat {
			box-shadow: none;
		}

		// 標頭
		&__header {
			padding: 16px 24px;
			border-bottom: 1px solid #f1f5f9;
		}

		// 標題
		&__title {
			margin: 0;
			font-size: 16px;
			font-weight: 600;
			color: #1e293b;
			line-height: 1.5;
		}

		// 內容區
		&__body {
			padding: 24px;
		}

		// 底部
		&__footer {
			padding: 12px 24px;
			border-top: 1px solid #f1f5f9;
			background-color: #f8fafc;
		}
	}
</style>

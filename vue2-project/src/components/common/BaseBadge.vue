<template functional>
	<span
		:class="[
			'base-badge',
			`base-badge--${props.variant || 'primary'}`
		]"
	>
		{{ props.label }}
	</span>
</template>

<script lang="ts">
	import Vue from "vue";

	/**
	 * 基礎徽章元件（函式型元件）
	 * 使用 functional: true — 此模式在 Vue 3 中已移除
	 * 無狀態、無實例，渲染效能較佳
	 */
	export default Vue.extend({
		name: "BaseBadge",
		functional: true,
		props: {
			variant: {
				type: String,
				default: "primary",
			},
			label: {
				type: String,
				required: true,
			},
		},
	});
</script>

<style lang="scss" scoped>
	.base-badge {
		display: inline-flex;
		align-items: center;
		padding: 2px 10px;
		font-size: 12px;
		font-weight: 500;
		line-height: 1.6;
		border-radius: 100px;
		white-space: nowrap;
		user-select: none;
		letter-spacing: 0.2px;

		// 主要
		&--primary {
			background-color: #eff6ff;
			color: #2563eb;
			border: 1px solid #bfdbfe;
		}

		// 成功
		&--success {
			background-color: #f0fdf4;
			color: #16a34a;
			border: 1px solid #bbf7d0;
		}

		// 警告
		&--warning {
			background-color: #fffbeb;
			color: #d97706;
			border: 1px solid #fde68a;
		}

		// 危險
		&--danger {
			background-color: #fef2f2;
			color: #dc2626;
			border: 1px solid #fecaca;
		}

		// 資訊
		&--info {
			background-color: #ecfeff;
			color: #0891b2;
			border: 1px solid #a5f3fc;
		}

		// 次要
		&--secondary {
			background-color: #f8fafc;
			color: #475569;
			border: 1px solid #e2e8f0;
		}
	}
</style>

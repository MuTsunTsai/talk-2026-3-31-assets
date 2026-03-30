<template functional>
	<span
		:class="[
			'user-role-badge',
			`user-role-badge--${props.role}`
		]"
	>
		{{ props.role === 'admin' ? '管理員'
			: props.role === 'manager' ? '經理'
			: props.role === 'member' ? '成員'
			: '檢視者'
		}}
	</span>
</template>

<script lang="ts">
	import Vue from "vue";

	/**
	 * 使用者角色徽章元件（函式型元件）
	 * 依照角色類型顯示不同顏色的徽章
	 * Admin=紅色, Manager=藍色, Member=綠色, Viewer=灰色
	 *
	 * 使用 Vue 2 的 functional: true 模式，無狀態、無實例
	 * 在模板中透過 props 存取屬性（而非 this）
	 */
	export default Vue.extend({
		name: "UserRoleBadge",
		functional: true,
		props: {
			role: {
				type: String,
				required: true,
			},
		},
	});
</script>

<style lang="scss" scoped>
	.user-role-badge {
		display: inline-flex;
		align-items: center;
		padding: 3px 12px;
		font-size: 12px;
		font-weight: 500;
		line-height: 1.6;
		border-radius: 12px;
		white-space: nowrap;
		user-select: none;

		// 管理員 — 紅色
		&--admin {
			background-color: #fff2f0;
			color: #ff4d4f;
			border: 1px solid #ffccc7;
		}

		// 經理 — 藍色
		&--manager {
			background-color: #e6f7ff;
			color: #1890ff;
			border: 1px solid #91d5ff;
		}

		// 成員 — 綠色
		&--member {
			background-color: #f6ffed;
			color: #52c41a;
			border: 1px solid #b7eb8f;
		}

		// 檢視者 — 灰色
		&--viewer {
			background-color: #f5f5f5;
			color: #595959;
			border: 1px solid #d9d9d9;
		}
	}
</style>

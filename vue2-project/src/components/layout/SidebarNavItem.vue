<template>
	<li class="sidebar-nav-item" :class="{ 'collapsed': collapsed }">
		<router-link
			:to="to"
			class="nav-link"
			:class="{ 'active': isActive }"
			@click.native="handleClick"
			v-tooltip="collapsed ? label : ''"
		>
			<!-- 圖示 -->
			<span class="nav-icon">{{ icon }}</span>

			<!-- 標籤文字（收合時隱藏） -->
			<transition name="fade-slide">
				<span v-if="!collapsed" class="nav-label">{{ label }}</span>
			</transition>

			<!-- 徽章數字（有值且未收合時顯示） -->
			<transition name="fade">
				<span
					v-if="badge && badge > 0 && !collapsed"
					class="nav-badge"
				>
					{{ badge > 99 ? "99+" : badge }}
				</span>
			</transition>

			<!-- 收合時的徽章圓點 -->
			<span
				v-if="badge && badge > 0 && collapsed"
				class="nav-badge-dot"
			/>
		</router-link>

		<!-- 收合時的工具提示 -->
		<div v-if="collapsed" class="nav-tooltip">
			<span class="tooltip-text">{{ label }}</span>
			<span v-if="badge && badge > 0" class="tooltip-badge">
				{{ badge }}
			</span>
		</div>
	</li>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";

	@Component
	export default class SidebarNavItem extends Vue {
		/** 導航圖示 */
		@Prop({ type: String, required: true })
		readonly icon!: string;

		/** 導航標籤文字 */
		@Prop({ type: String, required: true })
		readonly label!: string;

		/** 路由路徑 */
		@Prop({ type: String, required: true })
		readonly to!: string;

		/** 側邊欄是否收合 */
		@Prop({ type: Boolean, default: false })
		readonly collapsed!: boolean;

		/** 徽章數字（選填） */
		@Prop({ type: Number, default: 0 })
		readonly badge!: number;

		/** 判斷當前路由是否匹配此導航項目 */
		get isActive(): boolean {
			return this.$route.path.startsWith(this.to);
		}

		/** 點擊時發射事件 */
		@Emit("click")
		handleClick(): string {
			return this.to;
		}
	}
</script>

<style lang="scss" scoped>
	@import "@/assets/styles/variables";

	.sidebar-nav-item {
		position: relative;
		list-style: none;

		&:hover .nav-tooltip {
			opacity: 1;
			visibility: visible;
			transform: translateX(0);
		}
	}

	.nav-link {
		display: flex;
		align-items: center;
		gap: $spacing-sm;
		padding: $spacing-sm $spacing-md;
		border-radius: $border-radius;
		text-decoration: none;
		color: $text-secondary;
		font-size: $font-size-base;
		font-weight: $font-weight-medium;
		transition: all $transition-fast;
		cursor: pointer;
		white-space: nowrap;
		overflow: hidden;

		.collapsed & {
			justify-content: center;
			padding: $spacing-sm;
		}

		&:hover {
			background-color: $gray-100;
			color: $text-primary;

			.dark & {
				background-color: rgba($white, 0.05);
				color: $dark-text;
			}
		}

		&.active {
			background-color: rgba($primary, 0.1);
			color: $primary;
			font-weight: $font-weight-semibold;

			.dark & {
				background-color: rgba($primary-light, 0.15);
				color: $primary-light;
			}

			/* 左側指示條 */
			&::before {
				content: "";
				position: absolute;
				left: 0;
				top: 50%;
				transform: translateY(-50%);
				width: 3px;
				height: 24px;
				background-color: $primary;
				border-radius: 0 3px 3px 0;
			}
		}
	}

	.nav-icon {
		flex-shrink: 0;
		width: 20px;
		height: 20px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: $font-size-md;
		line-height: 1;
	}

	.nav-label {
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.nav-badge {
		flex-shrink: 0;
		min-width: 20px;
		height: 20px;
		padding: 0 6px;
		background-color: $danger;
		color: $white;
		font-size: $font-size-xs;
		font-weight: $font-weight-bold;
		border-radius: 10px;
		display: flex;
		align-items: center;
		justify-content: center;
		line-height: 1;
	}

	.nav-badge-dot {
		position: absolute;
		top: 8px;
		right: 8px;
		width: 8px;
		height: 8px;
		background-color: $danger;
		border-radius: 50%;
	}

	/* 收合時的工具提示 */
	.nav-tooltip {
		position: absolute;
		left: 100%;
		top: 50%;
		transform: translateY(-50%) translateX(-8px);
		margin-left: $spacing-sm;
		background-color: $gray-800;
		color: $white;
		padding: $spacing-xs $spacing-sm;
		border-radius: $border-radius-sm;
		font-size: $font-size-sm;
		white-space: nowrap;
		opacity: 0;
		visibility: hidden;
		transition: all $transition-fast;
		z-index: $z-tooltip;
		pointer-events: none;
		display: flex;
		align-items: center;
		gap: $spacing-xs;
		box-shadow: $shadow-md;

		/* 箭頭 */
		&::before {
			content: "";
			position: absolute;
			right: 100%;
			top: 50%;
			transform: translateY(-50%);
			border: 5px solid transparent;
			border-right-color: $gray-800;
		}

		/* 僅收合狀態才顯示 */
		.sidebar-nav-item:not(.collapsed) & {
			display: none;
		}
	}

	.tooltip-badge {
		background-color: $danger;
		color: $white;
		font-size: 10px;
		font-weight: $font-weight-bold;
		padding: 1px 5px;
		border-radius: 8px;
	}

	/* 過渡動畫 */
	.fade-slide-enter-active,
	.fade-slide-leave-active {
		transition: opacity $transition-fast, transform $transition-fast;
	}

	.fade-slide-enter,
	.fade-slide-leave-to {
		opacity: 0;
		transform: translateX(-8px);
	}

	.fade-enter-active,
	.fade-leave-active {
		transition: opacity $transition-fast;
	}

	.fade-enter,
	.fade-leave-to {
		opacity: 0;
	}
</style>

<template>
	<div class="theme-toggle" :class="{ 'collapsed': isCollapsed }">
		<!-- 完整模式：附帶標籤 -->
		<button
			class="toggle-btn"
			:class="{ 'dark-active': isDarkTheme }"
			@click="toggleTheme"
			:title="isDarkTheme ? '切換至淺色模式' : '切換至深色模式'"
			aria-label="切換主題"
		>
			<!-- 太陽圖示（淺色模式） -->
			<span class="toggle-icon sun" :class="{ 'active': !isDarkTheme }">
				☀️
			</span>

			<!-- 切換滑塊 -->
			<span class="toggle-track">
				<span class="toggle-thumb" :class="{ 'on': isDarkTheme }" />
			</span>

			<!-- 月亮圖示（深色模式） -->
			<span class="toggle-icon moon" :class="{ 'active': isDarkTheme }">
				🌙
			</span>
		</button>

		<!-- 展開狀態時的標籤文字 -->
		<span v-if="!isCollapsed" class="toggle-label">
			{{ isDarkTheme ? "深色模式" : "淺色模式" }}
		</span>
	</div>
</template>

<script lang="ts">
	import { Component, Mixins } from "vue-property-decorator";
	import ThemeMixin from "@/mixins/ThemeMixin";

	@Component
	export default class ThemeToggle extends Mixins(ThemeMixin) {
		/** 側邊欄是否收合 */
		get isCollapsed(): boolean {
			return this.$store.state.ui.sidebarCollapsed;
		}

		/**
		 * 切換主題
		 * 透過 ThemeMixin 的 toggleTheme 方法派送至 Vuex
		 */
		handleToggle(): void {
			this.toggleTheme();
		}
	}
</script>

<style lang="scss" scoped>
	@import "@/assets/styles/variables";

	.theme-toggle {
		display: flex;
		align-items: center;
		gap: $spacing-sm;

		&.collapsed {
			justify-content: center;

			.toggle-btn {
				padding: $spacing-xs;
			}
		}
	}

	.toggle-btn {
		display: flex;
		align-items: center;
		gap: $spacing-xs;
		padding: $spacing-xs $spacing-sm;
		border: 1px solid $border-color;
		background-color: $gray-100;
		border-radius: 20px;
		cursor: pointer;
		transition: all $transition-base;

		&:hover {
			border-color: $primary-light;
			box-shadow: $shadow-sm;
		}

		&.dark-active {
			background-color: $dark-border;
			border-color: $dark-border;

			&:hover {
				border-color: $primary-light;
			}
		}

		/* 收合模式下只顯示滑軌 */
		.collapsed & {
			padding: 4px;

			.toggle-icon {
				display: none;
			}
		}
	}

	.toggle-icon {
		font-size: $font-size-sm;
		line-height: 1;
		transition: opacity $transition-fast;
		opacity: 0.4;

		&.active {
			opacity: 1;
		}
	}

	.toggle-track {
		position: relative;
		width: 32px;
		height: 18px;
		background-color: $gray-300;
		border-radius: 9px;
		transition: background-color $transition-base;

		.dark-active & {
			background-color: $primary;
		}
	}

	.toggle-thumb {
		position: absolute;
		top: 2px;
		left: 2px;
		width: 14px;
		height: 14px;
		background-color: $white;
		border-radius: 50%;
		box-shadow: $shadow-sm;
		transition: transform $transition-base;

		&.on {
			transform: translateX(14px);
		}
	}

	.toggle-label {
		font-size: $font-size-sm;
		color: $text-secondary;
		white-space: nowrap;

		.dark-active & {
			color: $dark-text;
		}

		.dark & {
			color: rgba($dark-text, 0.7);
		}
	}
</style>

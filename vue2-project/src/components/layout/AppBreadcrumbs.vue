<template>
	<nav class="app-breadcrumbs" :class="{ 'dark': isDarkTheme }" aria-label="麵包屑導航">
		<ol class="breadcrumb-list">
			<!-- 首頁連結（始終顯示） -->
			<li class="breadcrumb-item">
				<router-link to="/dashboard" class="breadcrumb-link">
					<span class="breadcrumb-home-icon">🏠</span>
				</router-link>
			</li>

			<!-- 動態麵包屑項目 -->
			<li
				v-for="(crumb, index) in breadcrumbs"
				:key="index"
				class="breadcrumb-item"
				:class="{ 'active': isLastItem(index) }"
			>
				<!-- 分隔符號 -->
				<span class="breadcrumb-separator">/</span>

				<!-- 最後一個項目顯示為純文字（當前頁面） -->
				<span v-if="isLastItem(index)" class="breadcrumb-current">
					{{ crumb.label }}
				</span>

				<!-- 其他項目顯示為路由連結 -->
				<router-link
					v-else
					:to="crumb.route || '/'"
					class="breadcrumb-link"
				>
					{{ crumb.label }}
				</router-link>
			</li>
		</ol>
	</nav>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";
	import { Breadcrumb } from "@/store/types";

	@Component
	export default class AppBreadcrumbs extends Vue {
		/** 從 Vuex ui 模組取得麵包屑資料 */
		get breadcrumbs(): Breadcrumb[] {
			return this.$store.getters["ui/currentBreadcrumbs"];
		}

		/** 是否為深色主題 */
		get isDarkTheme(): boolean {
			return this.$store.getters["ui/isDarkTheme"];
		}

		/** 判斷是否為最後一個項目（當前頁面） */
		isLastItem(index: number): boolean {
			return index === this.breadcrumbs.length - 1;
		}
	}
</script>

<style lang="scss" scoped>
	@import "@/assets/styles/variables";

	.app-breadcrumbs {
		display: flex;
		align-items: center;
		min-width: 0;

		&.dark {
			.breadcrumb-link {
				color: rgba($dark-text, 0.7);

				&:hover {
					color: $dark-text;
				}
			}

			.breadcrumb-separator {
				color: rgba($dark-text, 0.3);
			}

			.breadcrumb-current {
				color: $dark-text;
			}
		}
	}

	.breadcrumb-list {
		display: flex;
		align-items: center;
		list-style: none;
		margin: 0;
		padding: 0;
		gap: $spacing-xs;
		overflow: hidden;
		white-space: nowrap;
	}

	.breadcrumb-item {
		display: flex;
		align-items: center;
		gap: $spacing-xs;
		min-width: 0;

		&.active {
			flex-shrink: 1;
			overflow: hidden;
		}
	}

	.breadcrumb-separator {
		color: $gray-400;
		font-size: $font-size-sm;
		flex-shrink: 0;
		user-select: none;
	}

	.breadcrumb-link {
		color: $text-secondary;
		text-decoration: none;
		font-size: $font-size-sm;
		transition: color $transition-fast;
		flex-shrink: 0;

		&:hover {
			color: $primary;
			text-decoration: underline;
		}
	}

	.breadcrumb-home-icon {
		font-size: $font-size-base;
		line-height: 1;
	}

	.breadcrumb-current {
		color: $text-primary;
		font-size: $font-size-sm;
		font-weight: $font-weight-medium;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>

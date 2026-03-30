<template>
	<div class="project-list">
		<!-- 檢視模式切換 -->
		<div class="project-list__toolbar">
			<div class="project-list__view-toggle">
				<button
					:class="['view-btn', { active: viewMode === 'grid' }]"
					@click="viewMode = 'grid'"
				>
					<i class="icon-grid"></i>
				</button>
				<button
					:class="['view-btn', { active: viewMode === 'list' }]"
					@click="viewMode = 'list'"
				>
					<i class="icon-list"></i>
				</button>
			</div>
			<span class="project-list__count">共 {{ total }} 個專案</span>
		</div>

		<!-- 專案列表容器 -->
		<div :class="['project-list__container', `project-list__container--${viewMode}`]">
			<div
				v-for="(project, index) in paginatedItems"
				:key="project.id"
				class="project-list__item"
			>
				<!-- 具名作用域插槽，供父元件自訂卡片渲染 -->
				<slot name="project" :project="project" :index="index">
					<div class="project-list__default-card">
						{{ project.name }}
					</div>
				</slot>
			</div>
		</div>

		<!-- 無資料提示 -->
		<div v-if="paginatedItems.length === 0" class="project-list__empty">
			<p>目前沒有任何專案</p>
		</div>

		<!-- 分頁元件 -->
		<BasePagination
			v-if="total > perPage"
			:total="total"
			:per-page="perPage"
			:value="currentPage"
			@input="goToPage"
		/>
	</div>
</template>

<script lang="ts">
	import { Component, Mixins } from "vue-property-decorator";
	import PaginationMixin from "@/mixins/PaginationMixin";
	import BasePagination from "@/components/common/BasePagination.vue";
	import { Project } from "@/types/models";

	// 專案列表元件，整合分頁功能與檢視模式切換
	@Component({
		components: {
			BasePagination,
		},
	})
	export default class ProjectList extends Mixins(PaginationMixin) {
		// 檢視模式：grid 或 list
		viewMode: "grid" | "list" = "grid";

		// 從 Vuex store 取得專案列表
		get projects(): Project[] {
			return this.$store.state.projects.projects || [];
		}

		// 專案總數
		get total(): number {
			return this.projects.length;
		}

		// 當前頁面的分頁資料
		get paginatedItems(): Project[] {
			const start = (this.currentPage - 1) * this.perPage;
			const end = start + this.perPage;
			return this.projects.slice(start, end);
		}

		// 元件掛載時載入專案資料
		mounted(): void {
			this.$store.dispatch("projects/fetchProjects").then(() => {
				this.totalItems = this.projects.length;
			});
		}
	}
</script>

<style lang="scss" scoped>
	.project-list {
		&__toolbar {
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 16px;
		}

		&__view-toggle {
			display: flex;
			gap: 4px;

			.view-btn {
				padding: 6px 10px;
				border: 1px solid #dcdfe6;
				background: var(--color-surface);
				border-radius: 4px;
				cursor: pointer;
				transition: all 0.2s;

				&.active {
					background: #409eff;
					color: #fff;
					border-color: #409eff;
				}
			}
		}

		&__count {
			font-size: 14px;
			color: #909399;
		}

		&__container {
			// 網格檢視
			&--grid {
				display: grid;
				grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
				gap: 16px;
			}

			// 列表檢視
			&--list {
				display: flex;
				flex-direction: column;
				gap: 12px;
			}
		}

		&__empty {
			text-align: center;
			padding: 48px 0;
			color: #909399;
			font-size: 14px;
		}

		&__default-card {
			padding: 16px;
			border: 1px solid #ebeef5;
			border-radius: 8px;
			background: var(--color-surface);
		}
	}
</style>

<template>
	<div class="project-filter">
		<div class="project-filter__row">
			<!-- 關鍵字搜尋 -->
			<div class="project-filter__field">
				<label class="project-filter__label">搜尋</label>
				<BaseInput
					v-model="localFilters.search"
					placeholder="搜尋專案名稱或描述..."
					icon="search"
					@input="onFilterChange"
				/>
			</div>

			<!-- 狀態篩選 -->
			<div class="project-filter__field">
				<label class="project-filter__label">專案狀態</label>
				<BaseSelect
					v-model="localFilters.status"
					:options="statusOptions"
					placeholder="全部狀態"
					@change="onFilterChange"
				/>
			</div>

			<!-- 重置按鈕 -->
			<div class="project-filter__field project-filter__field--action">
				<button class="btn btn--text" @click="resetFilters">
					重置篩選
				</button>
			</div>
		</div>

		<!-- 目前篩選標籤 -->
		<div v-if="hasActiveFilters" class="project-filter__tags">
			<span class="filter-tag" v-if="localFilters.search">
				搜尋：{{ localFilters.search }}
				<button class="filter-tag__remove" @click="clearFilter('search')">×</button>
			</span>
			<span class="filter-tag" v-if="localFilters.status">
				狀態：{{ getStatusLabel(localFilters.status) }}
				<button class="filter-tag__remove" @click="clearFilter('status')">×</button>
			</span>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Watch, Vue } from "vue-property-decorator";
	import { ProjectStatus } from "@/types/enums";
	import BaseSelect from "@/components/common/BaseSelect.vue";
	import BaseInput from "@/components/common/BaseInput.vue";

	// 篩選條件介面
	interface FilterData {
		search: string;
		status: string;
		[key: string]: string;
	}

	// 下拉選項介面
	interface SelectOption {
		label: string;
		value: string;
	}

	// 專案篩選元件，提供關鍵字搜尋與狀態篩選功能
	@Component({
		components: {
			BaseSelect,
			BaseInput,
		},
	})
	export default class ProjectFilter extends Vue {
		// 外部傳入的篩選條件
		@Prop({ type: Object, required: true })
		readonly filters!: FilterData;

		// 本地篩選狀態
		localFilters: FilterData = {
			search: "",
			status: "",
		};

		// 監聽外部篩選條件變更，同步至本地
		@Watch("filters", { deep: true, immediate: true })
		onFiltersChange(newFilters: FilterData): void {
			this.localFilters = { ...newFilters };
		}

		// 狀態選項
		get statusOptions(): SelectOption[] {
			return [
				{ label: "全部狀態", value: "" },
				{ label: "進行中", value: ProjectStatus.Active },
				{ label: "暫停中", value: ProjectStatus.OnHold },
				{ label: "已封存", value: ProjectStatus.Archived },
			];
		}

		// 是否有啟用中的篩選條件
		get hasActiveFilters(): boolean {
			return this.localFilters.search !== "" || this.localFilters.status !== "";
		}

		// 取得狀態顯示文字
		getStatusLabel(status: string): string {
			const labels: Record<string, string> = {
				[ProjectStatus.Active]: "進行中",
				[ProjectStatus.OnHold]: "暫停中",
				[ProjectStatus.Archived]: "已封存",
			};
			return labels[status] || status;
		}

		// 觸發篩選條件變更事件
		onFilterChange(): void {
			this.$emit("filter-change", { ...this.localFilters });
		}

		// 清除單一篩選條件
		clearFilter(key: string): void {
			this.localFilters[key] = "";
			this.onFilterChange();
		}

		// 重置所有篩選條件
		resetFilters(): void {
			this.localFilters = {
				search: "",
				status: "",
			};
			this.onFilterChange();
		}
	}
</script>

<style lang="scss" scoped>
	.project-filter {
		background: var(--color-surface);
		border: 1px solid #ebeef5;
		border-radius: 10px;
		padding: 16px 20px;
		margin-bottom: 20px;

		&__row {
			display: flex;
			align-items: flex-end;
			gap: 16px;
			flex-wrap: wrap;
		}

		&__field {
			flex: 1;
			min-width: 180px;

			&--action {
				flex: 0 0 auto;
				min-width: auto;
				white-space: nowrap;
				align-self: flex-end;
			}
		}

		&__label {
			display: block;
			font-size: 13px;
			font-weight: 500;
			color: #606266;
			margin-bottom: 6px;
		}

		&__tags {
			display: flex;
			gap: 8px;
			margin-top: 12px;
			flex-wrap: wrap;
		}
	}

	.filter-tag {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 4px 10px;
		background: #ecf5ff;
		color: #409eff;
		border-radius: 4px;
		font-size: 13px;

		&__remove {
			background: none;
			border: none;
			color: #409eff;
			font-size: 16px;
			cursor: pointer;
			padding: 0;
			line-height: 1;

			&:hover {
				color: #66b1ff;
			}
		}
	}

	.btn {
		padding: 10px 20px;
		border: none;
		border-radius: 6px;
		font-size: 14px;
		cursor: pointer;
		transition: all 0.2s;

		&--text {
			background: transparent;
			color: #409eff;
			padding: 10px 4px;

			&:hover {
				color: #66b1ff;
			}
		}
	}
</style>

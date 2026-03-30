<template>
	<th
		class="sortable-header"
		:class="{ 'sortable-header--active': isActive }"
		v-on="$listeners"
		@click="handleSort"
	>
		<span class="sortable-header__label">{{ label }}</span>
		<span v-if="isActive" class="sortable-header__indicator">
			{{ currentOrder === 'asc' ? '▲' : '▼' }}
		</span>
		<span v-else class="sortable-header__indicator sortable-header__indicator--inactive">
			⇅
		</span>
	</th>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";

	// 可排序表格標頭
	// 使用 v-on="$listeners" 轉發所有事件 — Vue 2 模式，Vue 3 已合併至 $attrs
	@Component({
		name: "SortableHeader",
	})
	export default class SortableHeader extends Vue {
		// 顯示標籤
		@Prop({ type: String, required: true })
		readonly label!: string;

		// 對應的排序欄位名稱
		@Prop({ type: String, required: true })
		readonly field!: string;

		// 當前排序欄位
		@Prop({ type: String, default: "" })
		readonly currentSort!: string;

		// 當前排序方向
		@Prop({ type: String, default: "asc" })
		readonly currentOrder!: "asc" | "desc";

		// 判斷此欄位是否為當前排序欄位
		get isActive(): boolean {
			return this.currentSort === this.field;
		}

		// 下一個排序方向
		get nextOrder(): "asc" | "desc" {
			if (!this.isActive) return "asc";
			return this.currentOrder === "asc" ? "desc" : "asc";
		}

		// 處理點擊排序
		@Emit("sort")
		handleSort(): { field: string; order: "asc" | "desc" } {
			return {
				field: this.field,
				order: this.nextOrder,
			};
		}
	}
</script>

<style lang="scss" scoped>
	.sortable-header {
		cursor: pointer;
		user-select: none;
		white-space: nowrap;
		padding: $spacing-sm $spacing-md;
		font-weight: $font-weight-semibold;
		font-size: $font-size-sm;
		color: $text-secondary;
		text-align: left;
		transition: color $transition-fast;

		&:hover {
			color: $text-primary;
		}

		&--active {
			color: $primary;
		}

		&__label {
			margin-right: $spacing-xs;
		}

		&__indicator {
			font-size: $font-size-xs;

			&--inactive {
				opacity: 0.3;
			}
		}
	}
</style>

<template>
	<div class="data-list">
		<!-- 載入狀態 -->
		<div v-if="loading" class="data-list__loading">
			<base-spinner size="lg" />
		</div>

		<!-- 空狀態 -->
		<base-empty-state
			v-else-if="!paginatedData.length"
			:title="emptyText"
			description="目前沒有符合條件的資料"
		/>

		<!-- 資料列表 -->
		<ul v-else class="data-list__items">
			<li
				v-for="(item, index) in paginatedData"
				:key="item.id || index"
				class="data-list__item"
			>
				<!-- 作用域插槽，讓父元件自訂每一項的渲染 -->
				<slot name="item" :item="item" :index="index">
					<span>{{ item }}</span>
				</slot>
			</li>
		</ul>

		<!-- 分頁 -->
		<base-pagination
			v-if="totalPages > 1"
			:total="totalItems"
			:per-page="perPage"
			:value="currentPage"
			@input="goToPage"
		/>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Watch, Mixins } from "vue-property-decorator";
	import PaginationMixin from "@/mixins/PaginationMixin";

	@Component({
		name: "DataList",
	})
	export default class DataList extends Mixins(PaginationMixin) {
		// 資料來源
		@Prop({ type: Array, required: true })
		readonly items!: any[];

		// 載入中
		@Prop({ type: Boolean, default: false })
		readonly loading!: boolean;

		// 空狀態文字
		@Prop({ type: String, default: "沒有資料" })
		readonly emptyText!: string;

		// 監聽 items 變化以更新分頁
		@Watch("items", { immediate: true })
		onItemsChanged(val: any[]): void {
			this.totalItems = val.length;
		}

		// 計算當前頁面的資料
		get paginatedData(): any[] {
			const start = (this.currentPage - 1) * this.perPage;
			const end = start + this.perPage;
			return this.items.slice(start, end);
		}
	}
</script>

<style lang="scss" scoped>
	.data-list {
		&__loading {
			@include flex-center;
			padding: $spacing-xxl;
		}

		&__items {
			list-style: none;
		}

		&__item {
			padding: $spacing-md;
			border-bottom: 1px solid $border-color;
			transition: background-color $transition-fast;

			&:last-child {
				border-bottom: none;
			}

			&:hover {
				background-color: $gray-100;
			}
		}
	}
</style>

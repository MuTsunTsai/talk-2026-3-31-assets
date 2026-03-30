<template>
	<nav v-if="totalPageCount > 1" class="base-pagination" aria-label="分頁導覽">
		<!-- 上一頁按鈕 -->
		<button
			class="base-pagination__btn base-pagination__btn--prev"
			:disabled="value <= 1"
			@click="goTo(value - 1)"
		>
			<svg width="14" height="14" viewBox="0 0 14 14" fill="none">
				<path d="M8.5 3L4.5 7L8.5 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
		</button>

		<!-- 第一頁（若不在可見範圍內） -->
		<button
			v-if="visiblePages[0] > 1"
			class="base-pagination__btn"
			@click="goTo(1)"
		>
			1
		</button>
		<!-- 前方省略號 -->
		<span
			v-if="visiblePages[0] > 2"
			class="base-pagination__ellipsis"
		>
			&hellip;
		</span>

		<!-- 頁碼按鈕（使用作用域插槽允許自訂） -->
		<template v-for="pageNum in visiblePages">
			<slot name="page" :pageNum="pageNum" :isActive="pageNum === value" :goTo="goTo">
				<button
					:key="pageNum"
					:class="[
						'base-pagination__btn',
						{ 'base-pagination__btn--active': pageNum === value }
					]"
					@click="goTo(pageNum)"
				>
					{{ pageNum }}
				</button>
			</slot>
		</template>

		<!-- 後方省略號 -->
		<span
			v-if="visiblePages[visiblePages.length - 1] < totalPageCount - 1"
			class="base-pagination__ellipsis"
		>
			&hellip;
		</span>
		<!-- 最後一頁（若不在可見範圍內） -->
		<button
			v-if="visiblePages[visiblePages.length - 1] < totalPageCount"
			class="base-pagination__btn"
			@click="goTo(totalPageCount)"
		>
			{{ totalPageCount }}
		</button>

		<!-- 下一頁按鈕 -->
		<button
			class="base-pagination__btn base-pagination__btn--next"
			:disabled="value >= totalPageCount"
			@click="goTo(value + 1)"
		>
			<svg width="14" height="14" viewBox="0 0 14 14" fill="none">
				<path d="M5.5 3L9.5 7L5.5 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
		</button>
	</nav>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Mixins } from "vue-property-decorator";
	import PaginationMixin from "@/mixins/PaginationMixin";

	/**
	 * 基礎分頁元件
	 * 繼承 PaginationMixin 取得 pageRange、goToPage 等功能
	 * 透過作用域插槽允許父元件自訂頁碼按鈕的渲染
	 */
	@Component
	export default class BasePagination extends Mixins(PaginationMixin) {
		// 資料總筆數
		@Prop({ type: Number, required: true })
		readonly total!: number;

		// 每頁顯示筆數
		@Prop({ type: Number, default: 10 })
		readonly perPage!: number;

		// 當前頁碼（用於 v-model）
		@Prop({ type: Number, default: 1 })
		readonly value!: number;

		/**
		 * 計算總頁數
		 */
		get totalPageCount(): number {
			return Math.ceil(this.total / this.perPage) || 1;
		}

		/**
		 * 計算可見的頁碼範圍（當前頁前後各 2 頁）
		 */
		get visiblePages(): number[] {
			const pages: number[] = [];
			const delta = 2;
			const start = Math.max(1, this.value - delta);
			const end = Math.min(this.totalPageCount, this.value + delta);

			for (let i = start; i <= end; i++) {
				pages.push(i);
			}
			return pages;
		}

		/**
		 * 跳轉至指定頁碼並發射事件
		 */
		@Emit("input")
		goTo(page: number): number {
			if (page >= 1 && page <= this.totalPageCount) {
				return page;
			}
			return this.value;
		}
	}
</script>

<style lang="scss" scoped>
	.base-pagination {
		display: flex;
		align-items: center;
		gap: 4px;
		user-select: none;

		// 通用按鈕
		&__btn {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			min-width: 34px;
			height: 34px;
			padding: 0 8px;
			font-size: 14px;
			font-weight: 500;
			color: #475569;
			background-color: var(--color-surface);
			border: 1px solid #e2e8f0;
			border-radius: 6px;
			cursor: pointer;
			transition: all 0.15s ease;
			font-family: inherit;

			&:hover:not(:disabled):not(.base-pagination__btn--active) {
				border-color: #93c5fd;
				color: #3b82f6;
			}

			&:disabled {
				opacity: 0.4;
				cursor: not-allowed;
			}

			// 當前頁
			&--active {
				background-color: #3b82f6;
				border-color: #3b82f6;
				color: #fff;
				cursor: default;

				&:hover {
					background-color: #2563eb;
				}
			}

			// 上一頁、下一頁
			&--prev,
			&--next {
				padding: 0;
			}
		}

		// 省略號
		&__ellipsis {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			min-width: 34px;
			height: 34px;
			color: #94a3b8;
			font-size: 14px;
			letter-spacing: 2px;
		}
	}
</style>

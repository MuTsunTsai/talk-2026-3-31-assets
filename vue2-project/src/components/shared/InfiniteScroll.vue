<template>
	<div ref="container" class="infinite-scroll">
		<!-- 作用域插槽：將 items 與 loading 傳遞給父元件 -->
		<slot :items="items" :loading="loading"></slot>

		<!-- 載入指示器 -->
		<div
			v-if="loading"
			class="infinite-scroll__loader"
		>
			<div class="infinite-scroll__spinner"></div>
			<span class="infinite-scroll__loader-text">載入中...</span>
		</div>

		<!-- 沒有更多資料 -->
		<div
			v-if="!hasMore && !loading"
			class="infinite-scroll__end"
		>
			已載入全部資料
		</div>

		<!-- Intersection Observer 觸發元素 -->
		<div ref="sentinel" class="infinite-scroll__sentinel"></div>
	</div>
</template>

<script lang="ts">
	/**
	 * 無限捲動元件
	 * 使用 Vue.extend() 而非 class-style — 這是 Vue 2 的關鍵模式
	 * 透過 Intersection Observer API 偵測捲動位置
	 */
	import Vue from "vue";

	export default Vue.extend({
		name: "InfiniteScroll",

		props: {
			// 是否正在載入
			loading: {
				type: Boolean,
				default: false,
			},
			// 是否還有更多資料
			hasMore: {
				type: Boolean,
				default: true,
			},
			// 觸發載入的門檻距離（像素）
			threshold: {
				type: Number,
				default: 200,
			},
		},

		data() {
			return {
				// Intersection Observer 實例
				observer: null as IntersectionObserver | null,
				// 內部項目陣列（供作用域插槽使用）
				items: [] as unknown[],
			};
		},

		computed: {
			/**
			 * Intersection Observer 的 rootMargin 設定
			 * 將 threshold 轉換為底部邊距
			 */
			rootMargin(): string {
				return `0px 0px ${this.threshold}px 0px`;
			},
		},

		watch: {
			/**
			 * 監聽 hasMore 變化，重新設定 Observer
			 */
			hasMore(newVal: boolean): void {
				if (newVal) {
					this.setupObserver();
				} else {
					this.destroyObserver();
				}
			},
		},

		mounted(): void {
			this.setupObserver();
		},

		beforeDestroy(): void {
			this.destroyObserver();
		},

		methods: {
			/**
			 * 設定 Intersection Observer
			 * 當哨兵元素進入可視範圍時觸發載入
			 */
			setupObserver(): void {
				// 先銷毀既有的 Observer
				this.destroyObserver();

				const sentinel = this.$refs.sentinel as HTMLElement;
				if (!sentinel) return;

				this.observer = new IntersectionObserver(
					(entries) => {
						const entry = entries[0];
						if (entry && entry.isIntersecting) {
							this.handleIntersection();
						}
					},
					{
						root: null,
						rootMargin: this.rootMargin,
						threshold: 0,
					}
				);

				this.observer.observe(sentinel);
			},

			/**
			 * 銷毀 Intersection Observer
			 */
			destroyObserver(): void {
				if (this.observer) {
					this.observer.disconnect();
					this.observer = null;
				}
			},

			/**
			 * 處理哨兵元素進入可視範圍
			 * 如果不在載入中且還有更多資料，發送 load-more 事件
			 */
			handleIntersection(): void {
				if (!this.loading && this.hasMore) {
					this.$emit("load-more");
				}
			},

			/**
			 * 新增項目到內部陣列
			 * @param newItems - 新載入的項目
			 */
			addItems(newItems: unknown[]): void {
				this.items = [...this.items, ...newItems];
			},

			/**
			 * 重設項目陣列
			 */
			resetItems(): void {
				this.items = [];
			},
		},
	});
</script>

<style lang="scss" scoped>
	.infinite-scroll {
		position: relative;

		// 載入指示器
		&__loader {
			display: flex;
			align-items: center;
			justify-content: center;
			gap: 10px;
			padding: 20px;
		}

		// 旋轉動畫
		&__spinner {
			width: 20px;
			height: 20px;
			border: 2px solid #e2e8f0;
			border-top-color: #3b82f6;
			border-radius: 50%;
			animation: infinite-scroll-spin 0.6s linear infinite;
		}

		&__loader-text {
			font-size: 14px;
			color: #64748b;
		}

		// 載入完畢訊息
		&__end {
			text-align: center;
			padding: 20px;
			font-size: 14px;
			color: #94a3b8;
		}

		// 哨兵元素（不可見）
		&__sentinel {
			height: 1px;
			width: 100%;
		}
	}

	@keyframes infinite-scroll-spin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}
</style>

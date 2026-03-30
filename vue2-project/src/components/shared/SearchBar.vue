<template>
	<div class="search-bar" :class="{ 'search-bar--focused': isFocused }">
		<!-- 搜尋輸入 -->
		<div class="search-bar__input-wrapper">
			<span class="search-bar__icon">🔍</span>
			<input
				ref="searchInput"
				v-model="query"
				type="text"
				class="search-bar__input"
				placeholder="搜尋任務、專案或成員..."
				@input="onInput"
				@focus="handleFocus"
				@blur="handleBlur"
				@keydown.escape="handleEscape"
			/>
			<!-- 快捷鍵提示 -->
			<span v-if="!isFocused && !query" class="search-bar__shortcut">
				Ctrl+K
			</span>
			<!-- 清除按鈕 -->
			<button
				v-if="query"
				class="search-bar__clear"
				@mousedown.prevent="clearQuery"
			>
				✕
			</button>
		</div>

		<!-- 搜尋結果下拉 -->
		<div v-if="showResults && results.length > 0" class="search-bar__results">
			<div
				v-for="(result, index) in results"
				:key="index"
				class="search-bar__result-item"
				:class="{ 'search-bar__result-item--active': activeIndex === index }"
				@mousedown.prevent="selectResult(result)"
				@mouseenter="activeIndex = index"
			>
				<span class="search-bar__result-icon">{{ result.icon }}</span>
				<div class="search-bar__result-info">
					<span class="search-bar__result-title">{{ result.title }}</span>
					<span class="search-bar__result-type">{{ result.type }}</span>
				</div>
			</div>
		</div>

		<!-- 無結果 -->
		<div v-if="showResults && query && results.length === 0" class="search-bar__no-results">
			找不到「{{ query }}」的相關結果
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";
	import { EventBus } from "@/event-bus";

	// 搜尋結果介面
	interface SearchResult {
		title: string;
		type: string;
		icon: string;
		id: string;
	}

	/**
	 * 全域搜尋列元件
	 * 使用 EventBus 發送 "global:search" 事件
	 * 使用 $refs.searchInput 進行焦點管理
	 * 支援防抖搜尋與鍵盤快捷鍵 (Ctrl+K)
	 */
	@Component
	export default class SearchBar extends Vue {
		// 搜尋字串
		query: string = "";

		// 是否獲得焦點
		isFocused: boolean = false;

		// 搜尋結果
		results: SearchResult[] = [];

		// 目前選中的結果索引
		activeIndex: number = -1;

		// 是否顯示結果
		showResults: boolean = false;

		// 防抖計時器
		private debounceTimer: number | null = null;

		// 鍵盤事件處理器參考
		private keydownHandler: ((e: KeyboardEvent) => void) | null = null;

		/**
		 * 處理輸入事件（防抖 300ms）
		 */
		onInput(): void {
			if (this.debounceTimer) {
				clearTimeout(this.debounceTimer);
			}
			this.debounceTimer = window.setTimeout(() => {
				this.performSearch();
			}, 300);
		}

		/**
		 * 執行搜尋
		 */
		performSearch(): void {
			if (!this.query.trim()) {
				this.results = [];
				this.showResults = false;
				return;
			}

			// 透過 EventBus 發送全域搜尋事件
			EventBus.$emit("global:search", this.query);

			// 模擬搜尋結果
			this.results = [
				{ title: `任務: ${this.query} 相關功能`, type: "任務", icon: "📋", id: "t-1" },
				{ title: `專案: ${this.query} 專案`, type: "專案", icon: "📁", id: "p-1" },
				{ title: `成員: ${this.query}`, type: "成員", icon: "👤", id: "u-1" },
			];
			this.activeIndex = -1;
			this.showResults = true;
		}

		/**
		 * 處理焦點獲取
		 */
		handleFocus(): void {
			this.isFocused = true;
			if (this.query && this.results.length > 0) {
				this.showResults = true;
			}
		}

		/**
		 * 處理焦點失去
		 */
		handleBlur(): void {
			this.isFocused = false;
			// 延遲關閉以允許點擊結果
			setTimeout(() => {
				this.showResults = false;
			}, 200);
		}

		/**
		 * 處理 Escape 鍵
		 */
		handleEscape(): void {
			this.showResults = false;
			const input = this.$refs.searchInput as HTMLInputElement;
			if (input) {
				input.blur();
			}
		}

		/**
		 * 清除搜尋字串
		 */
		clearQuery(): void {
			this.query = "";
			this.results = [];
			this.showResults = false;
			const input = this.$refs.searchInput as HTMLInputElement;
			if (input) {
				input.focus();
			}
		}

		/**
		 * 選擇搜尋結果
		 */
		selectResult(result: SearchResult): void {
			this.$emit("select", result);
			this.showResults = false;
		}

		/**
		 * 全域鍵盤快捷鍵處理
		 */
		private handleGlobalKeydown(event: KeyboardEvent): void {
			if ((event.ctrlKey || event.metaKey) && event.key === "k") {
				event.preventDefault();
				const input = this.$refs.searchInput as HTMLInputElement;
				if (input) {
					input.focus();
				}
			}
		}

		mounted(): void {
			this.keydownHandler = this.handleGlobalKeydown.bind(this);
			document.addEventListener("keydown", this.keydownHandler);
		}

		beforeDestroy(): void {
			if (this.keydownHandler) {
				document.removeEventListener("keydown", this.keydownHandler);
			}
			if (this.debounceTimer) {
				clearTimeout(this.debounceTimer);
			}
		}
	}
</script>

<style lang="scss" scoped>
	.search-bar {
		position: relative;
		width: 100%;
		max-width: 480px;

		// 輸入區塊
		&__input-wrapper {
			display: flex;
			align-items: center;
			gap: 8px;
			padding: 8px 14px;
			background-color: #f1f5f9;
			border: 1px solid transparent;
			border-radius: 8px;
			transition: all 0.15s ease;
		}

		&--focused &__input-wrapper {
			background-color: var(--color-surface);
			border-color: #3b82f6;
			box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
		}

		&__icon {
			font-size: 14px;
			flex-shrink: 0;
		}

		&__input {
			flex: 1;
			border: none;
			background: transparent;
			font-size: 14px;
			color: #334155;
			outline: none;
			font-family: inherit;

			&::placeholder {
				color: #94a3b8;
			}
		}

		&__shortcut {
			padding: 2px 6px;
			font-size: 11px;
			color: #94a3b8;
			background-color: #e2e8f0;
			border-radius: 4px;
			font-family: monospace;
			flex-shrink: 0;
		}

		&__clear {
			padding: 2px 6px;
			border: none;
			background: transparent;
			color: #94a3b8;
			cursor: pointer;
			font-size: 12px;
			border-radius: 4px;

			&:hover {
				background-color: #e2e8f0;
				color: #64748b;
			}
		}

		// 搜尋結果下拉
		&__results {
			position: absolute;
			top: calc(100% + 4px);
			left: 0;
			right: 0;
			background-color: var(--color-surface);
			border: 1px solid #e2e8f0;
			border-radius: 8px;
			box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
			z-index: 200;
			overflow: hidden;
		}

		&__result-item {
			display: flex;
			align-items: center;
			gap: 10px;
			padding: 10px 14px;
			cursor: pointer;
			transition: background-color 0.1s ease;

			&:hover,
			&--active {
				background-color: #f8fafc;
			}
		}

		&__result-icon {
			font-size: 16px;
			flex-shrink: 0;
		}

		&__result-info {
			display: flex;
			flex-direction: column;
			gap: 2px;
			min-width: 0;
		}

		&__result-title {
			font-size: 14px;
			color: #334155;
			font-weight: 500;
		}

		&__result-type {
			font-size: 12px;
			color: #94a3b8;
		}

		&__no-results {
			padding: 20px 14px;
			text-align: center;
			font-size: 14px;
			color: #94a3b8;
			position: absolute;
			top: calc(100% + 4px);
			left: 0;
			right: 0;
			background-color: var(--color-surface);
			border: 1px solid #e2e8f0;
			border-radius: 8px;
			box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
			z-index: 200;
		}
	}
</style>

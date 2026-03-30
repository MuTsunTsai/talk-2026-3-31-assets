<template>
	<div
		class="tag-input"
		:class="{ 'tag-input--focused': isFocused }"
		@click="focusInput"
	>
		<!-- 已新增的標籤 -->
		<span
			v-for="(tag, index) in tags"
			:key="index"
			class="tag-input__tag"
		>
			<span class="tag-input__tag-text">{{ tag }}</span>
			<button
				class="tag-input__tag-remove"
				@click.stop="removeTag(index)"
			>
				✕
			</button>
		</span>

		<!-- 輸入框 -->
		<input
			ref="input"
			v-model="inputValue"
			type="text"
			class="tag-input__input"
			:placeholder="tags.length === 0 ? placeholder : ''"
			:disabled="isMaxReached"
			@keydown.enter.prevent="addTag"
			@keydown.backspace="handleBackspace"
			@focus="isFocused = true"
			@blur="isFocused = false"
		/>

		<!-- 上限提示 -->
		<span v-if="maxTags && maxTags > 0" class="tag-input__counter">
			{{ tags.length }}/{{ maxTags }}
		</span>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue, Watch } from "vue-property-decorator";

	/**
	 * 標籤輸入元件
	 * 使用 this.$delete 移除標籤 — Vue 2 特有的響應式刪除方法
	 * 支援 v-model 綁定 (string[])
	 */
	@Component
	export default class TagInput extends Vue {
		// 標籤值陣列（v-model 綁定）
		@Prop({ type: Array, default: () => [] })
		readonly value!: string[];

		// 佔位文字
		@Prop({ type: String, default: "輸入標籤後按 Enter..." })
		readonly placeholder!: string;

		// 最大標籤數量
		@Prop({ type: Number, default: 0 })
		readonly maxTags!: number;

		// 輸入框的值
		inputValue: string = "";

		// 是否獲得焦點
		isFocused: boolean = false;

		// 內部標籤陣列
		tags: string[] = [];

		// 是否達到上限
		get isMaxReached(): boolean {
			return this.maxTags > 0 && this.tags.length >= this.maxTags;
		}

		/**
		 * 監聽外部 value 變化，同步至內部 tags
		 */
		@Watch("value", { immediate: true })
		onValueChange(newVal: string[]): void {
			this.tags = [...(newVal || [])];
		}

		/**
		 * 新增標籤
		 */
		addTag(): void {
			const tag = this.inputValue.trim();
			if (!tag) return;
			if (this.isMaxReached) return;
			if (this.tags.includes(tag)) {
				this.inputValue = "";
				return;
			}

			this.tags.push(tag);
			this.inputValue = "";
			this.$emit("input", [...this.tags]);
		}

		/**
		 * 移除指定索引的標籤
		 * 使用 this.$delete 進行響應式刪除
		 */
		removeTag(index: number): void {
			this.$delete(this.tags, index);
			this.$emit("input", [...this.tags]);
		}

		/**
		 * 處理 Backspace 鍵
		 * 當輸入框為空時刪除最後一個標籤
		 */
		handleBackspace(): void {
			if (this.inputValue === "" && this.tags.length > 0) {
				this.removeTag(this.tags.length - 1);
			}
		}

		/**
		 * 點擊容器時聚焦輸入框
		 */
		focusInput(): void {
			const input = this.$refs.input as HTMLInputElement;
			if (input) {
				input.focus();
			}
		}
	}
</script>

<style lang="scss" scoped>
	.tag-input {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px;
		padding: 6px 10px;
		border: 1px solid #cbd5e1;
		border-radius: 6px;
		background-color: var(--color-surface);
		cursor: text;
		min-height: 42px;
		transition: border-color 0.15s ease;

		&--focused {
			border-color: #3b82f6;
			box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
		}

		// 標籤
		&__tag {
			display: inline-flex;
			align-items: center;
			gap: 4px;
			padding: 3px 8px;
			background-color: #eff6ff;
			color: #3b82f6;
			border-radius: 4px;
			font-size: 13px;
			font-weight: 500;
			line-height: 1.4;
		}

		&__tag-text {
			max-width: 150px;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}

		&__tag-remove {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			width: 16px;
			height: 16px;
			padding: 0;
			border: none;
			background: transparent;
			color: #93c5fd;
			font-size: 10px;
			cursor: pointer;
			border-radius: 2px;
			transition: all 0.1s ease;

			&:hover {
				background-color: #3b82f6;
				color: #fff;
			}
		}

		// 輸入框
		&__input {
			flex: 1;
			min-width: 80px;
			border: none;
			outline: none;
			font-size: 14px;
			color: #334155;
			background: transparent;
			font-family: inherit;
			padding: 4px 0;

			&::placeholder {
				color: #94a3b8;
			}

			&:disabled {
				cursor: not-allowed;
			}
		}

		// 數量計數器
		&__counter {
			margin-left: auto;
			font-size: 12px;
			color: #94a3b8;
			flex-shrink: 0;
		}
	}
</style>

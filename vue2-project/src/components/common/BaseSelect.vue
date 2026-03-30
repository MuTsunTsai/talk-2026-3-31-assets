<template>
	<div :class="['base-select', { 'base-select--error': error, 'base-select--disabled': disabled }]">
		<!-- 選擇欄位標籤 -->
		<label v-if="label" class="base-select__label" :for="selectId">
			{{ label }}
		</label>
		<!-- 選擇欄位本體 -->
		<div class="base-select__wrapper">
			<select
				ref="select"
				:id="selectId"
				:value="currentValue"
				:disabled="disabled"
				class="base-select__field"
				v-bind="$attrs"
				v-on="selectListeners"
			>
				<!-- 預設佔位選項 -->
				<option v-if="placeholder" value="" disabled>
					{{ placeholder }}
				</option>
				<!-- 選項列表 -->
				<option
					v-for="opt in options"
					:key="opt.value"
					:value="opt.value"
				>
					{{ opt.label }}
				</option>
			</select>
			<!-- 下拉箭頭 -->
			<span class="base-select__arrow">
				<svg width="12" height="12" viewBox="0 0 12 12" fill="none">
					<path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
				</svg>
			</span>
		</div>
		<!-- 錯誤訊息 -->
		<p v-if="error" class="base-select__error">
			{{ error }}
		</p>
	</div>
</template>

<script lang="ts">
	import { Component, Model, Prop, Vue } from "vue-property-decorator";

	// 選項的資料結構
	interface SelectOption {
		value: string | number;
		label: string;
	}

	// 唯一 ID 計數器
	let selectIdCounter = 0;

	/**
	 * 基礎選擇元件
	 * 使用 @Model 裝飾器透過 change 事件實現自訂 v-model
	 */
	@Component({
		inheritAttrs: false,
	})
	export default class BaseSelect extends Vue {
		// 自訂 v-model 綁定（透過 change 事件）
		@Model("change", { type: [String, Number] })
		readonly currentValue!: string | number;

		// 標籤文字
		@Prop({ type: String, default: "" })
		readonly label!: string;

		// 選項陣列
		@Prop({ type: Array, default: () => [] })
		readonly options!: SelectOption[];

		// 佔位文字
		@Prop({ type: String, default: "" })
		readonly placeholder!: string;

		// 錯誤訊息
		@Prop({ type: String, default: "" })
		readonly error!: string;

		// 是否禁用
		@Prop({ type: Boolean, default: false })
		readonly disabled!: boolean;

		// 元件唯一識別碼
		private selectId: string = "";

		created(): void {
			selectIdCounter++;
			this.selectId = `base-select-${selectIdCounter}`;
		}

		/**
		 * 合併 $listeners 並攔截 change 事件
		 */
		get selectListeners(): Record<string, Function | Function[]> {
			return Object.assign({}, this.$listeners, {
				change: (event: Event) => {
					const target = event.target as HTMLSelectElement;
					this.$emit("change", target.value);
				},
			});
		}
	}
</script>

<style lang="scss" scoped>
	.base-select {
		display: flex;
		flex-direction: column;
		gap: 4px;
		width: 100%;

		// 標籤
		&__label {
			font-size: 14px;
			font-weight: 500;
			color: #334155;
			margin-bottom: 2px;
		}

		// 包裹層
		&__wrapper {
			position: relative;
			display: flex;
			align-items: center;
		}

		// 選擇欄位本體
		&__field {
			width: 100%;
			padding: 8px 36px 8px 12px;
			font-size: 14px;
			line-height: 1.5;
			color: #1e293b;
			background-color: var(--color-surface);
			border: 1px solid #cbd5e1;
			border-radius: 6px;
			outline: none;
			appearance: none;
			cursor: pointer;
			transition: all 0.2s ease;
			font-family: inherit;

			&:hover:not(:disabled) {
				border-color: #93c5fd;
			}

			&:focus {
				border-color: #3b82f6;
				box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
			}

			&:disabled {
				background-color: #f8fafc;
				color: #94a3b8;
				cursor: not-allowed;
			}
		}

		// 下拉箭頭
		&__arrow {
			position: absolute;
			right: 12px;
			top: 50%;
			transform: translateY(-50%);
			pointer-events: none;
			color: #64748b;
			display: flex;
			align-items: center;
		}

		// 錯誤訊息
		&__error {
			font-size: 12px;
			color: #ef4444;
			margin: 2px 0 0;
			line-height: 1.4;
		}

		// 錯誤狀態
		&--error &__field {
			border-color: #ef4444;

			&:focus {
				border-color: #ef4444;
				box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
			}
		}

		// 禁用狀態
		&--disabled &__label {
			color: #94a3b8;
		}
	}
</style>

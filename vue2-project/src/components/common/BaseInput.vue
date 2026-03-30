<template>
	<div :class="['base-input', { 'base-input--error': error, 'base-input--disabled': disabled }]">
		<!-- 輸入欄位標籤 -->
		<label v-if="label" class="base-input__label" :for="inputId">
			{{ label }}
		</label>
		<!-- 輸入欄位本體 -->
		<div class="base-input__wrapper">
			<input
				ref="input"
				:id="inputId"
				:type="type"
				:value="currentValue"
				:placeholder="placeholder"
				:disabled="disabled"
				class="base-input__field"
				v-bind="$attrs"
				v-on="inputListeners"
			/>
		</div>
		<!-- 錯誤訊息 -->
		<p v-if="error" class="base-input__error">
			{{ error }}
		</p>
	</div>
</template>

<script lang="ts">
	import { Component, Model, Prop, Vue } from "vue-property-decorator";

	// 唯一 ID 計數器
	let inputIdCounter = 0;

	/**
	 * 基礎輸入元件
	 * 使用 @Model 裝飾器自訂 v-model 綁定
	 * 透過 inputListeners 計算屬性合併 $listeners 與自訂 input 處理器
	 */
	@Component({
		inheritAttrs: false,
	})
	export default class BaseInput extends Vue {
		// 自訂 v-model 綁定
		@Model("input", { type: String })
		readonly currentValue!: string;

		// 標籤文字
		@Prop({ type: String, default: "" })
		readonly label!: string;

		// 佔位文字
		@Prop({ type: String, default: "" })
		readonly placeholder!: string;

		// 輸入類型（text、password、email 等）
		@Prop({ type: String, default: "text" })
		readonly type!: string;

		// 錯誤訊息
		@Prop({ type: String, default: "" })
		readonly error!: string;

		// 是否禁用
		@Prop({ type: Boolean, default: false })
		readonly disabled!: boolean;

		// 元件唯一識別碼
		private inputId: string = "";

		created(): void {
			inputIdCounter++;
			this.inputId = `base-input-${inputIdCounter}`;
		}

		/**
		 * 合併 $listeners 與自訂 input 事件處理器
		 * 這是 Vue 2 處理 v-model 透傳的關鍵模式
		 */
		get inputListeners(): Record<string, Function | Function[]> {
			return Object.assign({}, this.$listeners, {
				input: (event: Event) => {
					const target = event.target as HTMLInputElement;
					this.$emit("input", target.value);
				},
			});
		}

		/**
		 * 聚焦到輸入欄位（提供給父元件透過 $refs 呼叫）
		 */
		focus(): void {
			(this.$refs.input as HTMLInputElement).focus();
		}

		/**
		 * 選取輸入欄位的全部文字
		 */
		select(): void {
			(this.$refs.input as HTMLInputElement).select();
		}
	}
</script>

<style lang="scss" scoped>
	.base-input {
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

		// 輸入欄位包裹層
		&__wrapper {
			position: relative;
			display: flex;
			align-items: center;
		}

		// 輸入欄位
		&__field {
			width: 100%;
			padding: 8px 12px;
			font-size: 14px;
			line-height: 1.5;
			color: #1e293b;
			background-color: var(--color-surface);
			border: 1px solid #cbd5e1;
			border-radius: 6px;
			outline: none;
			transition: all 0.2s ease;
			font-family: inherit;

			&::placeholder {
				color: #94a3b8;
			}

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

		// 錯誤訊息
		&__error {
			font-size: 12px;
			color: #ef4444;
			margin: 2px 0 0;
			line-height: 1.4;
		}

		// 錯誤狀態輸入欄位
		&--error &__field {
			border-color: #ef4444;

			&:focus {
				border-color: #ef4444;
				box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
			}
		}

		// 禁用狀態標籤
		&--disabled &__label {
			color: #94a3b8;
		}
	}
</style>

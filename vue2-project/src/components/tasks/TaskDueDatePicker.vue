<template>
	<div class="due-date-picker" :class="statusClass">
		<!-- 日期輸入 -->
		<div class="due-date-picker__input-wrapper">
			<i class="icon-calendar due-date-picker__icon"></i>
			<input
				:value="innerValue"
				type="date"
				class="due-date-picker__input"
				@input="onInput($event.target.value)"
			/>
			<!-- 清除按鈕 -->
			<button
				v-if="innerValue"
				class="due-date-picker__clear"
				@click="onInput(null)"
				title="清除到期日"
			>
				&times;
			</button>
		</div>

		<!-- 狀態提示 -->
		<div v-if="innerValue" class="due-date-picker__status">
			<!-- 逾期警告 -->
			<span v-if="isOverdue" class="due-date-picker__warning due-date-picker__warning--overdue">
				<i class="icon-alert-circle"></i>
				逾期 {{ daysOverdue }} 天
			</span>
			<!-- 即將到期 -->
			<span v-else-if="isDueSoon" class="due-date-picker__warning due-date-picker__warning--soon">
				<i class="icon-clock"></i>
				{{ daysRemaining }} 天後到期
			</span>
			<!-- 正常狀態 -->
			<span v-else class="due-date-picker__info">
				剩餘 {{ daysRemaining }} 天
			</span>
		</div>

		<!-- 快捷日期選項 -->
		<div class="due-date-picker__shortcuts">
			<button
				class="due-date-picker__shortcut-btn"
				@click="setRelativeDate(0)"
			>
				今天
			</button>
			<button
				class="due-date-picker__shortcut-btn"
				@click="setRelativeDate(1)"
			>
				明天
			</button>
			<button
				class="due-date-picker__shortcut-btn"
				@click="setRelativeDate(7)"
			>
				一週後
			</button>
			<button
				class="due-date-picker__shortcut-btn"
				@click="setRelativeDate(30)"
			>
				一個月後
			</button>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";
	// 使用 @Model 實現 v-model 綁定
	import { Model, Emit } from "vue-property-decorator";

	@Component
	export default class TaskDueDatePicker extends Vue {
		// 使用 @Model 裝飾器支援 v-model
		@Model("input", { type: String, default: null })
		readonly value!: string | null;

		// 內部值
		get innerValue(): string {
			return this.value || "";
		}

		// 判斷是否逾期
		get isOverdue(): boolean {
			if (!this.value) {
				return false;
			}
			const dueDate = new Date(this.value);
			const today = new Date();
			today.setHours(0, 0, 0, 0);
			return dueDate < today;
		}

		// 判斷是否即將到期（3 天內）
		get isDueSoon(): boolean {
			if (!this.value || this.isOverdue) {
				return false;
			}
			return this.daysRemaining <= 3;
		}

		// 剩餘天數
		get daysRemaining(): number {
			if (!this.value) {
				return 0;
			}
			const dueDate = new Date(this.value);
			const today = new Date();
			today.setHours(0, 0, 0, 0);
			const diff = dueDate.getTime() - today.getTime();
			return Math.ceil(diff / (1000 * 60 * 60 * 24));
		}

		// 逾期天數
		get daysOverdue(): number {
			return Math.abs(this.daysRemaining);
		}

		// 狀態對應的 CSS 類別
		get statusClass(): string {
			if (!this.value) {
				return "";
			}
			if (this.isOverdue) {
				return "due-date-picker--overdue";
			}
			if (this.isDueSoon) {
				return "due-date-picker--soon";
			}
			return "due-date-picker--normal";
		}

		// 輸入日期時發送事件
		@Emit("input")
		onInput(value: string | null): string | null {
			return value || null;
		}

		// 設定相對日期
		setRelativeDate(daysFromNow: number): void {
			const date = new Date();
			date.setDate(date.getDate() + daysFromNow);
			const formatted = date.toISOString().split("T")[0];
			this.onInput(formatted);
		}
	}
</script>

<style lang="scss" scoped>
	.due-date-picker {
		&__input-wrapper {
			position: relative;
			display: flex;
			align-items: center;
		}

		&__icon {
			position: absolute;
			left: 10px;
			color: #6b778c;
			font-size: 14px;
			pointer-events: none;
		}

		&__input {
			width: 100%;
			padding: 7px 32px 7px 32px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			font-size: 14px;
			transition: border-color 0.15s ease;

			&:focus {
				border-color: #0065ff;
				outline: none;
				box-shadow: 0 0 0 2px rgba(0, 101, 255, 0.2);
			}
		}

		&__clear {
			position: absolute;
			right: 8px;
			border: none;
			background: none;
			font-size: 18px;
			color: #6b778c;
			cursor: pointer;
			line-height: 1;

			&:hover {
				color: #de350b;
			}
		}

		&__status {
			margin-top: 6px;
		}

		&__warning {
			display: inline-flex;
			align-items: center;
			gap: 4px;
			font-size: 12px;
			font-weight: 600;
			padding: 2px 8px;
			border-radius: 3px;

			// 逾期：紅色
			&--overdue {
				background-color: #ffebe6;
				color: #bf2600;
			}

			// 即將到期：黃色
			&--soon {
				background-color: #fff3e0;
				color: #ff8b00;
			}
		}

		&__info {
			font-size: 12px;
			color: #36b37e;
		}

		&__shortcuts {
			display: flex;
			flex-wrap: wrap;
			gap: 4px;
			margin-top: 8px;
		}

		&__shortcut-btn {
			padding: 3px 8px;
			border: 1px solid #dfe1e6;
			border-radius: 3px;
			background: var(--color-surface);
			font-size: 11px;
			color: #6b778c;
			cursor: pointer;
			transition: all 0.15s ease;

			&:hover {
				background-color: #deebff;
				border-color: #0065ff;
				color: #0065ff;
			}
		}

		// 逾期狀態整體邊框
		&--overdue {
			.due-date-picker__input {
				border-color: #de350b;
			}
		}

		// 即將到期狀態整體邊框
		&--soon {
			.due-date-picker__input {
				border-color: #ff991f;
			}
		}

		// 正常狀態
		&--normal {
			.due-date-picker__input {
				border-color: #36b37e;
			}
		}
	}
</style>

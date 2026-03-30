<template>
	<div class="report-date-range">
		<!-- 預設按鈕列 -->
		<div class="report-date-range__presets">
			<button
				v-for="preset in presets"
				:key="preset.label"
				class="report-date-range__preset-btn"
				:class="{ 'report-date-range__preset-btn--active': isActivePreset(preset) }"
				@click="applyPreset(preset)"
			>
				{{ preset.label }}
			</button>
		</div>
		<!-- 日期輸入區 -->
		<div class="report-date-range__inputs">
			<div class="report-date-range__field">
				<label class="report-date-range__label">開始日期</label>
				<input
					type="date"
					class="report-date-range__input"
					:value="innerValue.start"
					@input="onStartChange($event.target.value)"
				/>
			</div>
			<span class="report-date-range__separator">至</span>
			<div class="report-date-range__field">
				<label class="report-date-range__label">結束日期</label>
				<input
					type="date"
					class="report-date-range__input"
					:value="innerValue.end"
					@input="onEndChange($event.target.value)"
				/>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue, Emit } from "vue-property-decorator";
	import { Model } from "vue-property-decorator";

	// 日期範圍介面
	interface DateRange {
		start: string;
		end: string;
	}

	// 預設範圍介面
	interface Preset {
		label: string;
		getRange: () => DateRange;
	}

	/**
	 * 報表日期範圍選擇器
	 * 支援 v-model 綁定與預設快捷選擇
	 */
	@Component
	export default class ReportDateRange extends Vue {
		// 使用 @Model 實作 v-model
		@Model("change", { type: Object, default: () => ({ start: "", end: "" }) })
		readonly value!: DateRange;

		// 目前選中的預設標籤
		activePresetLabel: string = "";

		// 計算內部值
		get innerValue(): DateRange {
			return this.value || { start: "", end: "" };
		}

		// 預設快捷範圍
		get presets(): Preset[] {
			return [
				{ label: "本週", getRange: this.getThisWeekRange },
				{ label: "本月", getRange: this.getThisMonthRange },
				{ label: "上個月", getRange: this.getLastMonthRange },
				{ label: "近三個月", getRange: this.getLastThreeMonthsRange },
			];
		}

		// 取得本週範圍
		getThisWeekRange(): DateRange {
			const now = new Date();
			const dayOfWeek = now.getDay();
			const start = new Date(now);
			start.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
			return {
				start: this.formatDate(start),
				end: this.formatDate(now),
			};
		}

		// 取得本月範圍
		getThisMonthRange(): DateRange {
			const now = new Date();
			const start = new Date(now.getFullYear(), now.getMonth(), 1);
			return {
				start: this.formatDate(start),
				end: this.formatDate(now),
			};
		}

		// 取得上個月範圍
		getLastMonthRange(): DateRange {
			const now = new Date();
			const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
			const end = new Date(now.getFullYear(), now.getMonth(), 0);
			return {
				start: this.formatDate(start),
				end: this.formatDate(end),
			};
		}

		// 取得近三個月範圍
		getLastThreeMonthsRange(): DateRange {
			const now = new Date();
			const start = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
			return {
				start: this.formatDate(start),
				end: this.formatDate(now),
			};
		}

		// 格式化日期為 YYYY-MM-DD
		formatDate(date: Date): string {
			return date.toISOString().split("T")[0];
		}

		// 套用預設範圍
		applyPreset(preset: Preset): void {
			this.activePresetLabel = preset.label;
			const range = preset.getRange();
			this.$emit("change", range);
		}

		// 檢查是否為目前選中的預設
		isActivePreset(preset: Preset): boolean {
			return this.activePresetLabel === preset.label;
		}

		// 開始日期變更
		onStartChange(start: string): void {
			this.activePresetLabel = "";
			this.$emit("change", { ...this.innerValue, start });
		}

		// 結束日期變更
		onEndChange(end: string): void {
			this.activePresetLabel = "";
			this.$emit("change", { ...this.innerValue, end });
		}
	}
</script>

<style lang="scss" scoped>
	.report-date-range {
		display: flex;
		flex-direction: column;
		gap: 12px;

		// 預設按鈕列
		&__presets {
			display: flex;
			gap: 8px;
			flex-wrap: wrap;
		}

		&__preset-btn {
			padding: 6px 14px;
			font-size: 13px;
			border: 1px solid #cbd5e1;
			border-radius: 6px;
			background-color: var(--color-surface);
			color: #475569;
			cursor: pointer;
			transition: all 0.15s ease;
			font-family: inherit;

			&:hover {
				border-color: #3b82f6;
				color: #3b82f6;
			}

			&--active {
				background-color: #3b82f6;
				color: #fff;
				border-color: #3b82f6;
			}
		}

		// 日期輸入區
		&__inputs {
			display: flex;
			align-items: flex-end;
			gap: 12px;
		}

		&__field {
			display: flex;
			flex-direction: column;
			gap: 4px;
		}

		&__label {
			font-size: 12px;
			color: #64748b;
			font-weight: 500;
		}

		&__input {
			padding: 8px 12px;
			border: 1px solid #cbd5e1;
			border-radius: 6px;
			font-size: 14px;
			font-family: inherit;
			color: #334155;
			outline: none;
			transition: border-color 0.15s ease;

			&:focus {
				border-color: #3b82f6;
				box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
			}
		}

		&__separator {
			padding-bottom: 10px;
			color: #94a3b8;
			font-size: 14px;
		}
	}
</style>

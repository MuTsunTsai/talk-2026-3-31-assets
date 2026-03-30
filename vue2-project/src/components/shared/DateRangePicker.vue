<template>
	<div ref="calendar" class="date-range-picker">
		<div class="date-range-picker__inputs">
			<!-- 開始日期 -->
			<div class="date-range-picker__field">
				<label class="date-range-picker__label">開始日期</label>
				<div class="date-range-picker__input-wrapper">
					<span class="date-range-picker__calendar-icon">📅</span>
					<input
						type="date"
						class="date-range-picker__input"
						:value="innerValue.start"
						:min="minDate"
						:max="innerValue.end || maxDate"
						@input="onStartChange($event.target.value)"
					/>
				</div>
			</div>
			<!-- 分隔符 -->
			<span class="date-range-picker__separator">—</span>
			<!-- 結束日期 -->
			<div class="date-range-picker__field">
				<label class="date-range-picker__label">結束日期</label>
				<div class="date-range-picker__input-wrapper">
					<span class="date-range-picker__calendar-icon">📅</span>
					<input
						type="date"
						class="date-range-picker__input"
						:value="innerValue.end"
						:min="innerValue.start || minDate"
						:max="maxDate"
						@input="onEndChange($event.target.value)"
					/>
				</div>
			</div>
		</div>

		<!-- 預設範圍 -->
		<div class="date-range-picker__presets">
			<button
				v-for="preset in presets"
				:key="preset.label"
				class="date-range-picker__preset"
				:class="{ 'date-range-picker__preset--active': activePreset === preset.label }"
				@click="applyPreset(preset)"
			>
				{{ preset.label }}
			</button>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { Model } from "vue-property-decorator";

	// 日期範圍介面
	interface DateRangeValue {
		start: string;
		end: string;
	}

	// 預設範圍介面
	interface PresetRange {
		label: string;
		getRange: () => DateRangeValue;
	}

	/**
	 * 日期範圍選擇器元件
	 * 使用 @Model 支援 v-model 綁定
	 * 使用 $refs.calendar 進行定位
	 */
	@Component
	export default class DateRangePicker extends Vue {
		// v-model 綁定
		@Model("change", { type: Object, default: () => ({ start: "", end: "" }) })
		readonly value!: DateRangeValue;

		// 最小日期限制
		@Prop({ type: String, default: "" })
		readonly minDate!: string;

		// 最大日期限制
		@Prop({ type: String, default: "" })
		readonly maxDate!: string;

		// 目前選中的預設
		activePreset: string = "";

		// 計算內部值
		get innerValue(): DateRangeValue {
			return this.value || { start: "", end: "" };
		}

		// 預設範圍
		get presets(): PresetRange[] {
			return [
				{ label: "今天", getRange: this.getTodayRange },
				{ label: "本週", getRange: this.getThisWeekRange },
				{ label: "本月", getRange: this.getThisMonthRange },
			];
		}

		// 格式化日期
		formatDate(date: Date): string {
			return date.toISOString().split("T")[0];
		}

		// 今天
		getTodayRange(): DateRangeValue {
			const today = this.formatDate(new Date());
			return { start: today, end: today };
		}

		// 本週
		getThisWeekRange(): DateRangeValue {
			const now = new Date();
			const day = now.getDay();
			const start = new Date(now);
			start.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
			const end = new Date(start);
			end.setDate(start.getDate() + 6);
			return {
				start: this.formatDate(start),
				end: this.formatDate(end),
			};
		}

		// 本月
		getThisMonthRange(): DateRangeValue {
			const now = new Date();
			const start = new Date(now.getFullYear(), now.getMonth(), 1);
			const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
			return {
				start: this.formatDate(start),
				end: this.formatDate(end),
			};
		}

		// 套用預設範圍
		applyPreset(preset: PresetRange): void {
			this.activePreset = preset.label;
			this.$emit("change", preset.getRange());
		}

		// 開始日期變更
		onStartChange(start: string): void {
			this.activePreset = "";
			this.$emit("change", { ...this.innerValue, start });
		}

		// 結束日期變更
		onEndChange(end: string): void {
			this.activePreset = "";
			this.$emit("change", { ...this.innerValue, end });
		}
	}
</script>

<style lang="scss" scoped>
	.date-range-picker {
		display: flex;
		flex-direction: column;
		gap: 12px;

		&__inputs {
			display: flex;
			align-items: flex-end;
			gap: 12px;
			flex-wrap: wrap;
		}

		&__field {
			display: flex;
			flex-direction: column;
			gap: 4px;
		}

		&__label {
			font-size: 12px;
			font-weight: 500;
			color: #64748b;
		}

		&__input-wrapper {
			display: flex;
			align-items: center;
			gap: 6px;
			padding: 0 10px;
			border: 1px solid #cbd5e1;
			border-radius: 6px;
			background-color: var(--color-surface);
			transition: border-color 0.15s ease;

			&:focus-within {
				border-color: #3b82f6;
				box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
			}
		}

		&__calendar-icon {
			font-size: 14px;
			flex-shrink: 0;
		}

		&__input {
			padding: 8px 4px;
			border: none;
			outline: none;
			font-size: 14px;
			font-family: inherit;
			color: #334155;
			background: transparent;
		}

		&__separator {
			padding-bottom: 8px;
			color: #94a3b8;
			font-size: 16px;
		}

		// 預設按鈕
		&__presets {
			display: flex;
			gap: 6px;
		}

		&__preset {
			padding: 5px 12px;
			font-size: 13px;
			border: 1px solid #e2e8f0;
			border-radius: 6px;
			background-color: var(--color-surface);
			color: #475569;
			cursor: pointer;
			font-family: inherit;
			transition: all 0.15s ease;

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
	}
</style>

<template>
	<div class="task-labels">
		<!-- 標籤列表 -->
		<div class="task-labels__list">
			<span
				v-for="label in labels"
				:key="label.id"
				class="task-labels__tag"
				:style="{ backgroundColor: getLabelColor(label) }"
			>
				<span class="task-labels__tag-name">{{ label.name }}</span>
				<!-- 可編輯時顯示移除按鈕 -->
				<button
					v-if="editable"
					class="task-labels__remove"
					@click="removeLabel(label.id)"
					title="移除標籤"
				>
					&times;
				</button>
			</span>
		</div>

		<!-- 新增標籤區域（可編輯模式） -->
		<div v-if="editable" class="task-labels__add">
			<button
				v-if="!showPicker"
				class="task-labels__add-btn"
				@click="showPicker = true"
			>
				<i class="icon-plus"></i> 新增標籤
			</button>

			<!-- 標籤選擇器 -->
			<div v-if="showPicker" class="task-labels__picker">
				<input
					v-model="searchQuery"
					class="task-labels__search"
					placeholder="搜尋或建立標籤..."
				/>

				<!-- 可用標籤列表 -->
				<div class="task-labels__picker-list">
					<div
						v-for="available in filteredAvailableLabels"
						:key="available.id"
						class="task-labels__picker-item"
						@click="addLabel(available)"
					>
						<span
							class="task-labels__picker-color"
							:style="{ backgroundColor: available.color }"
						></span>
						<span>{{ available.name }}</span>
					</div>

					<div
						v-if="filteredAvailableLabels.length === 0"
						class="task-labels__picker-empty"
					>
						找不到符合的標籤
					</div>
				</div>

				<!-- 色彩編輯區 -->
				<div class="task-labels__color-edit">
					<span class="task-labels__color-label">預設顏色：</span>
					<div class="task-labels__color-options">
						<button
							v-for="color in presetColors"
							:key="color"
							class="task-labels__color-btn"
							:style="{ backgroundColor: color }"
							:class="{ 'is-selected': selectedColor === color }"
							@click="selectedColor = color"
						></button>
					</div>
				</div>

				<div class="task-labels__picker-actions">
					<button class="btn btn--sm btn--secondary" @click="closePicker">
						關閉
					</button>
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";
	import { Label } from "@/types/models";

	// 預設顏色選項
	const PRESET_COLORS: string[] = [
		"#61bd4f", "#f2d600", "#ff9f1a", "#eb5a46",
		"#c377e0", "#0079bf", "#00c2e0", "#51e898",
		"#ff78cb", "#344563",
	];

	@Component
	export default class TaskLabels extends Vue {
		// 標籤列表
		@Prop({ type: Array, required: true })
		readonly labels!: Label[];

		// 是否可編輯
		@Prop({ type: Boolean, default: false })
		readonly editable!: boolean;

		// 動態標籤顏色（使用 $set 更新以確保響應性）
		labelColors: Record<string, string> = {};

		// 是否顯示標籤選擇器
		showPicker: boolean = false;

		// 搜尋關鍵字
		searchQuery: string = "";

		// 選擇的顏色
		selectedColor: string = PRESET_COLORS[0];

		// 預設顏色選項
		get presetColors(): string[] {
			return PRESET_COLORS;
		}

		// 從 Vuex 取得所有可用的標籤
		get allAvailableLabels(): Label[] {
			return this.$store.state.labels.labels || [];
		}

		// 過濾搜尋後且未被使用的標籤
		get filteredAvailableLabels(): Label[] {
			const usedIds = new Set(this.labels.map((l: Label) => l.id));
			return this.allAvailableLabels
				.filter((l: Label) => !usedIds.has(l.id))
				.filter((l: Label) =>
					l.name.toLowerCase().includes(this.searchQuery.toLowerCase())
				);
		}

		// 取得標籤顏色（優先使用自訂顏色）
		getLabelColor(label: Label): string {
			return this.labelColors[label.id] || label.color;
		}

		// 更新自訂標籤顏色
		updateLabelColor(labelId: string, color: string): void {
			// 使用 $set 確保 Vue 2 響應性
			this.$set(this.labelColors, labelId, color);
		}

		// 新增標籤
		@Emit("add")
		addLabel(label: Label): Label {
			return label;
		}

		// 移除標籤
		@Emit("remove")
		removeLabel(labelId: string): string {
			return labelId;
		}

		// 關閉選擇器
		closePicker(): void {
			this.showPicker = false;
			this.searchQuery = "";
		}
	}
</script>

<style lang="scss" scoped>
	.task-labels {
		&__list {
			display: flex;
			flex-wrap: wrap;
			gap: 4px;
			margin-bottom: 8px;
		}

		&__tag {
			display: inline-flex;
			align-items: center;
			gap: 4px;
			padding: 3px 8px;
			border-radius: 3px;
			font-size: 12px;
			font-weight: 600;
			color: #fff;
		}

		&__tag-name {
			max-width: 120px;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		&__remove {
			border: none;
			background: none;
			color: rgba(255, 255, 255, 0.8);
			font-size: 14px;
			line-height: 1;
			cursor: pointer;
			padding: 0;
			margin-left: 2px;

			&:hover {
				color: #fff;
			}
		}

		&__add-btn {
			display: inline-flex;
			align-items: center;
			gap: 4px;
			padding: 4px 10px;
			border: 1px dashed #c1c7d0;
			border-radius: 3px;
			background: none;
			font-size: 12px;
			color: #6b778c;
			cursor: pointer;

			&:hover {
				background-color: #f4f5f7;
			}
		}

		&__picker {
			margin-top: 8px;
			padding: 12px;
			background-color: var(--color-surface);
			border: 1px solid #dfe1e6;
			border-radius: 6px;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
		}

		&__search {
			width: 100%;
			padding: 6px 10px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			font-size: 13px;
			margin-bottom: 8px;
		}

		&__picker-list {
			max-height: 160px;
			overflow-y: auto;
		}

		&__picker-item {
			display: flex;
			align-items: center;
			gap: 8px;
			padding: 6px 8px;
			border-radius: 4px;
			cursor: pointer;
			font-size: 13px;

			&:hover {
				background-color: #f4f5f7;
			}
		}

		&__picker-color {
			width: 16px;
			height: 16px;
			border-radius: 3px;
			flex-shrink: 0;
		}

		&__picker-empty {
			padding: 12px;
			text-align: center;
			font-size: 13px;
			color: #6b778c;
		}

		&__color-edit {
			margin-top: 12px;
			padding-top: 8px;
			border-top: 1px solid #ebecf0;
		}

		&__color-label {
			display: block;
			font-size: 12px;
			color: #6b778c;
			margin-bottom: 6px;
		}

		&__color-options {
			display: flex;
			flex-wrap: wrap;
			gap: 4px;
		}

		&__color-btn {
			width: 24px;
			height: 24px;
			border: 2px solid transparent;
			border-radius: 4px;
			cursor: pointer;
			transition: transform 0.1s ease;

			&:hover {
				transform: scale(1.15);
			}

			&.is-selected {
				border-color: #172b4d;
			}
		}

		&__picker-actions {
			margin-top: 8px;
			display: flex;
			justify-content: flex-end;
		}
	}

	.btn {
		padding: 4px 12px;
		border: none;
		border-radius: 4px;
		font-size: 13px;
		cursor: pointer;

		&--sm {
			padding: 4px 10px;
		}

		&--secondary {
			background-color: #dfe1e6;
			color: #172b4d;
		}
	}
</style>

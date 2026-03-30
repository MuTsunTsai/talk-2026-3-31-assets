<template>
	<div class="subtask-list">
		<!-- 進度指示器 -->
		<div v-if="subtasks.length > 0" class="subtask-list__progress">
			<div class="subtask-list__progress-header">
				<span class="subtask-list__progress-text">
					{{ completedCount }} / {{ subtasks.length }} 已完成
				</span>
				<span class="subtask-list__progress-percentage">
					{{ progressPercentage }}%
				</span>
			</div>
			<div class="subtask-list__progress-bar">
				<div
					class="subtask-list__progress-fill"
					:style="{ width: progressPercentage + '%' }"
					:class="{ 'subtask-list__progress-fill--complete': isAllCompleted }"
				></div>
			</div>
		</div>

		<!-- 子任務列表 -->
		<ul class="subtask-list__items">
			<li
				v-for="(subtask, index) in subtasks"
				:key="subtask.id"
				class="subtask-list__item"
				:class="{ 'subtask-list__item--completed': subtask.completed }"
			>
				<!-- 完成核取方塊 -->
				<input
					type="checkbox"
					class="subtask-list__checkbox"
					:checked="subtask.completed"
					:disabled="!editable"
					@change="toggleSubtask(index)"
				/>

				<!-- 子任務標題 -->
				<span
					v-if="editingIndex !== index"
					class="subtask-list__title"
					:class="{ 'subtask-list__title--editable': editable }"
					@dblclick="editable && startEditSubtask(index)"
				>
					{{ subtask.title }}
				</span>

				<!-- 編輯模式 -->
				<input
					v-else
					v-model="editingTitle"
					class="subtask-list__edit-input"
					@keyup.enter="saveEditSubtask(index)"
					@keyup.esc="cancelEditSubtask"
					@blur="saveEditSubtask(index)"
				/>

				<!-- 刪除按鈕 -->
				<button
					v-if="editable"
					class="subtask-list__delete"
					@click="deleteSubtask(index)"
					title="刪除子任務"
				>
					<i class="icon-trash"></i>
				</button>
			</li>
		</ul>

		<!-- 空狀態 -->
		<div v-if="subtasks.length === 0" class="subtask-list__empty">
			<p>尚未新增子任務</p>
		</div>

		<!-- 新增子任務（可編輯模式） -->
		<div v-if="editable" class="subtask-list__add">
			<div v-if="isAdding" class="subtask-list__add-form">
				<input
					ref="newSubtaskInput"
					v-model="newSubtaskTitle"
					class="subtask-list__add-input"
					placeholder="輸入子任務名稱..."
					@keyup.enter="addSubtask"
					@keyup.esc="cancelAdd"
				/>
				<div class="subtask-list__add-actions">
					<button class="btn btn--primary btn--sm" @click="addSubtask">
						新增
					</button>
					<button class="btn btn--secondary btn--sm" @click="cancelAdd">
						取消
					</button>
				</div>
			</div>
			<button
				v-else
				class="subtask-list__add-btn"
				@click="startAdd"
			>
				<i class="icon-plus"></i>
				新增子任務
			</button>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";
	import { Subtask } from "@/types/models";

	@Component
	export default class SubtaskList extends Vue {
		// 子任務列表
		@Prop({ type: Array, required: true })
		readonly subtasks!: Subtask[];

		// 是否可編輯
		@Prop({ type: Boolean, default: false })
		readonly editable!: boolean;

		// 是否正在新增
		isAdding: boolean = false;

		// 新子任務標題
		newSubtaskTitle: string = "";

		// 正在編輯的子任務索引
		editingIndex: number = -1;

		// 正在編輯的標題
		editingTitle: string = "";

		// 已完成的子任務數量
		get completedCount(): number {
			return this.subtasks.filter((s: Subtask) => s.completed).length;
		}

		// 完成進度百分比
		get progressPercentage(): number {
			if (this.subtasks.length === 0) {
				return 0;
			}
			return Math.round((this.completedCount / this.subtasks.length) * 100);
		}

		// 是否全部完成
		get isAllCompleted(): boolean {
			return this.subtasks.length > 0 && this.completedCount === this.subtasks.length;
		}

		// 切換子任務完成狀態
		toggleSubtask(index: number): void {
			const updated = this.subtasks.map((s: Subtask, i: number) => {
				if (i === index) {
					return { ...s, completed: !s.completed };
				}
				return s;
			});
			this.emitUpdate(updated);
		}

		// 開始編輯子任務
		startEditSubtask(index: number): void {
			this.editingIndex = index;
			this.editingTitle = this.subtasks[index].title;
		}

		// 儲存編輯
		saveEditSubtask(index: number): void {
			if (this.editingTitle.trim()) {
				const updated = this.subtasks.map((s: Subtask, i: number) => {
					if (i === index) {
						return { ...s, title: this.editingTitle.trim() };
					}
					return s;
				});
				this.emitUpdate(updated);
			}
			this.editingIndex = -1;
			this.editingTitle = "";
		}

		// 取消編輯
		cancelEditSubtask(): void {
			this.editingIndex = -1;
			this.editingTitle = "";
		}

		// 刪除子任務
		deleteSubtask(index: number): void {
			const updated = this.subtasks.filter((_: Subtask, i: number) => i !== index);
			this.emitUpdate(updated);
		}

		// 開始新增
		startAdd(): void {
			this.isAdding = true;
			this.$nextTick(() => {
				const input = this.$refs.newSubtaskInput as HTMLInputElement;
				if (input) {
					input.focus();
				}
			});
		}

		// 新增子任務
		addSubtask(): void {
			const title = this.newSubtaskTitle.trim();
			if (!title) {
				return;
			}

			const newSubtask = {
				id: "subtask-" + Date.now(),
				title,
				completed: false,
			} as Subtask;

			const updated = [...this.subtasks, newSubtask];
			this.emitUpdate(updated);

			this.newSubtaskTitle = "";

			// 繼續保持新增模式方便連續新增
			this.$nextTick(() => {
				const input = this.$refs.newSubtaskInput as HTMLInputElement;
				if (input) {
					input.focus();
				}
			});
		}

		// 取消新增
		cancelAdd(): void {
			this.isAdding = false;
			this.newSubtaskTitle = "";
		}

		// 發送更新事件
		@Emit("update")
		emitUpdate(subtasks: Subtask[]): Subtask[] {
			return subtasks;
		}
	}
</script>

<style lang="scss" scoped>
	.subtask-list {
		&__progress {
			margin-bottom: 12px;
		}

		&__progress-header {
			display: flex;
			justify-content: space-between;
			margin-bottom: 4px;
		}

		&__progress-text {
			font-size: 12px;
			color: #6b778c;
		}

		&__progress-percentage {
			font-size: 12px;
			font-weight: 600;
			color: #172b4d;
		}

		&__progress-bar {
			height: 6px;
			background-color: #dfe1e6;
			border-radius: 3px;
			overflow: hidden;
		}

		&__progress-fill {
			height: 100%;
			background-color: #0065ff;
			border-radius: 3px;
			transition: width 0.3s ease;

			&--complete {
				background-color: #36b37e;
			}
		}

		&__items {
			list-style: none;
			padding: 0;
			margin: 0;
		}

		&__item {
			display: flex;
			align-items: center;
			gap: 8px;
			padding: 6px 4px;
			border-radius: 4px;
			transition: background-color 0.1s ease;

			&:hover {
				background-color: #f4f5f7;
			}

			&--completed {
				.subtask-list__title {
					text-decoration: line-through;
					color: #97a0af;
				}
			}
		}

		&__checkbox {
			width: 16px;
			height: 16px;
			cursor: pointer;
			flex-shrink: 0;
		}

		&__title {
			flex: 1;
			font-size: 14px;
			color: #172b4d;

			&--editable {
				cursor: text;
			}
		}

		&__edit-input {
			flex: 1;
			padding: 4px 8px;
			border: 1px solid #0065ff;
			border-radius: 4px;
			font-size: 14px;
			outline: none;
		}

		&__delete {
			width: 24px;
			height: 24px;
			border: none;
			border-radius: 4px;
			background: transparent;
			color: #6b778c;
			cursor: pointer;
			opacity: 0;
			transition: opacity 0.15s ease;

			.subtask-list__item:hover & {
				opacity: 1;
			}

			&:hover {
				background-color: #ffebe6;
				color: #de350b;
			}
		}

		&__empty {
			padding: 16px;
			text-align: center;
			font-size: 13px;
			color: #97a0af;
		}

		&__add {
			margin-top: 8px;
		}

		&__add-btn {
			display: inline-flex;
			align-items: center;
			gap: 4px;
			padding: 6px 10px;
			border: none;
			background: none;
			font-size: 13px;
			color: #6b778c;
			cursor: pointer;
			border-radius: 4px;

			&:hover {
				background-color: #f4f5f7;
				color: #172b4d;
			}
		}

		&__add-form {
			display: flex;
			flex-direction: column;
			gap: 8px;
		}

		&__add-input {
			padding: 8px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			font-size: 14px;

			&:focus {
				border-color: #0065ff;
				outline: none;
			}
		}

		&__add-actions {
			display: flex;
			gap: 8px;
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

		&--primary {
			background-color: #0052cc;
			color: #fff;
		}

		&--secondary {
			background-color: #dfe1e6;
			color: #172b4d;
		}
	}
</style>

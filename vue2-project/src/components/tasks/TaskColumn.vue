<template>
	<div
		class="task-column"
		:class="{ 'task-column--drag-over': isDragOver }"
		@dragover.prevent="onDragOver"
		@dragleave="onDragLeave"
		@drop.prevent="onDrop"
	>
		<!-- 欄位標題 -->
		<div class="task-column__header">
			<div class="task-column__title-row">
				<span
					class="task-column__status-dot"
					:style="{ backgroundColor: statusColor }"
				></span>
				<h3 class="task-column__title">{{ title }}</h3>
				<!-- 任務數量徽章 -->
				<span class="task-column__count">{{ tasks.length }}</span>
			</div>
		</div>

		<!-- 任務卡片列表 -->
		<div class="task-column__body">
			<div
				v-for="(task, index) in tasks"
				:key="task.id"
				class="task-column__item"
			>
				<!-- 作用域插槽：讓父元件自訂任務卡片 -->
				<slot name="task" :task="task" :index="index">
					<!-- 預設渲染 -->
					<div class="task-column__default-card">
						{{ task.title }}
					</div>
				</slot>
			</div>

			<!-- 空狀態提示 -->
			<div v-if="tasks.length === 0" class="task-column__empty">
				<p>目前沒有任務</p>
				<p class="task-column__empty-hint">拖曳任務到此欄位</p>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { Task } from "@/types/models";
	import { TaskStatus } from "@/types/enums";

	// 狀態對應的顏色配置
	const STATUS_COLORS: Record<string, string> = {
		[TaskStatus.Todo]: "#6b778c",
		[TaskStatus.InProgress]: "#0065ff",
		[TaskStatus.InReview]: "#ff991f",
		[TaskStatus.Done]: "#36b37e",
	};

	@Component
	export default class TaskColumn extends Vue {
		// 欄位對應的任務狀態
		@Prop({ type: String, required: true })
		readonly status!: TaskStatus;

		// 欄位內的任務列表
		@Prop({ type: Array, required: true })
		readonly tasks!: Task[];

		// 欄位標題
		@Prop({ type: String, required: true })
		readonly title!: string;

		// 是否有拖曳元素在上方
		isDragOver: boolean = false;

		// 取得狀態對應的顏色
		get statusColor(): string {
			return STATUS_COLORS[this.status] || "#6b778c";
		}

		// 拖曳進入時
		onDragOver(): void {
			this.isDragOver = true;
		}

		// 拖曳離開時
		onDragLeave(): void {
			this.isDragOver = false;
		}

		// 放下任務時觸發
		onDrop(event: DragEvent): void {
			this.isDragOver = false;
			const taskId = event.dataTransfer?.getData("text/plain");
			if (taskId) {
				this.$emit("drop", taskId);
			}
		}
	}
</script>

<style lang="scss" scoped>
	.task-column {
		display: flex;
		flex-direction: column;
		background-color: #ebecf0;
		border-radius: 8px;
		max-height: 100%;
		transition: background-color 0.2s ease;

		&--drag-over {
			background-color: #deebff;
			outline: 2px dashed #0065ff;
		}

		&__header {
			padding: 12px 12px 8px;
		}

		&__title-row {
			display: flex;
			align-items: center;
			gap: 8px;
		}

		&__status-dot {
			width: 10px;
			height: 10px;
			border-radius: 50%;
			flex-shrink: 0;
		}

		&__title {
			font-size: 14px;
			font-weight: 600;
			color: #172b4d;
			margin: 0;
		}

		&__count {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			min-width: 22px;
			height: 22px;
			padding: 0 6px;
			border-radius: 11px;
			background-color: #dfe1e6;
			font-size: 12px;
			font-weight: 600;
			color: #5e6c84;
		}

		&__body {
			flex: 1;
			overflow-y: auto;
			padding: 4px 8px 8px;
			display: flex;
			flex-direction: column;
			gap: 8px;
		}

		&__item {
			transition: transform 0.15s ease;
		}

		&__empty {
			text-align: center;
			padding: 24px 12px;
			color: #6b778c;
			font-size: 13px;
		}

		&__empty-hint {
			margin-top: 4px;
			font-size: 12px;
			color: #97a0af;
		}

		&__default-card {
			padding: 8px 12px;
			background-color: var(--color-surface);
			border-radius: 4px;
			box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
		}
	}
</style>

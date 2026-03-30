<template>
	<div class="task-detail">
		<!-- 標題區域 -->
		<div class="task-detail__header">
			<h2 class="task-detail__title">{{ task.title }}</h2>
			<button class="task-detail__close" @click="$emit('close')">
				<i class="icon-close"></i>
			</button>
		</div>

		<!-- 主要內容 -->
		<div class="task-detail__body">
			<!-- 左側：描述與留言 -->
			<div class="task-detail__main">
				<!-- 描述 -->
				<section class="task-detail__section">
					<h3 class="task-detail__section-title">描述</h3>
					<div
						v-if="!isEditingDescription"
						class="task-detail__description"
						@click="startEditDescription"
					>
						{{ task.description || "點擊此處新增描述..." }}
					</div>
					<div v-else class="task-detail__description-edit">
						<textarea
							v-model="editedDescription"
							class="task-detail__textarea"
							rows="4"
							placeholder="輸入任務描述..."
						></textarea>
						<div class="task-detail__description-actions">
							<button class="btn btn--primary" @click="saveDescription">
								儲存
							</button>
							<button class="btn btn--secondary" @click="cancelEditDescription">
								取消
							</button>
						</div>
					</div>
				</section>

				<!-- 子任務 -->
				<section class="task-detail__section">
					<h3 class="task-detail__section-title">子任務</h3>
					<SubtaskList
						:subtasks="task.subtasks"
						:editable="true"
						@update="onSubtasksUpdate"
					/>
				</section>

				<!-- 附件 -->
				<section class="task-detail__section">
					<h3 class="task-detail__section-title">附件</h3>
					<TaskAttachments :task-id="task.id" />
				</section>

				<!-- 留言 -->
				<section class="task-detail__section">
					<h3 class="task-detail__section-title">留言</h3>
					<TaskComments :task-id="task.id" />
				</section>
			</div>

			<!-- 右側：屬性面板 -->
			<div class="task-detail__sidebar">
				<!-- 狀態選擇器 -->
				<div class="task-detail__field">
					<label class="task-detail__label">狀態</label>
					<select
						v-model="selectedStatus"
						class="task-detail__select"
						@change="updateStatus"
					>
						<option
							v-for="status in statusOptions"
							:key="status.value"
							:value="status.value"
						>
							{{ status.label }}
						</option>
					</select>
				</div>

				<!-- 優先度選擇器 -->
				<div class="task-detail__field">
					<label class="task-detail__label">優先度</label>
					<select
						v-model="selectedPriority"
						class="task-detail__select"
						@change="updatePriority"
					>
						<option
							v-for="priority in priorityOptions"
							:key="priority.value"
							:value="priority.value"
						>
							{{ priority.label }}
						</option>
					</select>
				</div>

				<!-- 指派人 -->
				<div class="task-detail__field">
					<label class="task-detail__label">指派人</label>
					<TaskAssignee
						:assignee="task.assignee"
						:project-members="projectMembers"
						@change="updateAssignee"
					/>
				</div>

				<!-- 標籤 -->
				<div class="task-detail__field">
					<label class="task-detail__label">標籤</label>
					<TaskLabels
						:labels="task.labels"
						:editable="true"
						@add="onAddLabel"
						@remove="onRemoveLabel"
					/>
				</div>

				<!-- 到期日 -->
				<div class="task-detail__field">
					<label class="task-detail__label">到期日</label>
					<TaskDueDatePicker
						:value="task.dueDate"
						@input="updateDueDate"
					/>
				</div>

				<!-- 建立時間 -->
				<div class="task-detail__field">
					<label class="task-detail__label">建立時間</label>
					<span class="task-detail__value">
						{{ task.createdAt | dateFormat }}
					</span>
				</div>

				<!-- 更新時間 -->
				<div class="task-detail__field">
					<label class="task-detail__label">更新時間</label>
					<span class="task-detail__value">
						{{ task.updatedAt | dateFormat }}
					</span>
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { Task, User, Label, Subtask } from "@/types/models";
	import { TaskStatus, TaskPriority } from "@/types/enums";
	import SubtaskList from "./SubtaskList.vue";
	import TaskAttachments from "./TaskAttachments.vue";
	import TaskComments from "./TaskComments.vue";
	import TaskAssignee from "./TaskAssignee.vue";
	import TaskLabels from "./TaskLabels.vue";
	import TaskDueDatePicker from "./TaskDueDatePicker.vue";
	import { EventBus } from "@/event-bus";

	@Component({
		components: {
			SubtaskList,
			TaskAttachments,
			TaskComments,
			TaskAssignee,
			TaskLabels,
			TaskDueDatePicker,
		},
	})
	export default class TaskDetail extends Vue {
		// 任務資料
		@Prop({ type: Object, required: true })
		readonly task!: Task;

		// 是否正在編輯描述
		isEditingDescription: boolean = false;

		// 編輯中的描述內容
		editedDescription: string = "";

		// 目前選擇的狀態
		selectedStatus: TaskStatus = TaskStatus.Todo;

		// 目前選擇的優先度
		selectedPriority: TaskPriority = TaskPriority.Medium;

		// 狀態選項
		get statusOptions(): Array<{ value: TaskStatus; label: string }> {
			return [
				{ value: TaskStatus.Todo, label: "待辦" },
				{ value: TaskStatus.InProgress, label: "進行中" },
				{ value: TaskStatus.InReview, label: "審查中" },
				{ value: TaskStatus.Done, label: "已完成" },
			];
		}

		// 優先度選項
		get priorityOptions(): Array<{ value: TaskPriority; label: string }> {
			return [
				{ value: TaskPriority.Low, label: "低" },
				{ value: TaskPriority.Medium, label: "中" },
				{ value: TaskPriority.High, label: "高" },
				{ value: TaskPriority.Urgent, label: "緊急" },
			];
		}

		// 專案成員
		get projectMembers(): User[] {
			return this.$store.getters["projects/currentMembers"] || [];
		}

		// 元件建立時同步資料
		created(): void {
			this.selectedStatus = this.task.status;
			this.selectedPriority = this.task.priority;
		}

		// 開始編輯描述
		startEditDescription(): void {
			this.editedDescription = this.task.description || "";
			this.isEditingDescription = true;
		}

		// 儲存描述
		saveDescription(): void {
			this.$store.dispatch("tasks/updateTask", {
				taskId: this.task.id,
				data: { description: this.editedDescription },
			});
			this.isEditingDescription = false;
			// 透過 EventBus 通知更新
			EventBus.$emit("task:updated", { taskId: this.task.id });
		}

		// 取消編輯描述
		cancelEditDescription(): void {
			this.isEditingDescription = false;
			this.editedDescription = "";
		}

		// 更新狀態
		updateStatus(): void {
			this.$store.dispatch("tasks/updateTask", {
				taskId: this.task.id,
				data: { status: this.selectedStatus },
			});
			EventBus.$emit("task:updated", { taskId: this.task.id });
		}

		// 更新優先度
		updatePriority(): void {
			this.$store.dispatch("tasks/updateTask", {
				taskId: this.task.id,
				data: { priority: this.selectedPriority },
			});
			EventBus.$emit("task:updated", { taskId: this.task.id });
		}

		// 更新指派人
		updateAssignee(user: User | null): void {
			this.$store.dispatch("tasks/updateTask", {
				taskId: this.task.id,
				data: { assignee: user },
			});
			EventBus.$emit("task:updated", { taskId: this.task.id });
		}

		// 更新到期日
		updateDueDate(date: string | null): void {
			this.$store.dispatch("tasks/updateTask", {
				taskId: this.task.id,
				data: { dueDate: date },
			});
			EventBus.$emit("task:updated", { taskId: this.task.id });
		}

		// 子任務更新
		onSubtasksUpdate(subtasks: Subtask[]): void {
			this.$store.dispatch("tasks/updateTask", {
				taskId: this.task.id,
				data: { subtasks },
			});
			EventBus.$emit("task:updated", { taskId: this.task.id });
		}

		// 新增標籤
		onAddLabel(label: Label): void {
			const labels = [...this.task.labels, label];
			this.$store.dispatch("tasks/updateTask", {
				taskId: this.task.id,
				data: { labels },
			});
			EventBus.$emit("task:updated", { taskId: this.task.id });
		}

		// 移除標籤
		onRemoveLabel(labelId: string): void {
			const labels = this.task.labels.filter((l: Label) => l.id !== labelId);
			this.$store.dispatch("tasks/updateTask", {
				taskId: this.task.id,
				data: { labels },
			});
			EventBus.$emit("task:updated", { taskId: this.task.id });
		}
	}
</script>

<style lang="scss" scoped>
	.task-detail {
		background-color: var(--color-surface);
		border-radius: 8px;
		max-width: 960px;
		margin: 0 auto;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);

		&__header {
			display: flex;
			justify-content: space-between;
			align-items: flex-start;
			padding: 24px 24px 16px;
			border-bottom: 1px solid #ebecf0;
		}

		&__title {
			font-size: 22px;
			font-weight: 600;
			color: #172b4d;
			margin: 0;
		}

		&__close {
			border: none;
			background: none;
			font-size: 20px;
			cursor: pointer;
			color: #6b778c;
			padding: 4px;
		}

		&__body {
			display: flex;
			gap: 24px;
			padding: 24px;
		}

		&__main {
			flex: 1;
		}

		&__sidebar {
			width: 240px;
			flex-shrink: 0;
		}

		&__section {
			margin-bottom: 24px;
		}

		&__section-title {
			font-size: 14px;
			font-weight: 600;
			color: #172b4d;
			margin: 0 0 12px;
		}

		&__description {
			padding: 12px;
			background-color: #f4f5f7;
			border-radius: 4px;
			font-size: 14px;
			color: #172b4d;
			cursor: pointer;
			min-height: 48px;

			&:hover {
				background-color: #ebecf0;
			}
		}

		&__textarea {
			width: 100%;
			padding: 8px;
			border: 2px solid #0065ff;
			border-radius: 4px;
			font-size: 14px;
			resize: vertical;
		}

		&__description-actions {
			display: flex;
			gap: 8px;
			margin-top: 8px;
		}

		&__field {
			margin-bottom: 16px;
		}

		&__label {
			display: block;
			font-size: 12px;
			font-weight: 600;
			color: #6b778c;
			margin-bottom: 4px;
			text-transform: uppercase;
		}

		&__select {
			width: 100%;
			padding: 6px 8px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			font-size: 14px;
		}

		&__value {
			font-size: 14px;
			color: #172b4d;
		}
	}

	.btn {
		padding: 6px 16px;
		border: none;
		border-radius: 4px;
		font-size: 14px;
		cursor: pointer;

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

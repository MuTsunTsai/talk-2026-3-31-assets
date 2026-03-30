<template>
	<div class="task-form">
		<div class="task-form__overlay" @click="onCancel"></div>
		<div class="task-form__modal">
			<!-- 表單標題 -->
			<div class="task-form__header">
				<h3 class="task-form__title">
					{{ isEditMode ? "編輯任務" : "建立新任務" }}
				</h3>
				<button class="task-form__close" @click="onCancel">
					<i class="icon-close"></i>
				</button>
			</div>

			<!-- 表單內容 -->
			<form class="task-form__body" @submit.prevent="onSubmit">
				<!-- 任務標題 -->
				<div class="task-form__field">
					<label class="task-form__label" for="title">
						任務標題 <span class="required">*</span>
					</label>
					<input
						ref="titleInput"
						id="title"
						v-model="form.title"
						type="text"
						class="task-form__input"
						:class="{ 'task-form__input--error': errors.title }"
						placeholder="輸入任務標題"
					/>
					<span v-if="errors.title" class="task-form__error">
						{{ errors.title }}
					</span>
				</div>

				<!-- 任務描述 -->
				<div class="task-form__field">
					<label class="task-form__label" for="description">
						描述
					</label>
					<textarea
						id="description"
						v-model="form.description"
						class="task-form__textarea"
						rows="4"
						placeholder="輸入任務描述..."
					></textarea>
				</div>

				<!-- 狀態 -->
				<div class="task-form__field">
					<label class="task-form__label" for="status">狀態</label>
					<select id="status" v-model="form.status" class="task-form__select">
						<option value="todo">待辦</option>
						<option value="in-progress">進行中</option>
						<option value="in-review">審查中</option>
						<option value="done">已完成</option>
					</select>
				</div>

				<!-- 優先度 -->
				<div class="task-form__field">
					<label class="task-form__label" for="priority">優先度</label>
					<select id="priority" v-model="form.priority" class="task-form__select">
						<option value="low">低</option>
						<option value="medium">中</option>
						<option value="high">高</option>
						<option value="urgent">緊急</option>
					</select>
				</div>

				<!-- 指派人 -->
				<div class="task-form__field">
					<label class="task-form__label" for="assignee">指派人</label>
					<select id="assignee" v-model="form.assigneeId" class="task-form__select">
						<option value="">未指派</option>
						<option
							v-for="member in projectMembers"
							:key="member.id"
							:value="member.id"
						>
							{{ member.name }}
						</option>
					</select>
				</div>

				<!-- 到期日 -->
				<div class="task-form__field">
					<label class="task-form__label" for="dueDate">到期日</label>
					<input
						id="dueDate"
						v-model="form.dueDate"
						type="date"
						class="task-form__input"
					/>
				</div>

				<!-- 按鈕列 -->
				<div class="task-form__actions">
					<button type="button" class="btn btn--secondary" @click="onCancel">
						取消
					</button>
					<button type="submit" class="btn btn--primary" :disabled="isSubmitting">
						{{ isEditMode ? "更新" : "建立" }}
					</button>
				</div>
			</form>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Mixins } from "vue-property-decorator";
	import { Task, User } from "@/types/models";
	import { TaskStatus, TaskPriority } from "@/types/enums";
	import FormValidationMixin from "@/mixins/FormValidationMixin";
	import ModalMixin from "@/mixins/ModalMixin";

	// 表單資料介面
	interface TaskFormData {
		title: string;
		description: string;
		status: TaskStatus;
		priority: TaskPriority;
		assigneeId: string;
		dueDate: string;
	}

	@Component
	export default class TaskForm extends Mixins(FormValidationMixin, ModalMixin) {
		// 任務資料（null 表示建立模式）
		@Prop({ type: Object, default: null })
		readonly task!: Task | null;

		// 專案 ID
		@Prop({ type: String, required: true })
		readonly projectId!: string;

		// 表單資料
		form: TaskFormData = {
			title: "",
			description: "",
			status: TaskStatus.Todo,
			priority: TaskPriority.Medium,
			assigneeId: "",
			dueDate: "",
		};

		// 欄位驗證錯誤訊息
		errors: Record<string, string> = {};

		// 是否正在提交
		isSubmitting: boolean = false;

		// 是否為編輯模式
		get isEditMode(): boolean {
			return this.task !== null;
		}

		// 專案成員列表
		get projectMembers(): User[] {
			return this.$store.getters["projects/currentMembers"] || [];
		}

		// 元件建立時初始化表單
		created(): void {
			if (this.task) {
				this.form = {
					title: this.task.title,
					description: this.task.description || "",
					status: this.task.status,
					priority: this.task.priority,
					assigneeId: this.task.assignee ? this.task.assignee.id : "",
					dueDate: this.task.dueDate || "",
				};
			}
		}

		// 元件掛載後聚焦標題欄位
		mounted(): void {
			this.$nextTick(() => {
				const titleInput = this.$refs.titleInput as HTMLInputElement;
				if (titleInput) {
					titleInput.focus();
				}
			});
		}

		// 驗證表單
		validate(): boolean {
			this.errors = {};

			if (!this.form.title.trim()) {
				this.errors.title = "請輸入任務標題";
			} else if (this.form.title.trim().length < 2) {
				this.errors.title = "標題至少需要 2 個字元";
			}

			return Object.keys(this.errors).length === 0;
		}

		// 提交表單
		@Emit("submit")
		onSubmit(): TaskFormData | void {
			if (!this.validate()) {
				return;
			}
			this.isSubmitting = true;
			return { ...this.form };
		}

		// 取消
		@Emit("cancel")
		onCancel(): void {
			return;
		}
	}
</script>

<style lang="scss" scoped>
	.task-form {
		position: fixed;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 100;

		&__overlay {
			position: absolute;
			inset: 0;
			background-color: rgba(0, 0, 0, 0.5);
		}

		&__modal {
			position: relative;
			width: 560px;
			max-height: 90vh;
			background-color: var(--color-surface);
			border-radius: 8px;
			box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2);
			overflow-y: auto;
		}

		&__header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 20px 24px;
			border-bottom: 1px solid #ebecf0;
		}

		&__title {
			font-size: 18px;
			font-weight: 600;
			color: #172b4d;
			margin: 0;
		}

		&__close {
			border: none;
			background: none;
			font-size: 18px;
			cursor: pointer;
			color: #6b778c;
		}

		&__body {
			padding: 24px;
		}

		&__field {
			margin-bottom: 16px;
		}

		&__label {
			display: block;
			font-size: 13px;
			font-weight: 600;
			color: #172b4d;
			margin-bottom: 4px;

			.required {
				color: #de350b;
			}
		}

		&__input,
		&__select,
		&__textarea {
			width: 100%;
			padding: 8px 12px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			font-size: 14px;
			transition: border-color 0.2s ease;

			&:focus {
				border-color: #0065ff;
				outline: none;
				box-shadow: 0 0 0 2px rgba(0, 101, 255, 0.2);
			}
		}

		&__input--error {
			border-color: #de350b;
		}

		&__error {
			display: block;
			margin-top: 4px;
			font-size: 12px;
			color: #de350b;
		}

		&__textarea {
			resize: vertical;
		}

		&__actions {
			display: flex;
			justify-content: flex-end;
			gap: 8px;
			margin-top: 24px;
			padding-top: 16px;
			border-top: 1px solid #ebecf0;
		}
	}

	.btn {
		padding: 8px 20px;
		border: none;
		border-radius: 4px;
		font-size: 14px;
		font-weight: 500;
		cursor: pointer;

		&--primary {
			background-color: #0052cc;
			color: #fff;

			&:disabled {
				opacity: 0.6;
				cursor: not-allowed;
			}
		}

		&--secondary {
			background-color: #dfe1e6;
			color: #172b4d;
		}
	}
</style>

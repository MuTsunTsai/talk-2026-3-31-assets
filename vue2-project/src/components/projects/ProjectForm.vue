<template>
	<div class="project-form">
		<h2 class="project-form__title">
			{{ isEditMode ? "編輯專案" : "建立新專案" }}
		</h2>

		<form class="project-form__body" @submit.prevent="handleSubmit">
			<!-- 專案名稱 -->
			<div :class="['form-group', { 'form-group--error': errors.name }]">
				<label class="form-group__label">
					專案名稱 <span class="required">*</span>
				</label>
				<input
					v-model="form.name"
					type="text"
					class="form-group__input"
					placeholder="請輸入專案名稱"
					@blur="validateField('name')"
				/>
				<span v-if="errors.name" class="form-group__error">{{ errors.name }}</span>
			</div>

			<!-- 專案描述 -->
			<div :class="['form-group', { 'form-group--error': errors.description }]">
				<label class="form-group__label">
					專案描述 <span class="required">*</span>
				</label>
				<textarea
					v-model="form.description"
					class="form-group__textarea"
					placeholder="請輸入專案描述"
					rows="4"
					@blur="validateField('description')"
				></textarea>
				<span v-if="errors.description" class="form-group__error">{{ errors.description }}</span>
			</div>

			<!-- 專案狀態 -->
			<div class="form-group">
				<label class="form-group__label">專案狀態</label>
				<select v-model="form.status" class="form-group__select">
					<option value="Active">進行中</option>
					<option value="OnHold">暫停中</option>
					<option value="Archived">已封存</option>
				</select>
			</div>

			<!-- 操作按鈕 -->
			<div class="project-form__actions">
				<button type="button" class="btn btn--secondary" @click="handleCancel">
					取消
				</button>
				<button type="submit" class="btn btn--primary" :disabled="!canSubmit">
					{{ isEditMode ? "儲存變更" : "建立專案" }}
				</button>
			</div>
		</form>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Mixins } from "vue-property-decorator";
	import FormValidationMixin from "@/mixins/FormValidationMixin";
	import ModalMixin from "@/mixins/ModalMixin";
	import { Project } from "@/types/models";
	import { ProjectStatus } from "@/types/enums";

	// 表單資料介面
	interface ProjectFormData {
		name: string;
		description: string;
		status: ProjectStatus;
	}

	// 專案表單元件，用於建立或編輯專案
	@Component
	export default class ProjectForm extends Mixins(FormValidationMixin, ModalMixin) {
		// 傳入的專案資料，null 代表建立模式
		@Prop({ type: Object, default: null })
		readonly project!: Project | null;

		// 表單資料
		form: ProjectFormData = {
			name: "",
			description: "",
			status: ProjectStatus.Active,
		};

		// 欄位驗證錯誤訊息
		errors: Record<string, string> = {
			name: "",
			description: "",
		};

		// 是否為編輯模式
		get isEditMode(): boolean {
			return this.project !== null;
		}

		// 表單是否通過驗證
		get canSubmit(): boolean {
			return this.form.name.trim() !== "" && this.form.description.trim() !== "";
		}

		// 驗證單一欄位
		validateField(field: string): void {
			switch (field) {
				case "name":
					this.errors.name = this.form.name.trim() === "" ? "專案名稱為必填欄位" : "";
					break;
				case "description":
					this.errors.description = this.form.description.trim() === "" ? "專案描述為必填欄位" : "";
					break;
			}
		}

		// 驗證所有欄位
		validateAll(): boolean {
			this.validateField("name");
			this.validateField("description");
			return this.canSubmit;
		}

		// 提交表單
		@Emit("submit")
		handleSubmit(): ProjectFormData | void {
			if (!this.validateAll()) return;
			return { ...this.form };
		}

		// 取消操作
		@Emit("cancel")
		handleCancel(): void {
			this.close();
		}

		// 元件建立時初始化表單
		created(): void {
			if (this.project) {
				this.form = {
					name: this.project.name,
					description: this.project.description,
					status: this.project.status,
				};
			}
		}
	}
</script>

<style lang="scss" scoped>
	.project-form {
		max-width: 520px;
		margin: 0 auto;
		padding: 24px;
		background: var(--color-surface);
		border-radius: 12px;

		&__title {
			font-size: 20px;
			font-weight: 600;
			color: #303133;
			margin: 0 0 24px;
		}

		&__actions {
			display: flex;
			justify-content: flex-end;
			gap: 12px;
			margin-top: 24px;
		}
	}

	.form-group {
		margin-bottom: 16px;

		&__label {
			display: block;
			font-size: 14px;
			font-weight: 500;
			color: #606266;
			margin-bottom: 6px;

			.required {
				color: #f56c6c;
			}
		}

		&__input,
		&__textarea,
		&__select {
			width: 100%;
			padding: 10px 12px;
			border: 1px solid #dcdfe6;
			border-radius: 6px;
			font-size: 14px;
			color: #303133;
			box-sizing: border-box;
			transition: border-color 0.2s;

			&:focus {
				outline: none;
				border-color: #409eff;
			}
		}

		&__textarea {
			resize: vertical;
		}

		&__error {
			display: block;
			font-size: 12px;
			color: #f56c6c;
			margin-top: 4px;
		}

		&--error {
			.form-group__input,
			.form-group__textarea {
				border-color: #f56c6c;
			}
		}
	}

	.btn {
		padding: 10px 20px;
		border: none;
		border-radius: 6px;
		font-size: 14px;
		cursor: pointer;
		transition: all 0.2s;

		&--primary {
			background: #409eff;
			color: #fff;

			&:hover { background: #66b1ff; }
			&:disabled { background: #a0cfff; cursor: not-allowed; }
		}

		&--secondary {
			background: #f5f7fa;
			color: #606266;
			border: 1px solid #dcdfe6;

			&:hover { background: #ebeef5; }
		}
	}
</style>

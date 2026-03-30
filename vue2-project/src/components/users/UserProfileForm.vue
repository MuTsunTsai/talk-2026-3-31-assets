<template>
	<form class="user-profile-form" @submit.prevent="handleSubmit">
		<h3 class="user-profile-form__title">編輯個人資料</h3>

		<!-- 姓名欄位 -->
		<BaseInput
			v-model="form.name"
			label="姓名"
			placeholder="請輸入姓名"
			:error="getError('name')"
			@input="validateRequired('name', form.name)"
		/>

		<!-- 電子郵件欄位 -->
		<BaseInput
			v-model="form.email"
			label="電子郵件"
			type="email"
			placeholder="請輸入電子郵件"
			:error="getError('email')"
			@input="validateEmailField"
		/>

		<!-- 頭像網址欄位 -->
		<BaseInput
			v-model="form.avatar"
			label="頭像網址"
			placeholder="請輸入頭像圖片的 URL"
			:error="getError('avatar')"
		/>

		<!-- 頭像預覽 -->
		<div v-if="form.avatar" class="user-profile-form__preview">
			<span class="user-profile-form__preview-label">頭像預覽</span>
			<img
				:src="form.avatar"
				alt="頭像預覽"
				class="user-profile-form__preview-image"
				@error="handlePreviewError"
			/>
		</div>

		<!-- 操作按鈕 -->
		<div class="user-profile-form__actions">
			<button
				type="button"
				class="user-profile-form__btn user-profile-form__btn--cancel"
				@click="handleCancel"
			>
				取消
			</button>
			<button
				type="submit"
				class="user-profile-form__btn user-profile-form__btn--submit"
				:disabled="isSubmitting || !isFormValid()"
			>
				{{ isSubmitting ? "儲存中..." : "儲存變更" }}
			</button>
		</div>
	</form>
</template>

<script lang="ts">
	import { Component, Prop, Mixins } from "vue-property-decorator";
	import { User } from "@/types/models";
	import FormValidationMixin from "@/mixins/FormValidationMixin";
	import BaseInput from "@/components/common/BaseInput.vue";

	/**
	 * 使用者個人資料編輯表單
	 * 混入 FormValidationMixin 以取得驗證功能
	 * 支援修改姓名、信箱與頭像網址
	 */
	@Component({
		components: {
			BaseInput,
		},
	})
	export default class UserProfileForm extends Mixins(FormValidationMixin) {
		// 要編輯的使用者資料
		@Prop({ type: Object, required: true })
		readonly user!: User;

		// 表單資料
		form: { name: string; email: string; avatar: string } = {
			name: "",
			email: "",
			avatar: "",
		};

		// 頭像預覽載入失敗標記
		previewError: boolean = false;

		/**
		 * 元件建立時初始化表單資料
		 */
		created(): void {
			this.form.name = this.user.name;
			this.form.email = this.user.email;
			this.form.avatar = this.user.avatar;
		}

		/**
		 * 驗證電子郵件欄位
		 */
		validateEmailField(): void {
			if (this.validateRequired("email", this.form.email)) {
				this.validateEmail("email", this.form.email);
			}
		}

		/**
		 * 驗證整個表單
		 */
		validateForm(): boolean {
			this.clearErrors();
			const nameValid = this.validateRequired("name", this.form.name);
			const emailRequired = this.validateRequired("email", this.form.email);
			const emailValid = emailRequired ? this.validateEmail("email", this.form.email) : false;
			return nameValid && emailValid;
		}

		/**
		 * 處理表單提交
		 */
		async handleSubmit(): Promise<void> {
			if (!this.validateForm()) return;

			this.isSubmitting = true;
			try {
				await this.$store.dispatch("users/updateUserProfile", {
					id: this.user.id,
					data: {
						name: this.form.name,
						email: this.form.email,
						avatar: this.form.avatar,
					},
				});
				this.$emit("saved");
			} catch (error) {
				this.setError("form", "儲存失敗，請稍後再試");
			} finally {
				this.isSubmitting = false;
			}
		}

		/**
		 * 處理取消編輯
		 */
		handleCancel(): void {
			this.$emit("cancel");
		}

		/**
		 * 頭像預覽載入失敗
		 */
		handlePreviewError(): void {
			this.previewError = true;
		}
	}
</script>

<style lang="scss" scoped>
	.user-profile-form {
		display: flex;
		flex-direction: column;
		gap: 16px;
		padding: 24px;
		background: var(--color-surface);
		border: 1px solid #ebeef5;
		border-radius: 12px;
		max-width: 480px;

		// 標題
		&__title {
			font-size: 18px;
			font-weight: 600;
			color: #1e293b;
			margin: 0 0 8px;
		}

		// 頭像預覽區塊
		&__preview {
			display: flex;
			flex-direction: column;
			gap: 6px;
		}

		&__preview-label {
			font-size: 14px;
			font-weight: 500;
			color: #334155;
		}

		&__preview-image {
			width: 64px;
			height: 64px;
			border-radius: 50%;
			object-fit: cover;
			border: 2px solid #e2e8f0;
		}

		// 操作按鈕區塊
		&__actions {
			display: flex;
			justify-content: flex-end;
			gap: 12px;
			margin-top: 8px;
		}

		// 按鈕基礎樣式
		&__btn {
			padding: 8px 20px;
			font-size: 14px;
			font-weight: 500;
			border-radius: 6px;
			cursor: pointer;
			transition: all 0.2s ease;
			border: 1px solid transparent;
			font-family: inherit;

			// 取消按鈕
			&--cancel {
				background: #f1f5f9;
				color: #475569;
				border-color: #e2e8f0;

				&:hover {
					background: #e2e8f0;
				}
			}

			// 送出按鈕
			&--submit {
				background: #3b82f6;
				color: #fff;
				border-color: #3b82f6;

				&:hover:not(:disabled) {
					background: #2563eb;
				}

				&:disabled {
					opacity: 0.55;
					cursor: not-allowed;
				}
			}
		}
	}
</style>

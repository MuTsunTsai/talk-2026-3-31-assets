<template>
	<div class="forgot-password-form">
		<!-- 成功送出後的畫面 -->
		<template v-if="submitted">
			<div class="forgot-password-form__success">
				<div class="forgot-password-form__success-icon">&#10003;</div>
				<h2 class="forgot-password-form__title">信件已寄出</h2>
				<p class="forgot-password-form__success-message">
					我們已將密碼重設連結寄送至
					<strong>{{ email }}</strong>，
					請前往信箱查收並依照指示重設密碼。
				</p>
				<p class="forgot-password-form__success-hint">
					若未收到信件，請檢查垃圾郵件匣或
					<a href="#" @click.prevent="resetForm">重新發送</a>。
				</p>
				<BaseButton
					variant="outline"
					block
					@click="$router.push('/login')"
				>
					返回登入頁面
				</BaseButton>
			</div>
		</template>

		<!-- 填寫表單的畫面 -->
		<template v-else>
			<h2 class="forgot-password-form__title">忘記密碼</h2>
			<p class="forgot-password-form__subtitle">
				請輸入您註冊時使用的電子郵件，我們將寄送密碼重設連結給您。
			</p>

			<form @submit.prevent="handleSubmit" class="forgot-password-form__form">
				<!-- 電子郵件輸入 -->
				<div class="forgot-password-form__field">
					<label class="forgot-password-form__label" for="forgot-email">電子郵件</label>
					<BaseInput
						id="forgot-email"
						v-model="email"
						type="email"
						placeholder="請輸入您的電子郵件"
						:error="getError('email')"
						@blur="validateEmailField"
					/>
					<span v-if="hasError('email')" class="forgot-password-form__field-error">
						{{ getError("email") }}
					</span>
				</div>

				<!-- 送出按鈕 -->
				<BaseButton
					type="submit"
					:disabled="isSubmitting"
					:loading="isSubmitting"
					variant="primary"
					block
				>
					{{ isSubmitting ? "寄送中..." : "寄送重設連結" }}
				</BaseButton>
			</form>

			<!-- 返回登入 -->
			<p class="forgot-password-form__back-link">
				<router-link to="/login">&#8592; 返回登入頁面</router-link>
			</p>
		</template>
	</div>
</template>

<script lang="ts">
	import { Component, Mixins } from "vue-property-decorator";
	import FormValidationMixin from "@/mixins/FormValidationMixin";

	@Component({
		name: "ForgotPasswordForm",
	})
	export default class ForgotPasswordForm extends Mixins(FormValidationMixin) {
		// 表單資料
		email: string = "";
		// 是否已成功送出
		submitted: boolean = false;

		/**
		 * 驗證電子郵件欄位
		 */
		validateEmailField(): void {
			this.validateRequired("email", this.email) &&
				this.validateEmail("email", this.email);
		}

		/**
		 * 驗證整個表單
		 * @returns 表單是否有效
		 */
		validateForm(): boolean {
			this.clearErrors();
			this.validateEmailField();
			return this.isFormValid();
		}

		/**
		 * 重設表單狀態，讓使用者可以重新填寫
		 */
		resetForm(): void {
			this.submitted = false;
			this.email = "";
			this.clearErrors();
		}

		/**
		 * 處理表單送出 — 驗證後模擬寄送重設信件
		 */
		async handleSubmit(): Promise<void> {
			if (!this.validateForm()) return;

			this.isSubmitting = true;
			try {
				// 模擬 API 呼叫延遲
				await new Promise(resolve => setTimeout(resolve, 1000));
				this.submitted = true;
			} catch {
				this.setError("email", "寄送失敗，請稍後再試");
			} finally {
				this.isSubmitting = false;
			}
		}
	}
</script>

<style lang="scss" scoped>
	.forgot-password-form {
		max-width: 420px;
		margin: 0 auto;
		padding: 40px 32px;
		background: var(--color-surface);
		border-radius: 12px;
		box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);

		&__title {
			font-size: 24px;
			font-weight: 700;
			color: #1a1a2e;
			margin: 0 0 8px;
			text-align: center;
		}

		&__subtitle {
			font-size: 14px;
			color: #6b7280;
			margin: 0 0 24px;
			text-align: center;
			line-height: 1.6;
		}

		&__form {
			display: flex;
			flex-direction: column;
			gap: 20px;
		}

		&__field {
			display: flex;
			flex-direction: column;
			gap: 6px;
		}

		&__label {
			font-size: 14px;
			font-weight: 600;
			color: #374151;
		}

		&__field-error {
			font-size: 12px;
			color: #dc2626;
		}

		&__back-link {
			text-align: center;
			margin-top: 24px;
			font-size: 14px;

			a {
				color: #4f46e5;
				text-decoration: none;

				&:hover {
					text-decoration: underline;
				}
			}
		}

		&__success {
			text-align: center;
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 16px;
		}

		&__success-icon {
			width: 64px;
			height: 64px;
			border-radius: 50%;
			background: #ecfdf5;
			color: #059669;
			font-size: 28px;
			display: flex;
			align-items: center;
			justify-content: center;
			margin-bottom: 8px;
		}

		&__success-message {
			font-size: 14px;
			color: #4b5563;
			line-height: 1.6;

			strong {
				color: #1a1a2e;
			}
		}

		&__success-hint {
			font-size: 13px;
			color: #9ca3af;

			a {
				color: #4f46e5;
				text-decoration: none;
				cursor: pointer;

				&:hover {
					text-decoration: underline;
				}
			}
		}
	}
</style>

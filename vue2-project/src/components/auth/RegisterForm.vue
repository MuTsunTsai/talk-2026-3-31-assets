<template>
	<div class="register-form">
		<h2 class="register-form__title">建立帳號</h2>
		<p class="register-form__subtitle">加入 TeamFlow，開始高效協作</p>

		<!-- 註冊錯誤訊息 -->
		<div v-if="registerError" class="register-form__error-banner">
			<span class="register-form__error-icon">⚠</span>
			{{ registerError }}
		</div>

		<form @submit.prevent="handleSubmit" class="register-form__form">
			<!-- 姓名 -->
			<div class="register-form__field">
				<label class="register-form__label" for="name">姓名</label>
				<BaseInput
					id="name"
					v-model="name"
					type="text"
					placeholder="請輸入您的姓名"
					:error="getError('name')"
					@blur="validateNameField"
				/>
				<span v-if="hasError('name')" class="register-form__field-error">
					{{ getError("name") }}
				</span>
			</div>

			<!-- 電子郵件 -->
			<div class="register-form__field">
				<label class="register-form__label" for="email">電子郵件</label>
				<BaseInput
					id="email"
					v-model="email"
					type="email"
					placeholder="請輸入電子郵件"
					:error="getError('email')"
					@blur="validateEmailField"
				/>
				<span v-if="hasError('email')" class="register-form__field-error">
					{{ getError("email") }}
				</span>
			</div>

			<!-- 密碼 -->
			<div class="register-form__field">
				<label class="register-form__label" for="password">密碼</label>
				<BaseInput
					id="password"
					v-model="password"
					type="password"
					placeholder="請輸入密碼（至少 8 個字元）"
					:error="getError('password')"
					@blur="validatePasswordField"
				/>
				<span v-if="hasError('password')" class="register-form__field-error">
					{{ getError("password") }}
				</span>
			</div>

			<!-- 確認密碼 -->
			<div class="register-form__field">
				<label class="register-form__label" for="confirmPassword">確認密碼</label>
				<BaseInput
					id="confirmPassword"
					v-model="confirmPassword"
					type="password"
					placeholder="請再次輸入密碼"
					:error="getError('confirmPassword')"
					@blur="validateConfirmPasswordField"
				/>
				<span v-if="hasError('confirmPassword')" class="register-form__field-error">
					{{ getError("confirmPassword") }}
				</span>
			</div>

			<!-- 服務條款 -->
			<div class="register-form__terms">
				<label class="register-form__terms-label">
					<input type="checkbox" v-model="agreeTerms" />
					<span>我同意 <a href="#" @click.prevent>服務條款</a> 與 <a href="#" @click.prevent>隱私政策</a></span>
				</label>
			</div>

			<!-- 送出按鈕 -->
			<BaseButton
				type="submit"
				:disabled="isSubmitting || !agreeTerms"
				:loading="isSubmitting"
				variant="primary"
				block
			>
				{{ isSubmitting ? "註冊中..." : "建立帳號" }}
			</BaseButton>
		</form>

		<!-- 登入連結 -->
		<p class="register-form__login-link">
			已經有帳號了？
			<router-link to="/login">前往登入</router-link>
		</p>
	</div>
</template>

<script lang="ts">
	import { Component, Mixins } from "vue-property-decorator";
	import FormValidationMixin from "@/mixins/FormValidationMixin";

	@Component({
		name: "RegisterForm",
	})
	export default class RegisterForm extends Mixins(FormValidationMixin) {
		// 表單資料
		name: string = "";
		email: string = "";
		password: string = "";
		confirmPassword: string = "";
		agreeTerms: boolean = false;

		/**
		 * 從 Vuex 取得註冊錯誤訊息
		 */
		get registerError(): string {
			return this.$store.state.auth.loginError;
		}

		/**
		 * 驗證姓名欄位
		 */
		validateNameField(): void {
			this.validateRequired("name", this.name);
		}

		/**
		 * 驗證電子郵件欄位
		 */
		validateEmailField(): void {
			this.validateRequired("email", this.email) &&
				this.validateEmail("email", this.email);
		}

		/**
		 * 驗證密碼欄位
		 */
		validatePasswordField(): void {
			this.validateRequired("password", this.password) &&
				this.validateMinLength("password", this.password, 8);
		}

		/**
		 * 驗證確認密碼欄位 — 檢查兩次密碼是否一致
		 */
		validateConfirmPasswordField(): void {
			if (!this.confirmPassword) {
				this.setError("confirmPassword", "此欄位為必填");
				return;
			}
			if (this.password !== this.confirmPassword) {
				this.setError("confirmPassword", "兩次密碼輸入不一致");
				return;
			}
			this.clearError("confirmPassword");
		}

		/**
		 * 驗證整個表單
		 * @returns 表單是否有效
		 */
		validateForm(): boolean {
			this.clearErrors();
			this.validateNameField();
			this.validateEmailField();
			this.validatePasswordField();
			this.validateConfirmPasswordField();
			return this.isFormValid();
		}

		/**
		 * 處理表單送出 — 驗證後派發 auth/register action
		 */
		async handleSubmit(): Promise<void> {
			if (!this.validateForm()) return;

			this.isSubmitting = true;
			try {
				await this.$store.dispatch("auth/register", {
					name: this.name,
					email: this.email,
					password: this.password,
				});
				this.$router.push("/dashboard");
			} catch {
				// 錯誤訊息由 Vuex 處理
			} finally {
				this.isSubmitting = false;
			}
		}
	}
</script>

<style lang="scss" scoped>
	.register-form {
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
		}

		&__error-banner {
			background: #fef2f2;
			border: 1px solid #fecaca;
			border-radius: 8px;
			padding: 12px 16px;
			margin-bottom: 20px;
			color: #dc2626;
			font-size: 14px;
			display: flex;
			align-items: center;
			gap: 8px;
		}

		&__error-icon {
			font-size: 16px;
		}

		&__form {
			display: flex;
			flex-direction: column;
			gap: 18px;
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

		&__terms {
			margin-top: 4px;
		}

		&__terms-label {
			display: flex;
			align-items: flex-start;
			gap: 8px;
			font-size: 13px;
			color: #4b5563;
			cursor: pointer;

			input[type="checkbox"] {
				margin-top: 2px;
				accent-color: #4f46e5;
			}

			a {
				color: #4f46e5;
				text-decoration: none;

				&:hover {
					text-decoration: underline;
				}
			}
		}

		&__login-link {
			text-align: center;
			margin-top: 24px;
			font-size: 14px;
			color: #6b7280;

			a {
				color: #4f46e5;
				text-decoration: none;
				font-weight: 600;

				&:hover {
					text-decoration: underline;
				}
			}
		}
	}
</style>

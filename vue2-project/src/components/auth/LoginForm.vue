<template>
	<div class="login-form">
		<h2 class="login-form__title">登入 TeamFlow</h2>
		<p class="login-form__subtitle">歡迎回來，請輸入您的帳號資訊</p>

		<!-- 登入錯誤訊息 -->
		<div v-if="loginError" class="login-form__error-banner">
			<span class="login-form__error-icon">⚠</span>
			{{ loginError }}
		</div>

		<form @submit.prevent="handleSubmit" class="login-form__form">
			<!-- 電子郵件輸入 -->
			<div class="login-form__field">
				<label class="login-form__label" for="email">電子郵件</label>
				<BaseInput
					ref="emailInput"
					id="email"
					v-model="email"
					type="email"
					placeholder="請輸入電子郵件"
					:error="getError('email')"
					@blur="validateEmailField"
				/>
				<span v-if="hasError('email')" class="login-form__field-error">
					{{ getError("email") }}
				</span>
			</div>

			<!-- 密碼輸入 -->
			<div class="login-form__field">
				<label class="login-form__label" for="password">密碼</label>
				<BaseInput
					id="password"
					v-model="password"
					type="password"
					placeholder="請輸入密碼"
					:error="getError('password')"
					@blur="validatePasswordField"
				/>
				<span v-if="hasError('password')" class="login-form__field-error">
					{{ getError("password") }}
				</span>
			</div>

			<!-- 記住我 & 忘記密碼 -->
			<div class="login-form__options">
				<label class="login-form__remember">
					<input type="checkbox" v-model="rememberMe" />
					<span>記住我</span>
				</label>
				<router-link to="/forgot-password" class="login-form__forgot-link">
					忘記密碼？
				</router-link>
			</div>

			<!-- 送出按鈕 -->
			<BaseButton
				type="submit"
				:disabled="isSubmitting"
				:loading="isSubmitting"
				variant="primary"
				block
			>
				{{ isSubmitting ? "登入中..." : "登入" }}
			</BaseButton>
		</form>

		<!-- 註冊連結 -->
		<p class="login-form__register-link">
			還沒有帳號？
			<router-link to="/register">立即註冊</router-link>
		</p>
	</div>
</template>

<script lang="ts">
	import { Component, Mixins } from "vue-property-decorator";
	import FormValidationMixin from "@/mixins/FormValidationMixin";

	@Component({
		name: "LoginForm",
	})
	export default class LoginForm extends Mixins(FormValidationMixin) {
		// 表單資料
		email: string = "";
		password: string = "";
		rememberMe: boolean = false;

		/**
		 * 元件掛載後自動聚焦到電子郵件輸入框
		 */
		mounted(): void {
			const emailInput = this.$refs.emailInput as any;
			if (emailInput && emailInput.$el) {
				const input = emailInput.$el.querySelector("input") || emailInput.$el;
				input.focus();
			}
		}

		/**
		 * 從 Vuex 取得登入錯誤訊息
		 */
		get loginError(): string {
			return this.$store.state.auth.loginError;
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
				this.validateMinLength("password", this.password, 6);
		}

		/**
		 * 驗證整個表單
		 * @returns 表單是否有效
		 */
		validateForm(): boolean {
			this.clearErrors();
			this.validateEmailField();
			this.validatePasswordField();
			return this.isFormValid();
		}

		/**
		 * 處理表單送出 — 驗證後派發 auth/login action
		 */
		async handleSubmit(): Promise<void> {
			if (!this.validateForm()) return;

			this.isSubmitting = true;
			try {
				await this.$store.dispatch("auth/login", {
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
	.login-form {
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

		&__options {
			display: flex;
			justify-content: space-between;
			align-items: center;
		}

		&__remember {
			display: flex;
			align-items: center;
			gap: 6px;
			font-size: 14px;
			color: #4b5563;
			cursor: pointer;

			input[type="checkbox"] {
				accent-color: #4f46e5;
			}
		}

		&__forgot-link {
			font-size: 14px;
			color: #4f46e5;
			text-decoration: none;

			&:hover {
				text-decoration: underline;
			}
		}

		&__register-link {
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

<template>
	<div class="auth-page">
		<div class="auth-card">
			<div class="auth-header">
				<h1 class="auth-title">TeamFlow</h1>
				<p class="auth-subtitle">重設密碼</p>
				<p class="auth-description">
					請輸入您的電子郵件，我們將寄送密碼重設連結給您。
				</p>
			</div>

			<forgot-password-form
				@submit="handleSubmit"
				@error="handleError"
			/>

			<div v-if="emailSent" class="success-message">
				<base-badge type="success">已寄出</base-badge>
				<p>重設密碼的連結已寄送至您的電子郵件信箱。</p>
			</div>

			<div class="auth-footer">
				<router-link to="/login" class="auth-link">
					<span class="back-icon">&larr;</span>
					返回登入頁面
				</router-link>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 忘記密碼頁面元件
	@Component({
		components: {
			ForgotPasswordForm: () => import("@/components/auth/ForgotPasswordForm.vue"),
		},
	})
	export default class ForgotPassword extends Vue {
		// 是否已寄出重設郵件
		emailSent = false;

		// 處理表單提交
		async handleSubmit(email: string): Promise<void> {
			try {
				// 模擬發送重設密碼信件（此專案無實際後端）
				await new Promise(resolve => setTimeout(resolve, 500));
				this.emailSent = true;
			} catch (error) {
				// 錯誤由表單元件處理
			}
		}

		// 處理錯誤訊息
		handleError(message: string): void {
			this.$store.dispatch("ui/showToast", { message: message, type: "error" });
		}
	}
</script>

<style lang="scss" scoped>
	.auth-page {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 100vh;
		background-color: #f5f7fa;
	}

	.auth-card {
		width: 100%;
		max-width: 420px;
		padding: 2.5rem;
		background: var(--color-surface);
		border-radius: 12px;
		box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
	}

	.auth-header {
		text-align: center;
		margin-bottom: 2rem;
	}

	.auth-title {
		font-size: 2rem;
		font-weight: 700;
		color: #667eea;
		margin-bottom: 0.5rem;
	}

	.auth-subtitle {
		color: #374151;
		font-size: 1.25rem;
		font-weight: 600;
		margin-bottom: 0.5rem;
	}

	.auth-description {
		color: #6b7280;
		font-size: 0.9rem;
		line-height: 1.5;
	}

	.success-message {
		margin-top: 1.5rem;
		padding: 1rem;
		background-color: #ecfdf5;
		border-radius: 8px;
		text-align: center;

		p {
			margin-top: 0.5rem;
			color: #065f46;
			font-size: 0.9rem;
		}
	}

	.auth-footer {
		margin-top: 1.5rem;
		text-align: center;
	}

	.auth-link {
		color: #667eea;
		text-decoration: none;
		font-weight: 500;
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;

		&:hover {
			text-decoration: underline;
		}
	}

	.back-icon {
		font-size: 1.1rem;
	}
</style>

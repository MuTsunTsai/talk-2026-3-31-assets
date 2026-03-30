<template>
	<div class="auth-page">
		<div class="auth-card">
			<div class="auth-header">
				<h1 class="auth-title">TeamFlow</h1>
				<p class="auth-subtitle">登入您的帳號</p>
			</div>

			<login-form @submit="handleLogin" @error="handleError" />

			<div class="auth-footer">
				<router-link to="/forgot-password" class="auth-link">
					忘記密碼？
				</router-link>
				<p class="auth-switch">
					還沒有帳號？
					<router-link to="/register" class="auth-link">
						立即註冊
					</router-link>
				</p>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 登入頁面元件
	@Component({
		components: {
			LoginForm: () => import("@/components/auth/LoginForm.vue"),
		},
	})
	export default class Login extends Vue {
		// 處理登入提交
		async handleLogin(credentials: { email: string; password: string }): Promise<void> {
			try {
				await this.$store.dispatch("auth/login", credentials);
				const redirect = this.$route.query.redirect as string;
				this.$router.push(redirect || "/dashboard");
			} catch (error) {
				// 錯誤由 LoginForm 元件處理
			}
		}

		// 處理登入錯誤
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
		color: #6b7280;
		font-size: 1rem;
	}

	.auth-footer {
		margin-top: 1.5rem;
		text-align: center;
	}

	.auth-link {
		color: #667eea;
		text-decoration: none;
		font-weight: 500;

		&:hover {
			text-decoration: underline;
		}
	}

	.auth-switch {
		margin-top: 1rem;
		color: #6b7280;
	}
</style>

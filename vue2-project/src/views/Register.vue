<template>
	<div class="auth-page">
		<div class="auth-card">
			<div class="auth-header">
				<h1 class="auth-title">TeamFlow</h1>
				<p class="auth-subtitle">建立新帳號</p>
			</div>

			<register-form @submit="handleRegister" @error="handleError" />

			<div class="auth-footer">
				<p class="auth-switch">
					已經有帳號了？
					<router-link to="/login" class="auth-link">
						返回登入
					</router-link>
				</p>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 註冊頁面元件
	interface RegisterPayload {
		name: string;
		email: string;
		password: string;
		passwordConfirm: string;
	}

	@Component({
		components: {
			RegisterForm: () => import("@/components/auth/RegisterForm.vue"),
		},
	})
	export default class Register extends Vue {
		// 處理註冊提交
		async handleRegister(payload: RegisterPayload): Promise<void> {
			try {
				await this.$store.dispatch("auth/register", payload);
				this.$store.dispatch("ui/showToast", { message: "註冊成功，歡迎加入 TeamFlow！", type: "success" });
				this.$router.push("/dashboard");
			} catch (error) {
				// 錯誤由 RegisterForm 元件處理
			}
		}

		// 處理註冊錯誤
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
		color: #6b7280;
	}
</style>
